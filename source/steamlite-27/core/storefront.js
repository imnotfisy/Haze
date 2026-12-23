'use strict';
// Store requests are made only while browsing. Results live briefly in memory.
const providers = ['steam','epic','gog','ubisoft','ea','xbox','battle'];
const links = {
  steam: 'https://store.steampowered.com/search/?term=',
  epic: 'https://store.epicgames.com/en-US/browse?q=',
  gog: 'https://www.gog.com/en/games?search=',
  ubisoft: 'https://store.ubisoft.com/search?q=',
  ea: 'https://www.ea.com/search?q=',
  xbox: 'https://www.xbox.com/search?q=',
  battle: 'https://shop.battle.net/search?q='
};
const memory = new Map();
const pending = new Map();
let catalogDownUntil = 0, lastDealsRequest = 0, dealQueue = Promise.resolve();
const epicFree = 'https://store-site-backend-static.ak.epicgames.com/freeGamesPromotions?locale=en-US&country=US&allowCountries=US';
function epicGame(e) {
  const p = e.price?.totalPrice || {};
  const slug = e.catalogNs?.mappings?.find(x => x.pageType === 'productHome')?.pageSlug ||
    e.catalogNs?.mappings?.[0]?.pageSlug || e.productSlug;
  const safeSlug = typeof slug === 'string' ? slug : ''; 
  const image = e.keyImages?.find(x => x.type === 'OfferImageWide') ||
    e.keyImages?.find(x => x.type === 'Thumbnail') || e.keyImages?.[0];
  return { id:e.id, name:e.title, image:image?.url || '', url:safeSlug ? 'https://store.epicgames.com/en-US/p/' + encodeURIComponent(safeSlug.split('/')[0]) : links.epic + encodeURIComponent(e.title || ''),
    price:p.fmtPrice?.discountPrice || '', discount: p.originalPrice > 0 ? Math.round((1 - p.discountPrice / p.originalPrice) * 100) : 0 };
}
function activeFree(e, now = Date.now()) {
  return (e.promotions?.promotionalOffers || []).some(g => (g.promotionalOffers || []).some(p =>
    p.discountSetting?.discountPercentage === 0 && Date.parse(p.startDate) <= now && now < Date.parse(p.endDate)));
}
function epicQuery(term, sale) {
  const args = ['count: 40','start: 0','country: "US"','locale: "en-US"','category: "games/edition/base"'];
  if (term) args.push('keywords: ' + JSON.stringify(term));
  if (sale) args.push('sortBy: "discountPercentage"', 'sortDir: "DESC"');
  return 'query { Catalog { searchStore(' + args.join(', ') + ') { elements { id title productSlug keyImages { type url } catalogNs { mappings { pageSlug pageType } } price(country: "US") { totalPrice { discountPrice originalPrice currencyCode fmtPrice(locale: "en-US") { discountPrice } } } } } } }';
}
function createStorefront(getJson) {
  async function read(url) { return getJson(url, { cache:false, timeout:10000, headers:{'User-Agent':'Haze Store'} }); }
  async function epicCatalog(term, sale) {
    if (Date.now() < catalogDownUntil) throw new Error('Epic catalogue unavailable');
    const q = epicQuery(term, sale);
    const url = 'https://graphql.epicgames.com/graphql?query=' + encodeURIComponent(q);
    let r;
    try { r = await read(url); } catch (e) { catalogDownUntil = Date.now() + 300000; throw e; }
    if (r.errors || !Array.isArray(r.data?.Catalog?.searchStore?.elements)) throw new Error('Epic catalogue unavailable');
    return r.data.Catalog.searchStore.elements;
  }
  async function cheapDeals(term = '', storeId = 25) {
    const url = 'https://www.cheapshark.com/api/1.0/deals?storeID=' + storeId + '&pageSize=30&sortBy=DealRating' +
      (term ? '&title=' + encodeURIComponent(term) : '');
    const task = dealQueue.then(async () => {
      const wait = Math.max(0, 1100 - (Date.now() - lastDealsRequest));
      if (wait) await new Promise(ok => setTimeout(ok, wait));
      lastDealsRequest = Date.now();
      return getJson(url, {cache:false, timeout:10000, headers:{'User-Agent':'Haze/27.1 (https://github.com/imnotfisy/SteamLite)'}});
    });
    dealQueue = task.catch(() => {});
    const rows = await task;
    if (!Array.isArray(rows)) throw new Error('Deal feed unavailable');
    return rows.filter(e => e.isOnSale === '1' && Number(e.savings) > 0).map(e => ({
      id:e.dealID, name:e.title, image:e.thumb || '',
      url:'https://www.cheapshark.com/redirect?dealID=' + e.dealID,
      price:'$' + e.salePrice, discount:Math.round(Number(e.savings))
    }));
  }
  function load(provider, query = '', refresh = false) {
    const key = String(provider) + ':' + String(query).trim().slice(0,100);
    if (pending.has(key)) return pending.get(key);
    if (refresh) memory.delete(key);
    const task = loadOnce(provider, query).finally(() => pending.delete(key));
    pending.set(key, task);
    return task;
  }
  async function loadOnce(provider, query = '') {
    if (!providers.includes(provider)) throw new Error('Unknown store');
    const term = String(query).trim().slice(0, 100);
    const key = provider + ':' + term;
    const cached = memory.get(key);
    if (cached && Date.now() - cached.at < (term ? 60000 : 300000)) return cached.data;
    const searchUrl = links[provider] + encodeURIComponent(term);
    let data;
    if (provider === 'steam') {
      if (term) {
        const r = await read('https://store.steampowered.com/api/storesearch/?l=english&cc=US&term=' + encodeURIComponent(term));
        data = { results:(r.items || []).map(e => ({ id:e.id, name:e.name, image:e.tiny_image || '', url:'https://store.steampowered.com/app/' + e.id + '/', price:e.price?.final != null ? new Intl.NumberFormat('en-US',{style:'currency',currency:e.price.currency || 'USD'}).format(e.price.final / 100) : '' })) };
      } else {
        const r = await read('https://store.steampowered.com/api/featuredcategories?cc=US&l=english');
        data = { deals:(r.specials?.items || []).filter(e => e.discount_percent > 0).map(e => ({ id:e.id, name:e.name, image:e.large_capsule_image || e.small_capsule_image || '', heroImage:'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/' + e.id + '/library_hero.jpg', url:'https://store.steampowered.com/app/' + e.id + '/', discount:e.discount_percent, price:e.final_formatted || (Number.isFinite(e.final_price) ? new Intl.NumberFormat('en-US',{style:'currency',currency:e.currency || 'USD'}).format(e.final_price / 100) : '') })) };
      }
    } else if (provider === 'epic') {
      if (term) {
        try { data = { results:(await epicCatalog(term, false)).map(epicGame) }; }
        catch { data = { results:await cheapDeals(term), limitedSearch:true }; }
      }
      else {
        const [free, deals] = await Promise.allSettled([read(epicFree), epicCatalog('', true)]);
        let fallback = null;
        if (deals.status === 'rejected') { try { fallback = await cheapDeals(); } catch {} }
        if (free.status === 'rejected' && deals.status === 'rejected' && !fallback) throw new Error('Epic Store is unavailable');
        const elements = free.status === 'fulfilled' ? free.value.data?.Catalog?.searchStore?.elements || [] : [];
        data = { free:elements.filter(e => activeFree(e)).map(epicGame),
          deals:deals.status === 'fulfilled' ? deals.value.map(epicGame).filter(e => e.discount > 0 && e.discount < 100) : fallback || [],
          dealsSource:fallback ? 'CheapShark' : 'Epic',
          dealsUnavailable:deals.status === 'rejected' && !fallback, freeUnavailable:free.status === 'rejected' };
      }
    } else if (provider === 'gog' || provider === 'ubisoft') {
      const rows = await cheapDeals(term, provider === 'gog' ? 7 : 13);
      data = term ? {results:rows, limitedSearch:true} : {deals:rows, dealsSource:'CheapShark'};
    } else data = { externalOnly:true };
    data.searchUrl = searchUrl;
    if (memory.size >= 60) memory.delete(memory.keys().next().value);
    memory.set(key, { at:Date.now(), data });
    return data;
  }
  return { load };
}
module.exports = { createStorefront, activeFree, epicGame };
