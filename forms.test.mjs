import {test} from 'node:test';
import assert from 'node:assert/strict';
import {initial,publish,submit} from './forms.mjs';
const first=publish(initial(),0,'Workshop',['Choose a session']);
test('only complete drafts can publish',()=>assert.throws(()=>publish(initial(),0,'Example',[' '])));
test('a stale edit cannot overwrite a later draft',()=>assert.throws(()=>publish(first,0,'New',['New question'])));
test('answers keep their version when the form changes',()=>{
 const done=submit(first,1,['Thursday']);
 const second=publish(done,1,'Session',['What would you like to study?']);
 assert.equal(second.responses[0].version,1);assert.equal(second.versions[0].prompts[0],'Choose a session');assert.equal(first.responses.length,0);
});
test('unknown versions cannot collect answers',()=>assert.throws(()=>submit(first,2,['Sample'])));
test('blank submissions are refused',()=>assert.throws(()=>submit(first,1,[' '])));
