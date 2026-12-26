/* Regia premium: nessun ciclo continuo a pagina ferma, letture solo alla misura. */
(() => {
 'use strict';
 const body=document.body;if(!body.dataset.premium)return;
 const hero=document.querySelector('.premium-hero'),pizza=hero.querySelector('.premium-pizza'),kebab=hero.querySelector('.premium-kebab'),rings=[...hero.querySelectorAll('circle')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),coarse=matchMedia('(pointer:coarse)');
 const nastro=document.querySelector('.premium-nastro>div');let frame=0,heroHeight=1,width=innerWidth,height=innerHeight;
 const clamp=n=>Math.min(1,Math.max(0,n));
 function draw(){frame=0;if(document.hidden)return;const p=reduced.matches?0:clamp(scrollY/heroHeight);pizza.style.transform=`translate3d(0,${p*36}px,0) rotate(${p*(body.dataset.premium==='percoto'?24:-10)}deg)`;if(kebab)kebab.style.transform=`translate3d(0,${-p*22}px,0) rotate(${9-p*7}deg)`;rings.forEach((c,i)=>c.style.strokeDashoffset=String(reduced.matches?0:(1-p)*[24,50][i]));if(nastro){const r=nastro.parentNode.getBoundingClientRect();nastro.style.transform=reduced.matches?'none':`translate3d(${Math.round(-clamp((height-r.top)/(height+r.height))*Math.min(900,nastro.scrollWidth/3))}px,0,0)`;}}
 function queue(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}
 function measure(){heroHeight=hero.offsetHeight;width=innerWidth;height=innerHeight;queue()}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',()=>{if(innerWidth!==width||(!coarse.matches&&innerHeight!==height))measure()},{passive:true});reduced.addEventListener('change',queue);document.addEventListener('visibilitychange',queue);document.fonts?.ready.then(measure);measure();
 if('IntersectionObserver' in window&&!reduced.matches){const sel='.premium-manifesto>*,.premium-scelte a,.premium-invito>*,.testa-sez,.gruppo>h3,.locale,.riquadro,.facciata';const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll(sel).forEach(n=>{if(n.getBoundingClientRect().top<innerHeight*.92)return;n.classList.add('rv');io.observe(n)})}
})();
