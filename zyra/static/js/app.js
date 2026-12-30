(async()=>{
const $=(s,e=document)=>e.querySelector(s),main=$('#main'),page=document.body.dataset.page,params=new URLSearchParams(location.search);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const web=u=>/^https:\/\//i.test(u||'');
const rs=n=>'Rs '+Number(n||0).toLocaleString('en-PK');
const img=(src,alt,eager)=>src?`<img src="${esc(src)}" alt="${esc(alt)}" ${eager?'':'loading="lazy"'} decoding="async">`:'<span class="noimg">ZYRA</span>';
const ext=(u,t,c='')=>web(u)?`<a class="${c}" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`:'';
let data;
try{const r=await fetch('/data/store.json');if(!r.ok)throw 0;data=await r.json()}catch{main.innerHTML='<p class="wrap">The store could not load. Please refresh the page.</p>';return}
const {site,cats,products}=data;
const wa=t=>`https://wa.me/${String(site.whatsapp).replace(/\D/g,'')}${t?'?text='+encodeURIComponent(t):''}`;
const daraz=c=>ext(site.daraz,'ZYNII COLLECTION on Daraz',c);
const catLinks=cats.map(c=>`<a href="/shop/?cat=${esc(c.slug)}">${esc(c.name)}</a>`).join('');
const pageLinks='<a href="/about/">About</a><a href="/contact/">Contact</a><a href="/delivery/">Delivery &amp; Returns</a>';
const searchForm='<form class="search" action="/shop/" role="search"><input name="q" type="search" placeholder="Search products" aria-label="Search products"><button>Search</button></form>';
$('#header').outerHTML=`<div class="top"><a href="${wa()}" target="_blank" rel="noopener">WhatsApp ${esc(site.phone)}</a><span>${esc(site.support)}</span><a class="topbtn" href="/contact/">Contact</a></div>
<header class="nav"><a class="brand" href="/"><img src="/logo-mark.png" alt="" width="48" height="48"><span>ZYRA</span></a><nav aria-label="Categories"><a href="/shop/">Shop</a>${catLinks}</nav>${searchForm}<button class="menubtn" aria-haspopup="dialog">Menu</button></header>
<dialog class="menu" aria-label="Menu"><button class="close">Close</button>${searchForm}<a href="/">Home</a><a href="/shop/">Shop</a>${catLinks}${pageLinks}${daraz('btn')}</dialog>`;
const menu=$('.menu');$('.menubtn').onclick=()=>menu.showModal();$('.close',menu).onclick=()=>menu.close();menu.onclick=e=>{if(e.target===menu)menu.close()};
const socials=[['instagram','Instagram'],['facebook','Facebook'],['tiktok','TikTok'],['youtube','YouTube']].map(([k,n])=>ext(site[k],n)).join('');
$('#footer').outerHTML=`<footer><div class="wrap cols"><div><img src="/logo.png" alt="ZYRA: Luxury, Beauty, Lifestyle" width="180" height="180" loading="lazy" class="flogo"></div><div><h2>Categories</h2>${catLinks}</div><div><h2>Information</h2>${pageLinks}</div><div><h2>Contact</h2><a href="${wa()}" target="_blank" rel="noopener">${esc(site.phone)}</a>${daraz()}${socials}</div></div></footer>`;
const card=p=>`<a class="card" href="/product/?p=${encodeURIComponent(p.slug)}"><span class="ph">${img(p.image,p.name)}</span><span class="cname">${esc(p.name)}</span><span>${p.from?'From ':''}${rs(p.price)} ${p.old?`<s>${rs(p.old)}</s>`:''}</span>${p.stock?'':'<em>Out of stock</em>'}</a>`;
const newest=(a,b)=>b.added.localeCompare(a.added);
const paras=t=>String(t||'').split(/\n+/).map(x=>`<p>${esc(x)}</p>`).join('');
const section=(title,body)=>`<section class="wrap"><h2>${title}</h2>${body}</section>`;
const how=section('How to order','<ol><li>Choose a product, then its colour, size and quantity.</li><li>Press Order on WhatsApp.</li><li>Send the prepared message. We reply to confirm your order and delivery.</li></ol>');
if(page==='home'){
  const grid=(t,l)=>l.length?section(t,`<div class="grid">${l.slice(0,8).map(card).join('')}</div>`):'';
  main.innerHTML=`<div class="hero"><div><h1>${esc(site.hero_title)}</h1><p>${esc(site.hero_text)}</p><a class="btn gold" href="/shop/">Shop the collection</a></div>${img(site.hero_image||'/logo.png','ZYRA',true)}</div>`
  +section('Shop by category',`<div class="grid">${cats.map(c=>`<a class="card" href="/shop/?cat=${esc(c.slug)}"><span class="ph">${img(c.image||products.find(p=>p.cat===c.slug)?.image,c.name)}</span><span class="cname">${esc(c.name)}</span></a>`).join('')}</div>`)
  +grid('New arrivals',products.filter(p=>p.isNew).sort(newest))+grid('Featured collection',products.filter(p=>p.featured))
  +section('Why ZYRA','<div class="cols"><p>Order directly with us on WhatsApp, with your colour and size written clearly.</p><p>Our support line is available for service and delivery questions.</p><p>Prefer a marketplace? Visit ZYNII COLLECTION on Daraz.</p></div>')+how;
}
if(page==='shop'){
  const state={q:params.get('q')||'',cat:params.get('cat')||'',sort:'featured',n:24};
  main.innerHTML=`<section class="wrap"><h1>Shop</h1><div class="tools"><input id="q" type="search" aria-label="Live search" placeholder="Type 3 or more letters" value="${esc(state.q)}"><select id="sort" aria-label="Sort by"><option value="featured">Featured</option><option value="new">Newest</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select><button id="clear" class="btn line">Clear all</button></div><div id="chips" role="group" aria-label="Category"></div><p id="count" role="status"></p><div id="list" class="grid"></div><button id="more" class="btn line">Load More</button></section>`;
  const draw=()=>{
    const t=state.q.trim().toLowerCase(),found=products.filter(p=>t.length<3||p.q.includes(t));
    const list=found.filter(p=>!state.cat||p.cat===state.cat).sort({featured:(a,b)=>b.featured-a.featured||newest(a,b),new:newest,low:(a,b)=>a.price-b.price,high:(a,b)=>b.price-a.price}[state.sort]);
    $('#chips').innerHTML=[{slug:'',name:'All'},...cats].map(c=>`<button data-cat="${esc(c.slug)}" aria-pressed="${state.cat===c.slug}">${esc(c.name)} (${c.slug?found.filter(p=>p.cat===c.slug).length:found.length})</button>`).join('');
    $('#count').textContent=list.length?`${list.length} products`:'No results. Try a shorter word, choose All, or press Clear all.';
    $('#list').innerHTML=list.slice(0,state.n).map(card).join('');$('#more').hidden=list.length<=state.n;
  };
  $('#q').oninput=e=>{state.q=e.target.value;state.n=24;draw()};
  $('#sort').onchange=e=>{state.sort=e.target.value;state.n=24;draw()};
  $('#chips').onclick=e=>{const b=e.target.closest('button');if(!b)return;state.cat=b.dataset.cat;state.n=24;draw();$(`#chips [data-cat="${state.cat}"]`)?.focus()};
  $('#more').onclick=()=>{state.n+=24;draw()};
  $('#clear').onclick=()=>{Object.assign(state,{q:'',cat:'',sort:'featured',n:24});$('#q').value='';$('#sort').value='featured';history.replaceState(null,'','/shop/');draw()};
  draw();
}
if(page==='product'){
  const slug=params.get('p')||'';let p;
  try{if(!products.some(x=>x.slug===slug))throw 0;p=await(await fetch(`/data/p/${encodeURIComponent(slug)}.json`)).json()}catch{main.innerHTML=section('Product not available','<p>It may have been removed.</p><a class="btn" href="/shop/">Go to Shop</a>');return}
  document.title=p.name+' | ZYRA';
  let ci=0,si=0,shot=0;const has=p.colors.length;
  main.innerHTML=`<article class="wrap product"><div><div class="ph" id="big"></div><div id="thumbs"></div></div><div><h1>${esc(p.name)}</h1><p>${esc(p.short)}</p><p class="price" id="price" aria-live="polite"></p><p id="stock" role="status"></p><div id="colors" role="group" aria-label="Colour"></div><div id="sizes" role="group" aria-label="Size"></div><label>Quantity<input id="qty" type="number" min="1" max="99" value="1"></label><label>Note (optional)<textarea id="note" rows="2" maxlength="300"></textarea></label><a id="order" class="btn" target="_blank" rel="noopener">Order on WhatsApp</a>${ext(p.darazUrl,'Buy on Daraz','btn line')}<div>${paras(p.description)}</div></div></article>`;
  const color=()=>p.colors[ci],variant=()=>has?color().sizes[si]:p,qty=()=>Math.min(99,Math.max(1,parseInt($('#qty').value)||1));
  const unit=v=>v.sale_price>0&&v.sale_price<v.price?v.sale_price:v.price||0;
  const choices=(id,label,list,sel)=>{$(id).innerHTML=list.some(Boolean)?`<span>${label}</span>`+list.map((n,i)=>`<button data-i="${i}" aria-pressed="${i===sel}">${esc(n||'Standard')}</button>`).join(''):''};
  const link=()=>{const v=variant(),u=unit(v);$('#order').href=wa(['Assalam o Alaikum, I want to order:','Brand: ZYRA','Product: '+p.name,v.sku&&'SKU: '+v.sku,has&&color().name&&'Colour: '+color().name,has&&v.size&&'Size: '+v.size,'Quantity: '+qty(),'Unit price: '+rs(u),'Total: '+rs(u*qty()),$('#note').value.trim()&&'Note: '+$('#note').value.trim(),'Link: '+location.origin+'/product/?p='+encodeURIComponent(slug)].filter(Boolean).join('\n'))};
  const draw=()=>{
    const v=variant(),imgs=[...new Set([...(has&&color().images?.length?color().images:[p.image]),...(p.gallery||[])])].filter(Boolean);
    $('#big').innerHTML=img(imgs[shot],p.name,true);
    $('#thumbs').innerHTML=imgs.length>1?imgs.map((s,i)=>`<button data-i="${i}" aria-label="Image ${i+1}" aria-pressed="${i===shot}">${img(s,'')}</button>`).join(''):'';
    $('#price').innerHTML=rs(unit(v))+(unit(v)<v.price?` <s>${rs(v.price)}</s>`:'');
    const ok=v.in_stock!==false;$('#stock').textContent=(ok?'In stock':'Out of stock')+(v.sku?', SKU '+v.sku:'');$('#order').hidden=!ok;
    if(has){choices('#colors','Colour',p.colors.map(c=>c.name),ci);choices('#sizes','Size',color().sizes.map(s=>s.size),si)}
    link();
  };
  const pick=(id,set)=>$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;set(+b.dataset.i);draw();$(`${id} [data-i="${b.dataset.i}"]`)?.focus()};
  pick('#colors',i=>{ci=i;si=0;shot=0});pick('#sizes',i=>si=i);pick('#thumbs',i=>shot=i);
  $('#qty').oninput=$('#note').oninput=link;$('#qty').onchange=()=>{$('#qty').value=qty();link()};draw();
}
if(page==='about')main.innerHTML=section('About ZYRA',paras(site.about));
if(page==='contact')main.innerHTML=section('Contact',`<p>${esc(site.support)}</p><p>${esc(site.phone)}</p><a class="btn" href="${wa('Assalam o Alaikum, I have a question.')}" target="_blank" rel="noopener">Message us on WhatsApp</a>${daraz('btn line')}`);
if(page==='delivery')main.innerHTML=section('Delivery',paras(site.delivery))+section('Returns',paras(site.returns))+how;
if(page==='404')main.innerHTML=section('This page is not here','<p>The link may be old or mistyped. You can find our products in the shop.</p><a class="btn" href="/shop/">Go to Shop</a>');
})();
