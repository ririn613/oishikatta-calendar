// 歯車ボタンの設定画面
{
const T=window.theme,$=i=>document.getElementById(i),MODE=[['auto','スマホに合わせる'],['light','明るい'],['dark','暗い']];
const draw=()=>{
 const own=T.LIST.some(x=>x[1]===T.color);
 $('stC').innerHTML=T.LIST.map(([n,k])=>`<button type="button" data-k="${k}" aria-pressed="${k===T.color}"><i style="background:${k}"></i>${n}</button>`).join('');
 $('stM').innerHTML=MODE.map(([k,n])=>`<button type="button" data-m="${k}" aria-pressed="${k===T.mode}">${n}</button>`).join('');
 $('stK').value=T.color;$('stKL').classList.toggle('on',!own);
};
T.onset=draw;draw();
$('stO').onclick=()=>{draw();$('se').showModal();$('se').scrollTop=0};
$('stC').onclick=e=>{const b=e.target.closest('[data-k]');if(b){T.set({color:b.dataset.k});$('stC').querySelector('[aria-pressed=true]')?.focus()}};
$('stM').onclick=e=>{const b=e.target.closest('[data-m]');if(b){T.set({mode:b.dataset.m});$('stM').querySelector('[aria-pressed=true]')?.focus()}};
$('stK').oninput=e=>T.apply({color:e.target.value,mode:T.mode});$('stK').onchange=e=>T.set({color:e.target.value});
$('stR').onclick=()=>T.set({color:T.DEF,mode:'auto'});
$('stX').onclick=()=>$('se').close();$('se').onclick=e=>{if(e.target===$('se'))$('se').close()};
}
