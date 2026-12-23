import test from 'node:test';
import assert from 'node:assert/strict';
import { compareProfiles } from '../src/utils/biometricEngine.js';
const baseline = {avgDwell:120,avgFlight:180,avgVelocity:1.2};
test('identical synthetic profiles score 100',()=>assert.equal(compareProfiles(baseline,baseline).score,100));
test('strong deviation is flagged',()=>assert.equal(compareProfiles(baseline,{avgDwell:240,avgFlight:360,avgVelocity:2.4}).isMatch,false));
test('score and individual deviations stay bounded',()=>{
 const result=compareProfiles(baseline,{avgDwell:9999,avgFlight:9999,avgVelocity:99});
 assert.equal(result.score,0);
 assert.ok(Object.values(result.deviations).every(n=>n>=0 && n<=100));
});
test('zero values do not divide by zero',()=>{
 const zero={avgDwell:0,avgFlight:0,avgVelocity:0};
 assert.equal(compareProfiles(zero,zero).score,100);
 assert.equal(compareProfiles(zero,baseline).score,0);
});
test('reject missing invalid or nonfinite metrics',()=>{
 for(const p of [null,{}, {...baseline,avgDwell:NaN},{...baseline,avgVelocity:-1}])
  assert.throws(()=>compareProfiles(baseline,p),TypeError);
});
test('threshold decision is consistent with the displayed score',()=>{
  const sample={avgDwell: baseline.avgDwell*1.40001, avgFlight:baseline.avgFlight*1.40001, avgVelocity:baseline.avgVelocity*1.40001};
  const result=compareProfiles(baseline,sample);
  assert.equal(result.score,60);
  assert.equal(result.isMatch,true);
});
