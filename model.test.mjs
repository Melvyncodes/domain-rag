import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { retrieve, answer, handbook } from './model.mjs';
import { localChat, MODEL_URL } from './local.mjs';

const questions = [["What is the deadline to bring borrowed tools back?","L1"],["When are tools due?","L1"],["Where do I extend a borrowing period?","L2"],["Do I need eye protection when drilling?","S1"],["Where do I book a workbench?","B1"],["What happens if I arrive late to a bench reservation?","B2"],["How much notice do I need to cancel a reservation?","C1"],["Can I bring a visitor?","G1"],["Is orientation required first?","I1"],["When does it open on weekdays?","H1"],["What should I do with a broken tool?","D1"],["How should I label materials?","M1"],["Is an adjustable workbench available?","A1"],["When will the weather get better?",null],["Do they have WiFi?",null],["Explain the rules",null],["Where can I park?",null],["What does membership cost?",null],["How much is parking and when are tools due?",null]];
for (const [question,id] of questions) test('retrieval: '+question,()=> {
  const result=retrieve(question);
  assert.equal(result[0]?.id??null,id);
  for (const {id,text} of result) assert.ok(handbook.some(([sourceId,quote])=>sourceId===id&&text===quote));
});

test('CLI returns a citation for real invocation',()=>{
  const result=JSON.parse(execFileSync(process.execPath,['rag.mjs','When are tools due?'],{encoding:'utf8'}));
  assert.equal(result.answer,'[L1] Tools are due back by Friday at noon.');
});
test('model receives only retrieved passages and cannot change displayed quote',async()=>{
  const result=await answer('When are tools due?',async messages=>{
    const sent=JSON.parse(messages[1].content);
    assert.deepEqual(sent.passages.map(p=>p.id),['L1']);
    return '{"sources":["L1"]}';
  });
  assert.equal(result.mode,'local-model');
  assert.match(result.sources[0].text,/Friday at noon/);
});
test('model is not called for unsupported question',async()=>{
  assert.equal((await answer('What is tomorrow’s weather?',()=>assert.fail())).status,'abstained');
});
test('invented IDs, prose, duplicate IDs and invalid JSON fail closed',async()=>{
  for (const output of ['{"sources":["Q0"]}','{"sources":["L2"]}','{"sources":["L1"],"answer":"Tuesday"}','{"sources":["L1","L1"]}','not json'])
    assert.equal((await answer('When are tools due?',async()=>output)).status,'model-rejected');
  assert.equal((await answer('When are tools due?',async()=>'{"sources":[]}')).status,'abstained');
});
test('adapter contract uses loopback only and rejects truncated replies',async()=>{
  const fake=async (url,request)=>{
    assert.equal(url,MODEL_URL);
    assert.equal(request.redirect,'error');
    assert.equal(JSON.parse(request.body).options.temperature,0);
    return {ok:true,json:async()=>({done:true,message:{content:'{"sources":["L1"]}'}})};
  };
  assert.equal(await localChat('example:local',[],fake),'{"sources":["L1"]}');
  await assert.rejects(localChat('example:local',[],async()=>({ok:true,json:async()=>({done:true,done_reason:'length',message:{content:'x'}})})), /complete/);
  await assert.rejects(localChat('invalid model',[],()=>assert.fail()),/installed model/);
});
