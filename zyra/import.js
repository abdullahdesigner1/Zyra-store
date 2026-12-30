// Use: node import.js products.csv images   (add --overwrite to replace existing products)
const fs=require('fs'),path=require('path');
const [csv,imgDir='images']=process.argv.slice(2).filter(a=>a!=='--overwrite'),over=process.argv.includes('--overwrite');
if(!csv){console.log('Use: node import.js products.csv images');process.exit(1)}
function parse(t){const rows=[[]];let f='',q=false;t=t.replace(/^\uFEFF/,'');for(let i=0;i<t.length;i++){const c=t[i];if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){rows.at(-1).push(f);f=''}else if(c==='\n'){rows.at(-1).push(f);f='';rows.push([])}else if(c!=='\r')f+=c}rows.at(-1).push(f);return rows.filter(r=>r.some(x=>x.trim()))}
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const [head,...rows]=parse(fs.readFileSync(csv,'utf8')),items=new Map(),errors=[];
fs.mkdirSync('static/uploads',{recursive:true});fs.mkdirSync('content/products',{recursive:true});
const yes=(v,d)=>v?/^(yes|true|1)$/i.test(v):d;
rows.forEach((r,n)=>{
  const o=Object.fromEntries(head.map((h,i)=>[h.trim(),(r[i]||'').trim()])),line=n+2,id=slug(o.name||'');
  if(!id||!o.category||!(Number(o.price)>0))return errors.push(`Line ${line}: name, category and price are required`);
  const images=(o.images||'').split('|').map(x=>x.trim()).filter(Boolean).flatMap(x=>{const src=path.join(imgDir,x);if(!fs.existsSync(src)){errors.push(`Line ${line}: image not found: ${x}`);return[]}const name=id+'-'+slug(path.parse(x).name)+path.extname(x).toLowerCase();fs.copyFileSync(src,path.join('static/uploads',name));return['/uploads/'+name]});
  const cat=slug(o.category),cf=`content/categories/${cat}.json`;fs.mkdirSync('content/categories',{recursive:true});
  if(!fs.existsSync(cf))fs.writeFileSync(cf,JSON.stringify({name:o.category,order:10},null,2));
  if(!items.has(id))items.set(id,{name:o.name,category:cat,short:o.short||'',description:o.description||'',image:images[0]||'',gallery:[],tags:(o.tags||'').split('|').filter(Boolean),featured:yes(o.featured,false),new:yes(o.new,true),visible:yes(o.visible,true),darazUrl:o.darazUrl||'',added:new Date().toISOString(),colors:[]});
  const p=items.get(id),v={size:o.size||'',price:Number(o.price),sku:o.sku||'',in_stock:yes(o.stock,true)};
  if(Number(o.sale_price)>0)v.sale_price=Number(o.sale_price);
  let c=p.colors.find(c=>c.name===(o.color||''));if(!c)p.colors.push(c={name:o.color||'',images:[],sizes:[]});
  c.images=[...new Set([...c.images,...images])];c.sizes.push(v);
});
let made=0,skipped=0;
for(const [id,p] of items){const f=`content/products/${id}.json`;if(fs.existsSync(f)&&!over){skipped++;continue}fs.writeFileSync(f,JSON.stringify(p,null,2));made++}
console.log(`Created ${made}, skipped (already exist) ${skipped}`);errors.forEach(e=>console.log(e));
