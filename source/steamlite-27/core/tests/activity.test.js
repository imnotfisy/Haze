'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { weekly, overview } = require('../activity');
const time = (date,h=0,m=0) => new Date(2026,11,date,h,m).getTime();
const session = (gameId,start,minutes) => ({gameId,name:'Game '+gameId,start,seconds:minutes*60});
test('peak game combines repeated sessions during the busiest hour, independently of daily rank', () => {
  const w = weekly([session(1,time(22,8),45),session(1,time(22,10),30),
    session(2,time(22,15),20),session(3,time(22,15,20),20),session(2,time(22,15,40),15)],time(23,18));
  assert.equal(w.games[0].id,'1');
  const peak = w.days[5].peak;
  assert.equal(peak.start,time(22,15));
  assert.equal(peak.seconds,55*60);
  assert.deepEqual(peak.game,{id:'2',name:'Game 2',seconds:35*60});
  assert.equal(w.days[6].peak,null);
});
test('clips the start of the week, midnight, the current hour and future sessions', () => {
  const w=weekly([session(1,time(16,23,40),45),session(2,time(22,23,40),90),session(3,time(23,1),60)],time(23,0,15));
  assert.deepEqual(w.days.map(d=>d.seconds),[1500,0,0,0,0,1200,900]);
  assert.equal(w.previous,1200);
  assert.equal(w.total,3600);
  assert.equal(w.days[0].peak.start,time(17));
  assert.equal(w.days[6].peak.game.seconds,900);
});
test('calendar months split sessions, preserve rankings and compute streaks', () => {
  const a=overview([session(1,time(0,23,30),75),session(2,time(2,12),60),session(3,time(4,12),30)],time(5));
  assert.equal(a.recaps[1].total,1800);
  assert.equal(a.recaps[0].total,8100);
  assert.equal(a.recaps[0].best,2);
  assert.equal(a.recaps[0].active,3);
  assert.equal(a.recaps[0].longest.seconds,3600);
  assert.equal(a.month.total,9900);
  assert.equal(a.month.days.length,30);
});
test('empty days have no game and invalid sessions are ignored', () => {
  const w=weekly([null,{start:time(21),seconds:Infinity},session(1,time(22),-1)],time(23));
  assert.equal(w.total,0);
  assert.ok(w.days.every(d=>!d.peak));
});
test('activity widgets and monthly recap share the same cutoff for ongoing sessions', () => {
  const a = overview([session(1,time(22,23,40),90),session(2,time(23,1),20)],time(23,0,15));
  assert.deepEqual(a.week.days.slice(-2).map(d=>d.seconds),[1200,900]);
  assert.equal(a.month.active,2);
  assert.equal(a.month.total,2100);
  assert.equal(a.recaps[0].games[0].seconds,2100);
});
