const assert=require('node:assert/strict');
const test=require('node:test');
const asItems=rows=>rows.map((json,item)=>({json,pairedItem:{item}}));
const target={domain:'alpha.example',region:'US',enabled:true};
test('Google-only workflow never schedules a TikTok request',()=>{
 const google=require('../workflows/agency-google-only.n8n.json');
 const p=name=>google.nodes.find(n=>n.name===name).parameters;
 const run=name=>new Function('$input','$','$getWorkflowStaticData',p(name).jsCode);
 const jobs=run('Plan requests')({all:()=>asItems([target,target,{...target,region:'DE'}])});
 assert.deepEqual(jobs.map(j=>j.json.platform),['Google','Google']);
 assert.equal(p('Fetch ad samples').url,'https://api.apify.com/v2/acts/tsdhsrhZaEXwJh6uQ/run-sync-get-dataset-items?memory=512');
 assert.equal(google.active,false);
 const r=run('Compare campaigns')({all:()=>run('Fictional samples')()},()=>({isExecuted:true}))[0].json;
 assert.doesNotMatch(r.report,/tiktok/i);
 assert.equal(r.freshGoogle,1);
});
