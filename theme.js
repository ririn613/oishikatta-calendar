// 画面の色。選んだ色から、見出し・背景・文字の色をまとめて作る。最初の表示で色がちらつかないよう、先に読み込む
{
const R=document.documentElement,KEY='oishikatta-ui',DEF='#ffb238';
const hex=s=>/^#[0-9a-f]{6}$/i.test(s||'')?s.toLowerCase():'';
const lum=h=>{const v=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return v[0]*.2126+v[1]*.7152+v[2]*.0722};
const mix=(p,c)=>`color-mix(in oklab,var(--k) ${p}%,${c})`;
const T=window.theme={
 LIST:[['オレンジ','#ffb238'],['若葉','#a8d468'],['いちご','#ff9eb5'],['トマト','#ef6a4c'],['レモン','#ffdf5a'],['そら','#8ccdf5'],['ミント','#86dcc4'],['ぶどう','#bda4ee'],['チョコ','#8a5a3c'],['すみ','#4a4a4a']],DEF,
 color:DEF,mode:'auto',
 apply(u){
  T.color=hex(u?.color)||DEF;T.mode=['light','dark'].includes(u?.mode)?u.mode:'auto';
  R.style.colorScheme=T.mode==='auto'?'':T.mode;
  const own=T.color===DEF,v={'--k':T.color,'--top':`light-dark(var(--k),${mix(48,'#000')})`,'--on':`light-dark(${lum(T.color)>.2?'#241a12':'#fff'},#fff)`,'--soft':`light-dark(${mix(16,'#fff')},${mix(13,'#17130f')})`,'--bg':`light-dark(${mix(3,'#fffefc')},${mix(5,'#14110e')})`,'--line':`light-dark(${mix(30,'#f1ece6')},${mix(26,'#2b2621')})`,'--ink':`light-dark(${mix(14,'#1d1511')},#f7f0e8)`,'--sub':`light-dark(${mix(16,'#57483c')},${mix(16,'#c9bcae')})`,'--ac':`light-dark(${mix(48,'#1a0f08')},${mix(60,'#fff')})`};
  for(const k in v)own?R.style.removeProperty(k):R.style.setProperty(k,v[k]);
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=T.color;
 },
 // 同じ端末ではすぐ反映し、保存先が使えるページでは別の端末にも届ける
 set(u,far=true){T.apply({color:T.color,mode:T.mode,...u});try{localStorage.setItem(KEY,JSON.stringify({color:T.color,mode:T.mode}))}catch{}T.onset?.();if(far)T.save?.({color:T.color,mode:T.mode})},
};
let u=null;try{u=JSON.parse(localStorage.getItem(KEY))}catch{}T.apply(u);
}
