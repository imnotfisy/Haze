'use strict';
const {test, after} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), os = require('node:os'), path = require('node:path');
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

process.env.SL_MOCK = '1';
const tmp = process.env.SL_USERDATA = fs.mkdtempSync(path.join(os.tmpdir(),'sl-game-test-'));
const store = require('../store'), plat = require('../platform'), lib = require('../library');
const downloads = require('../downloads'), windowPower = require('../window-power');
after(() => {
  store.flush();
  fs.rmSync(tmp,{recursive:true,force:true});
});

test('in-game pause parks an unfocused window and releases it when the game ends', async () => {
  const events = [];
  let playing = false;
  const power = windowPower({
    native: async(op,flag)=>events.push(op+':'+flag),
    pauseForGame:()=>playing, onResume:()=>events.push('sync'),
    parkDelay:10, onPark:()=>events.push('park')
  });
  await power.note({focused:false});
  await wait(25);
  assert.deepEqual(events,[]);
  playing=true;
  await power.apply();
  await wait(25);
  assert.deepEqual(events,['webviewSuspend:true','webviewMemory:true','park']);
  playing=false;
  await power.apply();
  assert.deepEqual(events.slice(-2),['webviewSuspend:false','sync']);
  await power.note({focused:true});
  assert.equal(events.at(-1),'webviewMemory:false');
});

test('a background download is visible to the idle guard until it finishes', () => {
  downloads.setExternal('demo',{p:0.5});
  assert.equal(downloads.hasActive(),true);
  downloads.setExternal('demo',null);
  assert.equal(downloads.hasActive(),false);
});

test('native game tracking serializes polls and excludes exit grace time', async t => {
  let now=Date.now(), tick, complete, reads=0;
  const owner='76561198000000001';
  const game={id:'local-test',name:'Test',nonSteam:true,exePath:process.execPath};
  store.set('steamId',owner);
  store.set('profiles',{activeId:owner,list:[{steamId:owner}],data:{}});
  t.mock.method(Date,'now',()=>now);
  t.mock.method(lib,'get',async()=>({games:[game]}));
  t.mock.method(plat,'runProgram',()=>{});
  t.mock.method(global,'setInterval',(fn,ms)=>{if(ms===2500) tick=fn;return {unref(){}};});
  const play=require('../play');
  play.setProcessReader(async exe=>{
    assert.equal(exe,game.exePath);
    reads++;
    return new Promise(resolve=>{complete=resolve;});
  });
  assert.ok((await play.launch(game)).ok);
  const checking=tick();
  await tick();
  assert.equal(reads,1);
  complete([42]);
  await checking;
  assert.equal(play.running().starting,false);
  now+=60000;
  const active=tick(); complete([42]); await active;
  now+=2500;
  const missing=tick(); complete([]); await missing;
  assert.ok(play.running());
  now+=15000;
  const closed=tick(); complete([]); await closed;
  assert.equal(play.running(),null);
  assert.equal(store.get('profiles').data[owner].sessionHistory[0].seconds,60);
});

test('external Steam launches read only their own local manifest', async t => {
  const read=fs.readFileSync;
  const files=[];
  t.mock.method(fs,'existsSync',()=>true);
  t.mock.method(fs,'readdirSync',()=>{ throw new Error('No full directory scan expected'); });
  t.mock.method(fs,'readFileSync',(file,...args)=>{
    if (String(file).endsWith('libraryfolders.vdf')) return '';
    if (!String(file).endsWith('.acf')) return read(file,...args);
    files.push(path.basename(file));
    return '"appid" "730" "name" "Test game" "installdir" "Local" "StateFlags" "4"';
  });
  const local=await lib.installed('730');
  assert.equal(local['730'].name,'Test game');
  assert.deepEqual(files,['appmanifest_730.acf']);
  assert.equal(fs.readdirSync.mock.callCount(),0);
  assert.equal(await lib.runningGame('../invalid'),null);
});
