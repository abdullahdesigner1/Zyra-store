const fs=require('fs'),path=require('path');
const read=d=>fs.existsSync(d)?fs.readdirSync(d).filter(f=>f.endsWith('.json')).map(f=>{try{return{...JSON.parse(fs.readFileSync(path.join(d,f))),slug:f.slice(0,-5)}}catch(e){console.error('Broken file: '+d+'/'+f);process.exit(1)}}):[];
fs.rmSync('dist',{recursive:true,force:true});fs.cpSync('static','dist',{recursive:true});fs.mkdirSync('dist/data/p',{recursive:true});
const site=JSON.parse(fs.readFileSync('content/settings/site.json'));
const cats=read('content/categories').sort((a,b)=>(a.order??10)-(b.order??10));
const catName=Object.fromEntries(cats.map(c=>[c.slug,c.name]));
const index=[];
for(const p of read('content/products')){
  if(p.visible===false)continue;
  const colors=(p.colors||[]).filter(c=>c.sizes?.length);
  const vs=colors.length?colors.flatMap(c=>c.sizes):[p];
  const eff=v=>v.sale_price>0&&v.sale_price<v.price?v.sale_price:v.price||0;
  const best=[...vs].sort((a,b)=>(a.in_stock===false)-(b.in_stock===false)||eff(a)-eff(b))[0];
  const image=p.image||colors[0]?.images?.[0]||p.gallery?.[0]||'';
  index.push({slug:p.slug,name:p.name,cat:p.category,image,price:eff(best),old:eff(best)<best.price?best.price:0,from:new Set(vs.map(eff)).size>1,stock:vs.some(v=>v.in_stock!==false),featured:!!p.featured,isNew:!!p.new,added:p.added||'',
    q:[p.name,catName[p.category],...(p.tags||[]),p.sku,...colors.map(c=>c.name),...vs.flatMap(v=>[v.sku,v.size])].filter(Boolean).join(' | ').toLowerCase()});
  fs.writeFileSync(`dist/data/p/${p.slug}.json`,JSON.stringify({...p,image,colors}));
}
fs.writeFileSync('dist/data/store.json',JSON.stringify({site,cats,products:index}));
const cfg='dist/admin/config.yml';
fs.writeFileSync(cfg,fs.readFileSync(cfg,'utf8').replace('__REPO__',process.env.GITHUB_REPO||'owner/zyra-store'));
const pages={'':['home','Luxury, Beauty, Lifestyle'],shop:['shop','Shop'],product:['product','Product'],about:['about','About'],contact:['contact','Contact'],delivery:['delivery','Delivery & Returns'],'404':['404','Page not found']};
for(const [dir,[page,title]] of Object.entries(pages)){
  const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} | ZYRA</title><meta name="description" content="ZYRA: luxury, beauty and lifestyle products. Order on WhatsApp."><link rel="icon" href="/logo-mark.png"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Jost:wght@400;500&display=swap" rel="stylesheet"><link rel="stylesheet" href="/css/style.css"></head><body data-page="${page}"><a class="skip" href="#main">Skip to content</a><div id="header"></div><main id="main" tabindex="-1"><p class="wrap">Loading…</p></main><div id="footer"></div><noscript><p>Please turn on JavaScript, or message us on WhatsApp: ${site.phone}</p></noscript><script src="/js/app.js"></script></body></html>`;
  const file=page==='404'?'dist/404.html':path.join('dist',dir,'index.html');
  fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
}
console.log(`Built ${index.length} products`);
