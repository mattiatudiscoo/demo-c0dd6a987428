/* Effetti decorativi indipendenti da menù, prezzi e lista. */
(() => {
 'use strict';
 if (!document.body.dataset.natale || document.querySelector('.natale-neve')) return;
 const body=document.body, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const canvas=document.createElement('div');canvas.className='natale-neve';canvas.setAttribute('aria-hidden','true');body.append(canvas);
 const button=document.createElement('button');button.type='button';button.className='natale-interruttore';body.append(button);
 document.querySelectorAll('.natale-luci .luce').forEach((g,i)=>g.style.setProperty('--l',i));const garland=document.querySelector('.natale-luci')?.cloneNode(true);
 if(garland){garland.classList.add('natale-luci-persistenti');body.append(garland);}
 let scrolled;
 const scrollState=()=>{const next=scrollY>120;if(next!==scrolled){scrolled=next;body.toggleAttribute('data-natale-scorre',next);}};
 addEventListener('scroll',scrollState,{passive:true});scrollState();
 const twig='<svg viewBox="0 0 300 48" aria-hidden="true"><path d="M0 24h90m120 0h90M80 24l-15-10m4 10L53 36m180-12 15-10m-15 10 16 12" stroke="currentColor" stroke-width="2" fill="none"/><path class="natale-stella" d="m150 4 6 13 15 2-11 10 3 14-13-7-13 7 3-14-11-10 15-2z" fill="#d5ab4f"/><circle cx="93" cy="24" r="5" fill="#a32625"/><circle cx="207" cy="24" r="5" fill="#a32625"/></svg>';
 const sections=[...document.querySelectorAll('main .sezione, main .forno, main .tavolini, main .gruppo')].filter((x,i)=>!x.classList.contains('gruppo')||i%3===0);
 for(const section of sections){const decoration=document.createElement('div');decoration.className='natale-festone';decoration.setAttribute('aria-hidden','true');decoration.innerHTML=twig;section.prepend(decoration);}
 // Con la scena a scorrimento in vista resta un solo strato di neve: meno livelli a schermo intero sotto gli oggetti che ruotano.
 const scena=document.querySelector('.ss');
 if(scena&&'IntersectionObserver' in window)new IntersectionObserver(e=>body.toggleAttribute('data-natale-scena',e[0].isIntersecting),{rootMargin:'80px'}).observe(scena);
 // Regolatore: se durante lo scorrimento troppi fotogrammi superano i 40 ms, neve e luci fisse si spengono da sole.
 {let last=0,bad=0,n=0,on=false,idle;
  const tick=t=>{if(!on)return;if(last){n++;if(t-last>40)bad++;}last=t;if(n>=60){if(bad>=5)body.setAttribute('data-natale-leggero','');n=0;bad=0;}requestAnimationFrame(tick);};
  addEventListener('scroll',()=>{if(!on){on=true;last=0;n=0;bad=0;requestAnimationFrame(tick);}clearTimeout(idle);idle=setTimeout(()=>{on=false;},300);},{passive:true});}
 let paused=false;
 // Tre strati ripetibili: numero fisso di animazioni, senza un layer per fiocco.
 function build(){
  canvas.textContent='';
  for(let i=0;i<3;i++){const layer=document.createElement('span');layer.className='natale-neve-strato';canvas.append(layer);}
 }
 try{paused=localStorage.getItem('natale-effetti-pausa')==='1';}catch{}
 function sync(){
  const stopped=paused||reduced.matches||document.hidden;
  if(stopped)body.classList.add('natale-regia-conclusa');
  body.toggleAttribute('data-natale-fermo',stopped);canvas.hidden=stopped;
  button.disabled=reduced.matches;button.setAttribute('aria-pressed',String(!paused&&!reduced.matches));
  const label=reduced.matches?'❄ Effetti ridotti':paused?'❄ Attiva la neve':'❄ Ferma gli effetti';button.textContent=label;button.setAttribute('aria-label',label.slice(2));
 }
 button.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('natale-effetti-pausa',paused?'1':'0');}catch{}sync();});
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 addEventListener('pageshow',sync);
 build();sync();
 setTimeout(()=>body.classList.add('natale-regia-conclusa'),4300);
})();
