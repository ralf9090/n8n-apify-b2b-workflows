const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const flow = require('../workflows/tiktok-weekly-comparison.n8n.json');
const node = name => flow.nodes.find(n => n.name === name);
const code = new Function('$input','$',node('Compare observations').parameters.jsCode);
const items = rows => rows.map(json=>({json}));
const compare = (ads, history=[]) => code({all:()=>items(ads)},()=>({isExecuted:false,all:()=>items(history)})).map(i=>i.json);
const ad = {adId:'7700000000000000001',country:'US',periodDays:7,rankedBy:'ctr',ctr:0};
const prior = {...compare([ad])[0],weekUTC:'2020-01-06',ctr:0.06};
test('Long IDs stay distinct and the sheet header matches every field',()=>{
  const rows=compare([ad,ad,{...ad,adId:'7700000000000000002'}]);
  assert.equal(rows.length,2);
  assert.equal(rows[0].creativeKey,'US/7/ctr/ad-7700000000000000001');
  assert.equal(Object.keys(rows[0]).join(','),fs.readFileSync(__dirname+'/../n8n-creator-submissions/tiktok/Weekly.csv','utf8').trim());
});
test('Latest earlier comparable week wins and zero is valid',()=>{
  const [row]=compare([ad],[prior,{...prior,weekUTC:'2019-12-30',ctr:1},compare([ad])[0]]);
  assert.equal(row.change,-0.06);
  assert.equal(new Date(row.weekUTC).getUTCDay(),1);
  for(const patch of [{country:'DE'},{periodDays:30},{rankedBy:'likes'}])
    assert.equal(compare([{...ad,...patch}],[prior])[0].observation,'first seen');
});
test('Missing details, unsafe captions and invalid batches',()=>{
  const [row]=compare([{...ad,ctr:null,adTitle:'=1',detailStatus:'unavailable',advertiserDomain:'example.org'}],[prior]);
  assert.equal(row.change,'');
  assert.equal(row.brand,'');
  assert.equal(row.caption,"'=1");
  assert.equal(row.review,'Check detail response');
  for(const rows of [[],[{}],[{...ad,adId:123}]]) assert.throws(()=>compare(rows));
});
test('Offline example compares fictional data without reading history',()=>{
  const data=new Function(node('Sample two weeks').parameters.jsCode)();
  assert.deepEqual(code({all:()=>data},()=>({isExecuted:true})).map(i=>i.json.change),[0.03,'']);
});
test('One sample per run, repeat observations and raw upserts',()=>{
  const fetch=node('Sample Top Ads'),write=node('Write weekly report').parameters;
  assert.equal(fetch.executeOnce,true);
  assert.equal(JSON.parse(fetch.parameters.jsonBody).onlyNewAds,false);
  assert.equal(write.operation,'appendOrUpdate');
  assert.deepEqual(write.columns.matchingColumns,['rowKey']);
  assert.equal(write.options.cellFormat,'RAW');
  assert.ok(!flow.active);
});
