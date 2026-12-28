const test=require('node:test');
const assert=require('node:assert/strict');
const flow=require('../workflows/shopify-review-digest.n8n.json');
const node=name=>flow.nodes.find(n=>n.name===name);
const execute=name=>new Function('$input','$','$getWorkflowStaticData',node(name).parameters.jsCode);
const sample=execute('Sample reviews')();
function build(rows=sample,data={},demo=false){
  return execute('Build digest')({all:()=>rows},()=>({isExecuted:demo}),()=>data)[0]?.json;
}
function save(sent,data,ok=true){
  return execute('Save delivered IDs')({all:()=>[{json:{ok}}]},()=>({first:()=>({json:sent})}),()=>data);
}
test('Offline example ignores real delivery history',()=>{
  assert.deepEqual(build(sample,{seen:['example/104']},true).keys,['example/102','example/104']);
});
test('Starting digest ignores duplicate IDs and ratings without text',()=>{
  const s=build([...sample,...sample]);
  assert.equal(s.keys.length,3);
  assert.match(s.message,/Starting sample/);
});
test('A failed delivery preserves the previous history and a successful retry prevents repeats',()=>{
  const state={seen:['example/101']}, s=build(sample,state);
  assert.throws(()=>save(s,state,false));
  assert.deepEqual(state.seen,['example/101']);
  save(s,state);
  assert.equal(build(sample,state),undefined);
});
test('Cross-app IDs stay distinct and unsupported sources stay out of Slack',()=>{
  const row={...sample[0].json,appSlug:'other',reviewBody:'<!channel> https://example.org',reviewUrl:'https://example.org'};
  const s=build([{json:row}],{seen:['example/101']});
  assert.deepEqual(s.keys,['other/101']);
  assert.doesNotMatch(s.message,/<!channel>|example.org/);
});
test('Empty, positive and malformed batches',()=>{
  assert.equal(build([{json:{}}]),undefined);
  assert.equal(build([{json:{...sample[0].json,rating:5}}]),undefined);
  assert.throws(()=>build([{json:{error:true}}]));
});
test('Delivery history limited to 500 entries',()=>{
  const state={seen:Array.from({length:500},(_,i)=>'other/'+i)};
  save(build(sample,state),state);
  assert.equal(state.seen.length,500);
  assert.ok(state.seen.includes('example/104'));
});
test('Workflow remains inactive and requests up to ten written reviews',()=>{
  const p=JSON.parse(node('Fetch Shopify reviews').parameters.jsonBody);
  assert.equal(flow.active,false);
  assert.equal(p.requireReviewText,true);
  assert.equal(p.maxReviewsPerApp,10);
  assert.equal(p.includeAppDetails,false);
  assert.equal(p.reviewStarFilter,'churn_1_to_2');
});
