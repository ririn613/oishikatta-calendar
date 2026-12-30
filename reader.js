// レシートの読み取り: 画像はこの端末の中だけで文字にして、どこにも送らない
{
const CDN='https://cdn.jsdelivr.net/npm/';let worker=null,tell=()=>{};
const amt=s=>{const m=[...s.matchAll(/\d{1,3}(?:[,.、]\s?\d{3})+(?!\d)|\d+/g)].map(m=>+m[0].replace(/\D/g,'')).filter(v=>v>=10&&v<1e7);return m.at(-1)||0};
const parse=raw=>{
 // 日本語の文字の間に入る空白を取る
 const L=raw.normalize('NFKC').split('\n').map(t=>t.replace(/[ー−‐–—](?=\d)/g,'-').replace(/([^\x00-\x7f])\s+(?=[^\x00-\x7f])/g,'$1').replace(/\s+/g,' ').trim()).filter(Boolean),o={shop:'',address:'',tel:'',date:'',total:0,items:[]};
 const TEL=/(0\d{1,4})\s?[-(.]\s?(\d{1,4})\s?[-).]\s?(\d{3,4})(?!\d)/,ADR=/(東京都|北海道|(?:京都|大阪)府|[^\s\d]{2,3}県)?[^\s\d]{1,8}[市区町村郡][^\s]*.*\d/,DAY=/(20\d\d)\s?[年\/.-]\s?(\d{1,2})\s?[月\/.-]\s?(\d{1,2})/,NO=/合計|小計|税|対象|預|釣|割引|値引|クーポン|点数|現金|カード|クレジット|ペイ|Pay|レジ|伝票|No\.?|番号|担当|人数|領収|TEL|電話|ポイント|残高|計/i;
 for(const t of L){
  if(!o.tel&&!/FAX/i.test(t.split(TEL)[0])){const m=TEL.exec(t);if(m)o.tel=m.slice(1).join('-')}
  if(!o.date){const m=DAY.exec(t);if(m)o.date=`${m[1]}-${m[2].padStart(2,'0')}-${m[3].padStart(2,'0')}`}
  if(!o.address&&!DAY.test(t)&&!/[¥\\]/.test(t)){const s=t.replace(/〒?\s?\d{3}-\d{4}/,'').replace(/^住所[: ]*/,'').replace(TEL,'').replace(/(TEL|電話)[: ]*$/i,'').trim();if(ADR.test(s))o.address=s}
 }
 const sum=re=>{const i=L.findIndex(t=>re.test(t.replace(/\s/g,''))&&!/小計|点数|対象|消費税|内税/.test(t));return i<0?0:amt(L[i].replace(/^.*?(合\s?計|会計|請求額?)/,''))||(/^\D*\d[\d,. ]*\D?$/.test(L[i+1]||'')?amt(L[i+1]):0)};
 o.total=sum(/合計/)||sum(/会計|請求/);
 const head=L.slice(0,7).filter(t=>!TEL.test(t)&&!DAY.test(t)&&t.replace(o.address,'')&&!/領収|レシート|登録番号|毎度|ありがと|来店|明細|〒|TEL|電話|^T\d/i.test(t)&&(t.match(/[ぁ-んァ-ヶ一-龠a-zA-Z]/g)||[]).length>1);
 o.shop=head.find(t=>/[店屋亭庵家]$|食堂|酒場|レストラン|カフェ|寿司|焼肉|ラーメン/.test(t))||head[0]||'';
 const e=L.findIndex(t=>/小計|合計/.test(t)),b=Math.max(0,...L.slice(0,e<0?0:e).map((t,i)=>TEL.test(t)||DAY.test(t)||t===o.shop?i+1:0));
 for(const t of L.slice(b,e<0?0:e)){const m=/^(.*?[ぁ-んァ-ヶ一-龠a-zA-Z).])\s*(?:[xX×*@]?\s?\d{1,2}\s?[点個コ]?\s+)?[¥\\]?\s?(\d{1,3}(?:[,.]\d{3})+|\d{2,5})\D{0,3}$/.exec(t);if(m&&!NO.test(m[1])){const n=m[1].replace(/^[\d*※・.\s]+/,'').replace(/[¥\\*\s]+$/,'').trim();if(n.length>1)o.items.push(n)}}
 return o};
const parseCook=raw=>{
 // 日本語の文字の間に入る空白を取る
 const L=raw.normalize('NFKC').split('\n').map(t=>t.replace(/[※*]/g,' ').replace(/[Yy]?\s?[\\¥]/g,' ¥').replace(/([^\x00-\x7f])\s+(?=[^\x00-\x7f])/g,'$1').replace(/\s+/g,' ').trim()).filter(Boolean),items=[];
 const NO=/合計|小計|税|対象|預|釣|割引|値引|クーポン|点数|現金|カード|クレジット|ペイ|Pay|レジ|伝票|No\.?|番号|担当|人数|領収|TEL|電話|ポイント|残高|単価|単\d|計/i;
 const HEAD=/0\d{1,4}\s?[-(]\s?\d{1,4}\s?[-)]\s?\d{3,4}|20\d\d\s?[年\/.-]\s?\d{1,2}\s?[月\/.-]/;
 const e=L.findIndex(t=>/小計|合計/.test(t.replace(/\s/g,''))),z=e<0?L.length:e,b=Math.max(0,...L.slice(0,z).map((t,i)=>HEAD.test(t)?i+1:0));
 for(const t of L.slice(b,z)){
  const d=/(?:割引|値引).*?(\d{1,4})\D*$/.exec(t);if(d&&items.length){items.at(-1).price=Math.max(0,items.at(-1).price-d[1]);continue}
  const m=/^(.*?[ぁ-んァ-ヶ一-龠a-zA-Z).])\s*(?:[xX×*@]?\s?\d{1,2}\s?[点個コ]?\s+)?[¥\\]?\s?(\d{1,3}(?:[,.]{1,2}\d{3})+|\d{2,5})\D{0,3}$/.exec(t);if(!m||NO.test(m[1]))continue;
  const n=m[1].replace(/^[\d*※・.\s]+/,'').replace(/[¥\\*※\s]+$/,'').trim();if(n.length>1)items.push({name:n,price:+m[2].replace(/\D/g,'')})}
 return{items}};
window.parseReceipt=parse;
const load=src=>new Promise((ok,ng)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=ng;document.head.append(s)});
// 細かい字が読めるように、白黒で大きくし、影のむらを消す
async function prep(file){
 const u=URL.createObjectURL(file),i=new Image;try{i.src=u;await i.decode()}finally{URL.revokeObjectURL(u)}
 const n=i.naturalWidth*i.naturalHeight,k=Math.min(Math.max(1,1400/i.naturalWidth),2.5,Math.sqrt(9e6/n)),c=document.createElement('canvas'),W=c.width=Math.round(i.naturalWidth*k),H=c.height=Math.round(i.naturalHeight*k),g=c.getContext('2d',{willReadFrequently:true});
 g.imageSmoothingQuality='high';g.drawImage(i,0,0,W,H);
 const s=document.createElement('canvas'),sw=s.width=Math.max(1,W>>5),sh=s.height=Math.max(1,H>>5),q=s.getContext('2d',{willReadFrequently:true});q.imageSmoothingQuality='high';q.drawImage(c,0,0,sw,sh);
 const lum=(p,j)=>p[j]*.299+p[j+1]*.587+p[j+2]*.114,sp=q.getImageData(0,0,sw,sh).data,bg=new Float32Array(sw*sh);
 for(let y=0;y<sh;y++)for(let x=0;x<sw;x++){let m=1;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++){const X=x+b,Y=y+a;if(X>=0&&Y>=0&&X<sw&&Y<sh)m=Math.max(m,lum(sp,(Y*sw+X)*4))}bg[y*sw+x]=m}
 const d=g.getImageData(0,0,W,H),p=d.data;for(let y=0;y<H;y++){const r=Math.min(sh-1,y*sh/H|0)*sw;for(let x=0;x<W;x++){const j=(y*W+x)*4,v=Math.min(255,lum(p,j)/bg[r+Math.min(sw-1,x*sw/W|0)]*255);p[j]=p[j+1]=p[j+2]=v}}
 g.putImageData(d,0,0);return c;
}
window.readReceipt=async(file,signal,progress,cook)=>{
 tell=progress;let im;try{im=await prep(file)}catch{throw{say:'この画像は開けませんでした。JPEGかPNGの写真でお試しください。'}}
 worker||=(async()=>{if(!window.Tesseract)await load(CDN+'tesseract.js@7.0.0/dist/tesseract.min.js');
  const w=await Tesseract.createWorker('jpn',1,{workerPath:CDN+'tesseract.js@7.0.0/dist/worker.min.js',corePath:CDN+'tesseract.js-core@7.0.0',langPath:CDN+'@tesseract.js-data/jpn@1.0.0/4.0.0_best_int',logger:m=>{if(m.status==='recognizing text')tell(`レシートを読み取っています（${Math.round(m.progress*100)}%）`);else tell('読み取りの準備をしています。はじめての時は少し時間がかかります。')}});
  await w.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});return w})();
 let w;try{w=await worker}catch{worker=null;throw{say:'読み取りの部品を読み込めませんでした。通信の状態をご確認ください。'}}
 return(cook?parseCook:parse)((await w.recognize(im)).data.text);
};
}
