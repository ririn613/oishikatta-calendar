// 記録を1枚の画像にして送る。スマホの共有画面が使えるページではLINEなどを選べる。
// 使えないページ（Claudeの中）では、公開ページに中身を渡して、そちらで画像を作って送る。
{
const A=window.app,$=i=>document.getElementById(i),FONT='"Zen Kaku Gothic New","Hiragino Sans","Noto Sans JP",sans-serif',inC=!!window.claude;
const SEND='https://ririn613.github.io/oishikatta-calendar/#send=';
let rec=null,blob=null,turn=0,imgs=[],dl=null;
const day=r=>r.date.slice(0,4)+'年'+A.jp(r.date),on=i=>$(i).checked;
const K=A.K,facts=r=>[A.until(r),r.genre,r.time?r.time+'分':'',price(r)].filter(Boolean).join('・'),items=r=>on('svA')?r.items:'',steps=r=>on('svA')?r.steps:'',who=r=>on('svA')&&r.who?A.whoL(r):'';
// 行き先を載せないときは、食べたものなどを見出しにする
const R=r=>on('svA')?r:{...r,shop:'',area:''},ttl=r=>{const t=A.titleOf(R(r));return t==='名前なし'?A.K[r.kind].n:t},ate=r=>r.name&&r.name!==ttl(r)?'食べたもの　'+r.name:'',did=r=>r.did&&r.did!==ttl(r)?'したこと　'+r.did:'';
const where=r=>on('svA')?[r.shop!==ttl(r)&&A.shopL(r),A.areaL(r)].filter(Boolean).join('　'):'',hideP=r=>r.kind==='tax'&&!on('svA'),price=r=>hideP(r)?'':A.priceL(r);
const starT=(r,g)=>r.star?'★'.repeat(r.star)+g+A.STAR[r.star]:r.kind==='life'?'':'★0';
const tel=r=>on('svA')&&r.tel?'電話 '+r.tel:'';
const mapT=r=>!on('svA')?'':r.link?(A.MA[r.kind]?A.MA[r.kind].l+' ':'参考にしたレシピ ')+r.link:A.mapUrl(r)?'地図 '+A.mapUrl(r):'';
const words=r=>[`${ttl(r)} ${starT(r,' ')}`.trim(),ate(r),did(r),facts(r),where(r),tel(r),who(r),r.st.map(t=>`【${t}】`).join(''),items(r)&&'\n■材料\n'+items(r),steps(r)&&'\n■作り方\n'+steps(r)+'\n',on('svM')?r.memo:'',day(r),mapT(r)].filter(Boolean).join('\n');
async function load(u){const b=u.startsWith('data:')?null:await(await fetch(u)).blob(),o=b?URL.createObjectURL(b):u,i=new Image;try{i.src=o;await i.decode();return i}finally{if(b)URL.revokeObjectURL(o)}}
async function photos(r){const out=[];for(const p of r.pics.slice(0,4))out.push(await load(p.data||await A.url(p.f)));return out}
function wrap(g,t,w,max){const out=[''];for(const c of t){if(g.measureText(out.at(-1)+c).width>w){if(out.length===max){out[max-1]=out[max-1].slice(0,-1)+'…';break}out.push('')}out[out.length-1]+=c}return out}
function cover(g,i,x,y,w,h){const k=Math.max(w/i.naturalWidth,h/i.naturalHeight),sw=w/k,sh=h/k;g.drawImage(i,(i.naturalWidth-sw)/2,(i.naturalHeight-sh)/2,sw,sh,x,y,w,h)}
function draw(r,im){
 const W=1080,X=40,IN=X+48,TW=W-IN*2,c=document.createElement('canvas'),g=c.getContext('2d'),f=(w,z)=>g.font=`${w} ${z}px ${FONT}`;
 // 先に文字の行を決めて、高さを出す
 const L=[],add=(t,w,z,col,max,gap)=>{if(!t)return;f(w,z);wrap(g,t.replace(/\s+/g,' '),TW,max).forEach((s,n)=>L.push({s,w,z,col,gap:n?z*.35:gap}))};
 add(ttl(r),900,82,'#2a1712',2,0);add(starT(r,'　'),900,46,'#a86400',1,30);
 add(ate(r),900,42,'#2a1712',3,30);add(did(r),900,42,'#2a1712',3,18);add(where(r),700,38,'#2a1712',3,30);add(tel(r),700,34,'#2a1712',1,16);add(who(r),700,34,'#2a1712',1,16);add(facts(r),700,34,'#6e5750',2,20);
 if(on('svM'))add(r.memo,700,38,'#2a1712',4,34);
 // 材料と作り方は、改行をそのまま残す
 const block=(h,t,max)=>{if(!t)return;add(h,900,38,'#3f7a22',1,46);let n=0;for(const x of t.split('\n').map(x=>x.trim()).filter(Boolean)){if(n>=max){add('（続きは文字で送れます）',700,30,'#6e5750',1,14);break}const b=L.length;add(x,700,34,'#2a1712',Math.min(4,max-n),14);n+=L.length-b}};
 block('材料',items(r),16);block('作り方',steps(r),26);
 const big=im[0]?Math.round(Math.min(1200,Math.max(640,1000*im[0].naturalHeight/im[0].naturalWidth))):230,sub=im.slice(1),sh=sub.length?(1000-12*(sub.length-1))/sub.length:0,small=sub.length?Math.min(sh,420)+12:0;
 const text=L.reduce((a,l)=>a+l.gap+l.z*1.12,0),H=big+small+60+text+120;
 c.width=W;c.height=Math.round(H+80);
 g.fillStyle=r.k||window.theme.color;g.fillRect(0,0,W,c.height);
 g.save();g.beginPath();g.roundRect(X,X,1000,H,32);g.fillStyle='#fff';g.fill();g.clip();
 if(im[0]){cover(g,im[0],X,X,1000,big);sub.forEach((i,n)=>cover(g,i,X+n*(sh+12),X+big+12,sh,small-12))}
 else{g.fillStyle=A.col(r);g.fillRect(X,X,1000,big);g.fillStyle='#fff';f(900,Math.min(60,360/r.genre.length));g.fillText(r.genre,IN,X+big/2+22)}
 g.restore();
 // 丸い判子。写真の上でも読めるよう、白か金の紙に押した形にする
 const st=r.st,R=st.length>2?im[0]?108:84:im[0]?120:98;
 st.forEach((id,n)=>{const[t,k]=A.STAMP[A.SN.indexOf(id)],l=t.split('|'),gold=k==='gold',col={gold:'#8c1c0d',red:'#b92f1b',blue:'#1c57b5',green:'#2f6b1f'}[k];
  g.save();g.translate(X+1000-R-28-n*(R*2+14),X+(im[0]?R+28:big/2));g.rotate([-.2,.12,-.1][n]);g.textAlign='center';
  g.shadowColor='#0006';g.shadowBlur=14;g.shadowOffsetY=5;g.fillStyle=gold?'#f5b93c':'#fffdf6';g.beginPath();g.arc(0,0,R,0,7);g.fill();g.shadowColor='transparent';
  g.strokeStyle=g.fillStyle=col;g.lineWidth=8;g.beginPath();g.arc(0,0,R-10,0,7);g.stroke();g.lineWidth=3;g.beginPath();g.arc(0,0,R-21,0,7);g.stroke();
  const z=Math.min(R*.55,(R*2-56)/Math.max(...l.map(s=>s.length)));f(900,z);l.forEach((s,m)=>g.fillText(s,0,(m-(l.length-1)/2)*z*1.12+z*.36));g.restore()});
 let y=X+big+small+60;for(const l of L){y+=l.gap;f(l.w,l.z);g.fillStyle=l.col;g.fillText(l.s,IN,y+l.z*.86);y+=l.z*1.12}
 f(700,30);g.fillStyle='#6e5750';g.fillText(day(r),IN,X+H-44);g.textAlign='right';g.fillText('たべたびカレンダー',W-IN,X+H-44);
 return c;
}
// 公開ページに渡す中身。写真は小さくして1枚だけ。# より後ろはサーバーに送られない
function mini(i){
 for(const m of[640,480,360]){const k=Math.min(1,m/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=i.naturalWidth*k;c.height=i.naturalHeight*k;c.getContext('2d').drawImage(i,0,0,c.width,c.height);
  for(const q of[.7,.5,.35]){const u=c.toDataURL('image/webp',q),v=u.startsWith('data:image/webp')?u:c.toDataURL('image/jpeg',q);if(v.length<42000)return v}}
 return'';
}
const pack=(r,im)=>encodeURIComponent(JSON.stringify([r.date,r.name.slice(0,80),on('svA')?r.shop:'',on('svA')?r.area:'',r.genre,r.star,r.st,hideP(r)?0:r.price,on('svM')?r.memo.slice(0,300):'',im[0]?mini(im[0]):'',on('svA')?r.tel:'',window.theme.color,r.kind,items(r),steps(r),on('svA')?r.link:'',r.time,on('svA')?r.who:'',r.end,r.did]));
async function make(){
 const r=rec,my=++turn;blob=null;$('svS').disabled=$('svD').disabled=true;$('svE').textContent='画像を作っています…';
 const t=words(r);$('svL').href='https://line.me/R/share?text='+encodeURIComponent(t);$('svT').href='sms:?&body='+encodeURIComponent(t);$('svG').href=SEND+pack(r,[]);
 $('svK').hidden=!mapT(r);$('svK').href='https://line.me/R/share?text='+encodeURIComponent([ttl(r),where(r),tel(r),mapT(r)].filter(Boolean).join('\n'));
 let miss=false;
 try{
  await Promise.all([700,900].map(w=>document.fonts.load(`${w} 40px "Zen Kaku Gothic New"`,[...new Set(t+r.genre+'たべたびカレンダー材料作り方（続きは文字で送れます）')].join('')).catch(()=>{})));
  if(on('svP')&&r.pics.length&&!imgs.length)try{imgs=await photos(r)}catch{miss=true}
  if(my!==turn)return;
  const im=on('svP')?imgs:[],c=draw(r,im),b=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.9));
  if(my!==turn)return;if(!b)throw 0;
  blob=b;$('svG').href=SEND+pack(r,im);URL.revokeObjectURL($('svI').src);$('svI').src=URL.createObjectURL(b);$('svS').disabled=$('svD').disabled=false;
  $('svE').textContent=miss?'写真を読み込めなかったため、写真なしの画像です。':'';
 }catch{if(my===turn)$('svE').textContent='画像を作れませんでした。文字で送ることはできます。'}
}
const name=()=>`tabetabi-${rec.date}.jpg`,file=()=>new File([blob],name(),{type:'image/jpeg'});
const canShare=()=>{try{return!inC&&!!navigator.canShare?.({files:[new File(['x'],'x.jpg',{type:'image/jpeg'})]})}catch{return false}};
function show(r){
 rec=r;imgs=[];const a=(i,has)=>{$(i+'L').hidden=!has;$(i).checked=!!has};a('svP',r.pics.length);a('svA',r.shop||r.area||r.tel||r.items||r.steps||r.link||r.who||r.kind==='tax'&&r.price);$('svAT').textContent={eat:'行き先・場所・電話・地図を載せる',togo:'行き先・場所・電話・地図を載せる',cook:'材料と作り方を載せる',mail:'お店・産地・商品ページを載せる',tax:'寄付先・寄付した金額・返礼品のページを載せる',trip:'行き先・場所・電話・一緒に行った人・地図を載せる',life:'場所・一緒にいた人・地図を載せる'}[r.kind];$('svK').textContent=r.link?(A.MA[r.kind]?A.MA[r.kind].l+'をLINEで送る':'レシピのリンクをLINEで送る'):'地図のリンクをLINEで送る';a('svM',r.memo);
 $('svI').removeAttribute('src');$('svS').hidden=!canShare();$('svG').hidden=!inC;$('svD').hidden=inC&&!dl;if(!$('sv').open)$('sv').showModal();$('sv').scrollTop=0;make();
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-share]'),r=b&&A.find(b.dataset.share);if(r)show(r)});
$('pvS').onclick=()=>{const r=A.open;$('pv').close();if(r)show(r)};
for(const i of['svP','svA','svM'])$(i).onchange=make;
$('svS').onclick=async()=>{try{const d={files:[file()]},t=mapT(rec);if(t){const m={...d,text:t};if(navigator.canShare(m))d.text=t}await navigator.share(d)}catch(e){if(e?.name!=='AbortError')$('svE').textContent='送れませんでした。「画像を保存」か「LINEに文字で送る」をお使いください。'}};
$('svD').onclick=async()=>{if(!blob)return;
 if(inC){try{await dl.save({filename:name(),data:blob});$('svE').textContent='保存しました。LINEなどで写真を選んで送れます。'}catch{$('svE').textContent='保存されませんでした。'}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)};
$('svC').onclick=async()=>{try{await navigator.clipboard.writeText(words(rec));$('svE').textContent='コピーしました。送りたいアプリに貼り付けてください。'}catch{$('svE').textContent='コピーできませんでした。'}};
$('svX').onclick=()=>$('sv').close();$('sv').onclick=e=>{if(e.target===$('sv'))$('sv').close()};
// このアプリのリンクを送る。QRコードは決まったURLなので、ページに書き込んである
$('apO').onclick=()=>{$('apE').textContent='';$('ap').showModal();$('ap').scrollTop=0};
$('apC').onclick=async()=>{try{await navigator.clipboard.writeText($('apU').textContent);$('apE').textContent='コピーしました。'}catch{$('apE').textContent='コピーできませんでした。上のリンクを長押ししてコピーしてください。'}};
$('apX').onclick=()=>$('ap').close();$('ap').onclick=e=>{if(e.target===$('ap'))$('ap').close()};
// 受け取った中身は画像にするだけで、この端末の記録には残さない
function receive(){
 if(inC||!location.hash.startsWith('#send='))return;
 const t=location.hash.slice(6);history.replaceState(null,'','#calendar');
 try{const[date,name,shop,area,genre,star,again,price,memo,pic,tel,k,kind,its,sts,link,time,who,end,did]=JSON.parse(decodeURIComponent(t)),r=A.clean('',{date,name:String(name||'').slice(0,80),shop:String(shop||'').slice(0,80),area:String(area||'').slice(0,120),genre,star,st:again,tel,kind,items:String(its||'').slice(0,600),steps:String(sts||'').slice(0,2000),link,time,who:String(who||'').slice(0,80),end,...(did===undefined?{}:{did:String(did).slice(0,300)}),price,memo:String(memo||'').slice(0,300)});
  if(!A.okDate(r.date)||!r.name&&!r.shop&&!r.did)return;if(/^#[0-9a-f]{6}$/.test(k))r.k=k;
  if(typeof pic==='string'&&pic.length<50000&&/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(pic))r.pics=[{data:pic}];show(r)}catch{}
}
addEventListener('hashchange',receive);receive();
if(inC)window.claude.use('downloads').then(d=>{dl=d;if(d&&$('sv').open)$('svD').hidden=false}).catch(()=>{});
}
