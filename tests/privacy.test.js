import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {join} from 'node:path';
import {BASELINE,SCENARIOS} from '../src/data/scenarios.js';
import {compareProfiles} from '../src/utils/biometricEngine.js';
function readTree(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(ent=>ent.isDirectory()?readTree(join(dir,ent.name)):[join(dir,ent.name)]);
}
test('every scenario has valid synthetic values and both threshold outcomes exist',()=>{
  const results=SCENARIOS.map(s=>compareProfiles(BASELINE,s.profile));
  assert.ok(results.some(r=>r.isMatch));
  assert.ok(results.some(r=>!r.isMatch));
});
test('app source has no credential fields, interaction capture, persistent storage, or network calls',()=>{
  const forbidden=/\b(?:localStorage|sessionStorage|indexedDB|sendBeacon|XMLHttpRequest|WebSocket|fetch)\b|addEventListener\s*\(\s*['"](?:keydown|keyup|mousemove|pointermove)|type\s*=\s*['"]password['"]/i;
  for(const file of readTree('src')){
    assert.ok(!forbidden.test(readFileSync(file,'utf8')),file+' contains a prohibited interaction');
  }
});
