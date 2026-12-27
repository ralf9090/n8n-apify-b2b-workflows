// node --test tests/google-ads.test.cjs
const test = require('node:test');
const assert = require('node:assert/strict');
const w = require('../workflows/google-ads-competitor-funnel-spy.n8n.json');
const node = name => w.nodes.find(n=>n.name === name);
const run = (name, rows, state={}, refs={}) => {
  const input = {all:()=>rows.map((json,item)=>({json,pairedItem:{item}})), first:()=>({json:rows[0]})};
  const ref = key => ({isExecuted:false,all:()=>refs[key].map(json=>({json})),first:()=>({json:refs[key]})});
  return Function('$input','$getWorkflowStaticData','$',node(name).parameters.jsCode)(input,()=>state,ref).map(i=>i.json);
};
const validate = rows=>run('Validate watchlist',rows);
const key='a.example/US';
const ad=creativeId=>({creativeId,advertiserId:'AR1',recordType:'AD_CREATIVE',format:'VIDEO',adCopySnippets:['<@here> Starter plan']});
const sample=(...ids)=>({statusCode:201,body:JSON.stringify(ids.map(ad))});
const compare=(row,snapshots={})=>run('Compare snapshots',[row],{snapshots},{'Validate watchlist':[{key}]})[0];
const first=compare(sample('A','B','A'));
const second=compare(sample('B','C'),first.snapshots);
test('Inactive template with no credentials and no dangling edges',()=>{
  assert.equal(w.active,false);
  assert.ok(node('Optional OpenAI analysis').disabled);
  for (const n of w.nodes) assert.ok(!n.credentials);
  for (const [name,edges] of Object.entries(w.connections)) {
    assert.ok(node(name));
    for(const edge of edges.main.flat()) assert.ok(node(edge.node));
  }
  assert.equal(w.connections['Offline example?'].main[0][0].node,'Preview');
  assert.ok(!w.connections.Preview);
});
test('Normalize rows, respect disabled targets and separate regions',()=>{
  const rows=validate([{domain:'https://A.example/'},{domain:'a.example'},{domain:'a.example',region:'gb'},{domain:'b.example',enabled:false}]);
  assert.deepEqual(rows.map(r=>r.key),[key,'a.example/GB']);
});
test('Block empty, invalid and over-budget lists',()=>{
  for(const rows of [[],[{}],[{domain:'a.example?id=2'}],Array.from({length:11},(_,i)=>({domain:i+'.example'}))])
    assert.throws(()=>validate(rows));
});
test('First snapshot is a deduplicated baseline',()=>{
  assert.equal(first.baseline,1); assert.equal(first.fresh,0);
  assert.equal(first.snapshots[key].last.length,2);
});
test('Count new, repeated and returning separately',()=>{
  assert.equal(second.fresh,1);assert.match(second.report,/1 new, 1 repeated/);
  assert.match(compare(sample('A','C'),second.snapshots).report,/0 new, 1 repeated, 1 returning/);
});
test('Malformed, empty, timeout and HTTP errors preserve history',()=>{
  for(const row of [sample(),{statusCode:200,body:'invalid'},{statusCode:200,body:[{}]},{error:'timeout'},{statusCode:429,body:[]}]){
    const out=compare(row,first.snapshots);
    assert.equal(out.failed,1); assert.deepEqual(out.snapshots,first.snapshots);
  }
});
test('Actor IDs prevent collisions and history stays bounded',()=>{
  const r=compare({statusCode:200,body:[ad('A'),{...ad('A'),advertiserId:'AR2'}]},first.snapshots);
  assert.equal(r.fresh,1);
  assert.equal(compare(sample(...Array.from({length:510},(_,i)=>String(i)))).snapshots[key].seen.length,500);
});
test('AI failure still produces report, optional content cannot mention a Slack user',()=>{
  for(const row of [{error:'timeout'},{choices:[{message:{content:'Test <@here> wording'}}]}]){
    const out=run('Format weekly report',[row],{}, {'Compare snapshots':second})[0];
    assert.doesNotMatch(out.slack,/@here/);assert.match(out.body,/1 repeated/);
    assert.match(out.body,row.error?/unavailable/:/wording/);
  }
});
test('Commit only after delivery',()=>{
  const state={};const refs={'Compare snapshots':second};
  assert.throws(()=>run('Save delivered history',[{rejected:['no']}],state,refs));
  assert.deepEqual(state,{});
  run('Save delivered history',[{rejected:[]}],state,refs);
  assert.deepEqual(state.snapshots,second.snapshots);
});
