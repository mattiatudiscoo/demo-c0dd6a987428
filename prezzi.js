/* Unico file da modificare per aggiornare prezzi e testi.
   lancio:true  -> mostra i prezzi di lancio (listino barrato); false -> solo listino.
   locale       -> nome del locale in apertura (vuoto = testo neutro). Si può passare anche da URL: ?locale=La%20Lanterna
   Prezzo di lancio spento al volo da URL: ?lancio=no */
window.PREZZI = {
  agenzia: "Tudisco Studio",            // nome provvisorio, marchio non verificato
  contatto: { nome: "Mattia Tudisco", telefono: "334 578 9468", email: "mattiatudisco44@gmail.com" },
  locale: "",
  lancio: true,
  lancioNota: "Prezzo di lancio per i primi tre locali, in cambio di due righe di recensione e del consenso a mostrare il lavoro.",
  aggiornato: "16/12/2026",            // prezzi confermati da Mattia il 15/12/2026
  pacchetti: [
    { nome: "Essenziale", listino: 790, lancio: 690, evidenza: false,
      sintesi: "Una pagina lunga, curata, che si legge bene dal telefono.",
      incluso: ["Sito personalizzato, adatto al telefono", "Contatti, mappa e messa online", "Animazione di scorrimento sobria", "Menù o catalogo con ricerca base", "2 giri di revisioni", "30 giorni di ritocchi gratuiti"] },
    { nome: "Completo", listino: 1190, lancio: 990, evidenza: true,
      sintesi: "Il sito con una scena a scorrimento su misura: il suo prodotto protagonista.",
      incluso: ["Tutto l’Essenziale", "Scena a scorrimento su misura, con gli oggetti che si muovono", "Fino a 3 pagine", "Menù o catalogo completo, con ricerca e categorie", "QR o collegamento da stampare, Google Maps/Business impostati", "Ottimizzazione delle foto fornite", "2 giri di revisioni, 30 giorni di ritocchi"] },
    { nome: "Su misura", listino: 1790, lancio: null, evidenza: false, da: true,
      sintesi: "Per chi ha bisogno di più pagine o di funzioni particolari.",
      incluso: ["Tutto il Completo", "Oltre 3 pagine", "3 giri di revisioni, 60 giorni di ritocchi", "Funzioni extra a preventivo: prenotazioni, più lingue, vendita leggera"] }
  ],
  abbonamenti: [
    { nome: "Base", mese: 29, anno: 290,
      righe: ["Controllo di funzionamento e collegamenti", "1 piccola modifica al mese", "Risposta entro 3 giorni"] },
    { nome: "Plus", mese: 59, anno: 590, consigliato: true,
      righe: ["Controllo di funzionamento e collegamenti", "3 piccole modifiche al mese", "1 aggiornamento di menù al mese", "1 ritocco stagionale ogni 3 mesi", "Report mensile con gli accessi", "Risposta entro 48 ore"] },
    { nome: "Pro", mese: 99, anno: 990,
      righe: ["Fino a circa 3 ore di lavoro al mese", "2 aggiornamenti di menù al mese", "1 ritocco stagionale al mese", "1 nuova sezione ogni trimestre", "Report con consigli", "Risposta entro 24 ore"] }
  ],
  abbonamentoNota: "Facoltativi e senza vincolo. Pagando l’anno si risparmiano due mesi.",
  extra: [
    ["Piccola modifica (testo, orario, prezzo)", "25 €"], ["Aggiornamento del menù", "60 €"], ["Nuova sezione", "150 €"],
    ["Nuova pagina", "190 €"], ["Animazione", "200 €"], ["Ottimizzazione foto", "30 €"]
  ],
  extraNota: "Le richieste urgenti costano il 50% in più. Le revisioni oltre i giri inclusi costano 40 € all’ora.",
  trasparenza: [
    ["Il dominio è suo", "È intestato a lei e compreso nel prezzo del pacchetto. Lo registriamo dopo il suo ok al sito."],
    ["Nessun vincolo", "Se un giorno vuole cambiare strada, riceve il sito e tutti i file."],
    ["Si vede prima", "La bozza è online in privato: la guarda, chiede le modifiche, poi si decide."],
    ["Niente promesse vuote", "Il sito rende chiaro il suo locale. Non promettiamo più clienti o più ordini."]
  ],
  imposte: "Servizi di terzi (prenotazioni, pagamenti) e imposte, se dovute, sono indicati a parte nel preventivo."
};
/* Regia e testi della presentazione: prezzi e condizioni sopra restano la fonte unica. */
window.PREZZI.presentazione = {
  capitoli: ['Il progetto', 'Il prodotto', 'Come si lavora', 'I pacchetti', 'La gestione', 'Gli extra', 'Le regole', 'Cominciamo'],
  apertura: ['Un sito all’altezza', 'del suo locale.', 'Cosa facciamo, quanto costa, come lo teniamo vivo.'],
  invito: 'Scorra per scoprire', firma: 'Progettato intorno a lei.',
  prodotto: [
    ['Lo apre dal telefono. Si muove con lei.', 'Un sito pensato per essere esplorato, dal primo sguardo al menù.'],
    ['Un QR sul tavolo, e il menù è già in mano.', 'Il collegamento giusto, proprio dove serve.']
  ],
  esempio: { nome: 'Il suo locale', titolo: 'Il gusto di esserci.', righe: ['Il menù', 'La nostra storia', 'Dove siamo', 'Contatti'], nota: 'Esempio illustrativo', qrTitolo: 'Il menù, qui.', qrNota: 'QR illustrativo, da collegare al menù del locale.' },
  metodoTitolo: 'Quattro passi, nessuna sorpresa.',
  passi: [
    ['La bozza', 'Preparo una versione del sito con il nome e lo stile del suo locale.'],
    ['Le modifiche', 'La guarda, mi dice cosa cambiare. Le revisioni sono già nel prezzo.'],
    ['Online', 'Con il suo ok registriamo il dominio e il sito va online.'],
    ['Aggiornamenti', 'Menù, orari e prezzi cambiano quando serve, da soli o con l’abbonamento.']
  ],
  pacchettiTitolo: 'Si paga una volta. Il sito è suo.', abbonamentiTitolo: 'Per tenerlo vivo, solo se serve.',
  extraTitolo: 'Se serve qualcosa in più.', regoleTitolo: 'Chiaro fin dall’inizio.',
  chiusura: ['Cominciamo dalla bozza.', 'La prima versione non la impegna a niente: la vede e decide.'],
  badge: 'Consigliato', chiamare: 'Chiamare', scrivere: 'Scrivere'
};
