(() => {
 'use strict';
 const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
 const input=$('#cerca'), list=$('#piatti'), dialog=$('#lettore');
 // Il menù statico resta leggibile anche se il file dei dati non arriva.
 if(!Array.isArray(window.MENU))return;
 let category='Tutto', tipo='panini', lastFocus;
 const SEZ={panini:['Panini','Club sandwich','Piatti caldi','Novità 2027'],sfizi:['Fritti e sfiziosità'],gin:['Gin']};
 const TESTATE={panini:['Panini.','Hamburger, club sandwich, piatti caldi e le novità.'],sfizi:['Sfiziosità.','Fritti e stuzzichini, da dividere o da soli.'],bevande:['Bevande.','Da bere alla Lanterna.'],gin:['Gin.','La Gineria della Lanterna.']};
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 const euro=new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'});
 function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;}
 function draw(){
  const query=norm(input.value.trim());
  const filtered=window.MENU.filter(x=>SEZ[tipo].includes(x[0])&&(category==='Tutto'||x[0]===category)&&norm(x.slice(0,4).join(' ')).includes(query));
  const fragment=document.createDocumentFragment();
  for(const name of [...new Set(filtered.map(x=>x[0]))]){
   const section=el('section','gruppo'); if(SEZ[tipo].length>1)section.append(el('h3','',name));
   const grid=el('div','griglia');
   for(const [group,title,price,description,page,prezzoTesto] of filtered.filter(x=>x[0]===name)){
    const card=el('article','piatto'), heading=el('div','piatto-intestazione');
    card.dataset.voce=group+'::'+title;if(group==='Novità 2027'){card.classList.add('novita');card.append(el('span','etichetta-novita','Novità 2027'));}
    heading.append(el('h4','',title),el('span','prezzo',prezzoTesto||euro.format(price)));card.append(heading);
    if(description)card.append(el('p','',description));
    grid.append(card);
   }
   section.append(grid);fragment.append(section);
  }
  list.replaceChildren(fragment);$('#vuoto').hidden=filtered.length>0;
  $('#risultati').textContent=`${filtered.length} ${tipo==='gin'?'gin':filtered.length===1?'proposta':'proposte'}${category==='Tutto'?' · '+TESTATE[tipo][0].replace('.',''):' · '+category}${query?' · ricerca: '+input.value.trim():''}`;
  $('#azzera').hidden=!input.value;
  document.dispatchEvent(new Event('lanterna:menu'));
 sincTab();
 }
 function sincTab(){let su=false;$$('[data-scorcia]').forEach(x=>{const on=tipo==='panini'&&category===x.dataset.scorcia;su=su||on;x.classList.toggle('attivo',on);x.setAttribute('aria-pressed',String(on));});const p=$('.tipi [data-tipo="panini"]');if(tipo==='panini'){p.classList.toggle('attivo',!su);p.setAttribute('aria-pressed',String(!su));}}
 function reset(){category='Tutto';input.value='';$$('[data-categoria]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.categoria==='Tutto')));draw();input.focus();}
 $$('[data-categoria]').forEach(b=>b.addEventListener('click',()=>{category=b.dataset.categoria;$$('[data-categoria]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw();}));
 input.addEventListener('input',draw);$('#azzera').addEventListener('click',()=>{input.value='';draw();input.focus();});$('#ripristina').addEventListener('click',reset);
 function vai(t){tipo=t;document.body.classList.toggle('is-gin',t==='gin');category='Tutto';input.value='';$$('[data-categoria]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.categoria==='Tutto')));const cibo=t==='panini'||t==='sfizi'||t==='gin';input.placeholder=t==='gin'?'Un gin, un aroma…':'Un nome, un ingrediente…';$('#food').hidden=!cibo;$('#bevande').hidden=t!=='bevande';$('#gin').hidden=t!=='gin';$('.campo').hidden=!cibo;$('.categorie').hidden=t!=='panini';$('#nota-panini').hidden=t!=='panini';$('#sezione-titolo').textContent=TESTATE[t][0];$('#sezione-sotto').textContent=TESTATE[t][1];$$('[data-tipo]').forEach(x=>{const on=x.dataset.tipo===t;x.classList.toggle('attivo',on);x.setAttribute('aria-pressed',String(on));});if(cibo)draw();sincTab();rendiCambia();}
 function rendiCambia(){const nav=$('#cambia');nav.replaceChildren(el('p','','Vai a un’altra sezione'));for(const b of $$('.tipi [data-tipo]')){if(b.dataset.tipo===tipo)continue;const a=el('button','btn-gesso',b.textContent);a.type='button';a.dataset.vaiTab=b.dataset.tipo;nav.append(a);}}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-vai-tab]');if(!b)return;const t=b.dataset.vaiTab;vai(t);$(`.tipi [data-tipo="${t}"]`).focus({preventScroll:true});$('.tipi').scrollIntoView({block:'start'});});
 $$('[data-scorcia]').forEach(b=>b.addEventListener('click',()=>{vai('panini');category=b.dataset.scorcia;$$('[data-categoria]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.categoria===category)));draw();}));
 $$('[data-tipo]').forEach(b=>b.addEventListener('click',()=>vai(b.dataset.tipo)));vai('panini');
 const zoom=$('#zoom-pagina');
 function adatta(){dialog.classList.remove('ingrandito');zoom.setAttribute('aria-pressed','false');zoom.textContent='Ingrandisci';dialog.scrollLeft=0;}
 zoom.addEventListener('click',()=>{const on=dialog.classList.toggle('ingrandito');zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Adatta alla finestra':'Ingrandisci';if(!on)dialog.scrollLeft=0;});
 document.addEventListener('click',e=>{const b=e.target.closest('[data-pagina]');if(!b)return;lastFocus=b;adatta();$('#lettore-titolo').textContent=b.dataset.label;$('#pagina-grande').src='assets/'+b.dataset.pagina;$('#pagina-grande').alt=b.dataset.label;dialog.showModal();document.body.classList.add('lettore-aperto');dialog.scrollTop=0;});
 $('#chiudi').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});dialog.addEventListener('close',()=>{document.body.classList.remove('lettore-aperto');lastFocus?.focus({preventScroll:true});});
 const fondo=$('.murale-fondo'),carica=()=>fondo.classList.add('pronto');
 if('IntersectionObserver' in window){const o=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){carica();o.disconnect();}},{rootMargin:'700px 0px'});o.observe($('#menu'));}else carica();
 addEventListener('load',()=>setTimeout(carica,('requestIdleCallback' in window)?300:1200));
 document.documentElement.classList.add('menu-pronto');
})();
