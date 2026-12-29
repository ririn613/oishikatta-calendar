// レシートから、店名・住所・電話・日付・値段を入力欄に入れる。レシートの画像は保存しない。
// 読み取りの中身（window.readReceipt）は reader.js にあり、ページごとに違う。
{
const A=window.app,$=i=>document.getElementById(i);let turn=0,stop=null;
const say=t=>{$('rcM').hidden=!t;$('rcM').textContent=t||''};
const end=()=>{turn++;stop?.abort();stop=null;$('rc').textContent='レシートから入力'};
const str=(v,n)=>String(v??'').normalize('NFKC').replace(/\s+/g,' ').trim().slice(0,n);
window.receipt={clear(){if(stop)end();say('');$('rcI').innerHTML=''}};
$('rc').onclick=()=>{if(stop){end();say('');return}$('rcF').click()};
$('rcF').onchange=async e=>{
 const f=e.target.files[0];e.target.value='';if(!f)return;
 const my=++turn;stop=new AbortController;$('rc').textContent='読み取りをやめる';$('rcI').innerHTML='';say('レシートを読み取っています。1分ほどかかることがあります。');
 try{
  const r=await window.readReceipt(f,stop.signal,t=>{if(my===turn)say(t)});if(my!==turn)return;
  const put=[],kept=[],set=(id,v,n)=>{if(!v)return;if($(id).value&&$(id).value!==v)kept.push(n);else{$(id).value=v;put.push(n)}};
  set('shop',str(r.shop,80),'お店');set('area',str(r.address,120).replace(/^〒?\s*\d{3}-?\d{4}\s*/,''),'場所');
  const t=str(r.tel,20);if(/^[\d+() -]{6,20}$/.test(t))set('tel',t,'電話');
  const p=A.num(r.total??'');if(p>0)set('price',String(p),'値段');
  const d=str(r.date,10);if(A.okDate(d)&&d<=A.today()){A.setDate(d);put.push('日付')}
  const l=[...new Set((Array.isArray(r.items)?r.items:[]).map(x=>str(x,40)).filter(Boolean))].slice(0,8);
  for(const x of l){const b=document.createElement('button');b.type='button';b.textContent=x;b.onclick=()=>{$('name').value=$('name').value?$('name').value+'、'+x:x;b.remove()};$('rcI').append(b)}
  say(put.length||l.length?`${put.length?put.join('・')+'を入れました。間違いがないかご確認ください。':''}${kept.length?kept.join('・')+'は、先に入っていた内容を残しました。':''}${l.length?'料理名は下の候補を押すと入ります。':''}`:'店名や金額を読み取れませんでした。明るい場所で、まっすぐ撮った写真でお試しください。');
 }catch(x){if(my===turn)say(x?.say||'読み取れませんでした。もう一度お試しください。')}
 if(my===turn){stop=null;$('rc').textContent='レシートから入力'}
};
if(window.readerReady)window.readerReady.then(ok=>{$('rcB').hidden=!ok});else $('rcB').hidden=false;
}
