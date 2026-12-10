/* Un solo saluto nell'illustrazione iniziale, senza timer ricorrenti. */
(() => {
 'use strict';
 const body=document.body,stage=document.querySelector('.apertura-grafica');
 if(!body?.dataset.natale||!stage||document.querySelector('.natale-babbo'))return;
 stage.classList.add('natale-curato');
 const portrait=document.createElement('div');portrait.className='natale-babbo';portrait.setAttribute('aria-hidden','true');
 portrait.innerHTML='<svg viewBox="0 0 160 194"><defs><pattern id="incisione-natale" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5 5 0" stroke="currentColor" stroke-width=".45" opacity=".22"/></pattern></defs><circle cx="80" cy="79" r="72" fill="#fff9e9" stroke="#b58a3d" stroke-width="1"/><circle cx="80" cy="79" r="66" fill="none" stroke="#b58a3d" stroke-width=".5"/><path d="M28 140q4-33 42-38h22q35 9 43 38" fill="currentColor"/><path d="M28 140q4-33 42-38h22q35 9 43 38" fill="url(#incisione-natale)" stroke="#fff9e9" stroke-width=".8"/><g class="braccio"><path d="m112 121 13-27 10 5-7 32" fill="currentColor"/><path d="m124 96 4-11q2-4 4 0l1 5 3-10q2-3 4 1l-1 12 3-5q3-1 3 3l-5 12-10 3" fill="#fff9e9" stroke="currentColor" stroke-width="1"/><path d="m125 101 12 5" stroke="#b58a3d" stroke-width="3"/></g><path d="M54 71q-1-26 26-28 25 0 27 27l-5 31-23 23-22-23z" fill="#edd7ba"/><path d="M48 73q6 8 9 10 5-1 8-7 14 9 28 0 7 11 15-3-1 38-28 57-28-19-32-57z" fill="#fffdf3" stroke="#a38966" stroke-width=".8"/><path d="M60 92q6 4 12 1m16 0q7 2 12-2M64 104l9 15m10-17-1 22m9-23-4 17" fill="none" stroke="#c3b28e" stroke-width=".8"/><path d="m67 72 5-1m17 0 5 1" stroke="#47372c" stroke-width="1.7" stroke-linecap="round"/><path d="m80 72-3 9 6 1" fill="none" stroke="#a88b6d" stroke-width=".8"/><path d="M45 59q9-36 37-36 24 0 35 33-27-9-72 3z" fill="currentColor"/><path d="M57 42q19-16 38-9m-29 1 4-5" fill="none" stroke="#fff9e9" stroke-width=".8" opacity=".55"/><path d="M47 58q34-10 65-1l1 11q-33-8-65 0z" fill="#fffdf3" stroke="#b58a3d" stroke-width=".7"/><circle cx="116" cy="54" r="7" fill="#fffdf3" stroke="#b58a3d" stroke-width=".7"/><path d="m17 43 4-9 4 9-4 10zM135 111l3-7 3 7-3 7z" fill="#b58a3d"/><text class="augurio" x="80" y="178" text-anchor="middle">Buone feste</text></svg>';
 const sleigh=document.createElement('div');sleigh.className='natale-slitta';sleigh.setAttribute('aria-hidden','true');
 sleigh.innerHTML='<svg viewBox="0 0 260 65" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round"><path d="M9 49h57q12 0 16-8M19 38l4 9m37-9-3 9M12 30q4 13 19 13h31q12-1 14-13H12zM29 30q-5-13 7-14 11 1 11 14m6 0q-1-10 7-10 7 2 7 10M77 34q33-2 48-5m13 1q-12-5-9-14l13-3 13 8 12-3m-38 0-5-6 2-9m0 5-5-3m5 7 7-5m4 23-10 13m17-13 4 12m6-22 8 10 10-1m-45-8-8 4m68 0q-12-5-9-14l13-3 13 8 12-3m-38 0-5-6 2-9m0 5-5-3m5 7 7-5m4 23-10 13m17-13 4 12m6-22 8 10 10-1"/><path d="M0 57h22m215-42h12m-6-6v12" opacity=".5"/></svg>';
 stage.append(sleigh,portrait);
 const motion=matchMedia('(prefers-reduced-motion: reduce)'),animations=[];
 function sync(){
  const stopped=document.hidden||motion.matches||body.hasAttribute('data-natale-fermo');
  if(motion.matches)for(const a of animations)a.finish();
  for(const a of animations){if(a.playState==='finished')continue;stopped?a.pause():a.play();}
  if(motion.matches){portrait.style.opacity='1';sleigh.style.opacity='0';portrait.classList.remove('attivo');}
 }
 if(!motion.matches){
  animations.push(portrait.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:900,delay:1400,fill:'both',easing:'cubic-bezier(.2,.6,.35,1)'}));
  portrait.classList.add('attivo');
  animations.push(sleigh.animate([{opacity:0,transform:'translateX(-20px)'},{opacity:.65,offset:.25},{opacity:.65,offset:.7},{opacity:0,transform:'translateX(65px)'}],{duration:7000,delay:1600,fill:'both',easing:'ease-in-out'}));
 }
 new MutationObserver(sync).observe(body,{attributes:true,attributeFilter:['data-natale-fermo']});
 motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
 addEventListener('pagehide',()=>animations.forEach(a=>a.pause()));addEventListener('pageshow',sync);sync();
})();
