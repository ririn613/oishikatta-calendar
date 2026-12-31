// 歯車ボタンの設定画面
{
const T=window.theme,$=i=>document.getElementById(i),MODE=[['auto','スマホに合わせる'],['light','明るい'],['dark','暗い']];
const A=window.app;
const draw=()=>{
 const o=A.inOrder(),on=k=>A.KS.includes(k);
 $('stG').innerHTML=o.map((k,i)=>`<li><label><input type="checkbox" data-on="${k}" ${on(k)?'checked':''} ${on(k)&&A.KS.length===1?'disabled':''}><span class="dot" style="--c:${A.K[k].col}">${A.K[k].n}</span></label><button type="button" data-mv="-1" data-k="${k}" aria-label="${A.K[k].n}を上へ" ${i?'':'disabled'}>↑</button><button type="button" data-mv="1" data-k="${k}" aria-label="${A.K[k].n}を下へ" ${i<o.length-1?'':'disabled'}>↓</button></li>`).join('');
 const n=o.filter(k=>!on(k)).reduce((s,k)=>s+A.count(k),0);$('stN2').textContent=n?`隠している種類の記録が${n}件あります。消えていないので、チェックを入れると戻ります。`:'チェックを外した種類は、記録も一緒に隠れます。消えるわけではありません。';
 const own=T.LIST.some(x=>x[1]===T.color);
 $('stC').innerHTML=T.LIST.map(([n,k])=>`<button type="button" data-k="${k}" aria-pressed="${k===T.color}"><i style="background:${k}"></i>${n}</button>`).join('');
 $('stM').innerHTML=MODE.map(([k,n])=>`<button type="button" data-m="${k}" aria-pressed="${k===T.mode}">${n}</button>`).join('');
 $('stK').value=T.color;$('stKL').classList.toggle('on',!own);
};
T.onset=draw;draw();
$('stO').onclick=()=>{draw();$('se').showModal();$('se').scrollTop=0};
$('stC').onclick=e=>{const b=e.target.closest('[data-k]');if(b){T.set({color:b.dataset.k});$('stC').querySelector('[aria-pressed=true]')?.focus()}};
$('stG').onchange=e=>{const k=e.target.dataset.on;if(!k)return;const h=new Set(T.hide);e.target.checked?h.delete(k):h.add(k);T.set({hide:[...h]});$('stG').querySelector(`[data-on="${k}"]`)?.focus()};
$('stG').onclick=e=>{const b=e.target.closest('[data-mv]');if(!b)return;const o=A.inOrder(),k=b.dataset.k,m=+b.dataset.mv,i=o.indexOf(k);if(!o[i+m])return;[o[i],o[i+m]]=[o[i+m],o[i]];T.set({order:o});
 const q=x=>$('stG').querySelector(`[data-k="${k}"][data-mv="${x}"]:not(:disabled)`);(q(m)||q(-m))?.focus()};
$('stM').onclick=e=>{const b=e.target.closest('[data-m]');if(b){T.set({mode:b.dataset.m});$('stM').querySelector('[aria-pressed=true]')?.focus()}};
$('stK').oninput=e=>T.apply({...T.get(),color:e.target.value});$('stK').onchange=e=>T.set({color:e.target.value});
$('stR').onclick=()=>T.set({color:T.DEF,mode:'auto'});
$('stX').onclick=()=>$('se').close();$('se').onclick=e=>{if(e.target===$('se'))$('se').close()};
}
