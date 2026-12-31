// 開いた人数だけを数える（GoatCounter）。記録・写真・共有リンクの中身(#より後ろ)は送らない。CODEが空なら何もしない
(()=>{
 const CODE='ririn413';
 if(!CODE||location.hostname!=='ririn613.github.io')return;
 const hit=(p,t,e)=>{const i=new Image();i.referrerPolicy='no-referrer';i.src='https://'+CODE+'.goatcounter.com/count?'+new URLSearchParams({p,t,...(e?{e:'true'}:{}),rnd:Math.random().toString(36).slice(2)})};
 if(location.hash.startsWith('#send=')){hit('/tabetabi-share','共有された記録を見た');return}
 hit('/tabetabi','たべたびカレンダーを開いた');
 try{const K='tabetabi-counted';if(!localStorage.getItem(K)){localStorage.setItem(K,'1');hit('tabetabi-first','はじめて開いた端末',true)}}catch{}
})();
