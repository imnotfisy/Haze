'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const windowPower = require('../window-power');
const {forProfile} = require('../activity');

test('preview only reads the selected saved library, history and local playtime',async () => {
  const id = 'other', session = {gameId:'730',name:'Shared',start:Date.now()-90000,seconds:60};
  const steam = {
    signedIn:()=>true, current:()=>({steamId:'active'}),
    getProfile:x=>x===id,
    playData:x=>{assert.equal(x,id); return {sessionHistory:[session],telemetry:{730:{playtime:60}}};},
    ownedGames:async opts=>{
      assert.deepEqual(opts,{cached:true,steamId:id});
      return [{appid:730,name:'Shared',playtime_forever:5},{appid:10,name:'Hidden',playtime_forever:80}];
    }
  };
  const preview=await forProfile(steam,id,['10']);
  assert.equal(preview.week.total,60);
  assert.equal(preview.saved.total,360);
  assert.equal(preview.saved.ranked.length,1);
  assert.equal((await forProfile(steam,id,[],true)).total,60);
  assert.equal(await forProfile(steam,'missing'),null);
  steam.ownedGames=async()=>null;
  const local=await forProfile(steam,id);
  assert.equal(local.saved.cached,false);
  assert.equal(local.saved.total,60);
  assert.equal(local.saved.ranked[0].name,'Shared');
  steam.signedIn=()=>false;
  assert.equal(await forProfile(steam,id),null);
});

function setup(run = async()=>{}) {
  const events=[];
  const power=windowPower({
    native:async(op,on)=>{events.push([op,on]); await run(op,on);},
    pauseForGame:()=>false,onResume:()=>events.push(['sync'])
  });
  return {events,power};
}
test('minimize and tray hide suspend once and restore normal memory on focus',async()=>{
  for(const state of [{minimized:true},{visible:false}]) {
    const {events,power}=setup();
    await power.note(state);
    await power.note(state);
    assert.equal(power.inactive(),true);
    await power.note({focused:true});
    assert.deepEqual(events,[['webviewSuspend',true],['webviewMemory',true],['webviewSuspend',false],['sync'],['webviewMemory',false]]);
    assert.equal(power.inactive(),false);
  }
});
test('a restore during pending suspension cannot strand a hidden webview',async()=>{
  let finish;
  const {power,events}=setup((op,on)=>on && new Promise(resolve=>{finish=resolve;}));
  const sleep=power.note({minimized:true});
  await power.note({focused:true});
  finish();
  await sleep;
  assert.deepEqual(events,[['webviewSuspend',true],['webviewSuspend',false],['sync']]);
});
test('blur reduces memory without hiding a visible window, and brief focus changes cancel',async()=>{
  const {power,events}=setup();
  power.note({focused:false});
  await power.note({focused:true});
  assert.deepEqual(events,[]);
  power.note({focused:false});
  await new Promise(resolve=>setTimeout(resolve,300));
  await power.note({focused:true});
  assert.deepEqual(events,[['webviewMemory',true],['webviewMemory',false]]);
});

test('idle memory release is delayed, once per minimize and cancelled on restore', async () => {
  let parks=0;
  const power=windowPower({
    native:async()=>{}, pauseForGame:()=>false, onResume:()=>{},
    parkDelay:10, onPark:()=>parks++
  });
  const wait=()=>new Promise(resolve=>setTimeout(resolve,30));
  await power.note({minimized:true});
  await power.note({focused:true});
  await power.note({focused:false});
  await wait();
  assert.equal(parks,0);
  await power.note({minimized:true});
  await wait();
  await power.note({minimized:true});
  await wait();
  assert.equal(parks,1);
  await power.note({focused:true});
  await power.note({visible:false});
  await wait();
  assert.equal(parks,2);
});

test('resident memory checks run only during sustained minimize and stop on restore', async () => {
  let checks=0, parks=0;
  const power=windowPower({
    native:async()=>{}, pauseForGame:()=>false, onResume:()=>{},
    parkDelay:10, checkInterval:10, onPark:()=>parks++, onIdleCheck:async()=>checks++
  });
  await power.note({minimized:true});
  await new Promise(resolve=>setTimeout(resolve,60));
  await power.note({focused:true});
  assert.equal(parks,1);
  assert.ok(checks>0);
  const restored=checks;
  await new Promise(resolve=>setTimeout(resolve,40));
  assert.equal(checks,restored);
});
