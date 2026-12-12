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
 let paused=false;
 // Neve in CSS: la anima il compositor del browser, quindi non si ferma durante lo scorrimento col dito (il disegno in JS sì, su iPhone).
 const flakes=[];
 function build(){
  const count=innerWidth<600?34:70;canvas.textContent='';
  for(let i=0;i<count;i++){const f=document.createElement('i'),size=5+Math.random()*7;
   f.style.cssText='left:'+(Math.random()*100).toFixed(1)+'%;width:'+size.toFixed(1)+'px;height:'+size.toFixed(1)+'px;--dx:'+((Math.random()-.5)*90).toFixed(0)+'px;animation-duration:'+(9+Math.random()*9).toFixed(1)+'s;animation-delay:-'+(Math.random()*18).toFixed(1)+'s';
   canvas.append(f);}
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
