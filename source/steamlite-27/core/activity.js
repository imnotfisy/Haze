'use strict';
function dayStart(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); }
function shiftDay(t, n) { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); }

function addGame(map, session, seconds) {
  const id = String(session.gameId ?? '');
  const game = map.get(id) || { id, name: session.name || 'Game', seconds: 0 };
  game.seconds += seconds;
  map.set(id, game);
}
const rank = games => [...games.values()].sort((a,b) => b.seconds - a.seconds || a.id.localeCompare(b.id));
const rounded = game => ({ ...game, seconds: Math.round(game.seconds) });

// Split at local hour boundaries so sessions crossing midnight contribute to both days.
// Keep repeated hours on a daylight-saving clock change separate by timestamp.
function collect(history, now, from) {
  const days = new Map(), sessions = [];
  for (const h of Array.isArray(history) ? history : []) {
    if (!h || !Number.isFinite(h.start) || !Number.isFinite(h.seconds) || h.seconds <= 0) continue;
    const start = Math.max(from, h.start), end = Math.min(now, h.start + h.seconds * 1000);
    if (start >= end) continue;
    sessions.push({ start, end, name: h.name || 'Game' });
    for (let t = start; t < end;) {
      const date = new Date(t);
      const hour = t - ((date.getMinutes() * 60 + date.getSeconds()) * 1000 + date.getMilliseconds());
      const stop = Math.min(end, hour + 3600000);
      const seconds = (stop - t) / 1000, key = dayStart(t);
      const day = days.get(key) || { seconds: 0, games: new Map(), hours: new Map() };
      const slot = day.hours.get(hour) || { start: hour, seconds: 0, games: new Map() };
      slot.seconds += seconds;
      day.seconds += seconds;
      addGame(slot.games, h, seconds);
      addGame(day.games, h, seconds);
      day.hours.set(hour, slot);
      days.set(key, day);
      t = stop;
    }
  }
  return { days, sessions };
}
function summarize(data, from, to) {
  const games = new Map(), days = [];
  let total = 0, active = 0, streak = 0, best = 0, peak = null;
  for (let start = from; start < to; start = shiftDay(start, 1)) {
    const day = data.days.get(start);
    let busiest = null;
    if (day) {
      active++;
      best = Math.max(best, ++streak);
      total += day.seconds;
      for (const g of day.games.values()) addGame(games, {gameId:g.id, name:g.name}, g.seconds);
      for (const slot of day.hours.values()) {
        if (!busiest || slot.seconds > busiest.seconds ||
            (slot.seconds === busiest.seconds && slot.start < busiest.start)) busiest = slot;
      }
    } else streak = 0;
    const top = busiest && { start: busiest.start, seconds: Math.round(busiest.seconds), game: rounded(rank(busiest.games)[0]) };
    if (top && (!peak || top.seconds > peak.seconds)) peak = top;
    days.push({ start, seconds: Math.round(day?.seconds || 0), peak: top });
  }
  let sessions = 0, longest = null;
  for (const s of data.sessions) {
    const seconds = (Math.min(to,s.end) - Math.max(from,s.start)) / 1000;
    if (seconds <= 0) continue;
    sessions++;
    if (!longest || seconds > longest.seconds) longest = {name:s.name, seconds};
  }
  return { from, to, total:Math.round(total), sessions, days, games:rank(games).slice(0,5).map(rounded), active, best, peak, longest };
}
function weekOf(data, now) {
  const from = shiftDay(dayStart(now), -6);
  const week = summarize(data, from, shiftDay(dayStart(now), 1));
  week.to = now;
  week.previous = summarize(data, shiftDay(from, -7), from).total;
  return week;
}
function weekly(history, now = Date.now()) {
  return weekOf(collect(history, now, shiftDay(dayStart(now), -13)), now);
}
function overview(history, now = Date.now()) {
  const today = dayStart(now), date = new Date(today);
  const month = new Date(date.getFullYear(), date.getMonth(), 1).getTime();
  const last = new Date(date.getFullYear(), date.getMonth() - 1, 1).getTime();
  const rolling = shiftDay(today, -29), tomorrow = shiftDay(today,1);
  const data = collect(history, now, Math.min(rolling,last));
  return { week:weekOf(data, now), month:summarize(data, rolling, tomorrow),
    recaps:[summarize(data, month, tomorrow), summarize(data, last, month)] };
}
// Preview a saved profile without switching Steam or populating the live library.
async function forProfile(steam, id, hidden = [], weeklyOnly = false) {
  const active = steam.current().steamId;
  const owner = id ?? active;
  if (!steam.signedIn() || !owner || !steam.getProfile(owner)) return null;
  const {sessionHistory, telemetry} = steam.playData(owner);
  if (weeklyOnly) return weekly(sessionHistory);
  const result = overview(sessionHistory);
  if (owner === active) return result;

  const library = await steam.ownedGames({cached:true, steamId:owner});
  const omit = new Set(hidden.map(String));
  const games = new Map();
  for (const g of library || []) {
    const key = String(g.appid);
    if (!omit.has(key)) games.set(key, {id:key, name:g.name, seconds:(g.playtime_forever || 0)*60});
  }
  const names = new Map(sessionHistory.map(h=>[String(h.gameId),h.name]));
  for (const [key,t] of Object.entries(telemetry)) {
    if (omit.has(key)) continue;
    const g = games.get(key) || {id:key, name:names.get(key) || 'Game '+key, seconds:0};
    g.seconds += t.playtime || 0;
    games.set(key,g);
  }
  let total = 0;
  for (const game of games.values()) total += game.seconds;
  result.saved = { total, count:games.size, cached:library != null,
    ranked:rank(games).filter(g=>g.seconds>0).slice(0,8) };
  return result;
}
function journal(store, account) {
  const key = () => 'activityJournal.' + (account() || 'local');
  const list = () => { const x = store.get(key(), []); return Array.isArray(x) ? x.slice(0, 100) : []; };
  const add = (entry) => {
    const item = { ...entry, id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 9), at: Date.now(), read: false };
    store.set(key(), [item, ...list()].slice(0, 100)); return item;
  };
  const read = () => { store.set(key(), list().map(x => ({ ...x, read: true }))); return true; };
  return { list, add, read };
}
function observeFriends(store, account, friends) {
  const key = 'friendActivity.' + (account || 'local');
  const old = store.get(key, {}), next = Object.create(null);
  let events = store.get(key + '.events', []);
  if (!Array.isArray(events)) events = [];
  for (const f of Array.isArray(friends) ? friends : []) {
    if (!f || !f.steamid) continue;
    const id = String(f.steamid), game = String(f.game || '').slice(0, 160);
    next[id] = game;
    if (Object.prototype.hasOwnProperty.call(old, id) && game && old[id] !== game) {
      events.unshift({ id: id + '-' + Date.now(), steamid: id, name: String(f.name || 'Friend').slice(0, 100), game, at: Date.now() });
    }
  }
  store.set(key, next); store.set(key + '.events', events.slice(0, 50));
}
function friendEvents(store, account) {
  const x = store.get('friendActivity.' + (account || 'local') + '.events', []);
  return Array.isArray(x) ? x.slice(0, 50) : [];
}
module.exports = { weekly, overview, forProfile, journal, observeFriends, friendEvents };
