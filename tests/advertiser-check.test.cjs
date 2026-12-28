const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync(__dirname + '/../docs/google-ads-advertiser-check.html', 'utf8');
const elements = {};
function node() {
  return {append(){}, replaceChildren(){}, setAttribute(){}};
}
for (const [, id] of html.matchAll(/ id="([^"]+)"/g)) {
  assert(!elements[id]);
  elements[id] = node();
}
elements.domain.value = 'hubspot.com';
elements.actorLink.href = html.match(/id="actorLink"[^>]*href="([^"]+)"/)[1].replaceAll('&amp;', '&');
let copied;
const navigator = {clipboard:{writeText:async v=>{copied=v;}}};
vm.runInNewContext(html.split('<script>')[1].split('</script>')[0], {
  document:{getElementById:id=>elements[id],createElement:node},
  URL, URLSearchParams, navigator, location:{search:'?utm_source=devto'}
});
(async()=>{
  assert.match(elements.summary.textContent,/20 unique ads.*3 advertiser IDs/);
  const link=new URL(elements.actorLink.href);
  assert.equal(link.origin,'https://console.apify.com');
  assert.equal(link.pathname,'/actors/tsdhsrhZaEXwJh6uQ');
  assert.equal(link.searchParams.get('utm_content'),'devto');
  for(const value of ['a.com,b.net','bad','https://bad.example/a','a..com','<b>.com']){
    elements.domain.value=value;
    elements.domain.oninput();
    assert.equal(elements.copy.disabled,true);
    assert.equal(elements.config.textContent,'');
  }
  elements.domain.value=' Example.COM ';
  elements.domain.oninput();
  await elements.copy.onclick();
  const cfg=JSON.parse(copied);
  assert.deepEqual(cfg.domains,['example.com']);
  assert.equal(cfg.maxAdsPerTarget,20);
  assert.equal(cfg.analyzeLandingPage,false);
  assert(!elements.actorLink.href.includes('example.com'));
  navigator.clipboard=null;
  await elements.copy.onclick();
  assert(elements.manual.open);
  const upload=async rows=>elements.file.onchange({target:{files:[{size:100,text:async()=>JSON.stringify(rows)}]}});
  await upload([{advertiserId:'AR1',creativeId:'CR1'}]);
  assert.match(elements.summary.textContent,/1 unique ads/);
  await upload([]);
  assert.match(elements.summary.textContent,/Choose a JSON/);
  elements.reset.onclick();
  assert.match(elements.summary.textContent,/20 unique ads/);
  console.log('PASS');
})().catch(error=>{console.error(error);process.exitCode=1;});
