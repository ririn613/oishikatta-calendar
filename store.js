// 保存先: 使っている端末のブラウザの中（IndexedDB）。外には送らない。
window.makeStore=async onRows=>{
 const wait=r=>new Promise((ok,ng)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error)});
 const db=await new Promise((ok,ng)=>{const r=indexedDB.open('oishikatta-calendar',1);r.onupgradeneeded=()=>{r.result.createObjectStore('foods');r.result.createObjectStore('photos')};r.onsuccess=()=>ok(r.result);r.onerror=()=>ng(r.error)});
 // 書き込みは、端末に保存し終わるまで待つ
 const write=(names,f)=>new Promise((ok,ng)=>{const t=db.transaction(names,'readwrite');t.oncomplete=()=>ok();t.onerror=t.onabort=()=>ng(t.error);f(t)});
 const all=async()=>{const s=db.transaction('foods').objectStore('foods'),[k,v]=await Promise.all([wait(s.getAllKeys()),wait(s.getAll())]);return k.map((x,i)=>[x,v[i]])};
 const photo=id=>wait(db.transaction('photos').objectStore('photos').get(id));
 const id=()=>Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10);
 let ch=null;try{ch=new BroadcastChannel('oishikatta-calendar');ch.onmessage=async()=>onRows(await all(),true)}catch{}
 const tell=async()=>{onRows(await all(),true);ch?.postMessage(1)};
 const b64=b=>new Promise((ok,ng)=>{const r=new FileReader;r.onload=()=>ok(r.result.split(',')[1]);r.onerror=ng;r.readAsDataURL(b)});
 await tell();
 return{
  async put(i,v){await write(['foods'],t=>t.objectStore('foods').put(v,i||id()));navigator.storage?.persist?.().catch(()=>{});await tell()},
  async del(i){await write(['foods'],t=>t.objectStore('foods').delete(i));await tell()},
  async addPhoto(b){const i=id(),a=await b.arrayBuffer();await write(['photos'],t=>t.objectStore('photos').put(a,i));return i},
  delPhoto:i=>write(['photos'],t=>t.objectStore('photos').delete(i)),
  async url(i){const a=await photo(i);return a?URL.createObjectURL(new Blob([a],{type:'image/jpeg'})):''},
  async exportAll(){
   const foods=await all(),parts=['{"app":"oishikatta-calendar","v":1,"foods":'+JSON.stringify(foods)+',"photos":{'];let first=true;
   for(const p of new Set(foods.flatMap(([,v])=>(v.pics||[]).flatMap(p=>[p.f,p.t])))){const a=await photo(p);if(!a)continue;parts.push((first?'':',')+JSON.stringify(p)+':"'+await b64(new Blob([a]))+'"');first=false}
   return new Blob([...parts,'}}'],{type:'application/json'});
  },
  // 同じ記録は上書き、それ以外は今の記録に足す
  async importAll(file,check){
   const d=JSON.parse(await file.text());if(d?.app!=='oishikatta-calendar'||!Array.isArray(d.foods))throw Error('format');
   const l=d.foods.map(([i,v])=>check(String(i),v)).filter(Boolean),ph=d.photos||{},bin=[];
   for(const r of l)for(const p of r.pics)for(const i of[p.f,p.t])if(Object.hasOwn(ph,i))bin.push([i,Uint8Array.from(atob(ph[i]),c=>c.charCodeAt(0)).buffer]);
   await write(['foods','photos'],t=>{for(const[i,a]of bin)t.objectStore('photos').put(a,i);for(const{id,...v}of l)t.objectStore('foods').put(v,id)});
   await tell();return l.length;
  }};
};
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
