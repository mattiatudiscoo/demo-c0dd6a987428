/* Effetti decorativi indipendenti da menù, prezzi e lista. */
(() => {
 'use strict';
 if (!document.body.dataset.natale || document.querySelector('.natale-neve')) return;
 if(/^((?!chrome|chromium|android|edg).)*safari/i.test(navigator.userAgent))document.body.setAttribute('data-natale-safari','');
 const body=document.body, reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const canvas=document.createElement('div');canvas.className='natale-neve';canvas.setAttribute('aria-hidden','true');body.append(canvas);
 const button=document.createElement('button');button.type='button';button.className='natale-interruttore';body.append(button);
 document.querySelectorAll('.natale-luci .luce').forEach((g,i)=>g.style.setProperty('--l',i));const garland=document.querySelector('.natale-luci')?.cloneNode(true);
 if(garland){garland.classList.add('natale-luci-persistenti');body.append(garland);
  const sv=garland.querySelector('svg'),lem=document.querySelector('[data-natale]')?.getAttribute('data-natale')==='lemeti';
  if(sv){garland.style.height='46px';const cols=['#e8392f','#ffd36b','#fff3c9','#5cc476','#f39a43'];
   const disegna=()=>{const w=Math.max(320,innerWidth),n=Math.max(3,Math.round(w/230)),sg=w/n;let d='M-10 6',b='',k=0;
    for(let i=0;i<n;i++){const x0=i*sg;d+='Q'+(x0+sg/2).toFixed(1)+' 30 '+(x0+sg).toFixed(1)+' 6';
     [.27,.73].forEach(t=>{const x=x0+sg*t,y=6*(1-t)*(1-t)+60*t*(1-t)+6*t*t,c=cols[k++%cols.length];
      b+='<g class="luce"><path d="M'+x.toFixed(1)+' '+y.toFixed(1)+'v8" style="stroke:'+(lem?'#6b4a26':'#1d3a28')+';stroke-width:2;stroke-opacity:1;fill:none"/><ellipse cx="'+x.toFixed(1)+'" cy="'+(y+19).toFixed(1)+'" rx="12" ry="15" fill="'+c+'" opacity=".22"/><ellipse cx="'+x.toFixed(1)+'" cy="'+(y+19).toFixed(1)+'" rx="5.5" ry="8" fill="'+c+'" stroke="rgba(0,0,0,.35)" stroke-width=".8"/></g>';});}
    sv.setAttribute('viewBox','0 0 '+w+' 46');sv.setAttribute('preserveAspectRatio','none');
    sv.innerHTML='<path d="'+d+'" style="fill:none;stroke:rgba(20,35,25,.5);stroke-width:4;stroke-opacity:1"/><path d="'+d+'" style="fill:none;stroke:'+(lem?'#e7c37a':'#f6ecc4')+';stroke-width:1.8;stroke-opacity:1"/>'+b;};
   disegna();addEventListener('resize',disegna,{passive:true});}}
 const header=document.querySelector('[data-testata]');
 if(header&&garland){
  const alignLights=()=>body.style.setProperty('--natale-header',`${Math.ceil(header.getBoundingClientRect().height)+2}px`);
  alignLights();if('ResizeObserver' in window)new ResizeObserver(alignLights).observe(header);else addEventListener('resize',alignLights,{passive:true});
 }
 let scrolled;
 const scrollState=()=>{const next=scrollY>120;if(next!==scrolled){scrolled=next;body.toggleAttribute('data-natale-scorre',next);}};
 addEventListener('scroll',scrollState,{passive:true});scrollState();
 const twig='<svg viewBox="0 0 300 48" aria-hidden="true"><path d="M0 24h90m120 0h90M80 24l-15-10m4 10L53 36m180-12 15-10m-15 10 16 12" stroke="currentColor" stroke-width="2" fill="none"/><path class="natale-stella" d="m150 4 6 13 15 2-11 10 3 14-13-7-13 7 3-14-11-10 15-2z" fill="#d5ab4f"/><circle cx="93" cy="24" r="5" fill="#a32625"/><circle cx="207" cy="24" r="5" fill="#a32625"/></svg>';
 const sections=[...document.querySelectorAll('main .sezione, main .forno, main .tavolini, main .gruppo')].filter((x,i)=>!x.classList.contains('gruppo')||i%3===0);
 for(const section of sections){const decoration=document.createElement('div');decoration.className='natale-festone';decoration.setAttribute('aria-hidden','true');decoration.innerHTML=twig;section.prepend(decoration);}
 let paused=false;
 // Tre strati ripetibili: numero fisso di animazioni, senza un layer per fiocco.
 function build(){
  canvas.textContent='';
  if(snowCanvas){canvas.append(snowCanvas);return;}
  for(let i=0;i<2;i++){const layer=document.createElement('span');layer.className='natale-neve-strato';canvas.append(layer);}
 }
 // Safari: la neve a strati CSS si fermava a ogni stop dello scroll (Safari ricostruisce i livelli); qui è un canvas disegnato a ogni frame, indipendente dai livelli.
 let flakes=null,cw=0,ch=0,ctx=null,raf=0,lastT=0;
 const snowCanvas=body.hasAttribute('data-natale-safari')?document.createElement('canvas'):null;
 function fit(){if(!snowCanvas)return;const k=innerWidth*innerHeight>1500000?1:Math.min(2,devicePixelRatio||1);cw=Math.round(innerWidth*k);ch=Math.round(innerHeight*k);snowCanvas.width=cw;snowCanvas.height=ch;snowCanvas.style.cssText='position:absolute;inset:0;width:100%;height:100%';ctx=snowCanvas.getContext('2d');ctx.setTransform(k,0,0,k,0,0);flakes=Array.from({length:Math.round(Math.min(90,Math.max(36,innerWidth/18)))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:1.4+Math.random()*2.8,v:28+Math.random()*52,a:Math.random()*6.28,w:.4+Math.random()*.9}));}
 function snowFrame(t){
  raf=0;if(!ctx||body.hasAttribute('data-natale-fermo'))return;
  const dt=Math.min(.05,(t-(lastT||t))/1000);lastT=t;ctx.clearRect(0,0,innerWidth,innerHeight);
  ctx.fillStyle='#fffef5';ctx.strokeStyle='rgba(45,75,90,.55)';ctx.lineWidth=1;
  for(const f of flakes){f.y+=f.v*dt;f.a+=f.w*dt;if(f.y>innerHeight+8){f.y=-8;f.x=Math.random()*innerWidth;}const x=f.x+Math.sin(f.a)*14,R=f.r*1.9;ctx.save();ctx.translate(x,f.y);ctx.rotate(f.a*.5);ctx.beginPath();for(let k=0;k<3;k++){const a=k*1.0472;ctx.moveTo(Math.cos(a)*R,Math.sin(a)*R);ctx.lineTo(-Math.cos(a)*R,-Math.sin(a)*R);}ctx.lineWidth=f.r>2.6?2.4:1.8;ctx.strokeStyle='rgba(45,75,90,.5)';ctx.lineCap='round';ctx.stroke();ctx.lineWidth=f.r>2.6?1.3:.9;ctx.strokeStyle='#fffef5';ctx.stroke();ctx.restore();}
  raf=requestAnimationFrame(snowFrame);
 }
 function snowSync(){if(!snowCanvas)return;if(body.hasAttribute('data-natale-fermo')){cancelAnimationFrame(raf);raf=0;lastT=0;}else if(!raf){lastT=0;raf=requestAnimationFrame(snowFrame);}}
 if(snowCanvas){fit();addEventListener('resize',fit,{passive:true});}
 // Safari: la fascia scorrevole in CSS si fermava durante lo scroll; qui la muove un ciclo a ogni frame.
 const nastri=snowCanvas?[...document.querySelectorAll('.nastro [data-nastro-css]')]:[];
 if(nastri.length&&!reduced.matches){nastri.forEach(n=>{n.style.animation='none';n.style.willChange='transform';});
  let nt=0,nlast=0;const nloop=t=>{if(!document.hidden&&!body.hasAttribute('data-natale-fermo')){nt+=nlast?Math.min(80,t-nlast):0;nastri.forEach(n=>{n.style.transform='translate3d('+(-(nt/36000%1)*50).toFixed(3)+'%,0,0)';});}nlast=t;requestAnimationFrame(nloop);};requestAnimationFrame(nloop);}
 try{paused=localStorage.getItem('natale-effetti-pausa')==='1';}catch{}
 function sync(){
  const stopped=paused||reduced.matches||document.hidden;
  if(stopped)body.classList.add('natale-regia-conclusa');
  body.toggleAttribute('data-natale-fermo',stopped);canvas.hidden=stopped;snowSync();
  button.disabled=reduced.matches;button.setAttribute('aria-pressed',String(!paused&&!reduced.matches));
  const label=reduced.matches?'❄ Effetti ridotti':paused?'❄ Attiva la neve':'❄ Ferma gli effetti';button.textContent=label;button.setAttribute('aria-label',label.slice(2));
 }
 button.addEventListener('click',()=>{paused=!paused;try{localStorage.setItem('natale-effetti-pausa',paused?'1':'0');}catch{}sync();});
 reduced.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 addEventListener('pageshow',sync);
 build();sync();
 setTimeout(()=>body.classList.add('natale-regia-conclusa'),4300);
})();
