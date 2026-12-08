# Personal Hub — Frontend & Visual Guidelines

Personal Hub è uno spazio personale composto da un'area professionale e da un'area personale, con pagine dedicate a musica, fotografie e diario.

Questo repository contiene il frontend statico pubblicato tramite GitHub Pages. Il progetto adotta HTML, CSS e JavaScript vanilla: nuove dipendenze o framework vanno introdotti solo quando risolvono un problema concreto.

## Direzione visiva

### Identità: cyberpunk, non minimalismo generico

L'identità cyberpunk è una scelta progettuale intenzionale e va mantenuta nel tempo. Il sito deve conservare un carattere tecnologico, digitale e personale, evitando sia l'estetica corporate anonima sia l'eccesso di effetti che compromette leggibilità e usabilità.

### Tema di base: light

Il tema light resta la scelta predefinita del Personal Hub. Non introdurre un passaggio generalizzato al dark theme: non è un requisito dell'identità cyberpunk e non deve essere considerato un'evoluzione automatica del design.

Elementi distintivi:
- superfici chiare, bianche o grigio ghiaccio, con testo principale blu notte o antracite;
- ciano elettrico come accento funzionale primario;
- rosa/fucsia come accento secondario, soprattutto nei gradienti;
- contrasti netti e gerarchie tipografiche leggibili;
- bordi sottili, ombre fredde, glow e gradienti usati con moderazione;
- glassmorphism dove valorizza la profondità e non riduce il contrasto;
- sezioni o componenti scuri ammessi come contrasto intenzionale, non come motivo per rendere dark l'intero sito;
- micro-animazioni con uno scopo, non movimento decorativo continuo.

Il cyberpunk deve emergere da palette, dettagli luminosi, composizione, tipografia e interazioni, non dall'obbligo di usare fondi neri.

Non trasformare tutte le pagine in copie della stessa schermata. La coerenza deve derivare da regole condivise, non dall'uniformità assoluta.

## Architettura dell'esperienza

Il sito ha due aree principali:

- **Portfolio professionale**: comunicazione chiara di competenze, esperienza, certificazioni, progetti e contatti. Deve essere la parte più ordinata e orientata al valore professionale.
- **Personal Hub**: spazio più esplorativo e immersivo, con accesso alle passioni e ai contenuti personali.

Pagine personali:
- Musica — identità più dinamica e audio-visuale.
- Nature / Memories — approccio fotografico ed editoriale; le immagini sono il contenuto principale.
- Journal — raccolta editoriale di note e riflessioni.

La home iniziale deve rendere immediata la scelta tra Portfolio e Personal. La metafora del chip USB e l'animazione verso le due aree fanno parte dell'identità e non vanno rimosse senza una motivazione progettuale forte.

## Design system condiviso

Il file `assets/css/design-system.css` è la fonte condivisa per i token visivi e per le primitive riutilizzabili. È caricato da Home, Portfolio, Personal, Music, Nature e Journal.

La direzione approvata è **light cyberpunk equilibrata**:
- superfici chiare e testo blu notte;
- ciano e rosa funzionali in tonalità leggibili;
- tonalità più luminose riservate a gradienti e decorazioni;
- glow, vetro e ombre contenuti, mai a scapito del contrasto.

I token condivisi usano il prefisso `--ph-` per evitare collisioni con le variabili locali già presenti nelle pagine. I principali gruppi sono:
- `--ph-color-*`: background, superfici, testo, bordi e accenti;
- `--ph-gradient-*` e `--ph-shadow-*`: gradienti e profondità;
- `--ph-radius-*`, `--ph-transition-*`: forme e movimento.

Le primitive `.ph-surface`, `.ph-glass`, `.ph-gradient-text`, `.ph-focusable` e `.ph-interactive` sono opt-in: non cambiano automaticamente componenti esistenti. Le pagine possono mantenere layout e identità specifici, ma i nuovi componenti dovrebbero usare questi token invece di introdurre nuovi valori arbitrari.

Durante la migrazione, sostituire gradualmente i valori duplicati con i token condivisi. Evitare una riscrittura massiva dei CSS inline: ogni pagina va verificata dopo l'adozione dei nuovi stili.

## Regole condivise di UI

### Colore e contrasto
- Mantenere il tema light come impostazione visiva predefinita.
- Usare superfici chiare e testo scuro ad alto contrasto; evitare di schiarire il testo solo per imitare un'interfaccia dark.
- Usare il ciano per azioni, stati attivi, focus e collegamenti funzionali.
- Usare rosa/fucsia come accento complementare, non come colore concorrente per ogni elemento.
- Riservare il giallo a evidenziazioni limitate.
- Verificare sempre il contrasto del testo, in particolare su superfici trasparenti, gradienti e immagini.
- Evitare testo piccolo e poco contrastato solo per ottenere un effetto futuristico.

### Tipografia e gerarchia
- Ogni pagina deve avere un titolo principale immediatamente riconoscibile.
- Titoli, sottotitoli, metadati e descrizioni devono avere gerarchie distinguibili.
- Evitare titoli forzati su una sola riga quando causano overflow o riducono eccessivamente il font sui dispositivi mobili.
- Dare priorità alla leggibilità rispetto a effetti tipografici o gradienti.

### Layout e componenti
- Mantenere coerenti spaziature, raggi degli angoli, bordi, ombre e stati interattivi.
- Le card devono chiarire cosa contengono e quale azione permettono.
- Quando il contenuto lo richiede, privilegiare copertine, anteprime e immagini reali rispetto a decorazioni astratte.
- Evitare pannelli, bordi e glow ridondanti: ogni livello visivo deve avere una funzione.
- Navbar e footer devono essere coerenti tra le pagine, pur rispettandone il contesto.

### Stati e interazioni
Ogni elemento interattivo deve rendere comprensibile il proprio comportamento:
- hover visibile ma non invadente;
- focus da tastiera chiaramente visibile;
- area cliccabile adeguata anche su touch;
- stato loading, errore, vuoto e successo quando applicabile;
- link esterni riconoscibili come tali;
- feedback dopo l'invio dei form;
- nessun autoplay audio/video.

Le card interamente cliccabili devono essere semanticamente e visivamente riconoscibili. Non affidare informazioni essenziali al solo hover.

### Animazioni
- Le animazioni devono guidare l'attenzione, spiegare una transizione o dare feedback.
- Evitare animazioni infinite o particellari troppo presenti.
- Rispettare `prefers-reduced-motion` in tutte le pagine.
- Evitare transizioni che rallentano la navigazione o nascondono contenuti.
- Non introdurre nuove animazioni se il problema reale riguarda contenuti, gerarchia o spaziatura.

## Linee guida per area

### Home
- Conservare la scelta chiara tra Portfolio e Personal.
- Mantenere la metafora del chip e la relativa animazione come elemento distintivo.
- Rendere esplicite le destinazioni anche tramite etichette testuali.
- Verificare titolo e CTA su viewport stretti, senza overflow orizzontale.

### Portfolio
- Mantenere un'estetica cyberpunk più controllata e professionale.
- Hero orientata a ruolo, competenze e valore offerto.
- Esperienze leggibili per ruolo, azienda, periodo e risultati.
- Distinguere competenze principali da strumenti secondari.
- Certificazioni presentate con gerarchia uniforme.
- Progetti corredati, dove possibile, da anteprima, problema affrontato, tecnologie e risultato.
- Contatti e form devono avere una CTA evidente e feedback di invio/errori.

### Personal
- Mantenere un tono più immersivo e personale rispetto al Portfolio.
- Le card devono avere immagini o copertine quando aggiungono contesto.
- Titolo, descrizione e azione devono essere immediatamente distinguibili.
- Conservare un collegamento chiaro alla home e all'area professionale.

### Music
- Conservare la personalità audio-visuale e gli elementi distintivi già presenti.
- Dare priorità alle copertine delle playlist e alle anteprime dei contenuti video.
- Distinguere i link YouTube da quelli YouTube Music.
- Prevedere feedback di caricamento, errore e assenza di contenuti.
- Non avviare audio o video automaticamente.

### Nature / Memories
- Lasciare alle fotografie il ruolo principale.
- Usare layout editoriali, didascalie e località quando disponibili.
- Valutare lightbox e navigazione tra immagini, mantenendo accessibilità da tastiera e touch.

### Journal
- Presentare gli articoli come contenuti editoriali: titolo, data, categoria, estratto e, se utile, immagine.
- Curare lo stato vuoto: deve sembrare una scelta intenzionale, non una pagina incompleta.

## Responsive e accessibilità

La presenza di media query non è una prova sufficiente di responsività. Ogni intervento significativo deve essere controllato almeno a queste larghezze:

- 360 px — smartphone piccolo;
- 390 px — smartphone comune;
- 768 px — tablet / viewport intermedio;
- 1440 px — desktop.

Controllare:
- assenza di overflow orizzontale;
- titoli, card, immagini e navigazione;
- dimensione delle aree touch;
- contrasto e leggibilità;
- focus visibile e ordine di navigazione da tastiera;
- etichette accessibili per controlli e form;
- comportamento con `prefers-reduced-motion: reduce`.

Quando possibile, verificare anche con zoom browser e navigazione senza mouse.

## Priorità di evoluzione grafica

L'ordine consigliato evita di investire tempo in decorazioni prima di aver sistemato struttura e contenuti.

1. **Fondamenta condivise** — definire e consolidare colori, tipografia, spaziature, radius, bordi, focus, hover e transizioni.
2. **Responsive e accessibilità** — correggere overflow, titoli, focus, contrasto e target touch.
3. **Qualità dei contenuti visivi** — anteprime dei progetti, card Personal, copertine playlist e gallerie.
4. **Stati e feedback** — loading, errori, stati vuoti e conferme dei form.
5. **Rifiniture** — micro-animazioni, icone e dettagli decorativi.

Non aggiungere effetti per aumentare artificialmente la complessità visiva. La qualità deve emergere da composizione, contenuti, tipografia e interazioni.

### Stato della migrazione

La migrazione dei token di palette è stata completata per tutte le sei pagine principali:
- `index.html` e `portfolio.html` usano i token condivisi per le palette locali; il Portfolio usa gli stessi token anche nella configurazione colori di Tailwind e per le ombre cyan/pink;
- `personal.html`, `personal/music.html`, `personal/nature.html` e `personal/journal.html` collegano background, testo e colori luminosi decorativi ai token condivisi;
- nelle pagine personali i colori cyan, pink e yellow più luminosi restano assegnati a glow, gradienti e decorazioni: non sono stati sostituiti con le tonalità funzionali più scure.

La migrazione riguarda i token di palette, non una riscrittura completa dei CSS: layout, componenti, trasparenze e dettagli specifici restano locali per preservare l'identità di ciascuna pagina.

### Primo controllo responsive statico

La revisione del markup e dei CSS ha rilevato due titoli con `whitespace-nowrap` che potevano forzare una riga troppo larga sui viewport stretti. La regola è stata rimossa dai titoli principali di Music e Journal, lasciando al testo la possibilità di andare a capo. Sono stati inoltre controllati viewport meta, breakpoint e supporto a `prefers-reduced-motion` nelle sei pagine.

Questo controllo è statico: non sostituisce una prova in browser a 360, 390, 768 e 1440 px. Restano da verificare visivamente overflow, dimensioni dei target touch, contrasto, focus da tastiera e stati interattivi. Non è stato eseguito un test browser né un controllo del sito pubblicato.


### Redesign immersivo della Home

La Home è stata ripensata come schermata d'ingresso full-screen, senza navbar, hero/titolo introduttivo e card contenitore. Portfolio e Personal sono presentati come due destinazioni all'interno di un'unica composizione: i chip USB diventano i protagonisti visivi, accompagnati da tipografia integrata, micro-etichette e accenti cromatici distinti (ciano e rosa). Il tema light cyberpunk, la metafora USB e l'accesso immediato alle due aree restano invariati.

L'interazione è affidata a due pulsanti semanticamente accessibili, con feedback hover/focus. Al clic la navigazione parte subito: il chip viene animato una sola volta nella pagina di destinazione, dalla posizione iniziale salvata fino alla sua posizione definitiva. Su smartphone la composizione diventa verticale; su viewport più bassi sono ridotte le dimensioni degli elementi. Il movimento rispetta `prefers-reduced-motion`, che mantiene la navigazione immediata.

La verifica eseguita in questa modifica è statica sul markup e sul CSS aggiornati in GitHub. Non è stato eseguito un test browser, una verifica visuale a 360/390/768/1440 px né un controllo del sito pubblicato. La precedente impostazione a card è superata da questo redesign.

### Transizione condivisa dei chip tra le pagine

La navigazione dalla Home usa la **Cross-document View Transitions API** del browser. Al clic viene assegnato un nome di transizione al chip selezionato e viene salvata in `sessionStorage` soltanto la destinazione. La pagina di arrivo assegna lo stesso nome al chip corrispondente: il browser crea così una coppia condivisa e interpola posizione e dimensioni tra i due documenti, invece di ricreare il movimento con coordinate calcolate e Web Animations API.

Il chip di destinazione resta visibile: non viene più applicata una regola `visibility:hidden` durante il caricamento e non viene più animato con `transform` sovrascrivendo le trasformazioni del layout. In Personal il chip continua a occupare il proprio spazio accanto al titolo “Esplora le mie Passioni”, come elemento flex separato; il layout del titolo non deve essere coperto dal chip.

Per evitare la doppia immagine, il gruppo della transizione isola il compositing e lo snapshot precedente viene escluso dal rendering: durante il movimento resta un solo chip visibile, quello della pagina di arrivo.

L'opt-in alla Cross-document View Transitions è intenzionalmente direzionale: Home mantiene l'abilitazione, mentre Personal e Portfolio la attivano soltanto quando arrivano da Home con una destinazione valida in `sessionStorage`. Di conseguenza, i link “Scelta iniziale” non avviano alcuna transizione: il chip scompare insieme alla pagina, come il resto del contenuto. Anche con `prefers-reduced-motion: reduce` l'opt-in non viene aggiunto. Nei browser non compatibili la navigazione resta immediata.

La verifica di questa modifica è statica sul codice aggiornato in GitHub. Non è stata eseguita una prova browser né una verifica visiva su desktop/mobile: fluidità effettiva, compatibilità del browser e assenza di sovrapposizioni devono essere confermate con test in browser.

## Metodo di modifica

Per ogni intervento grafico o funzionale frontend:

1. Individuare le pagine e i componenti coinvolti.
2. Verificare il comportamento esistente prima di modificarlo.
3. Definire il risultato visivo e funzionale atteso.
4. Preferire modifiche circoscritte e riutilizzabili.
5. Controllare desktop e viewport mobile.
6. Verificare tastiera, focus, contrasto e movimento ridotto.
7. Aggiornare questo README se cambia una regola condivisa o una decisione di design.
8. Non dichiarare test visivi o browser eseguiti se non sono stati effettivamente svolti.

## Relazione con il backend

Il frontend è ospitato nel repository pubblico `marco-scatassi.github.io`. Il backend è mantenuto nel repository privato `personal-hub-backend` e contiene Cloudflare Worker, API, integrazioni e migrazioni Supabase.

Questo README definisce le linee guida frontend e visuali. Per architettura, autenticazione, API, database, RLS, sicurezza e stato operativo fare riferimento ai documenti del backend:

- `docs/ARCHITECTURE.md`
- `docs/PROJECT_STATUS.md`
- `docs/TECHNICAL_DECISIONS.md`

Non inserire mai nel frontend segreti, token privati o credenziali server-side. Un commit frontend, un deploy del Worker e una migrazione Supabase sono operazioni distinte.

## Manutenzione di questo documento

Aggiornare il README quando:
- viene approvata una modifica all'identità visiva;
- vengono introdotti o modificati token di design condivisi;
- cambia la struttura delle aree o la navigazione;
- vengono definite nuove regole responsive o di accessibilità;
- una regola precedente viene superata.

Le preferenze estetiche non devono essere considerate immutabili: possono evolvere, ma ogni cambiamento deve essere intenzionale e coerente con l'identità cyberpunk del progetto.

Ultimo aggiornamento: 2026-11-12.


### Navigazione condivisa — prima fase

È stata introdotta una navigazione HTML semantica condivisa per Portfolio, Personal e le tre sezioni personali. Gli stili sono isolati in `assets/css/navigation.css`; la navigazione rimane leggibile su desktop e diventa una striscia orizzontale scorrevole su mobile, senza dipendere da JavaScript.

- Portfolio: collegamenti alle sezioni Esperienza, Competenze, Progetti e Contatti, con accesso a Personal e Home.
- Personal: accesso diretto a Musica, Memories e Journal, con ritorno a Portfolio e Home.
- Music, Nature e Journal: panoramica personale, sezioni sorelle e collegamenti alle aree principali; la pagina corrente è indicata con `aria-current`.
- La pagina Music mantiene il proprio indice interno; il suo offset sticky mobile è stato adeguato all'altezza della nuova navigazione.
- `assets/css/design-system.css` include ora token di spaziatura, tipografia monospaziata, altezza header e primitive opt-in per container, eyebrow, titoli, card e testo secondario.

La Home iniziale resta volutamente senza navbar per preservare la scelta immersiva Portfolio / Personal e la transizione dei chip USB.

Questa fase modifica solo presentazione e navigazione: non cambia API, autenticazione, sincronizzazioni, playlist o logica del player. I test eseguiti finora sono controlli statici sul markup e sui collegamenti; non è stato eseguito un test browser visuale né verificato il deploy GitHub Pages.


### Seconda fase — refresh Portfolio e Personal

Il refresh visuale è stato applicato a Portfolio e alla landing Personal tramite `assets/css/page-redesign.css`, mantenendo separati i layout e riutilizzando i token condivisi.

- Portfolio: hero più leggibile e proporzionata, CTA uniformi, ritratto valorizzato, gerarchia delle intestazioni, card, timeline, certificazioni, progetti e form rifiniti.
- Personal: hero editoriale, card delle tre aree più strutturate e differenziate per accento, spaziature e tipografia riviste.
- Navigazione: il chip Portfolio nella landing Personal usa ora l'accento ciano, coerente con il chip Portfolio.
- Ridotti gli effetti decorativi continui nella landing Personal; mantenuti i contenuti, i link, il form e le interazioni già presenti.

Il lavoro è esclusivamente frontend. Le verifiche effettuate sono statiche su markup, classi, collegamenti e caricamento dei fogli CSS. Non sono stati eseguiti test visuali browser né verifiche del deploy GitHub Pages.


### Correzione tipografica e uniformità navbar

Dopo il feedback sul refresh, sono stati ridimensionati i titoli principali e le intestazioni delle pagine Portfolio e Personal, con limiti più conservativi e regole di wrapping per evitare che il testo venga tagliato o esca dai contenitori, in particolare sui viewport stretti.

La navbar adotta ora un criterio uniforme senza icone: rimosse le sole icone presenti nei link Musica, Memories e Journal della landing Personal. Le icone nei contenuti e nelle card restano invariate.


### Hero a schermo intero e indicatore di scorrimento

Le hero di Portfolio e Personal sono state riorganizzate per mostrare i contenuti introduttivi completi nel primo viewport desktop, tenendo conto dell'altezza della navigazione. Sono stati compattati gli spazi verticali e ridimensionati gli elementi principali dove necessario.

Entrambe le pagine includono ora un indicatore esplicito e accessibile che porta alla prima sezione successiva:
- Portfolio: “Scorri per esplorare”, collegato a Esperienza.
- Personal: “Scopri cosa c'è più sotto”, collegato a I miei universi.

Su schermi piccoli le hero tornano a un'altezza naturale e l'indicatore resta nel flusso visivo senza sovrapporsi ai contenuti. L'animazione dell'indicatore rispetta `prefers-reduced-motion`.


### Ulteriore revisione delle hero

La hero Portfolio è stata ulteriormente compattata per il desktop: larghezza delle colonne, dimensioni del ritratto, titolo, descrizione, spazi e pulsanti sono ora dimensionati per lasciare più margine nel primo viewport, con una variante dedicata agli schermi desktop bassi.

Portfolio e Personal usano lo stesso indicatore grafico circolare con chevron, centrato e ancorato al bordo inferiore della hero. Sono state rimosse le etichette testuali e il separatore a tre barre della landing Personal, così l'invito allo scroll è uniforme e non compete con gli altri elementi.


### Allineamento inclinazione chip Portfolio

Il chip USB di arrivo nella hero Portfolio è inclinato di 18 gradi, come il chip presente nella hero Personal. Gli indicatori di scorrimento delle due pagine restano esclusivamente grafici; le etichette accessibili sono mantenute solo per gli screen reader.


### Revisione visuale Music

La pagina Music adotta un'impostazione editoriale audio-visuale più ordinata: hero dedicata, contenuto in evidenza separato dalle playlist e card dinamiche con player incorporato in primo piano. La navigazione interna laterale è stata alleggerita e le card playlist hanno gerarchia più chiara per player, titolo, numero di brani, accesso a YouTube Music e apertura dell'elenco.

La revisione è solo frontend e non modifica endpoint, payload, autenticazione o sincronizzazione. Sono stati mantenuti il caricamento differito del player, la selezione e riproduzione del brano nell'iframe, la ricerca nella lista, il link YouTube Music e gli stati di caricamento/errore. Gli stili sono isolati in `assets/css/music.css`.

Verifica eseguita: controlli statici su markup, classi aggiunte, riferimenti agli script e struttura CSS. Non è stato eseguito un test browser o una prova end-to-end con playlist reali; layout responsive e riproduzione devono essere verificati visivamente e funzionalmente dopo il commit.


### Correzione della prima revisione Music

La hero introduttiva non è più racchiusa in una card: mantiene titolo, descrizione e tag direttamente sul fondo pagina. La sezione del contenuto Instagram ha una composizione esplicita a due colonne su desktop e impilata su mobile, evitando che il pulsante venga compresso o sovrapposto.

Nelle card playlist, “Visualizza brani” ha recuperato una tipografia sans-serif e una gerarchia più vicine alla versione precedente. L'azione “Apri su YouTube Music” è affiancata al comando di apertura dell'elenco, allineata sul lato destro; sui viewport molto stretti può passare a una riga dedicata, sempre allineata a destra. Non sono stati modificati i flussi di caricamento playlist, player o ricerca.

### Adeguamento dimensionale Portfolio e Personal — 2026-11-14

È stata corretta la scala visiva usando i selettori realmente presenti nelle pagine: `.portfolio-page .portfolio-hero` e `.personal-page .personal-hero`. La revisione precedente aveva usato selettori non coerenti con la struttura effettiva (ad esempio `.portfolio-hero h1` era presente, ma alcuni target come descrizione e titoli erano riferiti a classi errate), perciò l'incremento risultava incompleto.

La nuova scala aumenta titoli, descrizioni, badge, pulsanti, ritratto, icone e contenuti delle card. Le hero desktop mantengono altezza vincolata al viewport e hanno una variante per schermi bassi; mobile conserva altezze naturali e dimensioni dedicate. Le sezioni successive ricevono incrementi più contenuti per migliorare la lettura senza gonfiare inutilmente il layout.

### Ripristino della card Video in Evidenza

Il markup e l'aspetto della sezione sono stati riportati alla versione precedente al refresh visuale Music del 14 novembre: card `glass` originale e pannello interno Tailwind con gradiente cyan/bianco/rosa, senza le classi `music-featured-card` e `music-featured-panel` e senza gli override CSS introdotti per quella card. Il pulsante Instagram torna allo stile `.neon-button` originale. La navigazione Music e le playlist non sono state ripristinate o modificate da questo intervento.

Verifica: confronto del markup con la versione storica pre-refresh e controllo statico dei selettori CSS e delle classi rimosse. Non è stato eseguito un test browser/screenshot; il fit va confermato a 1366×768, 1440×900, 390×844 e 360×800.

### Correzione overflow titoli e gerarchia tipografica — 2026-11-14

La landing Personal aveva il titolo principale in un layout flex affiancato al chip USB, con una larghezza minima forzata sui viewport piccoli. Questa combinazione poteva comprimere la riga “Esplora le mie” e tagliare visivamente il testo. Sotto i 520 px il titolo ora occupa tutta la larghezza disponibile e il chip passa sotto, centrato; la hero usa altezza naturale per non ritagliare contenuti.

Anche le hero Portfolio e Personal non hanno più un'altezza rigida che possa tagliare contenuti quando la tipografia cresce: usano un'altezza automatica con min-height pari allo spazio disponibile sul desktop e altezza naturale su mobile.

La gerarchia è esplicita: il titolo principale di Personal e il titolo Portfolio restano più grandi dei titoli delle sezioni e delle card, anche sui desktop bassi. Le dimensioni delle sottosezioni sono state contenute e rese coerenti tra breakpoint. Modifica CSS-only in assets/css/page-redesign.css; nessun markup o comportamento applicativo modificato.

Verifica: controllati staticamente i selettori e l'ordine delle media query nel foglio CSS aggiornato. Non è stato eseguito un browser test né acquisito uno screenshot; resta necessaria la verifica visiva a 360, 390, 768, 1366×768 e 1440×900.


### Seconda correzione titoli Personal e coerenza tipografica — 2026-11-14

La verifica del CSS effettivamente presente nella branch ha evidenziato che il titolo Personal conservava ancora un tracking molto negativo e che il layout affiancato al chip poteva restare attivo tra 521 e 760 px. È stato quindi aggiunto un override finale: titolo e chip si impilano fino a 760 px, il titolo usa larghezza piena, padding laterale minimo e spaziatura lettere meno aggressiva per evitare il taglio della “e” finale in “mie”.

È stata inoltre introdotta una scala condivisa per i titoli principali Portfolio, Personal e Music e per i titoli delle rispettive sezioni, usando gli stessi font token, peso, line-height e tracking. Le modifiche sono limitate ai fogli CSS e non alterano markup o logica applicativa.

Verifica eseguita: controllo statico di selettori, breakpoint e ordine degli override sulla branch. Non è stato possibile eseguire rendering browser o screenshot: il risultato visivo a 390, 768 e 1440 px resta da confermare.


### Allineamento hero Personal e posizione chip — 2026-11-14

Dalla verifica dello screenshot desktop è emerso che `margin-inline: auto` sul titolo, figlio di un contenitore flex, assorbiva lo spazio libero e spingeva il chip USB verso il margine destro. Il titolo ora viene centrato indipendentemente dal chip; quest'ultimo è posizionato in modo assoluto all'interno del contenitore della hero, con un distacco dal bordo proporzionale al viewport. Sotto i 760 px il chip torna nel flusso normale e viene disposto sotto il titolo, centrato.

Verifica: causa individuata tramite ispezione del CSS e confronto con lo screenshot fornito. Modifica CSS-only sulla branch `feature/ui-readability-music`. Non è stato eseguito un browser test; il rendering va confermato sui breakpoint desktop, tablet e mobile.


### Modulo contatti senza action non sicuro — 2026-11-14

Il form HTML con `action="mailto:..."` è stato rimosso: `mailto:` non è un endpoint HTTPS e Chrome lo segnalava come destinazione non sicura del form. La card contatti ora presenta un normale link `mailto:marco.scatassi.99@gmail.com`, che apre il client email dell'utente. Anche il collegamento email nel footer usa il nuovo indirizzo. Questa soluzione non invia dati al server e dipende dalla configurazione email del visitatore.


### Playlist cards: titolo sopra il player e CTA leggibile — 2026-11-14

Nella pagina `personal/music.html` il titolo e il conteggio della playlist vengono ora renderizzati prima dell'iframe YouTube. La riga delle azioni resta sotto il player. Il controllo `Visualizza brani` usa la tipografia Inter/display condivisa, dimensione e peso più leggibili, senza trasformazioni uppercase o tracking decorativo. Nessuna modifica alla logica di caricamento playlist, player o API.


### Revisione responsive mobile — 2026-11-17

È stato introdotto un livello CSS responsive condiviso, caricato dopo gli stili specifici delle pagine:
- `assets/css/mobile-responsive.css`: home, Portfolio, landing Personal, Music, Journal e Memories/Nature;
- `hub/mobile-responsive.css`: login, dashboard, reset password, YouTube e Gmail Journal dell'area privata.

Interventi principali:
- navbar pubblica disposta su più righe, con destinazioni visibili e senza dipendere dallo swipe orizzontale;
- layout Portfolio e Personal a colonna singola, titoli con wrapping, immagini e CTA dimensionate per viewport stretti;
- indice interno Music trasformato in griglia non sticky per evitare sovrapposizioni con l'header;
- controlli touch con target minimo di 44 px e campi input a 16 px per evitare lo zoom automatico dei browser mobili;
- header, pannelli, filtri, liste e paginazione dell'area privata resi adattivi, inclusi i layout Gmail e YouTube;
- rispetto di `prefers-reduced-motion` e contenimento dell'overflow orizzontale.

La modifica è solo frontend: non cambia API, autenticazione, OAuth, database, RLS o Worker. Il lavoro è stato applicato direttamente a `main`, come richiesto.

**Verifica:** controllati staticamente i riferimenti ai fogli CSS e i file aggiornati su GitHub. Non è stato eseguito un browser test, una prova con dispositivi fisici o uno screenshot comparativo; non è quindi possibile dichiarare già verificata la resa effettiva sui viewport 320/360/390/430/768/1024 px. Questi controlli restano necessari, in particolare per le pagine private con contenuti caricati dinamicamente.


### Second pass responsive: navigazione e Music — 2026-11-17

Il feedback sull'usabilità smartphone ha evidenziato che la prima passata responsive non aveva risolto il problema della navigazione: la navbar era diventata un insieme di link su più righe senza una griglia sufficientemente prevedibile. La seconda passata usa una griglia esplicita a tre colonne, con target touch uniformi, testo centrato e nessuna dipendenza dallo scorrimento orizzontale.

La pagina Music ha ora un indice interno sticky sotto la navbar mobile, con voci a griglia e stato attivo. Il calcolo dello scroll e l'IntersectionObserver usano un offset mobile coerente con header e indice, mentre desktop conserva l'offset precedente. Le card playlist impilano player e azioni, con pulsanti a larghezza piena e controlli di ricerca/lista più adatti al touch.

La modifica resta frontend-only. Verifica statica effettuata su markup, selettori, ordine di caricamento CSS e logica di navigazione; non è disponibile in questa sessione un browser automatizzato per screenshot o test su viewport reali. La resa effettiva va ancora confermata su dispositivi fisici.

### Revisione dei testi del sito — 2026-11-17

È stato uniformato il tono dei contenuti pubblici, con particolare attenzione all'area personale. Rimossi claim e metafore artificialmente cyber (ad esempio "Beyond the ordinary", "Personal frequency" e "End of transmission") e sostituiti con testi descrittivi e diretti.

- **Spazio personale:** presentazione più semplice e sezioni rinominate in italiano: Musica, Viaggi e fotografie, Newsletter.
- **Musica:** descrizioni concrete di chitarra, esibizioni e playlist; rimossi gli slogan di chiusura.
- **Viaggi:** testo introduttivo e richiami alle gallerie resi più naturali.
- **Newsletter:** chiarito che la pagina raccoglie pubblicazioni seguite e rimanda ai rispettivi siti ufficiali.
- **Homepage e portfolio:** ridotti i riferimenti da terminale/fantascienza e resi più chiari titoli, sezioni e inviti all'azione.

Intervento limitato ai testi e alle etichette visibili: URL, logica applicativa, API e contenuti dinamici non sono stati modificati.

### Portfolio contact section mobile pass — 2026-11-17

La sezione contatti del portfolio è stata adattata agli schermi piccoli: contatti disposti in colonna, spaziatura e tipografia più leggibili, icone uniformi e link con area di tocco adeguata. Su mobile la scheda non dipende più dall'inizializzazione dell'animazione di ingresso. Il layout desktop e le destinazioni dei link restano invariati.

### Revisione copy area personale — 2026-11-17

Secondo passaggio sui testi dell'area personale: ridotte ulteriormente formule promozionali, titoli enfatici, ripetizioni e descrizioni generiche. Le pagine usano etichette essenziali e descrizioni fattuali per musica, viaggi e newsletter. Nessuna modifica a layout, stili, navigazione, contenuti dinamici o logica applicativa.

### Favicon del sito — 2026-11-17

Aggiunta una favicon SVG condivisa (`/favicon.svg`), con fondo blu notte, monogramma geometrico ciano e accento rosa. Il riferimento è presente nell'head di tutte le pagine HTML, comprese le pagine annidate e il template album. Il formato SVG mantiene il simbolo nitido alle dimensioni ridotte e non richiede dipendenze o asset raster aggiuntivi.

Verifica effettuata: controllo statico dei riferimenti nei file HTML e presenza dell'asset nella root. La visualizzazione effettiva e l'aggiornamento della cache favicon devono essere confermati nel browser dopo la pubblicazione.

### Sistema condiviso di motion design

È stato aggiunto un livello di movimento progressivo, separato dai layout delle singole pagine:
- `assets/css/motion-system.css` centralizza curve, durate, transizioni tra documenti e rispetto di `prefers-reduced-motion`;
- `assets/js/motion-system.js` usa IntersectionObserver per rivelare progressivamente sezioni e contenuti principali, senza dipendenze esterne;
- il sistema viene caricato in Portfolio, Personal, Music, Nature, Journal e nel template degli album fotografici;
- gli elementi che usano già la classe `.reveal` sono esclusi dal nuovo observer, per evitare conflitti con le animazioni esistenti;
- se JavaScript o IntersectionObserver non sono disponibili, i contenuti restano visibili; con movimento ridotto le animazioni vengono disattivate.

La Home mantiene la propria esperienza dei chip USB e le transizioni dedicate. Il nuovo sistema non interviene sul player musicale, sulle chiamate API o sui flussi applicativi.

Verifica: controllati staticamente i collegamenti ai due asset condivisi nelle sei pagine/template aggiornati. Non sono stati eseguiti test in browser, misure prestazionali o verifiche visuali responsive; tali controlli restano da fare prima del merge.

### Refresh editoriale tipografia, chip e landing Personal

È stato preparato un secondo livello di revisione visuale in `assets/css/editorial-refresh.css`, caricato in Home, Portfolio, Personal, Music, Viaggi e Newsletter.

- Tipografia: Manrope per titoli e identità, DM Sans per testi e controlli; i font sono caricati da Google Fonts con preconnect.
- Chip USB: superfici metalliche più pulite, dettagli interni meno skeuomorfici e ombre più controllate. Le regole sono applicate sia ai chip della Home sia ai chip di destinazione, preservando il nome di view transition condiviso.
- Navigazione: header più leggero, blur più discreto, link meno simili a pulsanti e stato attivo più leggibile; la griglia mobile già prevista viene mantenuta per non reintrodurre lo swipe orizzontale.
- Landing Personal: le tre card sono state sostituite da sezioni editoriali verticali, a tutta larghezza, con numerazione, descrizione, segno grafico e collegamento diretto alle pagine Musica, Viaggi e Newsletter.
- Rimosso il vecchio effetto 3D del mouse sulle card, non più pertinente alla nuova struttura; il reveal ha ora un fallback quando IntersectionObserver non è disponibile o l'utente richiede movimento ridotto.

Non sono stati modificati URL di destinazione, player, gallerie, newsletter, API o autenticazione. La verifica eseguita è statica su markup, riferimenti CSS/font, numero e destinazione delle tre sezioni. Non è stato eseguito un test browser o acquisito screenshot responsive: la resa effettiva deve ancora essere controllata prima del merge.


### Revisione scroll immersivo Personal e uniformità chip — 2026-12-08

Intervento applicato direttamente a `main`:
- Home, Portfolio e Personal condividono ora la stessa resa delle superfici dei chip USB: finitura metallica, inlay, terminale e LED usano regole CSS allineate.
- La hero Personal non affianca più il titolo a un chip che ne comprime la larghezza. Il titolo mantiene le due righe previste e il chip si sposta sotto il testo sui viewport stretti.
- Le tre aree Personal diventano capitoli verticali ad altezza ampia, con scroll-snap progressivo su desktop e animazioni di ingresso/uscita per testo e segno grafico. Su mobile lo snap viene disattivato per lasciare scorrimento naturale; con `prefers-reduced-motion` le transizioni vengono rimosse.
- Nessun URL, contenuto funzionale, API o flusso applicativo è stato modificato.

Verifica eseguita: controllo statico dei selettori condivisi, del markup della hero, dei tre link e dell'observer dei capitoli. Non è stato eseguito un test browser visuale né uno screenshot; la resa e la sensibilità dello snap devono ancora essere controllate su desktop e mobile.


### Correzione chip e titolo Personal — 2026-12-08

Correzione successiva su `main`, dopo verifica dello screenshot fornito:
- Rimossi dai chip di destinazione Portfolio e Personal i due pseudo-elementi che disegnavano il connettore USB. Il corpo del chip ora occupa il wrapper, con sagoma coerente con i chip mostrati in Home.
- Ripristinato il clipping del gradiente sui glifi del titolo Personal tramite `background-clip:text` e `-webkit-text-fill-color:transparent`. La regola precedente aveva sovrascritto il clipping e mostrava un rettangolo pieno al posto delle lettere.
- Ripristinato un layout flex esplicito tra titolo e chip, con impilamento su mobile.

Verifica statica successiva: pseudo-elementi del connettore disattivati sui chip destinazione; regole di clipping del testo presenti; titolo e chip mantengono il layout responsive. Non è stato eseguito un test browser visuale.


### Landing Personal a percorso visivo continuo e gradiente Portfolio — 2026-12-08

Modifiche su `main`:
- Il titolo hero di Portfolio usa lo stesso gradiente tipografico ciano/rosa della landing Personal, applicato ai glifi e non al rettangolo del titolo.
- Il titolo Personal è ora “Musica, viaggi e newsletter”; rimossa la ripetizione del titolo nella descrizione.
- Sostituito il vecchio elenco di righe con un unico percorso verticale senza divisori: tre capitoli cliccabili (Musica, Viaggi, Newsletter) su uno sfondo continuo con atmosfere cromatiche coordinate.
- Ogni capitolo ha un apparato visivo dedicato costruito in CSS/HTML (vinile e waveform; fotografie, coordinate e traccia di viaggio; foglio editoriale e righe di testo), un riferimento descrittivo e un link alla pagina specifica.
- Le animazioni di ingresso sono legate all'intersezione con il viewport; mobile passa a una composizione a colonna e `prefers-reduced-motion` disattiva le transizioni.

Verifiche statiche eseguite: presenza della classe gradiente nel titolo Portfolio, titolo Personal aggiornato, assenza del vecchio markup a righe, tre destinazioni interne preservate, observer collegato ai nuovi capitoli e regole responsive/reduced-motion presenti. Non è stato eseguito un test browser visuale.


### Coerenza tra Personal e pagine di dettaglio — 2026-12-08

Intervento su `main`:
- La landing Personal alterna ora tre fondi molto leggeri, uno per capitolo, mantenendo lo sfondo complessivo continuo e senza separatori orizzontali.
- Il titolo Newsletter non può più spezzarsi tra le lettere: dimensione e tracking si adattano alla larghezza disponibile e la parola resta unita.
- Le pagine Musica, Viaggi e Newsletter condividono un sistema visivo derivato dalla landing: sfondo con texture e bagliori, hero tipografica con gradiente, superfici glass, tipografia Manrope/DM Sans e accenti grafici specifici (disco, orbita/mappa, foglio editoriale).
- Nella navbar della landing Personal ho rimosso i link diretti alle tre sottopagine e inserito “Esplora”, che porta all'inizio del percorso. Le pagine di dettaglio mantengono invece i link tra sezioni: lì sono utili per spostarsi senza dover tornare alla panoramica.

Verifiche statiche: classi semantiche presenti sui tre body; CSS condiviso caricato dopo gli stili specifici; navigazione landing senza link diretti alle sottopagine; tre link del percorso mantenuti; regole responsive e reduced-motion presenti. Nessun test browser visuale eseguito.


### Correzione sfondi e gerarchia visiva della landing Personal — 2026-12-08

- Allineato lo sfondo della landing Personal al linguaggio del Portfolio: fondo chiaro uniforme con griglia tecnica molto leggera.
- Eliminati gli aloni radiali dietro ai contenuti e gli elementi decorativi illustrativi (vinile, note, collage fotografico, timbro e foglio grafico) che non risultavano coerenti con il resto del sito.
- Le tre sezioni alternano ora superfici piene quasi impercettibili, mantenendo la griglia continua e senza separatori.
- Corretto il line-height dei titoli per evitare il taglio dei discendenti; il titolo Newsletter mantiene regole responsive dedicate.
