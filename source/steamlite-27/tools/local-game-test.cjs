'use strict';
// Test the Direct/Steam branches without opening any programs, or writing user settings.
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const captures = require('../core/screenshots');

async function checkLaunch(exePath) {
  const calls = [];
  const mocks = {
    fs:require('node:fs'),path,
    './store':{ get:() => ({'100':{exePath,args:'-safe "test argument"'}}) },
    './library':{get:async()=>({games:[{id:'100',installed:true,name:'Example'}]}),steamRunning:async()=>false},
    './platform':{startSteam:args=>calls.push(['steam',...args]),runProgram:(exe,args)=>calls.push([exe,...args]),
      badFolders:()=>[],badPrefixes:()=>[]}
  };
  const context={require:id=>mocks[id],module:{},setInterval:()=>({unref(){}})};
  vm.runInNewContext(await fs.readFile(require.resolve('../core/play'),'utf8'),context);
  const result = await context.module.exports.launch({id:'100'});
  return {result,calls};
}

(async()=>{
  const root = await fs.mkdtemp(path.join(os.tmpdir(),'sl-captures-'));
  try {
    const id='76561197960265738';
    assert.equal(captures.directory(root,id,'../other'),null);
    const dir = captures.directory(root,id,'100');
    assert.equal(dir,path.join(root,'userdata','10','760','remote','100','screenshots'));
    await fs.mkdir(path.join(dir,'thumbnails'),{recursive:true});
    for(let i=0;i<32;i++) {
      const file=path.join(dir,i+'.jpg');
      await fs.writeFile(file,'original');
      await fs.utimes(file,1700000000+i,1700000000+i);
    }
    await fs.writeFile(path.join(dir,'thumbnails','31.jpg'),'small');
    const list=await captures.list(dir);
    assert.equal(list.length,32);
    assert.equal(list[0].file,'31.jpg');
    assert.equal(await captures.image(dir,'31.jpg',false),'data:image/jpeg;base64,c21hbGw=');
    assert.equal(await captures.image(dir,'31.jpg',true),'data:image/jpeg;base64,b3JpZ2luYWw=');
    assert.equal(await captures.image(dir,'../31.jpg',true),null);
    assert.deepEqual(await captures.list(captures.directory(root,id,101)),[]);
    const extra=path.join(root,'extra');
    await fs.mkdir(extra);
    await fs.writeFile(path.join(extra,'31.jpg'),'a different image');
    const merged=await captures.library(dir,extra);
    assert.equal(merged.entries.length,33);
    assert.equal(merged.entries[0].extra,true);
    assert.equal((await captures.library(dir,dir)).entries.length,32);
    const exe=path.join(root,'example.exe');
    const missing=await checkLaunch(exe);
    assert.equal(missing.result.ok,false);
    assert.equal(missing.calls.length,0);
    await fs.writeFile(exe,'');
    const direct=await checkLaunch(exe);
    assert.equal(direct.result.ok,true);
    assert.deepEqual(direct.calls,[[exe,'-safe','test argument']]);
    const normal=await checkLaunch('');
    assert.deepEqual(normal.calls,[['steam','-applaunch','100','-safe','test argument']]);
    console.log('PASS capture scope, sort, thumbnails, full size, missing file, direct and Steam launch routing');
  } finally {
    if(path.dirname(root)===os.tmpdir() && path.basename(root).startsWith('sl-captures-')) await fs.rm(root,{recursive:true,force:true});
  }
})().catch(e=>{console.error(e);process.exitCode=1});
