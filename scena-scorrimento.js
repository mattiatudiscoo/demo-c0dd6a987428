/* Scena guidata dallo scorrimento: gli oggetti ruotano e si spostano, i testi cambiano. */
(() => {
 'use strict';
 const sec=document.querySelector('.ss');if(!sec)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'),steps=[...sec.querySelectorAll('.ss-passo')],bar=sec.querySelector('.ss-barra i');
 let cfg;try{cfg=JSON.parse(sec.dataset.ss);}catch{return;}
 const items=[...sec.querySelectorAll('.ss-oggetto')].map(el=>({el,k:cfg.oggetti[el.dataset.o]||[]}));
 // Inserire data-foto soltanto dopo aver ricevuto foto autorizzate. Nessuna richiesta a URL vuoti.
 function notaImmagini(){const note=sec.querySelector('.ss-nota'),real=items.filter(({el})=>el.classList.contains('ss-foto-reale')).length;if(note)note.textContent=real===items.length?'Foto del locale':real?'Foto del locale e immagini illustrative':'Immagini illustrative';}
 items.forEach(({el})=>{
  const img=el.querySelector('img[data-foto]');if(!img)return;
  const initial=img.getAttribute('src'),photo=img.dataset.foto.trim(),alt=img.alt;
  const candidates=[...new Set([photo,initial,img.dataset.ripiego].filter(Boolean))];let index=0;
  img.addEventListener('error',()=>{el.classList.remove('ss-foto-reale');img.alt=alt;notaImmagini();if(++index<candidates.length)img.src=candidates[index];});
  img.addEventListener('load',()=>{const real=Boolean(photo)&&img.getAttribute('src')===photo;el.classList.toggle('ss-foto-reale',real);img.alt=real?img.dataset.altFoto||'Foto del prodotto fornita dal locale':alt;notaImmagini();});
  if(photo)img.src=photo;
 });
 const cuts=cfg.passi,clamp=n=>Math.min(1,Math.max(0,n)),ease=t=>t*t*(3-2*t);
 let frame=0,visible=true,current=-1;
 function pose(k,p){
  if(!k.length)return[0,0,0,1,1];
  if(p<=k[0][0])return k[0].slice(1);
  for(let i=1;i<k.length;i++)if(p<=k[i][0]){const a=k[i-1],b=k[i],t=ease((p-a[0])/(b[0]-a[0]||1));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*t);}
  return k[k.length-1].slice(1);
 }
 function draw(){
  frame=0;if(!visible||document.hidden||reduced.matches)return;
  const r=sec.getBoundingClientRect(),p=clamp(-r.top/Math.max(1,sec.offsetHeight-innerHeight));
  for(const {el,k} of items){const [x,y,rot,s,o]=pose(k,p);el.style.transform=`translate3d(${x.toFixed(2)}%,${y.toFixed(2)}%,0) rotate(${rot.toFixed(1)}deg) scale(${s.toFixed(3)})`;el.style.opacity=o.toFixed(2);}
  let n=0;while(n<cuts.length&&p>=cuts[n])n++;
  if(n!==current){current=n;steps.forEach((s,i)=>{s.classList.toggle('attivo',i===n);s.inert=i!==n;});}
  if(bar)bar.style.transform=`scaleX(${p.toFixed(3)})`;
 }
 const queue=()=>{if(!frame&&visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(draw);};
 function sync(){
  sec.classList.toggle('ss-fermo',reduced.matches);
  if(reduced.matches){cancelAnimationFrame(frame);frame=0;items.forEach(({el})=>{el.style.transform='';el.style.opacity='';});steps.forEach(s=>{s.classList.add('attivo');s.inert=false;});}
  else{current=-1;steps.forEach(s=>{s.classList.remove('attivo');s.inert=true;});queue();}
 }
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});reduced.addEventListener('change',sync);
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else queue();});
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)queue();else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'120px'}).observe(sec);
 sync();
})();
