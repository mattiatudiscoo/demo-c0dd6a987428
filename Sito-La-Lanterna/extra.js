(()=>{
 const h=document.querySelector('header'),r=document.documentElement;
 const misura=()=>r.style.setProperty('--hh',Math.round(h.getBoundingClientRect().height)+'px');
 misura();addEventListener('resize',misura);
 const su=document.createElement('button');su.type='button';su.className='torna-su';su.hidden=true;su.setAttribute('aria-label','Torna in cima');su.textContent='↑';
 su.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
 document.body.append(su);
 let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;su.hidden=scrollY<innerHeight*1.2})},{passive:true});
})();
