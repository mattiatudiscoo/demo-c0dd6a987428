/* Babbo Natale che spunta dal bordo e saluta, più la slitta che attraversa il cielo. Solo decorazione. */
(() => {
 'use strict';
 const b=document.body;if(!b||!b.dataset.natale)return;
 const rm=matchMedia('(prefers-reduced-motion: reduce)');
 const babbo=document.createElement('div');babbo.className='natale-babbo';babbo.setAttribute('aria-hidden','true');
 babbo.innerHTML='<span class="natale-fumetto">Buone feste!</span><svg viewBox="0 0 170 300"><path d="M40 160Q80 148 170 148V300H34Z" fill="#b3201f"/><path d="M40 160Q80 148 170 148" stroke="#fff" stroke-width="7" fill="none"/><g class="braccio"><path d="M56 170 30 120 50 110 76 160Z" fill="#b3201f"/><rect x="22" y="104" width="34" height="14" rx="7" fill="#fff" transform="rotate(-25 39 111)"/><circle cx="33" cy="98" r="10" fill="#f4c9a5"/><path d="M26 92q-6-8-2-12M33 90q-2-10 3-13M40 92q3-9 8-9" stroke="#f4c9a5" stroke-width="5" stroke-linecap="round" fill="none"/></g><circle cx="81" cy="88" r="36" fill="#f4c9a5"/><path d="M45 92Q48 144 82 156Q116 144 117 92Q100 116 81 110Q62 116 45 92Z" fill="#fff"/><ellipse cx="67" cy="101" rx="14" ry="7" fill="#fff"/><ellipse cx="95" cy="101" rx="14" ry="7" fill="#fff"/><circle cx="81" cy="93" r="6.5" fill="#e58f80"/><circle cx="66" cy="82" r="3.4" fill="#2a1c17"/><circle cx="96" cy="82" r="3.4" fill="#2a1c17"/><path d="M58 74q8-6 15-1M89 73q8-5 15 1" stroke="#fff" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="58" cy="94" r="6" fill="#e58f80" opacity=".5"/><circle cx="104" cy="94" r="6" fill="#e58f80" opacity=".5"/><path d="M70 112q11 9 22 0" stroke="#7a2b2b" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M38 62Q44 8 88 6Q128 8 128 62Z" fill="#c4221f"/><rect x="30" y="52" width="106" height="24" rx="12" fill="#fff"/><circle cx="116" cy="8" r="12" fill="#fff"/></svg>';
 const slitta=document.createElement('div');slitta.className='natale-slitta';slitta.setAttribute('aria-hidden','true');
 slitta.innerHTML='<svg viewBox="0 0 400 130"><g class="scia"><circle cx="8" cy="64" r="3" fill="#ffd36b"/><circle cx="26" cy="74" r="2.4" fill="#fff"/><circle cx="14" cy="86" r="2" fill="#ffd36b"/><circle cx="38" cy="58" r="2" fill="#fff"/></g><path d="M52 100H170Q188 98 184 80" stroke="#c9972f" stroke-width="5" stroke-linecap="round" fill="none"/><path d="M60 62Q62 96 92 98L150 98Q176 96 176 62Z" fill="#b3201f"/><path d="M60 62H176" stroke="#d6a43a" stroke-width="5"/><ellipse cx="82" cy="52" rx="20" ry="16" fill="#7b4a22"/><circle cx="122" cy="46" r="11" fill="#f4c9a5"/><path d="M110 52Q122 70 134 52Z" fill="#fff"/><path d="M110 42Q114 22 126 24Q136 26 134 42Z" fill="#c4221f"/><circle cx="130" cy="22" r="4.5" fill="#fff"/><path d="M176 74Q230 74 250 74" stroke="#c9972f" stroke-width="2.5"/><g class="alce"><ellipse cx="270" cy="68" rx="26" ry="13" fill="#8a5a2b"/><circle cx="302" cy="52" r="9" fill="#8a5a2b"/><circle cx="310" cy="54" r="4" fill="#e0342f" class="naso"/><path d="M300 44l-4-14m4 14 8-12m-14 0 6 4" stroke="#6a421e" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M252 78l-8 22m16-22-4 22m24-22 8 20m-18-20 2 22" stroke="#6a421e" stroke-width="4" stroke-linecap="round"/></g><g class="alce" style="animation-delay:.18s"><ellipse cx="350" cy="68" rx="26" ry="13" fill="#a06b34"/><circle cx="382" cy="52" r="9" fill="#a06b34"/><circle cx="390" cy="54" r="4" fill="#e0342f" class="naso"/><path d="M380 44l-4-14m4 14 8-12m-14 0 6 4" stroke="#7a4e24" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M332 78l-8 22m16-22-4 22m24-22 8 20m-18-20 2 22" stroke="#7a4e24" stroke-width="4" stroke-linecap="round"/></g></svg>';
 b.append(slitta,babbo);
 const prova=location.hash==='#prova-babbo';if(prova)b.dataset.prova='1';
 const fermo=()=>!prova&&(rm.matches||b.hasAttribute('data-natale-fermo')||document.hidden);
 function saluta(){
  if(fermo()){setTimeout(saluta,6000);return;}
  babbo.classList.add('attivo');
  const a=babbo.animate([{transform:'translateX(105%)'},{transform:'translateX(4%)',offset:.1,easing:'cubic-bezier(.3,1.5,.5,1)'},{transform:'translateX(4%)',offset:.84},{transform:'translateX(105%)'}],{duration:7000,easing:'ease-in-out'});
  a.onfinish=()=>{babbo.classList.remove('attivo');setTimeout(saluta,24000);};
 }
 function vola(){
  if(fermo()){setTimeout(vola,6000);return;}
  const a=slitta.animate([{transform:'translate(-110%,0)'},{transform:'translate(calc(100vw + 40px),-30px)'}],{duration:9000,easing:'cubic-bezier(.35,.1,.65,.9)'});
  a.onfinish=()=>setTimeout(vola,42000);
 }
 setTimeout(saluta,prova?100:3500);setTimeout(vola,prova?100:15000);
})();
