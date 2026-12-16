import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

test('public crawler identity page names the exact agent, policies, and removal contact',async()=>{
  const page=await readFile(new URL('../crawler/index.html',import.meta.url),'utf8');
  assert.match(page,/PersonalSearchBot\/\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)? \(\+https:\/\/impactballisticsapp\.com\/crawler\)/);
  assert.match(page,/robots directives/i);
  assert.match(page,/does not .*bypass CAPTCHA\/security challenges/i);
  assert.match(page,/mailto:impactballistics@mail\.com/);
  assert.doesNotMatch(page,/<script\b/i);
});
