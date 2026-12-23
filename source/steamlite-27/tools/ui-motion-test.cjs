// Exercise the bundled interface with a local bridge fixture and no external requests.
// Run after the Vite build with playwright-core available and Chrome installed.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname,'../ui');
const modes = [
  {navigationLayout:'left'}, {navigationLayout:'top',lightGfx:true},
  {navigationLayout:'left', performanceMode:true}, {navigationLayout:'top',reduceMotion:true},
  {navigationLayout:'top',systemReduced:true}
];
function fixture(settings) {
  const games = Array.from({length:64},(_,i)=>({name:i===0?'First Light':'Game '+i,id:String(i+1),installed:i!==1,epic:i===1,lastPlayed:1700000000000-i,steamMinutes:32*i}));
  const calls = window.testCalls = [];
  const gamesList = { games, collections:{Action:['1','4']}, favorites:['2'], hidden:[] };
  const mock = {
    'app:boot':{version:'27.1.0', signedIn:true, steamId:'1', settings:{...settings,splash:false},ui:settings.welcomed?{welcome:'27.1'}:{}},
    'library:cached':gamesList,'library:get':gamesList,'library:progress':{},'account:list':{profiles:[{steamId:'1', name:'Test'}],activeId:'1'},
    'news:feed':[], 'news:list':{posts:[{id:'article',title:'January update',tag:'Releases',date:'2027-01-05',body:'Test post.'}]}, 'downloads:get':{history:games.slice(0,15).map((g,i)=>({...g,startedAt:Date.now()-i*6000-320000,finishedAt:Date.now()-i*6000}))}, 'friends:list':{friends:[]}, 'friends:activity':[], 'activity:list':[],
    'game:storeDetails':{screenshots:[]},
    'game:screenshots':{entries:games.slice(0,32).map((g,i)=>({file:i+'.jpg',time:Date.now()-i*6000}))},
    'game:screenshotImage':'/icon.png', 'game:config':{args:'-windowed',exePath:'',admin:false},
    'game:saveConfig':true, 'dialog:exe':'Example.exe', 'uipreview:status':{}, 'launchers:status':{},'epic:status':{}
  };
  window.sl = {on:()=>()=>{},call:async (name,params)=>{
    calls.push({name,params});
    if(name==='game:screenshotFolder'){
      const list=mock['game:screenshots'];
      if(params.remove) {list.entries.pop();list.folder='';}
      else {list.entries.push({file:'0.jpg',time:Date.now(),extra:true});list.folder='Custom';}
      return true;
    }
    if(name==='game:launch') {
      await new Promise(resolve=>setTimeout(resolve,80));
      return {ok:false,error:'Test launch rejected'};
    }
    if(name==='settings:set')return true;
    if(name==='store:load'){
      if (params.refresh) return null;
      const deals = games.slice(0,8).map(g=>({...g,discount:25,price:'$3',image:'/icon.png'}));
      return {deals,results:deals.slice(0,2)};
    }
    return mock[name] ?? null;
  }};
}
(async()=>{
 const browser = await chromium.launch({channel:'chrome',headless:true});
 try {
  for (const [i,mode] of modes.entries()) {
    const page = await browser.newPage({viewport:{width:i===0?1220:i===4?1440:960,height:i===2?530:740},reducedMotion:mode.systemReduced?'reduce':'no-preference'});
    const errors = [];
    page.setDefaultTimeout(4500);
    page.on('pageerror',e=>{errors.push(e.message);console.error('page error',e.stack?.slice(0,400))});
    await page.addInitScript(fixture,{...mode,welcomed:i>1});
    await page.route('**/*',route=>{
      const url = new URL(route.request().url());
      const asset = url.hostname==='fixture.test' ? (url.pathname==='/'?'index.html':url.pathname.slice(1)) : 'icon.png';
      return route.fulfill({path:path.join(root,asset),headers:{'Access-Control-Allow-Origin':'*'}});
    });
    const nav = name => page.locator('nav[aria-label="Main navigation"] button[aria-label="'+name+'"]');
    const wait = ms => page.waitForTimeout(ms);
    const shot = async name => {if(process.env.SL_SHOTS)await page.screenshot({path:path.join(process.env.SL_SHOTS,i+'-'+name+'.png')})};
    const check = async name => {
      await wait(460);
      const box=await nav(name).boundingBox();
      const pill=await page.locator('nav .selection').boundingBox();
      assert.ok(['x','y','height','width'].every(k=>Math.abs(box[k]-pill[k])<=1.5),JSON.stringify({box,pill}));
    };
    try {
      await page.goto('http://fixture.test/');
      if (i<2) {
        const tour=page.locator('dialog[open]');
        await tour.getByText('new year?').waitFor();
        await wait(1550); await shot('intro');
        const click=name=>tour.getByRole('button',{name,exact:true}).click();
        await click('Show me around');
        const other=i===0?'Top bar':'Left sidebar';
        await click(other);
        await wait(50);
        assert.ok(await page.evaluate(()=>document.querySelector('nav[aria-label="Main navigation"]').getAnimations().some(a=>a.effect.getKeyframes().some(k=>k.clipPath))), 'Missing layout reveal');
        await click(i===0?'Left sidebar':'Top bar');
        await click(other);
        await wait(540);
        assert.equal(await page.locator('nav[inert]').count(),0);
        await wait(500); await shot('choice');
        await click('Next'); await wait(500); await shot('tour-library');
        await click('Back');
        if (i===0) await click('Skip tour');
        else {
          await click('Top bar');
          for (let j=0;j<4;j++) await click('Next');
          await click('Finish setup');
        }
        await tour.waitFor({state:'detached'});
        assert.ok(await page.evaluate(()=>testCalls.some(c=>c.name==='ui:set' && c.params.welcome==='27.1')));
        assert.equal(await page.evaluate(()=>document.documentElement.dataset.nav),mode.navigationLayout);
      }
      await nav('Home').hover();
      await check('Home');
      await shot('home');
      if (mode.navigationLayout === 'left') {
        const box = await page.locator('nav[aria-label="Main navigation"]').boundingBox();
        assert.ok(Math.abs(box.y + box.height / 2 - (i===2?530:740) / 2) < 2);
      }
      {
        await page.getByRole('button',{name:'Discord server'}).click();
        await page.getByRole('button',{name:'TikTok'}).click();
        assert.ok(await page.evaluate(()=>testCalls.some(c=>c.name==='app:openUrl' && c.params==='https://discord.com/invite/kBzXWQevw5')));
        assert.ok(await page.evaluate(()=>testCalls.some(c=>c.name==='app:openUrl' && c.params==='https://www.tiktok.com/@imnotfisy')));
      }
      const right = page.getByLabel(mode.performanceMode ? 'Scroll right' : 'Scroll recently played right').first();
      await right.waitFor();
      await right.click();
      await page.waitForFunction(()=>document.querySelector('.home-shelf-track, .shelf .track').scrollLeft > 0);
      await page.getByLabel(mode.performanceMode ? 'Scroll left' : 'Scroll recently played left').first().click();
      await nav('Library').click();
      await check('Library');
      const cards=page.locator('[data-pad-card],.gc[data-game]');
      await cards.first().waitFor();
      if (!mode.performanceMode) {
        await page.keyboard.press('Control+f');
        const libraryInput = page.locator('[data-kuro-search]');
        await page.waitForFunction(()=>document.activeElement.matches('[data-kuro-search]'));
        await libraryInput.fill('zz nonexistent');
        await page.waitForFunction(()=>!document.querySelector('[data-pad-card]'));
        await libraryInput.fill('');
        await page.locator('[title="List view"]').click();
        await page.locator('.sl-list[data-pad-card]').first().waitFor();
        await wait(320);
        const list = page.locator('.sl-list[data-pad-card]');
        assert.equal(await list.first().locator('[data-pad-action=play]').innerText(),'Play');
        assert.equal(await list.nth(1).locator('[data-pad-action=play]').innerText(),'Install');
        await shot('list');
        await page.locator('[title="Grid view"]').click();
      }
      await page.keyboard.press('Control+k');
      const search=page.locator('[role="search"] input');
      await search.fill('First Light');
      await page.keyboard.press('Enter');
      await page.getByRole('button',{name:'Search SteamLite'}).waitFor();
      await wait(350);
      await shot('details');
      const play = page.getByRole('button',{name:'Play',exact:true}).first();
      await play.waitFor();
      if (!mode.performanceMode) {
        assert.equal(await page.getByRole('button',{name:'SteamLite tools'}).count(),0);
        assert.equal(await page.evaluate(()=>testCalls.filter(c=>c.name==='game:storeDetails' && c.params==='1').length),1);
        await play.evaluate(button=>{button.click();button.click()});
        await page.getByText('Test launch rejected',{exact:false}).first().waitFor();
        assert.equal(await page.evaluate(()=>testCalls.filter(c=>c.name==='game:launch').length),1);
      }
      const strip=page.locator('.captures .strip');
      assert.equal(await strip.locator('.tile').count(),10);
      await page.getByRole('slider',{name:'Scroll screenshots'}).press('End');
      await page.waitForFunction(()=>document.querySelector('.captures .strip').scrollLeft>0);
      await page.locator('.all-shots').click();
      const gallery = page.getByRole('dialog',{name:/Screenshots for/});
      await gallery.waitFor();
      assert.equal(await gallery.locator('.tile').count(),32);
      await gallery.getByText('Add folder').click();
      await gallery.locator('img[data-extra="true"]').waitFor({state:'attached'});
      assert.equal(await gallery.locator('.tile').count(),33);
      await gallery.getByText('Unlink folder').click();
      await gallery.locator('img[data-extra="true"]').waitFor({state:'detached'});
      await gallery.locator('.tile').last().click();
      await page.keyboard.press('ArrowLeft');
      await gallery.locator('.viewer img[data-file="30.jpg"][src]').waitFor();
      await page.keyboard.press('Escape');
      await gallery.waitFor({state:'hidden'});
      if (!mode.performanceMode) {
        await page.locator('.launch summary').click();
        await page.getByText('Choose executable').click();
        await page.getByText('Use Steam',{exact:true}).click();
        const saves=await page.evaluate(()=>testCalls.filter(c=>c.name==='game:saveConfig').map(x=>x.params));
        assert.deepEqual(saves.map(x=>[x.exePath,x.args]),[['Example.exe','-windowed'],['','-windowed']]);
      }
      await page.locator('main').evaluate(n=>n.scrollTop=0);
      await page.getByRole('button',{name:'Back',exact:true}).click();
      await cards.first().waitFor();
      assert.equal(await page.locator('.rail-back').count(),0);
      await page.getByRole('button',{name:'Notification center'}).click();
      await page.getByRole('button',{name:'Close notifications'}).click();
      await page.getByRole('button',{name:'Friends',exact:true}).click();
      await page.getByRole('button',{name:'Close friends'}).click();
      await nav('Store').click();
      await page.getByLabel('Next featured offer').click();
      await page.getByLabel('Previous featured offer').click();
      await page.getByLabel('Next featured offer').click();
      await page.waitForFunction(()=>document.querySelectorAll('.feature-copy').length===1);
      await page.getByLabel('Refresh store').click();
      await page.getByText('Refresh failed.',{exact:false}).waitFor();
      assert.equal(await page.locator('.feature-copy').count(),1);
      await page.getByRole('button',{name:/Choose store/}).click();
      await wait(350);
      assert.equal(await page.getByRole('option').filter({has:page.locator('.brand')}).count(),6);
      await shot('picker');
      await page.keyboard.press('Home'); await page.keyboard.press('Enter');
      await page.getByRole('button',{name:/Choose store, current Epic/}).waitFor();
      await page.keyboard.press('Control+f'); await search.fill('games');
      await page.locator('.results button').first().waitFor();
      await wait(350);
      await shot('search');
      assert.equal(await page.evaluate(()=>testCalls.filter(x=>x.name==='store:load' && x.params.query==='games').length),1);
      await page.keyboard.press('Escape');
      await nav('News').click();
      await page.locator('button.feature').click();
      const post=page.getByRole('dialog',{name:'January update'});
      await post.waitFor();
      await page.keyboard.press('Escape');
      await post.waitFor({state:'detached'});
      await nav('Downloads').click();
      await page.locator('.fin').first().waitFor();
      await page.locator('main').evaluate(n=>n.scrollTop=230);
      await page.getByRole('button',{name:'Downloads',exact:true}).filter({hasText:'Downloads'}).last().waitFor();
      await page.locator('.page-pill').waitFor();
      assert.equal(await page.locator('.page-pill').innerText(),'Downloads');
      await wait(480);
      await shot('pill');
      await page.locator('.page-pill').click();
      await page.locator('.page-pill').waitFor({state:'hidden'});
      assert.equal(await nav('Customise').count(),0);
      await nav('Settings').click();
      await page.getByRole('button',{name:'Appearance',exact:true}).click();
      await wait(625);
      await shot('settings');
      const find=page.getByLabel('Search settings');
      await find.fill('Performance mode'); await wait(450);
      await shot('filter');
      assert.equal(await page.locator('.row.opt:visible').count(),1);
      assert.equal(await page.evaluate(()=>document.querySelector('.bar.chrome').scrollWidth>window.innerWidth+1),false);
      if(mode.performanceMode || mode.reduceMotion || mode.systemReduced) {
        assert.equal(await page.evaluate(()=>document.getAnimations().filter(a=>a.playState==='running').length),0);
      }
      const perf = page.getByRole('switch',{name:'Performance mode'});
      await perf.click();
      await page.getByRole('button',{name:'Save',exact:true}).click();
      await page.waitForFunction(before=>document.documentElement.dataset.performance===(before?'':'1'),!!mode.performanceMode);
      await nav('Home').click();
      await check('Home');
      await page.locator('[data-pad-card],.gc[data-game]').first().waitFor();
      assert.deepEqual(errors,[]);
      console.log('PASS',mode);
    } catch(e){ await shot('failure'); throw e; }
    finally { await page.close(); }
  }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
