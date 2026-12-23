'use strict';
const {test, after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');

process.env.SL_MOCK = '1';
const dir = process.env.SL_USERDATA = fs.mkdtempSync(path.join(os.tmpdir(), 'sl-playtime-'));
const store = require('../store'), steam = require('../steam'), activity = require('../activity');
const A = '76561198000000001', B = '76561198000000002', key = 'a'.repeat(32);
const now = +new Date(2026,11,23,14);
const game = {id:'730', name:'Shared game', started:now-600000};
const session = {gameId:game.id, name:game.name, start:game.started, seconds:120};
function reset() {
  store.set('profiles',{activeId:A,list:[A,B].map(steamId=>({steamId,apiKey:key})),data:{}});
  store.set('steamId',A);
  store.set('apiKey',key);
  store.set('playtimeOwner',undefined);
  store.set('sessionHistory',[{...session}]);
  store.set('telemetry',{'730':{playtime:120, launches:1, lastPlayed:now}});
}
after(() => {
  store.flush();
  fs.unlinkSync(path.join(dir,'config.json'));
  fs.rmdirSync(dir);
});

test('legacy active history and the other saved profile stay separate after switches and re-login', async () => {
  reset();
  store.get('profiles').data[B] = {sessionHistory:[{...session,seconds:30}],telemetry:{}};
  assert.equal(steam.switchTo(B),true);
  assert.equal(activity.weekly(steam.playData().sessionHistory,now).total,30);
  steam.recordSession(B,game,60);
  assert.equal(steam.playData().sessionHistory.at(-1).steamId,B);
  steam.switchTo(A);
  assert.equal(steam.playData().telemetry['730'].playtime,120);
  assert.equal(activity.overview(steam.playData().sessionHistory,now).recaps[0].total,120);
  steam.signOut();
  assert.deepEqual(steam.playData(),{telemetry:{},sessionHistory:[]});
  assert.ok((await steam.signIn(B,key)).ok);
  assert.equal(activity.overview(steam.playData().sessionHistory,now).week.total,90);
  assert.equal(steam.playData().telemetry['730'].playtime,60);
});

test('a session finishing late credits its starting account, including for a shared game', async () => {
  reset();
  steam.switchTo(B);
  steam.recordSession(A,game,180);
  assert.equal(steam.playData().sessionHistory.length,0);
  assert.deepEqual(store.get('telemetry'),{});
  const library = require('../library');
  const localTime = async () => (await library.get({cached:true})).games.find(g=>g.id===game.id).seconds;
  assert.equal(await localTime(),0);
  steam.switchTo(A);
  assert.equal(await localTime(),300);
  assert.equal(activity.weekly(steam.playData().sessionHistory,now).total,300);
});

test('a new account starts empty and cannot inherit tagged sessions or stale global values', async () => {
  reset();
  store.get('sessionHistory').push({...session,steamId:B});
  assert.equal(steam.playData().sessionHistory.length,1);
  assert.ok((await steam.signIn('76561198000000003',key)).ok);
  store.set('sessionHistory',[session]);
  store.set('telemetry',{'730':{playtime:999}});
  assert.deepEqual(steam.playData(),{telemetry:{},sessionHistory:[]});
  assert.equal(steam.recordSession('76561198000000004',game,180),null);
});

test('a running Steam client on the other saved account owns its own playtime', async t => {
  reset();
  const plat = require('../platform'), library = require('../library');
  let clock = now, tick, running = game.id;
  t.mock.method(Date,'now',()=>clock);
  t.mock.method(plat,'steamUserId',async()=>B);
  t.mock.method(plat,'startSteam',async()=>{});
  t.mock.method(library,'runningAppId',async()=>running);
  t.mock.method(library,'steamRunning',async()=>true);
  t.mock.method(global,'setInterval',(fn,ms)=>{if(ms===2500) tick=fn; return {unref(){}};});
  const play = require('../play');
  const events = [];
  play.setEmit((_,event)=>events.push(event));
  assert.ok((await play.launch(game)).ok);
  await tick();
  clock+=60000;
  await tick();
  running = '0';
  clock+=120000;
  await tick();
  assert.equal(events.at(-1).status,'stopped');
  assert.equal(events.at(-1).telemetry,undefined);
  assert.equal(steam.playData().telemetry['730'].playtime,120);
  steam.switchTo(B);
  assert.equal(steam.playData().telemetry['730'].playtime,60);
});
