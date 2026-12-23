'use strict';
// Run after building ui-src, with playwright-core and Chrome available.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const path = require('node:path');
const root = path.join(__dirname, '../ui');
(async () => {
  const browser = await chromium.launch({channel:'chrome', headless:true});
  try {
    for (const navigationLayout of ['left','top']) {
      const page = await browser.newPage({viewport:{width:1220,height:740}});
      await page.addInitScript(layout => {
        const games = {games:[], collections:{}, favorites:[], hidden:[]};
        const data = {
          'app:boot':{version:'27.1.0',signedIn:true,steamId:'1',settings:{navigationLayout:layout,splash:false},ui:{welcome:'27.1'}},
          'library:cached':games,'library:get':games,'library:progress':{},'account:list':{profiles:[],activeId:'1'},
          'news:feed':[], 'news:list':{posts:[]}, 'friends:list':{friends:[]}, 'activity:list':[]
        };
        window.sl = {on:()=>()=>{},call:async name=>data[name] ?? null};
      }, navigationLayout);
      await page.route('**/*', route => {
        const url = new URL(route.request().url());
        const asset = url.hostname === 'fixture.test' ? (url.pathname === '/' ? 'index.html' : url.pathname.slice(1)) : 'icon.png';
        return route.fulfill({path:path.join(root,asset),headers:{'Access-Control-Allow-Origin':'*'}});
      });
      await page.goto('http://fixture.test/');
      await page.getByRole('button',{name:'Settings',exact:true}).click();
      await page.getByRole('button',{name:'Appearance',exact:true}).click();
      await page.getByText('Navigation layout',{exact:true}).waitFor();
      await page.waitForTimeout(700);
      const main = page.locator('main');
      const metrics = () => main.evaluate(n=>({top:n.scrollTop,height:n.scrollHeight,client:n.clientHeight}));
      const start = await metrics();
      await page.mouse.move(960,500);
      await page.mouse.wheel(0,340);
      await page.waitForTimeout(700);
      const moved = await metrics();
      assert.ok(moved.top > 100, JSON.stringify({start,moved}));
      assert.equal(moved.client,start.client);
      assert.equal(moved.height,start.height, JSON.stringify({start,moved}));
      await page.locator('.page-pill').waitFor();
      await page.locator('.page-pill').click();
      await page.waitForTimeout(850);
      assert.ok((await metrics()).top < 2);
      await page.getByRole('button',{name:'General',exact:true}).click();
      await page.getByText('Startup and behaviour',{exact:true}).waitFor();
      assert.ok((await metrics()).top < 2);
      await page.getByLabel('Search settings').fill('Performance mode');
      await page.waitForTimeout(700);
      assert.equal(await page.locator('.row.opt:visible').count(),1);
      console.log('PASS settings scroll', navigationLayout, {start,moved});
      await page.close();
    }
  } finally { await browser.close(); }
})().catch(e=>{console.error(e);process.exitCode=1});

