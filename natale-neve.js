/* Effetti decorativi indipendenti da menù, prezzi e lista. */
(() => {
 'use strict';
 if (!document.body.dataset.natale || document.querySelector('.natale-neve')) return;
 const body=document.body, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const canvas=document.createElement('canvas');canvas.className='natale-neve';canvas.setAttribute('aria-hidden','true');body.append(canvas);
 const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return;}
 const button=document.createElement('button');button.type='button';button.className='natale-interruttore';body.append(button);
 document.querySelectorAll('.natale-luci .luce').forEach((g,i)=>g.style.setProperty('--l',i));const garland=document.querySelector('.natale-luci')?.cloneNode(true);
 if(garland){garland.classList.add('natale-luci-persistenti');body.append(garland);}
 const scrollState=()=>body.toggleAttribute('data-natale-scorre',scrollY>120);
 addEventListener('scroll',scrollState,{passive:true});scrollState();
 const twig='<svg viewBox="0 0 300 48" aria-hidden="true"><path d="M0 24h90m120 0h90M80 24l-15-10m4 10L53 36m180-12 15-10m-15 10 16 12" stroke="currentColor" stroke-width="2" fill="none"/><path class="natale-stella" d="m150 4 6 13 15 2-11 10 3 14-13-7-13 7 3-14-11-10 15-2z" fill="#d5ab4f"/><circle cx="93" cy="24" r="5" fill="#a32625"/><circle cx="207" cy="24" r="5" fill="#a32625"/></svg>';
 const sections=[...document.querySelectorAll('main .sezione, main .forno, main .tavolini, main .gruppo')].filter((x,i)=>!x.classList.contains('gruppo')||i%3===0);
 for(const section of sections){const decoration=document.createElement('div');decoration.className='natale-festone';decoration.setAttribute('aria-hidden','true');decoration.innerHTML=twig;section.prepend(decoration);}
 let width=0,height=0,flakes=[],frame=0,last=0,paused=false;
 try{paused=localStorage.getItem('natale-effetti-pausa')==='1';}catch{}
 function resize(){
  width=innerWidth;height=innerHeight;const dpr=Math.min(devicePixelRatio||1,1.5);
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
  flakes=Array.from({length:width<600?90:230},(_,i)=>({x:Math.random()*width,y:Math.random()*height,r:2.2+Math.random()*3.6,speed:40+Math.random()*60,phase:Math.random()*Math.PI*2,crystal:i%6===0}));
 }
 function draw(now){
  frame=0;if(paused||reduced.matches||document.hidden)return;
  const elapsed=last?Math.min((now-last)/1000,.06):0;last=now;
  ctx.clearRect(0,0,width,height);
  for(const flake of flakes){
   flake.y+=flake.speed*elapsed;flake.x+=Math.sin(now/1800+flake.phase)*elapsed*12;
   if(flake.y>height+14){flake.y=-14;flake.x=Math.random()*width;}
   if(flake.x < -12)flake.x=width+12;if(flake.x>width+12)flake.x=-12;
   ctx.save();ctx.translate(flake.x,flake.y);ctx.globalAlpha=1;ctx.lineWidth=1.1;ctx.shadowColor="rgba(40,70,90,.35)";ctx.shadowBlur=4;
   ctx.strokeStyle='rgba(45,75,90,.75)';ctx.fillStyle='#fffef5';
   if(flake.crystal){const r=flake.r*2.6;ctx.beginPath();for(let j=0;j<6;j++){const a=j*Math.PI/3;ctx.moveTo(0,0);ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);}ctx.strokeStyle='rgba(67,100,114,.28)';ctx.lineWidth=1.8;ctx.stroke();ctx.strokeStyle='#fffef5';ctx.lineWidth=.8;ctx.stroke();}
   else{ctx.beginPath();ctx.arc(0,0,flake.r,0,Math.PI*2);ctx.fill();ctx.stroke();}ctx.restore();
  }
  frame=requestAnimationFrame(draw);
 }
 function sync(){
  cancelAnimationFrame(frame);frame=0;last=0;
  const stopped=paused||reduced.matches||document.hidden;
  if(stopped)body.classList.add('natale-regia-conclusa');
  body.toggleAttribute('data-natale-fermo',stopped);canvas.hidden=stopped;
  button.disabled=reduced.matches;button.setAttribute('aria-pressed',String(!paused&&!reduced.matches));
  button.textContent=reduced.matches?'❄ Effetti ridotti':paused?'❄ Attiva la neve':'❄ Ferma gli effetti';
  if(!stopped)frame=requestAnimationFrame(draw);else ctx.clearRect(0,0,width,height);
 }
 button.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('natale-effetti-pausa',paused?'1':'0');}catch{}sync();});
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 addEventListener('resize',resize,{passive:true});addEventListener('pagehide',()=>{cancelAnimationFrame(frame);frame=0;});addEventListener('pageshow',sync);
 resize();sync();
 setTimeout(()=>body.classList.add('natale-regia-conclusa'),4300);
})();
