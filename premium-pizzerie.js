/* Regia premium: nessun ciclo continuo a pagina ferma, letture solo alla misura. */
(() => {
 'use strict';
 const body=document.body;if(!body.dataset.premium)return;
 const hero=document.querySelector('.premium-hero'),pizza=hero.querySelector('.premium-pizza'),kebab=hero.querySelector('.premium-kebab'),rings=[...hero.querySelectorAll('circle')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),coarse=matchMedia('(pointer:coarse)');
 let frame=0,heroHeight=1,width=innerWidth,height=innerHeight;
 const clamp=n=>Math.min(1,Math.max(0,n));
 function draw(){frame=0;if(document.hidden)return;const p=reduced.matches?0:clamp(scrollY/heroHeight);pizza.style.transform=`translate3d(0,${p*36}px,0) rotate(${p*(body.dataset.premium==='percoto'?24:-10)}deg)`;if(kebab)kebab.style.transform=`translate3d(0,${-p*22}px,0) rotate(${9-p*7}deg)`;rings.forEach((c,i)=>c.style.strokeDashoffset=String(reduced.matches?0:(1-p)*[24,50][i]));}
 function queue(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
 function measure(){heroHeight=hero.offsetHeight;width=innerWidth;height=innerHeight;queue()}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(innerWidth!==width||(!coarse.matches&&innerHeight!==height))measure()},{passive:true});reduced.addEventListener('change',queue);document.addEventListener('visibilitychange',queue);document.fonts?.ready.then(measure);measure();
})();
