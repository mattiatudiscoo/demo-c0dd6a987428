(()=>{
 'use strict';
 if(!Array.isArray(window.MENU))return;
 const campo=document.querySelector('.extra-azioni');if(!campo)return;
 const GRUPPI=['Panini','Club sandwich','Novità 2027'];
 const CARNE=/hamburger|salsicc|prosciutto|speck|pancetta|bacon|roastbeef|pollo|tacchino|salamin|guanciale|w[uü]rstel|cotoletta|mortadella|bresaola|crudo|spianata|coppa|porchetta|salame|manzo|tonno|salmone|gamber|nduja|’nduja|carne|filetto|wurst|lardo|pork|maiale/i;
 const PICC=/piccante|chili|peperoncino|spianata|jalape|nduja|tabasco|diavol/i;
 const voci=MENU.filter(r=>GRUPPI.includes(r[0])).map(r=>({g:r[0],t:r[1],p:r[2],d:r[3]||'',carne:CARNE.test(r[3]||''),picc:PICC.test(r[3]||''),grosso:r[0]!=='Panini'||r[2]>=16}));
 const risposte={};let mostrati=[],allentato=false;
 const domande=[
  ['fame','Che fame hai?',[['leggero','Qualcosa di leggero'],['abbondante','Abbondante, ho fame'],['indifferente','Mi va bene tutto']]],
  ['tipo','Carne o no?',[['carne','Carne'],['veg','Vegetariano'],['indifferente','Mi va bene tutto']]],
  ['picc','Piccante?',[['si','Sì, mi piace'],['no','No, grazie']]]
 ];
 const dlg=document.createElement('dialog');dlg.id='quiz';dlg.setAttribute('aria-labelledby','quiz-titolo');
 const b=document.createElement('button');b.type='button';b.className='btn-gesso quiz-apri';b.textContent='Aiutami a scegliere';campo.append(b);
 const el=(t,c,x)=>{const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;return n;};
 function filtra(){
  const ok=(v,saltaP,saltaF)=>{
   if(risposte.tipo==='carne'&&!v.carne)return false;
   if(risposte.tipo==='veg'&&v.carne)return false;
   if(!saltaP&&risposte.picc==='si'&&!v.picc)return false;
   if(risposte.picc==='no'&&v.picc)return false;
   if(!saltaF&&risposte.fame==='abbondante'&&!v.grosso)return false;
   if(!saltaF&&risposte.fame==='leggero'&&v.grosso)return false;
   return true;};
  allentato=false;
  let l=voci.filter(v=>ok(v,false,false));
  if(l.length<3){allentato=true;l=voci.filter(v=>ok(v,false,true));}
  if(l.length<3)l=voci.filter(v=>ok(v,true,true));
  const nuovi=l.filter(v=>!mostrati.includes(v));
  if(nuovi.length>=3)l=nuovi;else mostrati=[];
  for(let i=l.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[l[i],l[j]]=[l[j],l[i]];}
  l=l.slice(0,3);mostrati.push(...l);return l;
 }
 function vai(v){
  dlg.close();
  const cat=document.querySelector('.categorie');
  if(!cat||cat.hidden||document.querySelector('#food').hidden)document.querySelector('.tipi [data-tipo="panini"]').click();
  document.querySelector(`.categorie [data-categoria="${v.g}"]`).click();
  requestAnimationFrame(()=>{
   const p=document.querySelector(`.piatto[data-voce="${CSS.escape(v.g+'::'+v.t)}"]`);if(!p)return;
   document.querySelectorAll('.piatto.sorpresa').forEach(x=>x.classList.remove('sorpresa'));
   p.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});p.classList.add('sorpresa');
   setTimeout(()=>p.classList.remove('sorpresa'),4000);
  });
 }
 function disegna(passo){
  dlg.replaceChildren();
  const testa=el('div','quiz-testa');const h=el('h2','','Cosa ho voglia di mangiare?');h.id='quiz-titolo';
  const x=el('button','quiz-chiudi','Chiudi ×');x.type='button';x.addEventListener('click',()=>dlg.close());testa.append(h,x);dlg.append(testa);
  if(passo<domande.length){
   const [k,q,opz]=domande[passo];
   const barra=el('div','quiz-barra');barra.setAttribute('role','progressbar');barra.setAttribute('aria-valuemin','1');barra.setAttribute('aria-valuemax',String(domande.length));barra.setAttribute('aria-valuenow',String(passo+1));const riempi=el('span');riempi.style.width=`${(passo+1)/domande.length*100}%`;barra.append(riempi);
   dlg.append(barra,el('p','quiz-passo',`Domanda ${passo+1} di ${domande.length}`),el('p','quiz-domanda',q));
   const box=el('div','quiz-opzioni');
   for(const [val,lab] of opz){const o=el('button','btn-gesso',lab);o.type='button';o.addEventListener('click',()=>{risposte[k]=val;disegna(passo+1);});box.append(o);}
   dlg.append(box);
   if(passo>0){const i=el('button','quiz-ricomincia','← Indietro');i.type='button';i.addEventListener('click',()=>disegna(passo-1));dlg.append(i);}
  }else{
   const l=filtra();
   dlg.append(el('p','quiz-domanda','Ti consiglio questi:'));
   if(allentato)dlg.append(el('p','quiz-nota','Con tutti i tuoi gusti le scelte erano poche: ho allargato un po’ la ricerca.'));
   const box=el('div','quiz-risultati');
   for(const v of l){
    const c=el('article','quiz-card');const t=el('div','quiz-card-testa');
    t.append(el('h3','',v.t),el('span','prezzo',new Intl.NumberFormat('it-IT',{style:'currency',currency:'EUR'}).format(v.p)));
    const m=el('button','btn-gesso','Vai al panino');m.type='button';m.addEventListener('click',()=>vai(v));
    c.append(t,el('p','',v.d),m);box.append(c);
   }
   dlg.append(box);
   const az=el('div','quiz-azioni');
   const alt=el('button','quiz-ricomincia','Altri tre');alt.type='button';alt.addEventListener('click',()=>disegna(domande.length));
   const r=el('button','quiz-ricomincia','Ricomincia');r.type='button';r.addEventListener('click',()=>{mostrati=[];disegna(0);});az.append(alt,r);dlg.append(az);
  }
  const prima=dlg.querySelector('.quiz-opzioni button,.quiz-card button');dlg.scrollTop=0;if(prima)prima.focus({preventScroll:true});
 }
 b.addEventListener('click',()=>{mostrati=[];disegna(0);if(!dlg.open)dlg.showModal();});
 dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close();});
 document.body.append(dlg);
})();
