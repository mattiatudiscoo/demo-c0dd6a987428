(() => {
 'use strict';const P=window.PREZZI,body=document.body;if(!P)return;
 const phone=P.contatto.telefono.replace(/\D/g,''),tel='tel:+'+(phone.length>10&&phone.startsWith('39')?phone:'39'+phone),email='mailto:'+P.contatto.email;
 document.querySelectorAll('[data-call]').forEach(a=>a.href=tel);document.querySelectorAll('[data-email]').forEach(a=>a.href=email);document.querySelectorAll('[data-phone]').forEach(a=>a.textContent=P.contatto.telefono);document.querySelectorAll('[data-mail-label]').forEach(a=>a.textContent=P.contatto.email);document.querySelectorAll('[data-contact-name]').forEach(a=>a.textContent=P.contatto.nome);
 document.querySelectorAll('[data-page]').forEach(a=>{if(a.tagName==='A'&&a.dataset.page===body.dataset.page)a.setAttribute('aria-current','page')});
 const reduced=matchMedia('(prefers-reduced-motion:reduce)'),groups=[...document.querySelectorAll('.studio-ring')].map(el=>({el,circles:[...el.querySelectorAll('circle')],top:0,height:1}));let frame=0;
 function draw(){frame=0;if(document.hidden)return;for(const g of groups){const p=reduced.matches?1:Math.max(0,Math.min(1,(scrollY+innerHeight-g.top)/(g.height+innerHeight)));g.circles.forEach((c,i)=>c.style.strokeDashoffset=String((1-p)*(i?65:35)));}}
 function queue(){if(!frame&&!document.hidden)frame=requestAnimationFrame(draw)}function measure(){for(const g of groups){const box=g.el.parentElement.getBoundingClientRect();g.top=box.top+scrollY;g.height=box.height}queue()}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',measure,{passive:true});reduced.addEventListener('change',queue);document.addEventListener('visibilitychange',queue);document.fonts?.ready.then(measure);measure();
})();
