(() => {
  const page=document.currentScript.dataset.page
  const seen=new Set()
  const tag=new URL(location.href).searchParams.get('utm_source')?.toLowerCase()
  const host=document.referrer ? new URL(document.referrer).hostname : ''
  const source=location.hash==='#qa'?'qa':
    tag==='producthunt'||(!tag && (host==='producthunt.com'||host.endsWith('.producthunt.com')))?'producthunt':
    tag==='devto'||host==='dev.to'?'devto':
    host==='github.com'||host==='ralf9090.github.io'||tag==='github'?'github':
    /^www\.google\.(com|de|com\.tr|co\.uk)$/.test(host)?'google':
    host||tag?'other':'direct'
  function count(event){
    if(seen.has(event))return
    seen.add(event)
    const params=new URLSearchParams({p:page,s:source,e:event})
    fetch('https://kiosklabs-ads-finder.quicktubeapi.workers.dev/api/guide?'+params,
      {method:'POST',credentials:'omit',keepalive:true,referrerPolicy:'no-referrer'}).catch(()=>{})
  }
  if(document.prerendering)document.addEventListener('prerenderingchange',()=>count('view'),{once:true})
  else count('view')
  function click(e){
    if(e.type==='auxclick' && e.button!==1)return
    const link=e.target.closest('a[href]')
    if(!link)return
    const {hostname,pathname}=new URL(link.href)
    if((['raw.githubusercontent.com','github.com'].includes(hostname)||hostname===location.hostname&&link.hasAttribute('download'))&&/\.(json|csv)$/.test(pathname))count('download')
    const product={'google-ads-transparency-scraper':'ads','shopify-app-store-scraper':'shopify','tiktok-creative-center-scraper':'tiktok'}[pathname.split('/')[2]]
    if(hostname==='apify.com'&&pathname.startsWith('/kiosklabs/')&&product){
      count('apify')
      if(page==='home')count(product)
      if(pathname.includes('/examples/'))count('example')
      if(pathname.endsWith('/input'))count('input')
    }
    if(hostname==='console.apify.com'&&pathname.startsWith('/actors/tsdhsrhZaEXwJh6uQ')){
      count('apify')
      count('input')
    }
  }
  document.addEventListener('click',click)
  document.addEventListener('auxclick',click)
})()
