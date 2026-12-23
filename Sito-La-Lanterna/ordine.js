(() => {
 'use strict';
 if(!Array.isArray(window.MENU)||!document.documentElement.classList.contains('menu-pronto'))return;
 const $=s=>document.querySelector(s), key='lanterna-asporto-v1';
 const catalogo=new Map(MENU.map(row=>[row[0]+'::'+row[1],row]));
 const righe=new Map(), dialog=$('#ordine'), barra=$('#ordine-barra');
 const campi={nome:$('#ordine-nome'),ritiro:$('#ordine-ritiro'),altro:$('#ordine-altro')};
 const limiti={nome:80,ritiro:80,altro:500};let focusPrima=null,persone=1;
 const euro=n=>new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(n/100).replace(/[\u00a0\u202f]/g,' ');
 const testo=(s,max)=>typeof s==='string'?s.slice(0,max):'';
 const pulisci=s=>s.replace(/[\r\n\t]+/g,' ').trim();
 const prezzo=id=>Math.round(catalogo.get(id)[2]*100);
 const intervallo=id=>Boolean(catalogo.get(id)[5]);
 function el(tag,classe,txt){const n=document.createElement(tag);if(classe)n.className=classe;if(txt!==undefined)n.textContent=txt;return n;}
 function stato(msg){$('#ordine-stato').textContent=msg;}
 function salva(){
  try{
   const data={v:1,persone,items:[...righe].map(([id,r])=>({id,qty:r.qty,note:r.note})),...Object.fromEntries(Object.entries(campi).map(([k,e])=>[k,e.value]))};
   localStorage.setItem(key,JSON.stringify(data));
  }catch{$('#ordine-salvataggio').textContent='Il browser non permette il salvataggio: tieni aperta questa pagina per conservare la selezione.';}
 }
 function carica(){
  try{
   const raw=localStorage.getItem(key);if(!raw||raw.length>100000)return;
   const data=JSON.parse(raw);if(!data||data.v!==1||!Array.isArray(data.items))return;
   for(const r of data.items.slice(0,catalogo.size)){
    if(!r||!catalogo.has(r.id)||!Number.isInteger(r.qty)||r.qty<1||r.qty>99)continue;
    righe.set(r.id,{qty:r.qty,note:testo(r.note,200)});
   }
   for(const [k,e] of Object.entries(campi))e.value=testo(data[k],limiti[k]);
   if(Number.isInteger(data.persone)&&data.persone>=1&&data.persone<=20)persone=data.persone;
  }catch{$('#ordine-salvataggio').textContent='La selezione salvata non è disponibile. Puoi comporre un nuovo ordine qui.';}
 }
 function conto(){let n=0,cents=0,da=false;for(const [id,r] of righe){n+=r.qty;cents+=r.qty*prezzo(id);da||=intervallo(id);}return {n,cents,da};}
 function messaggio(){
  const c=conto();const lines=['Buonasera, vorrei ordinare per asporto.',''];
  for(const [id,r] of righe){
   lines.push(`• ${r.qty} × ${catalogo.get(id)[1]} — ${intervallo(id)?'da ':''}${euro(r.qty*prezzo(id))}`);
   if(pulisci(r.note))lines.push(`  (${pulisci(r.note)})`);
  }
  lines.push('',`Totale: ${c.da?'da ':''}${euro(c.cents)}`);
  if(persone>1)lines.push(`Conto diviso in ${persone}: circa ${euro(Math.ceil(c.cents/persone))} a testa`);
  for(const [k,label] of [['nome','Nome'],['ritiro','Ritiro'],['altro','Altro']]){
   const s=pulisci(campi[k].value);if(s)lines.push(`${label}: ${s}`);
  }
  lines.push('','Grazie!');return lines.join('\n');
 }
 function riepilogo(){
  const c=conto();barra.hidden=!c.n;document.body.classList.toggle('ha-ordine',c.n>0);
  $('#ordine-conteggio').textContent=`${c.n} ${c.n===1?'voce':'voci'} · ${c.da?'da ':''}${euro(c.cents)}`;
  $('#ordine-totale').textContent=`Totale: ${c.da?'da ':''}${euro(c.cents)}`;
  $('#ordine-persone').textContent=String(persone);$('#ordine-persone-meno').disabled=persone<=1;$('#ordine-persone-piu').disabled=persone>=20;
  $('#ordine-testa').textContent=persone>1&&c.n?`≈ ${euro(Math.ceil(c.cents/persone))} a testa`:'';
  const link=$('#ordine-whatsapp');link.setAttribute('aria-disabled',String(!c.n));link.tabIndex=c.n?0:-1;
  if(c.n)link.href='https://wa.me/393299120807?text='+encodeURIComponent(messaggio());else link.removeAttribute('href');
  $('#ordine-svuota').disabled=!c.n&&!Object.values(campi).some(e=>e.value);
 }
 function controlli(id){
  const box=el('div','quantita');box.dataset.quantita=id;
  const nome=catalogo.get(id)[1],q=righe.get(id)?.qty||0;
  for(const [azione,label,simbolo] of [['meno','Togli uno: ','−'],['piu','Aggiungi uno: ','+']]){
   if(azione==='piu'){const count=el('output','',String(q));count.setAttribute('aria-label',`Quantità di ${nome}`);count.hidden=!q;box.append(count);}
   const b=el('button','',simbolo);b.type='button';b.dataset.ordineAzione=azione;b.dataset.id=id;b.setAttribute('aria-label',label+nome);b.hidden=azione==='meno'&&!q;b.disabled=azione==='piu'&&q>=99;box.append(b);
  }
  return box;
 }
 function aggiornaControlli(){
  for(const card of document.querySelectorAll('.piatto[data-voce]')){
   if(!catalogo.has(card.dataset.voce))continue;
   card.querySelector('.quantita')?.remove();card.append(controlli(card.dataset.voce));
  }
 }
 function disegnaOrdine(){
  const list=$('#ordine-voci');list.replaceChildren();$('#ordine-vuoto').hidden=righe.size>0;
  for(const [id,r] of righe){
   const row=el('article','ordine-riga');row.dataset.riga=id;
   const header=el('div','ordine-riga-testa');header.append(el('h3','',catalogo.get(id)[1]),el('span','ordine-prezzo',(intervallo(id)?'da ':'')+euro(prezzo(id)*r.qty)));
   const azioni=el('div','ordine-riga-azioni'),remove=el('button','ordine-rimuovi','Rimuovi');remove.type='button';remove.dataset.ordineAzione='rimuovi';remove.dataset.id=id;remove.setAttribute('aria-label','Rimuovi: '+catalogo.get(id)[1]);azioni.append(controlli(id),remove);
   const label=el('label','',`Nota per ${catalogo.get(id)[1]}`),input=el('input');input.type='text';input.maxLength=200;input.value=r.note;input.dataset.nota=id;input.placeholder='Per esempio: senza cipolla';label.append(input);
   row.append(header,azioni,label);list.append(row);
  }
  riepilogo();
 }
 function cambia(id,azione){
  if(!catalogo.has(id))return;
  const old=righe.get(id)||{qty:0,note:''};
  const qty=azione==='rimuovi'?0:Math.min(99,Math.max(0,old.qty+(azione==='piu'?1:-1)));
  if(qty)righe.set(id,{...old,qty});else righe.delete(id);
  salva();aggiornaControlli();if(dialog.open)disegnaOrdine();else riepilogo();
  stato(`${catalogo.get(id)[1]}: ${qty} nell’ordine.`);
  // I controlli vengono ricreati: conserva la posizione della tastiera.
  const scope=dialog.open?$('#ordine-voci'):$('#piatti');
  const bottoni=[...scope.querySelectorAll('[data-ordine-azione]')].filter(e=>e.dataset.id===id&&!e.hidden&&!e.disabled);
  const b=bottoni.find(e=>e.dataset.ordineAzione===(qty?azione:'piu'))||bottoni[0];
  if(b)b.focus({preventScroll:true});else if(dialog.open)$('#ordine-chiudi').focus({preventScroll:true});
  if(b&&!dialog.open){const r=b.getBoundingClientRect();if(r.bottom>barra.getBoundingClientRect().top-10||r.top<document.querySelector('header').getBoundingClientRect().bottom)b.scrollIntoView({block:'center',behavior:'instant'});}
 }
 for(const [id,passo] of [['#ordine-persone-meno',-1],['#ordine-persone-piu',1]])$(id).addEventListener('click',()=>{persone=Math.min(20,Math.max(1,persone+passo));salva();riepilogo();});
 document.addEventListener('lanterna:menu',aggiornaControlli);
 document.addEventListener('click',e=>{const b=e.target.closest('[data-ordine-azione]');if(b)cambia(b.dataset.id,b.dataset.ordineAzione);});
 $('#ordine-voci').addEventListener('input',e=>{const id=e.target.dataset.nota;if(!righe.has(id))return;righe.get(id).note=testo(e.target.value,200);salva();riepilogo();});
 for(const [k,e] of Object.entries(campi))e.addEventListener('input',()=>{e.value=testo(e.value,limiti[k]);salva();riepilogo();});
 barra.addEventListener('click',()=>{focusPrima=document.activeElement;disegnaOrdine();dialog.showModal();document.body.classList.add('ordine-aperto');$('#ordine-chiudi').focus();});
 $('#ordine-chiudi').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{document.body.classList.remove('ordine-aperto');(focusPrima?.isConnected&&!focusPrima.hidden?focusPrima:document.querySelector('.tipo.attivo')).focus({preventScroll:true});});
 dialog.addEventListener('click',e=>{if(e.target!==dialog)return;const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();});
 $('#ordine-whatsapp').addEventListener('click',e=>{if(!righe.size)e.preventDefault();});
 $('#ordine-svuota').addEventListener('click',()=>{righe.clear();persone=1;Object.values(campi).forEach(e=>e.value='');try{localStorage.removeItem(key);}catch{}aggiornaControlli();disegnaOrdine();stato('Ordine svuotato.');$('#ordine-chiudi').focus();});
 carica();aggiornaControlli();riepilogo();
})();
