// 画面の動き。記録と写真の保存先は store.js（window.makeStore）にまとめてある。
{
const $=i=>document.getElementById(i);
// 記録の種類。種類ごとに、ジャンル・色・スタンプ・入力欄が変わる
const K={
 eat:{n:'外食',col:'#e8850c',g:['和食','寿司・海鮮','麺類','肉料理','洋食','中華','カレー','スイーツ・パン','その他'],c:['#4d7a2a','#2563c9','#a86400','#a3283c','#7c4ddb','#b3400e','#8a6a00','#c93683','#6e5f5a'],name:'食べたもの',ph:'みそラーメン、いちご大福など',price:'値段（円）',st:['また食べたい！','最高！','うまい！','優勝！','神','リピ確定','常連','飯テロ','コスパ最強','ごほうび','腹いっぱい','辛うま','しみる〜','別腹','レア！','はじめての味','行列の価値あり','おうちごはん','麺が優勝','肉しか勝たん','海に感謝','カレーは正義','白飯が進む','思い出の味']},
 togo:{n:'テイクアウト',col:'#c9402c',g:['お弁当','丼・ご飯もの','寿司・海鮮','麺類','揚げもの・惣菜','ピザ・バーガー','中華','カレー','スイーツ・パン','飲みもの','その他'],c:['#b3400e','#8a6a00','#2563c9','#a86400','#a3283c','#7c4ddb','#c9402c','#6b7a00','#c93683','#0e8599','#6e5f5a'],name:'食べたもの',ph:'から揚げ弁当、ピザ、たこ焼きなど',price:'値段（円）',st:['また買いたい！','最高！','うまい！','優勝！','リピ確定','冷めてもうまい','揚げたて','家でゆっくり','手みやげにも','ボリューム満点','すぐできた','予約して正解','コスパ最強','飯テロ','辛うま','ごほうび','常連','腹いっぱい','白飯が進む']},
 cook:{n:'自炊',col:'#5a9a2a',g:['ごはんもの','麺類','肉のおかず','魚のおかず','野菜・副菜','汁もの・鍋','お弁当','おやつ・パン','その他'],c:['#a86400','#8a6a00','#a3283c','#2563c9','#3f7a22','#b3400e','#7c4ddb','#c93683','#6e5f5a'],name:'料理名',ph:'肉じゃが、オムライスなど',price:'材料費（円）',st:['また作る！','大成功！','うまい！','優勝！','時短','節約','作り置き','冷蔵庫整理','レンジで完成','初挑戦','手間かけた','得意料理','わが家の味','家族に好評','野菜たっぷり','がっつり','おかわり','白飯が進む','おつまみ','ごちそう','アレンジ','ヘルシー','焦げた','次はリベンジ']},
 mail:{n:'お取り寄せ',s:'取り寄せ',col:'#b0489a',g:['肉・加工品','魚介・海産物','麺類','米・パン','野菜・果物','スイーツ','お酒・飲みもの','惣菜・冷凍食品','調味料・ご飯のおとも','その他'],c:['#a3283c','#2563c9','#a86400','#8a6a00','#3f7a22','#c93683','#7c4ddb','#0e8599','#b3400e','#6e5f5a'],name:'届いたもの',ph:'毛ガニ、佐藤錦、冷凍ラーメンなど',price:'値段（円）',st:['また頼みたい！','最高！','うまい！','優勝！','リピ確定','当たり！','お店の味','冷凍庫に常備','ふるさと納税','贈りものにも','産地直送','量が多い','セールで買えた','ご飯のおとも','お酒に合う','コスパ最強','ごほうび','レア！','別腹','飯テロ']},
 tax:{n:'ふるさと納税',s:'ふるさと',col:'#12897b',g:['肉・加工品','魚介・海産物','米・パン','麺類','野菜・果物','スイーツ','お酒・飲みもの','惣菜・冷凍食品','日用品・雑貨','家電・家具','旅行券・体験','その他'],c:['#a3283c','#2563c9','#8a6a00','#a86400','#3f7a22','#c93683','#7c4ddb','#0e8599','#1f6f8b','#4a5a8a','#b3400e','#6e5f5a'],name:'返礼品',ph:'ホタテ、和牛、お米10kgなど',price:'寄付した金額（円）',st:['また寄付したい！','最高！','うまい！','優勝！','リピ確定','当たり！','応援したい','届くの早い','定期便','量が多い','産地直送','冷凍庫に常備','コスパ最強','贈りものにも','ごほうび','レア！','白飯が進む','お酒に合う','飯テロ']},
 trip:{n:'お出かけ',col:'#2f7fd6',g:['観光地','自然・公園','温泉・サウナ','神社・お寺','遊園地・動物園','買い物','イベント・祭り','スポーツ・競馬','旅行・宿泊','その他'],c:['#2563c9','#3f7a22','#0e8599','#b3400e','#c93683','#8a6a00','#a3283c','#7c4ddb','#1f6f8b','#6e5f5a'],name:'食べたもの',ph:'石焼きラーメン、ソフトクリームなど',price:'使ったお金（円）',st:['また行きたい！','絶景','最高！','楽しかった！','癒された','いい湯','ごはんも最高','思い出の場所','はじめての場所','穴場','混んでた','晴れ！','雪景色','桜','紅葉','花火','ドライブ日和','いっぱい歩いた','写真映え','掘り出しもの','推し活','勝った！','のんびり','ごほうび']},
 life:{n:'出来事',col:'#6a58c8',g:['お祝い・記念日','家族・友だち','仕事','趣味・遊び','買ったもの','季節・天気','行事・集まり','体のこと','その他'],c:['#c93683','#b3400e','#1f6f8b','#7c4ddb','#8a6a00','#3f7a22','#2563c9','#a3283c','#6e5f5a'],name:'出来事',ph:'誕生日会、初雪、新しい車など',price:'かかったお金（円）',st:['おめでとう！','うれしい！','最高！','楽しかった！','記念日','はじめて','がんばった','感謝','びっくり','癒された','のんびり','勝った！','いっぱい歩いた','晴れ！','雪景色','桜','紅葉','花火','ごほうび','つかれた','泣いた','ついてない']},
},ALL=Object.keys(K);
// 設定で決めた順番に並べ、隠した種類を除く。1つも残らないときは全部出す
const inOrder=()=>[...new Set([...window.theme.order,...ALL])].filter(k=>Object.hasOwn(K,k)),shown=()=>{const o=inOrder(),l=o.filter(k=>!window.theme.hide.includes(k));return l.length?l:o};
let KS=shown();
const col=r=>K[r.kind].c[K[r.kind].g.indexOf(r.genre)]||'#6e5f5a',c=r=>`style="--c:${col(r)}"`;
const STAR=['','よかった','かなりよかった','最高'];
// 記録するときに選ぶスタンプ [文字（|で改行）, 色, カレンダーに貼る絵]。1件に3つまで
const STAMP=[['また|食べたい！','red','😋'],['最高！','gold','👑'],['うまい！','blue','👍'],['優勝！','gold','🏆'],['神','gold','✨'],['リピ|確定','red','🔁'],['常連','green','🤝'],['飯テロ','red','🔥'],['コスパ|最強','green','💰'],['ごほうび','gold','🎁'],['腹|いっぱい','blue','🐷'],['辛うま','red','🌶️'],['しみる〜','green','♨️'],['別腹','red','🍰'],['レア！','gold','💎'],['はじめて|の味','blue','🔰'],['行列の|価値あり','blue','🎫'],['おうち|ごはん','green','🏡'],['麺が|優勝','gold','🍜'],['肉しか|勝たん','red','🍖'],['海に|感謝','blue','🐟'],['カレーは|正義','gold','🍛'],['白飯が|進む','red','🍚'],['思い出|の味','green','💛'],['また|作る！','red','😋'],['大成功！','gold','🎉'],['時短','blue','⏱️'],['節約','green','💰'],['作り置き','green','🥡'],['冷蔵庫|整理','green','🧊'],['レンジで|完成','blue','⚡'],['初挑戦','blue','🔰'],['手間|かけた','red','💪'],['得意|料理','gold','🍳'],['わが家の|味','red','🏡'],['家族に|好評','gold','🥰'],['野菜|たっぷり','green','🥦'],['がっつり','red','🍖'],['おかわり','red','🙌'],['おつまみ','gold','🍺'],['ごちそう','gold','🍽️'],['アレンジ','blue','🎨'],['ヘルシー','green','🥗'],['焦げた','red','🔥'],['次は|リベンジ','blue','👊'],['また|行きたい！','red','🚩'],['絶景','blue','🏞️'],['楽し|かった！','red','🎡'],['癒された','green','🍃'],['いい湯','blue','♨️'],['ごはんも|最高','gold','🍽️'],['思い出|の場所','red','💛'],['はじめて|の場所','green','🔰'],['穴場','green','🤫'],['混んでた','blue','🚶'],['晴れ！','gold','☀️'],['雪景色','blue','⛄'],['桜','red','🌸'],['紅葉','gold','🍁'],['花火','red','🎆'],['ドライブ|日和','blue','🚗'],['いっぱい|歩いた','green','👟'],['写真映え','gold','📸'],['掘り出し|もの','gold','🛍️'],['推し活','red','💖'],['勝った！','gold','🐴'],['のんびり','green','☕'],['また|頼みたい！','red','📦'],['当たり！','gold','🎯'],['お店の|味','blue','👨‍🍳'],['冷凍庫に|常備','blue','❄️'],['ふるさと|納税','green','🏞️'],['贈りもの|にも','red','🎀'],['産地|直送','green','🚚'],['量が|多い','blue','😳'],['セールで|買えた','green','🏷️'],['ご飯の|おとも','red','🍙'],['お酒に|合う','gold','🍶'],['また|買いたい！','red','🥡'],['冷めても|うまい','gold','🍱'],['揚げたて','gold','🍗'],['家で|ゆっくり','green','🛋️'],['手みやげ|にも','red','🧧'],['ボリューム|満点','blue','🍔'],['すぐ|できた','blue','⏱️'],['予約して|正解','green','📞'],['また|寄付したい！','green','💝'],['応援|したい','red','📣'],['届くの|早い','blue','🚀'],['定期便','gold','🗓️'],['おめでとう！','red','🎉'],['うれしい！','gold','😊'],['記念日','red','🎂'],['はじめて','green','🔰'],['がんばった','green','💪'],['感謝','gold','🙏'],['びっくり','blue','😲'],['つかれた','green','😴'],['泣いた','blue','😢'],['ついてない','blue','🌧️']];
const plain=s=>s[0].replace('|',''),SN=STAMP.map(plain),AG=SN.filter(t=>t.startsWith('また')),MAX=3;
const emo=t=>STAMP[SN.indexOf(t)][2],mark=t=>`<mark class="${STAMP[SN.indexOf(t)][1]}"><span aria-hidden="true">${emo(t)}</span> ${t}</mark>`,marks=r=>r.st.map(mark).join('');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const pad=n=>String(n).padStart(2,'0'),key=(y,m,d)=>y+'-'+pad(m)+'-'+pad(d);
const today=()=>{const d=new Date;return key(d.getFullYear(),d.getMonth()+1,d.getDate())};
const okDate=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s);if(!m)return false;const d=new Date(+m[1],m[2]-1,+m[3]);return d.getMonth()===m[2]-1&&d.getDate()===+m[3]};
const num=s=>{const t=String(s??'').normalize('NFKC').replace(/[,\s円¥]/g,'');return t===''?0:/^\d{1,8}$/.test(t)?+t:NaN};
const okId=p=>/^[\w.~:@+-]+$/.test(p);
// 貼り付けた文の中にリンクがあれば、そこだけ使う
const okLink=s=>{const m=/https?:\/\/[^\s<>"']+/.exec(String(s||''));if(!m)return'';try{return new URL(m[0]).href.slice(0,600)}catch{return''}};
// 保存されている値は、形を整えてから使う。種類のない古い記録は外食
const clean=(id,v)=>{const kind=K[v.kind]?v.kind:'eat',date=String(v.date);
 // 前の形のお出かけは、名前に行き先が入っている
 if(kind==='trip'&&!('did'in v))v={...v,shop:v.shop||v.name,name:''};if(/^(名前|料理名)なし$/.test(v.name))v={...v,name:''};if(/^(名前|料理名)なし$/.test(v.shop))v={...v,shop:''};
 return{id,did:String(v.did||''),kind,date,end:kind==='trip'&&okDate(String(v.end))&&v.end>date?v.end:'',items:String(v.items||''),steps:String(v.steps||''),link:okLink(v.link),don:kind==='tax'&&okDate(String(v.don))?v.don:'',time:num(v.time)||0,who:String(v.who||''),name:String(v.name||''),shop:String(v.shop||''),area:String(v.area||''),tel:/^[\d+() -]{6,20}$/.test(v.tel||'')?String(v.tel):'',genre:K[kind].g.includes(v.genre)?v.genre:'その他',star:v.star==null?1:Math.min(3,Math.max(0,v.star|0)),st:[...new Set(Array.isArray(v.st)?v.st:v.again===true?[AG[0]]:[])].filter(t=>SN.includes(t)).slice(0,MAX),price:num(v.price)||0,memo:String(v.memo||''),at:Number(v.at)||0,
 pics:(Array.isArray(v.pics)?v.pics:[]).map(p=>({f:String(p?.f),t:String(p?.t),...(/^\d{14}$/.test(p?.d)?{d:String(p.d)}:{})})).filter(p=>okId(p.f)&&okId(p.t))}};
let S=null,rows=[],sel=today(),Y=+sel.slice(0,4),M=+sel.slice(5,7),edit=null,kind=KS[0],only=KS.length===1?KS[0]:'',genre=K[KS[0]].g[0],star=2,st=[],fp=[],busy=false,gone=null,tt=0,open=null,ord='new',flt='';
const note=t=>{$('note').hidden=!t;$('noteT').textContent=t||''};
const fail=t=>{$('err').textContent=t||'';$('err').hidden=!t};
// 外食・テイクアウト・お出かけは、行き先を見出しにして、食べたものとしたことを下に出す
// 届くもの（お取り寄せとふるさと納税）の、欄の名前と前置き
const MA={mail:{d:'届いた日',s:'頼んだお店・サイト',sp:'楽天市場、○○水産など',a:'産地',ap:'北海道、山形県東根市など',l:'商品ページ',as:'産地 ',ss:''},tax:{d:'届いた日（まだなら寄付した日）',s:'寄付した自治体',sp:'北海道紋別市、秋田県横手市など',a:'申し込んだサイト',ap:'楽天ふるさと納税、ふるなびなど',l:'返礼品のページ',as:'申し込み ',ss:'寄付先 '}};
const shopL=r=>r.shop&&(MA[r.kind]?.ss||'')+r.shop,areaL=r=>r.area&&(MA[r.kind]?.as||'')+r.area,priceL=r=>r.price?({cook:'材料費 ',tax:'寄付 '}[r.kind]||'')+yen(r.price):'';
const PL=k=>k==='eat'||k==='togo'||k==='trip',titleOf=r=>PL(r.kind)&&r.shop||r.name||r.did||r.shop||'名前なし';
const subs=r=>[r.name&&r.name!==titleOf(r)?['食べたもの',r.name]:0,r.did&&r.did!==titleOf(r)?['したこと',r.did]:0].filter(Boolean),subH=r=>subs(r).map(([k,v])=>`<p class="sb2"><small>${k}</small>${esc(v)}</p>`).join('');
const whoL=r=>r.who&&(r.kind==='life'?'一緒にいた人 ':'一緒に行った人 ')+r.who;
const stars=n=>!n?'<span class="st">★0</span>':`<span class="st" role="img" aria-label="${STAR[n]}">${'★'.repeat(n)}</span>`;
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
const chip=(a,k,v,l=x=>x,cl)=>a.map(x=>`<button type="button" ${cl?.(x)?`class="dot" style="--c:${cl(x)}"`:''} data-${k}="${x}" aria-pressed="${x==v}">${l(x)}</button>`).join('');
function formChips(){
 const k=K[kind];$('kin').hidden=KS.length<2;$('kin').innerHTML=chip(KS,'kind',kind,x=>K[x].n,x=>K[x].col);for(const e of document.querySelectorAll('#f [data-for]'))e.hidden=!e.dataset.for.split(' ').includes(kind);
 $('nameT').textContent=k.name;$('name').placeholder=k.ph;$('priceT').textContent=k.price;const X=MA[kind],nn='（なくても大丈夫です）';$('dateT').textContent=kind==='trip'?'日付（泊まりは初日）':X?X.d:'日付';$('rcB').classList.toggle('no',kind==='trip'||kind==='life'||!!X);
 $('shopT').textContent=X?X.s+nn:'行き先';$('shop').placeholder=X?X.sp:{eat:'お店の名前など',togo:'買ったお店の名前など',trip:'角館、男鹿水族館GAOなど'}[kind]||'';
 // 行き先のある種類は、行き先をいちばん上に大きく出す
 const nl=$('name').closest('label'),sl=$('shop').closest('label'),up=PL(kind);sl.classList.toggle('dest',up);if(up?sl.nextElementSibling!==nl:nl.nextElementSibling!==sl)up?nl.before(sl):nl.after(sl);
 $('areaT').textContent=(X?X.a:'場所')+nn;$('area').placeholder=X?X.ap:'市町村名、駅前、住所など';
 $('linkT').textContent=X?X.l+'のリンク':'参考にしたレシピのリンク';$('link').placeholder=X?'また頼むときに、すぐ開けます':'レシピのページや動画のURL';window.receipt?.label();lists();
 $('gen').innerHTML=chip(k.g,'g',genre,x=>x,x=>k.c[k.g.indexOf(x)]);$('whoT').textContent=(kind==='life'?'一緒にいた人':'一緒に行った人')+nn;$('star').innerHTML=chip([0,1,2,3],'s',star,n=>!n?kind==='life'?'★なし':'<span>★0</span> いまいち':`<span>${'★'.repeat(n)}</span> ${STAR[n].replace('かなり','かなり<wbr>')}`);$('price').closest('label').classList.toggle('wide',kind==='tax'||kind==='trip');
 $('stp').innerHTML=k.st.map(t=>`<button type="button" class="${STAMP[SN.indexOf(t)][1]}" data-t="${t}" aria-pressed="${st.includes(t)}" ${st.length>=MAX&&!st.includes(t)?'disabled':''}><span aria-hidden="true">${emo(t)}</span> ${t}</button>`).join('');$('stN').textContent=`スタンプ（3つまで・${st.length}つ選択中）`}
function formPics(){$('fp').innerHTML=fp.map((p,i)=>`<div>${p.blob?`<img alt="選んだ写真" src="${esc(p.url)}">`:img(p.t)}<button type="button" data-rm="${i}" aria-label="この写真を外す"><span>外す</span></button></div>`).join('');hydrate()}
// 泊まりの記録は、最終日までの毎日に出す
const inn=(r,d)=>r.date<=d&&(r.end||r.date)>=d,inMon=(r,ym)=>r.date.slice(0,7)<=ym&&(r.end||r.date).slice(0,7)>=ym;
const span=(r,pre='')=>{const o=[];for(let t=new Date(r.date+'T12:00'),e=r.end||r.date;o.length<60;t.setDate(t.getDate()+1)){const k=key(t.getFullYear(),t.getMonth()+1,t.getDate());if(k>e)break;if(k.startsWith(pre))o.push(k)}return o};
const days=(l,pre='')=>new Set(l.flatMap(r=>span(r,pre))).size,yen=n=>n.toLocaleString('ja-JP')+'円',seen=()=>rows.filter(r=>only?r.kind===only:KS.includes(r.kind));
function draw(){
 const h=location.hash,v=h==='#all'?'a':h==='#summary'?'s':h==='#add'?'n':'c',ym=Y+'-'+pad(M),all=seen(),mo=all.filter(r=>inMon(r,ym));
 $('ks').hidden=KS.length<2;$('ks').classList.toggle('two',KS.length>4);$('ks').classList.toggle('many',KS.length>5);$('ks').innerHTML=chip(['',...KS],'only',only,x=>x?K[x].s||K[x].n:'全部',x=>K[x]?.col);
 $('vCal').hidden=v!=='c'&&v!=='n';
 // 「記録」では、カレンダーとその日の一覧を隠して、入力欄だけにする
 $('vCal').classList.toggle('add',v==='n');$('ks').classList.toggle('no',v==='n');document.querySelector('header').classList.toggle('one',v==='n');if(v!=='n')$('okM').hidden=true;$('vAll').hidden=v!=='a';$('vSum').hidden=v!=='s';
 for(const i of['prev','now','next'])$(i).hidden=v==='a'||v==='n';
 for(const[i,k]of[['tc','c'],['tn','n'],['ta','a'],['ts','s']])k===v?$(i).setAttribute('aria-current','page'):$(i).removeAttribute('aria-current');
 $('ttl').textContent=v==='n'?edit?'記録を直す':'記録する':v==='a'?only?K[only].n+'の一覧':'記録の一覧':`${Y}年${M}月`;
 const again=all.filter(r=>r.st.some(t=>AG.includes(t))).length;
 $('sum').textContent=v==='n'?'':v==='a'?`全${all.length}件・「また」の付いた記録 ${again}件`:only?`${M}月の${K[only].n} ${days(mo,ym)}日・${mo.length}件`:KS.map(k=>[k,mo.filter(r=>r.kind===k).length]).filter(x=>x[1]).map(([k,n])=>`${K[k].s||K[k].n}${n}`).join('・')||'この月の記録はまだありません';
 if(v==='c')drawCal(mo);if(v==='a')drawAll();if(v==='s')drawSum(mo,all,ym);hydrate();
}
function drawCal(mo){
 const len=new Date(Y,M,0).getDate(),td=today();let h='<div></div>'.repeat(new Date(Y,M-1,1).getDay());
 for(let d=1;d<=len;d++){const k=key(Y,M,d),a=mo.filter(r=>inn(r,k)).sort((a,b)=>!!b.pics.length-!!a.pics.length||b.star-a.star||a.at-b.at),r=a[0],sk=[...new Set(a.flatMap(r=>r.st))].slice(0,3);
  h+=`<button data-d="${k}" class="${r?'has':''} ${k===sel?'sel':''} ${k===td?'td':''}" aria-pressed="${k===sel}" aria-label="${M}月${d}日 ${esc([...a.map(titleOf),...sk].join('、'))}"><i>${d}</i>${r?r.pics.length?img(r.pics[0].t):`<span ${c(r)}><small>${esc(titleOf(r))}</small></span>`:''}${only||!r?'':`<q>${KS.filter(x=>a.some(r=>r.kind===x)).map(x=>`<b style="background:${K[x].col}"></b>`).join('')}</q>`}${a.length>1?`<u>${a.length}件</u>`:''}${sk.length?`<em class="${r.pics.length?'':'tx'}" aria-hidden="true">${sk.map(t=>`<s class="${STAMP[SN.indexOf(t)][1]}">${emo(t)}</s>`).join('')}</em>`:''}</button>`}
 const fd=document.activeElement?.dataset?.d;$('cal').innerHTML=h;if(fd)$('cal').querySelector(`[data-d="${fd}"]`)?.focus();
 $('day').textContent=jp(sel);
 $('list').innerHTML=mo.filter(r=>inn(r,sel)).sort((a,b)=>a.at-b.at).map(r=>`<li><h3>${tag(r)}${esc(titleOf(r))}</h3>${r.kind==='life'&&!r.star?'':stars(r.star)}${subH(r)}<div>${marks(r)}</div><small>${info(r)}</small>${r.memo?`<small>${esc(r.memo)}</small>`:''}${recipe(r)}${map(r)}<div class="ph">${r.pics.map(p=>`<button data-v="${esc(r.id)}" aria-label="写真を大きく見る">${img(p.t)}</button>`).join('')}</div><div class="bt"><button data-e="${esc(r.id)}">直す</button><button data-x="${esc(r.id)}">消す</button><button data-share="${esc(r.id)}">共有</button>${r.kind==='cook'?`<button data-again="${esc(r.id)}">また作る</button>`:''}</div></li>`).join('');
}
// お店か場所があれば地図のリンクを作る。家で食べた記録には付けない
const HOME=/^(家|自宅|うち|おうち|実家|自炊)$/,mapUrl=r=>['eat','togo','trip','life'].includes(r.kind)&&(r.shop||r.area)&&!HOME.test(r.shop)?'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent([r.shop,r.area].filter(Boolean).join(' ')):'';
// 電話番号がまだない記録には、行き先と場所で調べるリンクを出す
const telQ=(s,t)=>'https://www.google.com/search?q='+encodeURIComponent([s,t,'電話番号'].filter(Boolean).join(' '));
const map=r=>mapUrl(r)||r.tel?'<div>'+(mapUrl(r)?`<a class="map" target="_blank" rel="noopener" href="${esc(mapUrl(r))}">地図で見る</a>`:'')+(r.tel?`<a class="map" href="tel:${esc(r.tel.replace(/[^\d+]/g,''))}">電話 ${esc(r.tel)}</a>`:PL(r.kind)&&r.shop&&mapUrl(r)?`<a class="map" target="_blank" rel="noopener" href="${esc(telQ(r.shop,r.area))}">電話番号を調べる</a>`:'')+'</div>':'';
const tag=r=>`<span class="kd" style="background:${K[r.kind].col}">${K[r.kind].n}</span>`;
const recipe=(r,op='')=>(r.items||r.steps?`<details ${op}><summary>材料と作り方</summary>${r.items?`<h3>材料</h3><p>${esc(r.items)}</p>`:''}${r.steps?`<h3>作り方</h3><p>${esc(r.steps)}</p>`:''}</details>`:'')+(r.link?`<a class="map" target="_blank" rel="noopener" href="${esc(r.link)}">${MA[r.kind]?MA[r.kind].l+'を開く':'参考にしたレシピを開く'}</a>`:'');
const until=r=>r.end?`${jp(r.date)}から${jp(r.end)}まで`:'';
const info=r=>[until(r),r.genre,r.shop!==titleOf(r)&&shopL(r),areaL(r),r.don&&r.don!==r.date?'寄付した日 '+r.don.replaceAll('-','/'):'',whoL(r),r.time?r.time+'分':'',priceL(r)].filter(Boolean).map(esc).join('・');
function drawAll(){
 const all=seen();if(flt&&!all.some(r=>r.genre===flt||r.st.includes(flt)))flt='';
 $('ord').innerHTML=chip(['new','star'],'o',ord,x=>x==='new'?'新しい順':'★の多い順');
 $('flt').innerHTML=chip(['',...new Set(KS.flatMap(k=>K[k].g.filter(g=>all.some(r=>r.kind===k&&r.genre===g)))),...SN.filter(t=>all.some(r=>r.st.includes(t)))],'f',flt,x=>x||'すべて',x=>{const r=all.find(r=>r.genre===x);return r&&col(r)});
 const n=s=>s.normalize('NFKC').toLowerCase(),w=n($('q').value).split(/\s+/).filter(Boolean);
 const l=all.filter(r=>(!flt||(r.genre===flt||r.st.includes(flt)))&&w.every(x=>n([r.name,r.shop,r.did,r.area,r.who,r.items,r.steps,r.memo,r.genre,K[r.kind].n,...r.st].join(' ')).includes(x))).sort((a,b)=>(ord==='star'?b.star-a.star:0)||b.date.localeCompare(a.date)||b.at-a.at);
 $('al').innerHTML=l.map(r=>`<button data-v="${esc(r.id)}"><div ${c(r)}>${r.pics.length?img(r.pics[0].t):esc(r.genre)}</div>${only?'':tag(r)}<b>${esc(titleOf(r))}</b>${r.kind==='life'&&!r.star?'':stars(r.star)}<br>${marks(r)}<small>${subs(r).map(x=>esc(x[1])+'<br>').join('')}${esc(r.date.replaceAll('-','/'))}${r.shop&&r.shop!==titleOf(r)?'<br>'+esc(r.shop):''}${r.area?'<br>'+esc(r.area):''}</small></button>`).join('')||`<p>${all.length?'当てはまる記録はありません。':'まだ記録がありません。カレンダーで日付を選んで記録すると、ここに並びます。'}</p>`;
}
// 住所は市町村までにまとめて数える
const town=t=>{const s=t.replace(/^〒?\d{3}-?\d{4}\s*/,'').replace(/^(東京都|北海道|(?:京都|大阪)府|.{2,3}県)\s*/,'');return/^(四日市市|廿日市市|野々市市|東村山市|武蔵村山市|十日町市|大町市|村上市|村山市|羽村市|大村市|田村市)/.exec(s)?.[0]||/^\S+?[市区町村]/.exec(s)?.[0]||t};
function drawSum(mo,all,ym){
 const cnt=(l,f)=>{const m=new Map;for(const r of l){const k=f(r);if(k)m.set(k,(m.get(k)||0)+1)}return[...m].sort((a,b)=>b[1]-a[1]).slice(0,10)};
 const bars=(l,f)=>l.map(([k,n])=>`<div class="bar"><span>${esc(k)}</span><div style="width:${n/l[0][1]*100}%;${f?`background:${f(k)}`:''}"></div><b>${n}回</b></div>`).join('')||'<p>まだ記録がありません。</p>';
 const sum=yen(mo.reduce((s,r)=>s+r.price,0)),of=k=>mo.filter(r=>r.kind===k),tm=mo.filter(r=>r.time),uniq=f=>new Set(mo.map(f).filter(Boolean)).size;
 const each={eat:()=>['外食',of('eat').length+'回'],togo:()=>['テイクアウト',of('togo').length+'回'],cook:()=>['自炊した日',days(of('cook'),ym)+'日'],mail:()=>['お取り寄せ',of('mail').length+'回'],tax:()=>['ふるさと納税',of('tax').length+'件'],trip:()=>['お出かけした日',days(of('trip'),ym)+'日'],life:()=>['出来事',of('life').length+'件']};
 // 寄付は年ごとの合計が大事なので、寄付した日の年で数える
 const gy=all.filter(r=>r.kind==='tax'&&(r.don||r.date).startsWith(Y+'-'));
 const fig={'':[...KS.map(k=>each[k]()),['使ったお金',sum]],
  eat:[['外食した日',days(mo,ym)+'日'],['食べたもの',mo.length+'件'],['行ったお店',uniq(r=>r.shop)+'軒'],['使ったお金',sum]],
  togo:[['テイクアウトした日',days(mo,ym)+'日'],['買ったもの',mo.length+'件'],['買ったお店',uniq(r=>r.shop)+'軒'],['使ったお金',sum]],
  cook:[['自炊した日',days(mo,ym)+'日'],['作った料理',mo.length+'件'],['材料費の合計',sum],['1品の平均時間',tm.length?Math.round(tm.reduce((s,r)=>s+r.time,0)/tm.length)+'分':'−']],
  mail:[['お取り寄せ',mo.length+'件'],['頼んだお店',uniq(r=>r.shop)+'軒'],['産地',uniq(r=>r.area)+'か所'],['使ったお金',sum]],
  tax:[[`${Y}年の寄付金額`,yen(gy.reduce((s,r)=>s+r.price,0))],[`${Y}年の寄付先`,new Set(gy.map(r=>r.shop).filter(Boolean)).size+'自治体'],[`${M}月の返礼品`,mo.length+'件'],[`${M}月の記録の寄付金額`,sum]],
  life:[['出来事',mo.length+'件'],['出来事があった日',days(mo,ym)+'日'],[`${Y}年の出来事`,all.filter(r=>r.date.startsWith(Y+'-')).length+'件'],['かかったお金',sum]],
  trip:[['お出かけした日',days(mo,ym)+'日'],['お出かけ',mo.length+'件'],['行った場所',uniq(r=>r.shop||town(r.area))+'か所'],['使ったお金',sum]]}[only];
 $('fig').innerHTML=fig.map(([k,v])=>`<div><span>${k}</span><b>${v}</b></div>`).join('');
 const ms=[...Array(12)].map((_,i)=>days(all,Y+'-'+pad(i+1)));$('yrT').textContent=`${Y}年の${only==='tax'?'返礼品が届いた日':only==='life'?'出来事があった日':only?K[only].n+'した日':'記録がある日'}`;
 $('yr').innerHTML=ms.map((n,i)=>`<button data-m="${i+1}" aria-pressed="${i+1===M}" aria-label="${i+1}月 ${n}日"><b>${n||''}</b><div style="height:${n/Math.max(10,...ms)*118}px"></div><span>${i+1}</span></button>`).join('');
 const sec=[only?['ジャンル別',bars(cnt(all,r=>r.genre),g=>K[only].c[K[only].g.indexOf(g)])]:['種類別',bars(cnt(all,r=>K[r.kind].n),n=>K[KS.find(k=>K[k].n===n)].col)]];
 const has=k=>only?only===k:KS.includes(k);
 if(has('eat'))sec.push(['よく行くお店',bars(cnt(all,r=>r.kind==='eat'&&r.shop))]);
 if(has('togo'))sec.push(['よく買うお店',bars(cnt(all,r=>r.kind==='togo'&&r.shop))]);
 if(has('trip'))sec.push(['よく行くお出かけ先',bars(cnt(all,r=>r.kind==='trip'&&r.shop))]);
 if(has('cook'))sec.push(['よく作る料理',bars(cnt(all.filter(r=>r.kind==='cook'),r=>r.name))]);
 if(only==='mail')sec.push(['よく頼むお店',bars(cnt(all,r=>r.shop))],['産地別',bars(cnt(all,r=>r.area))]);
 if(only==='tax')sec.push(['よく寄付する自治体',bars(cnt(all,r=>r.shop))],['申し込んだサイト',bars(cnt(all,r=>r.area))]);
 if(has('eat')||has('togo')||has('trip'))sec.push(['場所別',bars(cnt(all.filter(r=>['eat','togo','trip'].includes(r.kind)),r=>town(r.area)))]);
 $('secs').innerHTML=sec.map(([t,h])=>`<section><h2>${t}</h2>${h}</section>`).join('');
 const got=SN.map(t=>[t,all.filter(r=>r.st.includes(t)).length]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);$('stL').innerHTML=got.map(([t,n])=>`<li>${mark(t)}<b>${n}個</b></li>`).join('')||'<li>まだありません。記録するときに選べます。</li>';
}
$('yr').onclick=e=>{const b=e.target.closest('[data-m]');if(b)move(+b.dataset.m-M)};
$('ks').onclick=e=>{const b=e.target.closest('[data-only]');if(!b)return;only=b.dataset.only;if(only&&!edit&&!busy&&only!==kind)setKind(only);draw();$('ks').querySelector('[aria-pressed=true]').focus()};
// 種類を変えたら、その種類にないジャンルとスタンプは外す
const setKind=k=>{if(k==='life'&&kind!=='life')star=0;else if(k!=='life'&&kind==='life'&&!star)star=2;kind=k;if(!K[k].g.includes(genre))genre=K[k].g[0];st=st.filter(t=>K[k].st.includes(t));window.receipt?.clear();formChips()};
$('kin').onclick=e=>{const b=e.target.closest('[data-kind]');if(b&&!busy){setKind(b.dataset.kind);$('kin').querySelector('[aria-pressed=true]').focus()}};
function setForm(r){
 for(const p of fp)if(p.blob)URL.revokeObjectURL(p.url);
 edit=r?r.id:null;fp=r?r.pics.map(p=>({...p})):[];kind=r?r.kind:kind;genre=r?r.genre:genre;star=r?r.star:kind==='life'?0:2;st=r?[...r.st]:[];
 $('name').value=r?r.name:'';$('shop').value=r?r.shop:'';$('area').value=r?r.area:'';$('tel').value=r?r.tel:'';for(const i of['items','steps','link','who','end','did','don'])$(i).value=r?r[i]:'';$('time').value=r?.time||'';$('cpM').hidden=true;window.receipt?.clear();$('memo').value=r?r.memo:'';$('price').value=r?.price||'';$('date').value=r?r.date:sel;
 formState();fail('');$('pdM').hidden=true;formChips();formPics();
}
const formState=()=>{$('fT').textContent=edit?'記録を直す':'記録する';$('save').textContent=edit?'直した内容で保存する':'記録する';$('cancel').hidden=!edit;lists()};
// 入力の候補は市町村だけ。場所の欄には記録した市町村、ふるさと納税の自治体の欄には前に寄付した自治体を出す
const lists=()=>{const put=(i,l)=>{$(i).innerHTML=[...new Set(l)].map(s=>`<option value="${esc(s)}">`).join('')},T=kind==='tax';
 $('shop').toggleAttribute('list',T);if(T)$('shop').setAttribute('list','shops');T?$('area').removeAttribute('list'):$('area').setAttribute('list','areas');
 put('shops',rows.filter(r=>r.kind==='tax').map(r=>r.shop).filter(Boolean));put('areas',rows.filter(r=>r.kind!=='tax').map(r=>town(r.area)).filter(s=>/[市区町村]$/.test(s)))};
// 前に記録したお店を選んだら、場所も入れる
$('shop').onchange=()=>{if(!PL(kind))return;const r=rows.find(r=>r.area&&r.shop===$('shop').value.trim());if(r&&!$('area').value)$('area').value=r.area;const t=rows.find(r=>r.tel&&r.shop===$('shop').value.trim());if(t&&!$('tel').value)$('tel').value=t.tel};
// 前に作った料理の材料や作り方を写して、今日の記録を始める。写真・スタンプ・メモは写さない
const again=r=>{location.hash='calendar';go(today());setForm({...r,pics:[],st:[],memo:'',date:sel});edit=null;formState();draw();$('cpM').hidden=false;setTimeout(()=>to($('f')),80)};
function go(d){if(edit)setForm(null);sel=d;Y=+d.slice(0,4);M=+d.slice(5,7);$('date').value=d;draw()}
const move=n=>{const d=new Date(Y,M-1+n,1),y=d.getFullYear(),m=d.getMonth()+1,t=today();go(t.startsWith(y+'-'+pad(m))?t:key(y,m,1))};
const to=e=>e.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
const startEdit=r=>{sel=r.date;Y=+sel.slice(0,4);M=+sel.slice(5,7);location.hash='calendar';setForm(r);draw();setTimeout(()=>to($('f')),80)};
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('now').onclick=()=>go(today());
$('cal').onclick=e=>{const b=e.target.closest('[data-d]');if(b){go(b.dataset.d);if(innerWidth<=820)to($('day'))}};
$('gen').onclick=e=>{const b=e.target.closest('[data-g]');if(b){genre=b.dataset.g;formChips();$('gen').querySelector('[aria-pressed=true]').focus()}};
$('star').onclick=e=>{const b=e.target.closest('[data-s]');if(b){star=+b.dataset.s;formChips();$('star').querySelector('[aria-pressed=true]').focus()}};
$('stp').onclick=e=>{const b=e.target.closest('[data-t]');if(b){const t=b.dataset.t;st=st.includes(t)?st.filter(x=>x!==t):[...st,t].slice(0,MAX);formChips();$('stp').querySelector(`[data-t="${t}"]`).focus({preventScroll:true})}};
$('telS').onclick=e=>{const s=$('shop').value.trim();if(!s){e.preventDefault();$('shop').focus();return fail('先に行き先を入れてください。')}fail('');$('telS').href=telQ(s,$('area').value.trim())};
$('pick').onclick=()=>$('file').click();
const addFiles=async fs=>{
 const add=fs.filter(f=>f.type.startsWith('image/')||/\.(heic|heif)$/i.test(f.name)).map(f=>({blob:f,url:URL.createObjectURL(f)}));fp.push(...add);formPics();
 // 撮影日がわかれば、日付の欄に入れる。直している記録の日付は変えない
 const was=$('date').value,id=edit,ws=[];for(const p of add){const w=await window.photoDate.when(p.blob);if(w?.sure){p.d=window.photoDate.code(w.t);ws.push(w.t)}}
 if(id||edit||!ws.length||!add.some(p=>fp.includes(p))||$('date').value!==was)return;
 const l=[...new Set(ws.sort((a,b)=>a-b).map(window.photoDate.ymd))];if(l[0]===was&&l.length<2)return;
 $('date').value=l[0];$('pdM').textContent=`日付を、撮影日の${l[0].slice(0,4)}年${jp(l[0])}にしました。${l.length>1?'違う日の写真も混ざっています。':''}`;$('pdM').hidden=false};
$('file').onchange=e=>{addFiles([...e.target.files]);e.target.value=''};
addEventListener('paste',e=>{const f=[...e.clipboardData?.files||[]];if(f.length&&!$('vCal').hidden){e.preventDefault();addFiles(f)}});
$('fp').onclick=e=>{const b=e.target.closest('[data-rm]');if(b&&!busy){const[p]=fp.splice(+b.dataset.rm,1);if(p.blob)URL.revokeObjectURL(p.url);formPics()}};
$('cancel').onclick=()=>{setForm(null);draw()};
// 保存している間は、画面全体を押せなくする。stop を渡すと「途中でやめる」だけ押せる
let lkOn=false;const lock=(t,stop)=>{$('lkT').textContent=t;$('lkS').hidden=!stop;$('lkS').onclick=()=>{$('lkS').hidden=true;stop?.()};lkOn=true;if(!$('lk').open)$('lk').showModal()},unlock=()=>{lkOn=false;if($('lk').open)$('lk').close()};
$('lk').oncancel=e=>e.preventDefault();$('lk').onclose=()=>{if(lkOn)$('lk').showModal()};
addEventListener('beforeunload',e=>{if(lkOn)e.preventDefault()});
$('f').onsubmit=async e=>{
 e.preventDefault();if(!S||busy)return;
 const name=$('name').value.trim(),price=num($('price').value),time=num($('time').value),lk=$('link').value.trim(),T=kind==='trip',C=kind==='cook',X=!!MA[kind],E=kind==='eat'||kind==='togo',end=T?$('end').value:'',val=(i,ok)=>ok?$(i).value.trim():'',date=$('date').value;
 const shop=val('shop',E||X||T),did=val('did',T);if(PL(kind)?!name&&!shop&&!did:!name)return fail(PL(kind)?`行き先か食べたもの${T?'か、したこと':''}を入れてください。`:K[kind].name+'を入れてください。');if(Number.isNaN(price))return fail('お金は数字で入れてください。');if(C&&Number.isNaN(time))return fail('かかった時間は、分の数字で入れてください。');if((C||X)&&lk&&!okLink(lk))return fail('リンクは https:// から始まるものを入れてください。');if(end&&end<date)return fail('最終日は、初日より後の日にしてください。');if(!okDate(date))return fail('日付を選んでください。');
 const old=rows.find(r=>r.id===edit),id=edit,made=[],v={kind,date,end:end>date?end:'',name,items:val('items',C),steps:val('steps',C),link:C||X?okLink(lk):'',time:C?time:0,who:val('who',T||kind==='life'),shop,did,don:val('don',kind==='tax'),area:val('area',!C),tel:(E||T?$('tel').value:'').normalize('NFKC').replace(/[ー−‐–—]/g,'-').trim(),genre,star,st,price,memo:$('memo').value.trim(),at:old?old.at:Date.now()};
 busy=true;$('save').disabled=true;$('cancel').disabled=true;fail('');const all=fp.filter(p=>p.blob).length;let nth=0;lock(all?'写真を保存しています':'保存しています');
 try{
  const pics=[];
  for(const p of fp){if(!p.blob){pics.push({f:p.f,t:p.t,...(p.d?{d:p.d}:{})});continue}
   lock(`写真を保存しています（${++nth} / ${all}枚）`);let a,b;
   try{a=await shrink(p.blob,1400);b=await shrink(p.blob,360)}catch{throw{say:'読み込めない写真がありました。JPEGかPNGの写真でお試しください。'}}
   const n={f:await S.addPhoto(a)};n.t=n.f;made.push(n);n.t=await S.addPhoto(b);pics.push({...n,...(p.d?{d:p.d}:{})})}
  await S.put(id,{...v,pics});
  drop(old?.pics.filter(p=>!pics.some(q=>q.f===p.f)));sel=date;Y=+date.slice(0,4);M=+date.slice(5,7);unlock();setForm(null);draw();if(location.hash==='#add'){$('okT').textContent=`${jp(date)}に記録しました。`;$('okM').hidden=false;scrollTo(0,0)}else to($('day'));
 }catch(x){drop(made);fail(x?.say||(/quota/i.test(x?.code||x?.name||'')?'保存できる量がいっぱいです。':'保存できませんでした。もう一度お試しください。'))}
 unlock();busy=false;$('save').disabled=$('cancel').disabled=false;formState();
};
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-v],[data-e],[data-x],[data-again]');if(!b)return;const r=rows.find(r=>r.id===(b.dataset.v||b.dataset.e||b.dataset.x||b.dataset.again));if(!r||busy)return;
 if(b.dataset.e)return startEdit(r);if(b.dataset.again)return again(r);
 if(b.dataset.v){open=r;$('pvP').innerHTML=r.pics.map(p=>img(p.f)).join('');$('pvT').innerHTML=`<h2>${tag(r)}${esc(titleOf(r))}</h2>${r.kind==='life'&&!r.star?'':stars(r.star)}${subH(r)}<div>${marks(r)}</div><small>${esc(r.date.slice(0,4))}年${jp(r.date)}</small><small>${info(r)}</small>${r.memo?`<p>${esc(r.memo)}</p>`:''}${recipe(r,'open')}${map(r)}`;$('pvA').hidden=r.kind!=='cook';$('pvC').hidden=!$('vCal').hidden;$('pv').showModal();$('pv').scrollTop=0;return hydrate()}
 try{b.disabled=true;await S.del(r.id);if(edit===r.id)setForm(null);if(gone)drop(gone.pics);gone=r;$('toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$('toast').hidden=true;if(gone===r){gone=null;drop(r.pics)}},8000);draw()}
 catch{b.disabled=false;note('消せませんでした。もう一度お試しください。')}
});
$('undo').onclick=async()=>{if(!gone)return;clearTimeout(tt);const{id,...v}=gone;try{await S.put(id,v);gone=null;$('toast').hidden=true}catch{note('元に戻せませんでした。もう一度お試しください。')}};
$('pvX').onclick=()=>$('pv').close();$('pv').onclick=e=>{if(e.target===$('pv'))$('pv').close()};$('pvC').onclick=()=>{$('pv').close();if(!open||busy)return;const d=open.date;location.hash='calendar';go(d);setTimeout(()=>to($(innerWidth<=820?'day':'cs')),80)};$('pvA').onclick=()=>{$('pv').close();if(open&&!busy)again(open)};$('pvE').onclick=()=>{$('pv').close();if(open&&!busy)startEdit(open)};
$('q').oninput=()=>{drawAll();hydrate()};
$('ord').onclick=e=>{const b=e.target.closest('[data-o]');if(b){ord=b.dataset.o;draw()}};$('flt').onclick=e=>{const b=e.target.closest('[data-f]');if(b){flt=b.dataset.f;draw()}};
$('okG').onclick=()=>{location.hash='calendar';setTimeout(()=>to($('day')),80)};
// 「記録」を開いたとき、まだ何も入れていなければ日付を今日にする
addEventListener('hashchange',()=>{if(location.hash==='#add'&&!edit&&!busy&&!fp.length&&!$('name').value&&!$('shop').value)$('date').value=today();draw();scrollTo(0,0)});
// 文字を入力している間は下のメニューを隠す。押している途中で戻すとタップを横取りするので、少し待って戻す
let ty=0;const typing=()=>!!document.activeElement?.matches('input:not([type=file],[type=checkbox]),textarea'),bar=()=>{clearTimeout(ty);if(typing())document.body.classList.add('ty');else ty=setTimeout(()=>document.body.classList.toggle('ty',typing()),400)};
for(const t of['focusin','focusout','pointerdown','pointerup'])addEventListener(t,()=>setTimeout(bar),true);
// スマホではカレンダーを1画面ぴったりにする
const fit=new ResizeObserver(()=>{const s=document.documentElement.style,t=document.querySelector('.tabs').offsetHeight;if(t){s.setProperty('--tb',t+'px');s.setProperty('--hh',document.querySelector('header').offsetHeight+$('note').offsetHeight+t+'px')}});
for(const e of[document.querySelector('.tabs'),document.querySelector('header'),$('note')])fit.observe(e);
// 書き出しと取り込み（配布用だけ）
const say=t=>$('bkT').textContent=t;
$('ex').onclick=async()=>{say('書き出しています…');try{const b=await S.exportAll(),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=`tabetabi-${today()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000);say('書き出しました。')}catch{say('書き出せませんでした。もう一度お試しください。')}};
if(window.moveJisui)window.moveJisui().then(n=>{$('mv').hidden=!n;if(n)$('mv').textContent=`自炊カレンダーの記録を移す（${n}件）`});
$('mv').onclick=async()=>{$('mv').disabled=true;say('移しています…');try{const n=await S.moveIn((id,v)=>okDate(v?.date)?clean(id,{...v,kind:'cook'}):null);say(`${n}件を移しました。自炊カレンダーのほうの記録も残っています。`);$('mv').hidden=true}catch{say('移せませんでした。もう一度お試しください。')}$('mv').disabled=false};
$('im').onclick=()=>$('imF').click();
$('imF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;say('取り込んでいます…');try{const n=await S.importAll(f,(id,v)=>okId(id)&&okDate(v?.date)?clean(id,v):null);say(`${n}件を取り込みました。`)}catch{say('取り込めませんでした。このカレンダーで書き出したファイルを選んでください。')}};

const start=async s=>{
 if(s?.sel){sel=s.sel;Y=s.Y;M=s.M}setForm(null);
 if(s?.v){edit=s.edit;kind=K[s.kind]?s.kind:kind;genre=s.genre;star=s.star;st=s.st||[];fp=s.fp;for(const i in s.v)$(i).value=s.v[i];formState();formChips();if(s.lost)fail('画面が新しくなったため、写真をもう一度選んでください。')}
 draw();
 const slow=setTimeout(()=>note('記録をまだ読み込めていません。通信の状態をご確認ください。'),10000);
 try{const st=await window.makeStore((l,ok)=>{rows=l.map(([id,v])=>clean(id,v)).filter(r=>okDate(r.date));if(ok){clearTimeout(slow);note('')}draw();formState()},()=>{clearTimeout(slow);note('保存先につながりません。ページを開き直してください。');$('save').disabled=true},u=>window.theme.set(u,false));
  S=st;if(st.saveUi)window.theme.save=st.saveUi;$('bk').hidden=!S.exportAll;$('save').disabled=false;formPics();draw()}
 catch{clearTimeout(slow);note('保存先を開けませんでした。プライベートモードになっていないかをご確認のうえ、ページを開き直してください。')}
};
window.app={whoL,lock,unlock,PL,MA,shopL,areaL,priceL,titleOf,num,today,esc,taken:()=>new Set(rows.flatMap(r=>r.pics.map(p=>p.d)).filter(Boolean)),redraw:draw,get store(){return S},shrink,setDate:d=>{$('date').value=d},mapUrl,find:id=>rows.find(r=>r.id===id),url,clean,okDate,jp,STAR,STAMP,SN,K,get KS(){return KS},inOrder,count:k=>rows.filter(r=>r.kind===k).length,col,until,get kind(){return kind},get only(){return only},get open(){return open}};
// 設定で種類の表示や順番が変わったら、画面を作り直す
window.theme.onkinds=()=>{const l=shown();if(l.join()===KS.join())return;KS=l;if(KS.length===1)only=KS[0];else if(only&&!KS.includes(only)||$('ks').hidden)only='';
 if(!edit&&(!KS.includes(kind)||!$('name').value&&!$('shop').value&&!fp.length))setKind(only||KS[0]);else formChips();draw()};
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({sel,Y,M,edit,kind,genre,star,st,fp:fp.filter(p=>!p.blob),lost:fp.some(p=>p.blob),v:Object.fromEntries(['name','shop','area','tel','items','steps','link','time','who','end','did','don','memo','price','date'].map(i=>[i,$(i).value]))}));
hot?.ready?hot.ready(start):start(hot?.data??{});
}
