/* Scena guidata dallo scorrimento: gli oggetti ruotano e si spostano, i testi cambiano. */
(() => {
 'use strict';
 const sec=document.querySelector('.ss');if(!sec)return;
 const reduced=matchMedia(document.body.hasAttribute('data-premium')?'(prefers-reduced-motion: reduce), (max-height:650px)':'(prefers-reduced-motion: reduce)'),steps=[...sec.querySelectorAll('.ss-passo')],bar=sec.querySelector('.ss-barra i');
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
 // Decodifica anticipata: le immagini sono già pronte quando la scena parte, senza blocco al primo movimento.
 const warm=()=>items.forEach(({el})=>{const img=el.querySelector('img');if(!img)return;img.decoding='async';img.decode?.().catch(()=>{});});
 if(document.readyState==='complete')warm();else addEventListener('load',warm,{once:true});
 const cuts=cfg.passi,clamp=n=>Math.min(1,Math.max(0,n)),ease=t=>t*t*(3-2*t);
 sec.classList.add('ss-guidata');
 // Finestre disgiunte: prima esce il testo corrente, poi entra il successivo.
 // Le pose dipendono solo dallo scroll, senza timer o transizioni accodate.
 function textPose(p){
  const band=.065;
  steps.forEach((s,i)=>{
   const enter=i===0?1:ease(clamp((p-cuts[i-1])/band));
   const leave=i===steps.length-1?0:ease(clamp((p-(cuts[i]-band))/band));
   const opacity=enter*(1-leave),y=(1-enter)*18-leave*18;
   const o=opacity.toFixed(4),transform=`translate3d(0,${y.toFixed(2)}px,0)`,hidden=String(opacity<.01);
   if(s.style.opacity!==o)s.style.opacity=o;if(s.style.transform!==transform)s.style.transform=transform;
   if(s.inert!==(opacity<.05))s.inert=opacity<.05;if(s.getAttribute('aria-hidden')!==hidden)s.setAttribute('aria-hidden',hidden);
  });
 }
 // Animazione nativa solo sui motori Chromium: in Safari l'implementazione di ViewTimeline scatta, meglio il calcolo a ogni frame.
 const nativeMotion=typeof ViewTimeline==='function'&&navigator.userAgent.includes('Chrome/');let nativeAnimations=[];
 function nativeSetup(){
  nativeAnimations.forEach(a=>a.cancel());nativeAnimations=[];
  if(!nativeMotion||reduced.matches)return;
  try{
   const timeline=new ViewTimeline({subject:sec,axis:'block'}),options={timeline,rangeStart:'contain 0%',rangeEnd:'contain 100%',fill:'both'};
   for(const {el,k} of items)nativeAnimations.push(el.animate(k.map(([offset,x,y,r,s,o])=>({offset,transform:`translate3d(${x}%,${y}%,0) rotate(${r}deg) scale(${s})`,opacity:o,easing:'ease-in-out'})),options));
   if(bar)nativeAnimations.push(bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],options));
  }catch{nativeAnimations.forEach(a=>a.cancel());nativeAnimations=[];}
 }
 let frame=0,visible=true,current=-1,start=0,distance=1,previousP=-1;
 let viewportWidth=innerWidth,viewportHeight=innerHeight;
 function measure(){start=sec.getBoundingClientRect().top+scrollY;distance=Math.max(1,sec.offsetHeight-innerHeight);previousP=-1;queue();}
 function pose(k,p){
  if(!k.length)return[0,0,0,1,1];
  if(p<=k[0][0])return k[0].slice(1);
  for(let i=1;i<k.length;i++)if(p<=k[i][0]){const a=k[i-1],b=k[i],t=ease((p-a[0])/(b[0]-a[0]||1));return a.slice(1).map((v,j)=>v+(b[j+1]-v)*t);}
  return k[k.length-1].slice(1);
 }
 function draw(){
  frame=0;if(!visible||document.hidden||reduced.matches)return;
  const p=clamp((scrollY-start)/distance);if(p===previousP)return;previousP=p;
  if(!nativeAnimations.length)for(const item of items){const {el,k}=item,[x,y,rot,s,o]=pose(k,p),transform=`translate3d(${x.toFixed(2)}%,${y.toFixed(2)}%,0) rotate(${rot.toFixed(1)}deg) scale(${s.toFixed(3)})`,opacity=o.toFixed(2);if(item.transform!==transform){el.style.transform=transform;item.transform=transform;}if(item.opacity!==opacity){el.style.opacity=opacity;item.opacity=opacity;}}
  let n=0;while(n<cuts.length&&p>=cuts[n])n++;
  if(n!==current){current=n;steps.forEach((s,i)=>s.classList.toggle('attivo',i===n));}
  textPose(p);
  if(bar&&!nativeAnimations.length)bar.style.transform=`scaleX(${p.toFixed(3)})`;
 }
 const queue=()=>{if(!frame&&visible&&!document.hidden&&!reduced.matches)frame=requestAnimationFrame(draw);};
 function sync(){
  previousP=-1;items.forEach(item=>{item.transform=null;item.opacity=null;});sec.classList.toggle('ss-fermo',reduced.matches);nativeSetup();
  if(reduced.matches){cancelAnimationFrame(frame);frame=0;items.forEach(({el})=>{el.style.transform='';el.style.opacity='';});steps.forEach(s=>{s.classList.add('attivo');s.inert=false;s.removeAttribute('aria-hidden');s.style.opacity='';s.style.transform='';});}
  else{current=-1;steps.forEach(s=>{s.classList.remove('attivo');s.inert=true;});measure();}
 }
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',()=>{if(innerWidth!==viewportWidth||(!matchMedia('(pointer:coarse)').matches&&innerHeight!==viewportHeight)){viewportWidth=innerWidth;viewportHeight=innerHeight;measure();}},{passive:true});reduced.addEventListener('change',sync);
 if('ResizeObserver' in window)new ResizeObserver(()=>{if(!reduced.matches)measure();}).observe(document.querySelector('main')||document.body);
 document.fonts?.ready.then(()=>{if(!reduced.matches)measure();});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else queue();});
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)queue();else{cancelAnimationFrame(frame);frame=0;}},{rootMargin:'120px'}).observe(sec);
 sync();
})();
