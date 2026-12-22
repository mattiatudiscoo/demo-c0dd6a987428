(()=>{
 const h=document.querySelector('header'),r=document.documentElement;
 const misura=()=>r.style.setProperty('--hh',Math.round(h.getBoundingClientRect().height)+'px');
 misura();addEventListener('resize',misura);
 const su=document.createElement('button');su.type='button';su.className='torna-su';su.hidden=true;su.setAttribute('aria-label','Torna in cima');su.textContent='↑';
 su.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}));
 document.body.append(su);
 let t=0;addEventListener('scroll',()=>{if(t)return;t=requestAnimationFrame(()=>{t=0;su.hidden=scrollY<innerHeight*1.2})},{passive:true});
})();
(()=>{
 const campo=document.querySelector('.comandi .campo');if(!campo)return;
 const riga=document.createElement('div');riga.className='extra-azioni';
 const mk=(t,c)=>{const b=document.createElement('button');b.type='button';b.className='btn-gesso '+c;b.textContent=t;return b};
 const sorp=mk('Non so cosa scegliere: sorprendimi','sorprendimi');
 sorp.addEventListener('click',()=>{
  const cat=document.querySelector('.categorie');if(!cat||cat.hidden||document.querySelector('#food').hidden)document.querySelector('.tipi [data-tipo="panini"]').click();
  const az=document.querySelector('#azzera');if(az&&!az.hidden)az.click();
  requestAnimationFrame(()=>{
   const l=[...document.querySelectorAll('.piatto')].filter(x=>x.offsetParent&&/^(Panini|Club sandwich|Piatti caldi|Novità 2027)::/.test(x.dataset.voce||''));if(!l.length)return;
   const p=l[Math.floor(Math.random()*l.length)];
   document.querySelectorAll('.piatto.sorpresa').forEach(x=>x.classList.remove('sorpresa'));
   p.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});p.classList.add('sorpresa');
   setTimeout(()=>p.classList.remove('sorpresa'),4000);
  });
 });
 riga.append(sorp);
 if(navigator.share){const c=mk('Condividi il menù','condividi');c.addEventListener('click',()=>navigator.share({title:'La Lanterna · Il menù',url:location.href.split('#')[0].split('?')[0]}).catch(()=>{}));riga.append(c)}
 campo.after(riga);
})();
