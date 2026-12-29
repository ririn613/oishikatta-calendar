// 画面の動き。記録と写真の保存先は store.js（window.makeStore）にまとめてある。
{
const $=i=>document.getElementById(i);
const G=['和食','寿司・海鮮','麺類','肉料理','洋食','中華','カレー','スイーツ・パン','その他'];
const COL=['#4d7a2a','#2563c9','#a86400','#a3283c','#7c4ddb','#b3400e','#8a6a00','#c93683','#6e5f5a'];
const c=g=>`style="--c:${COL[G.indexOf(g)]||COL[8]}"`;
const STAR=['','おいしい','かなりおいしい','最高'];
// 自動で押されるスタンプ [文字（|で改行）, 色, 付く条件の説明, 条件]。上にあるものほど優先し、1件に3つまで
const HAS=(r,x)=>x.test((r.name+' '+r.memo).normalize('NFKC')),HOME=/^(家|自宅|うち|おうち|実家|自炊)$/;
const STAMP=[
 ['最高！','gold','★★★',r=>r.star===3],
 ['また|食べたい！','red','★★',r=>r.star===2],
 ['うまい！','blue','★',r=>r.star===1],
 ['リピ|確定','red','同じお店の同じ料理を2回以上（★★以上）',r=>r.star>1&&tally.get(dish(r))>1],
 ['常連','gold','同じお店で3回以上',r=>!!r.shop&&!HOME.test(r.shop)&&tally.get('s'+r.shop)>2],
 ['ごほうび','gold','5,000円以上',r=>r.price>=5000],
 ['コスパ|最強','green','700円以下で★★以上',r=>r.price>0&&r.price<=700&&r.star>1],
 ['辛うま','red','料理名かメモに「激辛」「旨辛」「ピリ辛」など',r=>HAS(r,/激辛|大辛|旨辛|うま辛|ピリ辛|辛うま|スパイシー/)],
 ['腹|いっぱい','blue','料理名かメモに「大盛り」「特盛」「食べ放題」など',r=>HAS(r,/大盛|特盛|メガ盛|デカ盛|食べ放題|満腹/)],
 ['レア！','gold','料理名かメモに「限定」',r=>HAS(r,/限定/)],
 ['おうち|ごはん','green','お店が「家」か、「手作り」「自炊」の記録',r=>HOME.test(r.shop)||HAS(r,/手作り|手づくり|自炊/)],
 ['飯テロ','red','写真が3枚以上',r=>r.pics.length>2],
 ['しみる〜','green','和食で★★以上',r=>r.star>1&&r.genre==='和食'],
 ['海に|感謝','blue','寿司・海鮮で★★以上',r=>r.star>1&&r.genre==='寿司・海鮮'],
 ['麺が|優勝','gold','麺類で★★以上',r=>r.star>1&&r.genre==='麺類'],
 ['肉しか|勝たん','red','肉料理で★★以上',r=>r.star>1&&r.genre==='肉料理'],
 ['ごちそう','gold','洋食で★★以上',r=>r.star>1&&r.genre==='洋食'],
 ['白飯が|進む','red','中華で★★以上',r=>r.star>1&&r.genre==='中華'],
 ['カレーは|正義','gold','カレーで★★以上',r=>r.star>1&&r.genre==='カレー'],
 ['別腹','red','スイーツ・パンで★★以上',r=>r.star>1&&r.genre==='スイーツ・パン'],
];
let tally=new Map;const dish=r=>'d'+r.shop+'/'+r.name;
const count=l=>{tally=new Map;for(const r of l)for(const k of['s'+r.shop,dish(r)])tally.set(k,(tally.get(k)||0)+1)};
// 共有で受け取った記録は、送った側で付いていたスタンプ（番号）をそのまま使う
const stamps=r=>(r.st||STAMP.flatMap((s,i)=>s[3](r)?[i]:[])).slice(0,3);
const mark=i=>`<mark class="${STAMP[i][1]}">${STAMP[i][0].replace('|','')}</mark>`,marks=r=>stamps(r).map(mark).join('');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pad=n=>String(n).padStart(2,'0'),key=(y,m,d)=>y+'-'+pad(m)+'-'+pad(d);
const today=()=>{const d=new Date;return key(d.getFullYear(),d.getMonth()+1,d.getDate())};
const okDate=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s);if(!m)return false;const d=new Date(+m[1],m[2]-1,+m[3]);return d.getMonth()===m[2]-1&&d.getDate()===+m[3]};
const num=s=>{const t=String(s??'').normalize('NFKC').replace(/[,\s円¥]/g,'');return t===''?0:/^\d{1,8}$/.test(t)?+t:NaN};
const okId=p=>/^[\w.~:@+-]+$/.test(p);
// 保存されている値は、形を整えてから使う
const clean=(id,v)=>({id,date:String(v.date),name:String(v.name||''),shop:String(v.shop||''),area:String(v.area||''),genre:G.includes(v.genre)?v.genre:'その他',star:Math.min(3,Math.max(1,v.star|0)),again:Math.min(3,v.star|0)>=2,price:num(v.price)||0,memo:String(v.memo||''),at:Number(v.at)||0,
 pics:(Array.isArray(v.pics)?v.pics:[]).map(p=>({f:String(p?.f),t:String(p?.t)})).filter(p=>okId(p.f)&&okId(p.t))});
let S=null,rows=[],sel=today(),Y=+sel.slice(0,4),M=+sel.slice(5,7),edit=null,genre=G[0],star=2,fp=[],busy=false,gone=null,tt=0,open=null,ord='new',flt='';
const note=t=>{$('note').hidden=!t;$('noteT').textContent=t||''};
const fail=t=>{$('err').textContent=t||'';$('err').hidden=!t};
const stars=n=>`<span class="st" role="img" aria-label="${STAR[n]}">${'★'.repeat(n)}</span>`;
const jp=d=>{const p=d.split('-').map(Number);return`${p[1]}月${p[2]}日（${'日月火水木金土'[new Date(p[0],p[1]-1,p[2]).getDay()]}）`};
// 画像は後から読み込む
const urls=new Map,url=id=>{if(!urls.has(id))urls.set(id,Promise.resolve(S.url(id)).catch(()=>''));return urls.get(id)};
const img=id=>`<img alt="" loading="lazy" data-src="${esc(id)}">`;
const hydrate=()=>{if(S)for(const i of document.querySelectorAll('img[data-src]:not([src])'))url(i.dataset.src).then(u=>{if(u)i.src=u})};
const drop=ps=>{for(const p of ps||[])for(const id of[p.f,p.t]){urls.delete(id);Promise.resolve(S.delPhoto(id)).catch(()=>{})}};
async function shrink(file,max){
 const u=URL.createObjectURL(file),i=new Image;try{i.src=u;await i.decode()}finally{URL.revokeObjectURL(u)}
 const k=Math.min(1,max/Math.max(i.naturalWidth,i.naturalHeight)),v=document.createElement('canvas');
 v.width=Math.max(1,i.naturalWidth*k);v.height=Math.max(1,i.naturalHeight*k);
 const g=v.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,v.width,v.height);g.drawImage(i,0,0,v.width,v.height);
 return new Promise((ok,ng)=>v.toBlob(b=>b?ok(b):ng(Error('blob')),'image/jpeg',.82));
}
const chip=(a,k,v,l=x=>x,cl)=>a.map(x=>`<button type="button" ${cl&&G.includes(x)?'class="dot" '+c(x):''} data-${k}="${x}" aria-pressed="${x==v}">${l(x)}</button>`).join('');
function formChips(){$('gen').innerHTML=chip(G,'g',genre,x=>x,1);$('star').innerHTML=chip([1,2,3],'s',star,n=>'★'.repeat(n)+' '+STAR[n])}
function formPics(){$('fp').innerHTML=fp.map((p,i)=>`<div>${p.blob?`<img alt="選んだ写真" src="${esc(p.url)}">`:img(p.t)}<button type="button" data-rm="${i}" aria-label="この写真を外す"><span>外す</span></button></div>`).join('');hydrate()}
function draw(){
 const h=location.hash,v=h==='#all'?'a':h==='#summary'?'s':'c',ym=Y+'-'+pad(M),mo=rows.filter(r=>r.date.startsWith(ym));
 $('vCal').hidden=v!=='c';$('vAll').hidden=v!=='a';$('vSum').hidden=v!=='s';
 for(const i of['prev','now','next'])$(i).hidden=v!=='c';
 for(const[i,k]of[['tc','c'],['ta','a'],['ts','s']])k===v?$(i).setAttribute('aria-current','page'):$(i).removeAttribute('aria-current');
 $('ttl').textContent=v==='c'?`${Y}年${M}月`:v==='a'?'おいしかったもの一覧':'まとめ';
 $('sum').textContent=v==='c'?`今月のおいしかったもの ${mo.length}品`.replace('今月',M+'月'):`これまで ${rows.length}品、また食べたいもの ${rows.filter(r=>r.again).length}品`;
 if(v==='c')drawCal(mo);if(v==='a')drawAll();if(v==='s')drawSum();hydrate();
}
function drawCal(mo){
 const len=new Date(Y,M,0).getDate(),td=today();let h='<div></div>'.repeat(new Date(Y,M-1,1).getDay());
 for(let d=1;d<=len;d++){const k=key(Y,M,d),a=mo.filter(r=>r.date===k).sort((a,b)=>!!b.pics.length-!!a.pics.length||b.star-a.star||a.at-b.at),r=a[0];
  h+=`<button data-d="${k}" class="${r?'has':''} ${k===sel?'sel':''} ${k===td?'td':''}" aria-pressed="${k===sel}" aria-label="${M}月${d}日 ${esc(a.map(r=>r.name).join('、'))}"><i>${d}</i>${r?r.pics.length?img(r.pics[0].t):`<span ${c(r.genre)}>${esc(r.name)}</span>`:''}${a.length>1?`<u>${a.length}品</u>`:''}</button>`}
 const fd=document.activeElement?.dataset?.d;$('cal').innerHTML=h;if(fd)$('cal').querySelector(`[data-d="${fd}"]`)?.focus();
 $('day').textContent=jp(sel);
 $('list').innerHTML=mo.filter(r=>r.date===sel).sort((a,b)=>a.at-b.at).map(r=>`<li><b>${esc(r.name)}</b> ${stars(r.star)}<div>${marks(r)}</div><small>${info(r)}</small>${r.memo?`<small>${esc(r.memo)}</small>`:''}${map(r)}<div class="ph">${r.pics.map(p=>`<button data-v="${esc(r.id)}" aria-label="写真を大きく見る">${img(p.t)}</button>`).join('')}</div><div class="bt"><button data-e="${esc(r.id)}">直す</button><button data-x="${esc(r.id)}">消す</button><button data-share="${esc(r.id)}">共有</button></div></li>`).join('');
}
const map=r=>r.area?`<a class="map" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&amp;query=${encodeURIComponent([r.shop,r.area].filter(Boolean).join(' '))}">地図で見る</a>`:'';
const info=r=>[r.genre,r.shop,r.area,r.price?r.price.toLocaleString('ja-JP')+'円':''].filter(Boolean).map(esc).join('・');
function drawAll(){
 $('ord').innerHTML=chip(['new','star'],'o',ord,x=>x==='new'?'新しい順':'おいしい順');
 $('flt').innerHTML=chip(['','again',...G.filter(g=>g===flt||rows.some(r=>r.genre===g))],'f',flt,x=>x===''?'すべて':x==='again'?'また食べたい':x,1);
 const n=s=>s.normalize('NFKC').toLowerCase(),w=n($('q').value).split(/\s+/).filter(Boolean);
 const l=rows.filter(r=>(!flt||(flt==='again'?r.again:r.genre===flt))&&w.every(x=>n([r.name,r.shop,r.area,r.memo,r.genre].join(' ')).includes(x))).sort((a,b)=>(ord==='star'?b.star-a.star:0)||b.date.localeCompare(a.date)||b.at-a.at);
 $('al').innerHTML=l.map(r=>`<button data-v="${esc(r.id)}"><div ${c(r.genre)}>${r.pics.length?img(r.pics[0].t):esc(r.genre)}</div><b>${esc(r.name)}</b>${stars(r.star)}<br>${marks(r)}<small>${esc(r.date.replaceAll('-','/'))}${r.shop?'<br>'+esc(r.shop):''}${r.area?'<br>'+esc(r.area):''}</small></button>`).join('')||`<p>${rows.length?'当てはまる記録はありません。':'まだ記録がありません。カレンダーで日付を選んで記録すると、ここに並びます。'}</p>`;
}
function drawSum(){
 const cnt=f=>{const m=new Map;for(const r of rows){const k=f(r);if(k)m.set(k,(m.get(k)||0)+1)}return[...m].sort((a,b)=>b[1]-a[1]).slice(0,10)};
 const bars=(l,s)=>l.map(([k,n])=>`<div class="bar"><span>${esc(k)}</span><div style="width:${n/l[0][1]*100}%;${s?`background:${COL[G.indexOf(k)]}`:''}"></div><b>${n}品</b></div>`).join('')||'<p>まだ記録がありません。</p>';
 $('byG').innerHTML=bars(cnt(r=>r.genre),1);$('byS').innerHTML=bars(cnt(r=>r.shop));$('byA').innerHTML=bars(cnt(r=>r.area));
 const got=rows.flatMap(stamps);$('stL').innerHTML=STAMP.map((s,i)=>{const n=got.filter(x=>x===i).length;return`<li class="${n?'':'no'}">${mark(i)}<b>${n?n+'個':'まだ'}</b><small>${s[2]}</small></li>`}).join('');
}
function setForm(r){
 for(const p of fp)if(p.blob)URL.revokeObjectURL(p.url);
 edit=r?r.id:null;fp=r?r.pics.map(p=>({...p})):[];genre=r?r.genre:genre;star=r?r.star:2;
 $('name').value=r?r.name:'';$('shop').value=r?r.shop:'';$('area').value=r?r.area:'';$('memo').value=r?r.memo:'';$('price').value=r?.price||'';$('date').value=r?r.date:sel;
 formState();fail('');formChips();formPics();
}
const formState=()=>{$('fT').textContent=edit?'記録を直す':'食べたものを記録';$('save').textContent=edit?'直した内容で保存する':'記録する';$('cancel').hidden=!edit;
 for(const[i,k]of[['shops','shop'],['areas','area']])$(i).innerHTML=[...new Set(rows.map(r=>r[k]).filter(Boolean))].map(s=>`<option value="${esc(s)}">`).join('')};
// 前に記録したお店を選んだら、場所も入れる
$('shop').onchange=()=>{const r=rows.find(r=>r.area&&r.shop===$('shop').value.trim());if(r&&!$('area').value)$('area').value=r.area};
function go(d){if(edit)setForm(null);sel=d;Y=+d.slice(0,4);M=+d.slice(5,7);$('date').value=d;draw()}
const move=n=>{const d=new Date(Y,M-1+n,1),y=d.getFullYear(),m=d.getMonth()+1,t=today();go(t.startsWith(y+'-'+pad(m))?t:key(y,m,1))};
const to=e=>e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
const startEdit=r=>{sel=r.date;Y=+sel.slice(0,4);M=+sel.slice(5,7);location.hash='calendar';setForm(r);draw();setTimeout(()=>to($('f')),80)};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('now').onclick=()=>go(today());
$('cal').onclick=e=>{const b=e.target.closest('[data-d]');if(b){go(b.dataset.d);if(innerWidth<=820)to($('day'))}};
$('gen').onclick=e=>{const b=e.target.closest('[data-g]');if(b){genre=b.dataset.g;formChips();$('gen').querySelector('[aria-pressed=true]').focus()}};
$('star').onclick=e=>{const b=e.target.closest('[data-s]');if(b){star=+b.dataset.s;formChips();$('star').querySelector('[aria-pressed=true]').focus()}};
$('pick').onclick=()=>$('file').click();
const addFiles=fs=>{for(const f of fs)if(f.type.startsWith('image/')||/\.(heic|heif)$/i.test(f.name))fp.push({blob:f,url:URL.createObjectURL(f)});formPics()};
$('file').onchange=e=>{addFiles([...e.target.files]);e.target.value=''};
addEventListener('paste',e=>{const f=[...e.clipboardData?.files||[]];if(f.length&&!$('vCal').hidden){e.preventDefault();addFiles(f)}});
$('fp').onclick=e=>{const b=e.target.closest('[data-rm]');if(b&&!busy){const[p]=fp.splice(+b.dataset.rm,1);if(p.blob)URL.revokeObjectURL(p.url);formPics()}};
$('cancel').onclick=()=>{setForm(null);draw()};
$('f').onsubmit=async e=>{
 e.preventDefault();if(!S||busy)return;
 const name=$('name').value.trim(),price=num($('price').value),date=$('date').value;
 if(!name)return fail('食べたものの名前を入れてください。');if(Number.isNaN(price))return fail('値段は数字で入れてください。');if(!okDate(date))return fail('日付を選んでください。');
 const old=rows.find(r=>r.id===edit),id=edit,made=[],v={date,name,shop:$('shop').value.trim(),area:$('area').value.trim(),genre,star,price,memo:$('memo').value.trim(),at:old?old.at:Date.now()};
 busy=true;$('save').disabled=true;$('cancel').disabled=true;fail('');
 try{
  const pics=[];
  for(const p of fp){if(!p.blob){pics.push({f:p.f,t:p.t});continue}
   $('save').textContent='写真を保存しています…';let a,b;
   try{a=await shrink(p.blob,1400);b=await shrink(p.blob,360)}catch{throw{say:'読み込めない写真がありました。JPEGかPNGの写真でお試しください。'}}
   const n={f:await S.addPhoto(a)};n.t=n.f;made.push(n);n.t=await S.addPhoto(b);pics.push({...n})}
  await S.put(id,{...v,pics});
  drop(old?.pics.filter(p=>!pics.some(q=>q.f===p.f)));sel=date;Y=+date.slice(0,4);M=+date.slice(5,7);setForm(null);draw();to($('day'));
 }catch(x){drop(made);fail(x?.say||(/quota/i.test(x?.code||x?.name||'')?'保存できる量がいっぱいです。':'保存できませんでした。もう一度お試しください。'))}
 busy=false;$('save').disabled=$('cancel').disabled=false;formState();
};
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-v],[data-e],[data-x]');if(!b)return;const r=rows.find(r=>r.id===(b.dataset.v||b.dataset.e||b.dataset.x));if(!r||busy)return;
 if(b.dataset.e)return startEdit(r);
 if(b.dataset.v){open=r;$('pvP').innerHTML=r.pics.map(p=>img(p.f)).join('');$('pvT').innerHTML=`<h2>${esc(r.name)} ${stars(r.star)}</h2>${marks(r)}<small>${esc(r.date.slice(0,4))}年${jp(r.date)}</small><small>${info(r)}</small>${r.memo?`<p>${esc(r.memo)}</p>`:''}${map(r)}`;$('pv').showModal();$('pv').scrollTop=0;return hydrate()}
 try{b.disabled=true;await S.del(r.id);if(edit===r.id)setForm(null);if(gone)drop(gone.pics);gone=r;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$('toast').hidden=true;if(gone===r){gone=null;drop(r.pics)}},8000);draw()}
 catch{b.disabled=false;note('消せませんでした。もう一度お試しください。')}
});
$('undo').onclick=async()=>{if(!gone)return;clearTimeout(tt);const{id,...v}=gone;try{await S.put(id,v);gone=null;$('toast').hidden=true}catch{note('元に戻せませんでした。もう一度お試しください。')}};
$('pvX').onclick=()=>$('pv').close();$('pv').onclick=e=>{if(e.target===$('pv'))$('pv').close()};$('pvE').onclick=()=>{$('pv').close();if(open&&!busy)startEdit(open)};
$('q').oninput=()=>{drawAll();hydrate()};
$('ord').onclick=e=>{const b=e.target.closest('[data-o]');if(b){ord=b.dataset.o;draw()}};$('flt').onclick=e=>{const b=e.target.closest('[data-f]');if(b){flt=b.dataset.f;draw()}};
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});
// 文字を入力している間は下のメニューを隠す。押している途中で戻すとタップを横取りするので、少し待って戻す
let ty=0;const typing=()=>!!document.activeElement?.matches('input:not([type=file],[type=checkbox])'),bar=()=>{clearTimeout(ty);if(typing())document.body.classList.add('ty');else ty=setTimeout(()=>document.body.classList.toggle('ty',typing()),400)};
for(const t of['focusin','focusout','pointerdown','pointerup'])addEventListener(t,()=>setTimeout(bar),true);
// スマホではカレンダーを1画面ぴったりにする
const fit=new ResizeObserver(()=>{const s=document.documentElement.style,t=document.querySelector('.tabs').offsetHeight;if(t){s.setProperty('--tb',t+'px');s.setProperty('--hh',document.querySelector('header').offsetHeight+$('note').offsetHeight+t+'px')}});
for(const e of[document.querySelector('.tabs'),document.querySelector('header'),$('note')])fit.observe(e);
// 書き出しと取り込み（配布用だけ）
const say=t=>$('bkT').textContent=t;
$('ex').onclick=async()=>{say('書き出しています…');try{const b=await S.exportAll(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`oishikatta-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);say('書き出しました。')}catch{say('書き出せませんでした。もう一度お試しください。')}};
$('im').onclick=()=>$('imF').click();
$('imF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;say('取り込んでいます…');try{const n=await S.importAll(f,(id,v)=>okId(id)&&okDate(v?.date)&&v.name?clean(id,v):null);say(`${n}件を取り込みました。`)}catch{say('取り込めませんでした。このカレンダーで書き出したファイルを選んでください。')}};

const start=async s=>{
 if(s?.sel){sel=s.sel;Y=s.Y;M=s.M}setForm(null);
 if(s?.v){edit=s.edit;genre=s.genre;star=s.star;fp=s.fp;for(const i in s.v)$(i).value=s.v[i];formState();formChips();if(s.lost)fail('画面が新しくなったため、写真をもう一度選んでください。')}
 draw();
 const slow=setTimeout(()=>note('記録をまだ読み込めていません。通信の状態をご確認ください。'),10000);
 try{const st=await window.makeStore((l,ok)=>{rows=l.map(([id,v])=>clean(id,v)).filter(r=>okDate(r.date));count(rows);if(ok){clearTimeout(slow);note('')}draw();formState()},()=>{clearTimeout(slow);note('保存先につながりません。ページを開き直してください。');$('save').disabled=true});
  S=st;$('bk').hidden=!S.exportAll;$('save').disabled=false;formPics();draw()}
 catch{clearTimeout(slow);note('保存先を開けませんでした。プライベートモードになっていないかをご確認のうえ、ページを開き直してください。')}
};
window.app={find:id=>rows.find(r=>r.id===id),url,clean,okDate,jp,STAR,STAMP,stamps,G,COL,get open(){return open}};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({sel,Y,M,edit,genre,star,fp:fp.filter(p=>!p.blob),lost:fp.some(p=>p.blob),v:Object.fromEntries(['name','shop','area','memo','price','date'].map(i=>[i,$(i).value]))}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
