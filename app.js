// Versione dei file: cambia a ogni pubblicazione, così i browser scaricano sempre immagini, stile e script aggiornati.
const ASSET_VERSION = (() => { try { return new URL(document.currentScript.src).searchParams.get('v') || ''; } catch (error) { return ''; } })();
function versionAssetImages(root = document) {
  if (!ASSET_VERSION) return;
  root.querySelectorAll?.('img[src^="assets/"]').forEach(img => { const src = img.getAttribute('src'); if (!src.includes('?')) img.setAttribute('src', `${src}?v=${ASSET_VERSION}`); });
}
new MutationObserver(records => records.forEach(record => {
  if (record.type === 'attributes') versionAssetImages(record.target.parentNode || document);
  record.addedNodes.forEach(node => { if (node.nodeType === 1) { if (node.matches('img')) versionAssetImages(node.parentNode); else versionAssetImages(node); } });
})).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['src'] });

const mainPageSlugs = ['home', 'soundtracks', 'teatro', 'discografia', 'tv', 'pubblicita', 'libri', 'multimedia', 'studio'];

const pages = {
  home: { it: 'Home', en: 'Home', image: 'assets/home.webp', width: 1672, height: 941, alt: 'Home del sito ufficiale di Emiliano Palmieri', caption: '' },
  soundtracks: { it: 'Soundtracks', en: 'Soundtracks', image: 'assets/soundtracks.webp', width: 1670, height: 942, alt: 'Pagina Soundtracks di Emiliano Palmieri', caption: 'Colonne sonore — cinema, serialità e produzioni audiovisive.' },
  teatro: { it: 'Teatro', en: 'Theatre', image: 'assets/teatro.webp', width: 1670, height: 941, alt: 'Pagina Teatro di Emiliano Palmieri', caption: 'Teatro — produzioni, spettacoli e partiture per la scena.' },
  discografia: { it: 'Discografia', en: 'Discography', image: 'assets/discografia.webp', width: 1670, height: 942, alt: 'Pagina Discografia di Emiliano Palmieri', caption: 'Discografia — pubblicazioni in evidenza con le label originali.' },
  tv: { it: 'TV', en: 'TV', image: 'assets/tv.webp', width: 1671, height: 941, alt: 'Pagina TV di Emiliano Palmieri', caption: 'TV — programmi, sigle, interventi e collegamenti video.' },
  pubblicita: { it: 'Brand', en: 'Brand', image: 'assets/brand.webp', width: 1671, height: 941, alt: 'Pagina Brand di Emiliano Palmieri: FABA+, Ceramol, ATR e Madison Cinemas', caption: 'Brand — campagne, spot e identità sonore.' },
  libri: { it: 'Libri', en: 'Books', image: 'assets/libri-kindle-background.webp', width: 1670, height: 941, alt: 'Pagina Libri di Emiliano Palmieri con Twinkie in edizione digitale', caption: 'Libri — Twinkie in edizione Kindle.' },
  studio: { it: 'Studio e contatti', en: 'Studio & contact', image: 'assets/studio.webp', width: 1672, height: 941, alt: 'Pagina Studio di Emiliano Palmieri', caption: 'La Forma della Voce Studio — servizi di produzione e contatti diretti.' },
  multimedia: { it: 'Multimedia', en: 'Multimedia', image: 'assets/multimedia.webp', width: 1670, height: 941, alt: 'Pagina Multimedia di Emiliano Palmieri', caption: 'Multimedia — progetti per bambini, FABA+ e contenuti interattivi.' },
  servizi: { it: 'Servizi e contatti', en: 'Services & contact', image: 'assets/servizi.webp', width: 1671, height: 941, alt: 'Pagina Servizi e contatti di Emiliano Palmieri', caption: 'Servizi e contatti — il punto di accesso diretto allo studio.' },
  bio: { type: 'bio', it: 'Biografia', en: 'Biography' }
};

const theatreProductions = {
  'teatro-ragazzo': {
    title: { it: 'Il ragazzo dalla maschera di ferro', en: 'The Boy in the Iron Mask' },
    eyebrow: { it: 'MUSICAL · 2022–2025', en: 'MUSICAL · 2022–2025' },
    role: { it: 'Liriche di Emiliano Palmieri', en: 'Lyrics by Emiliano Palmieri' },
    summary: { it: 'Un musical ispirato al mondo di Alexandre Dumas: amicizia, identità e libertà. L’anteprima concertistica ha portato in scena le arie e le sequenze centrali dell’opera.', en: 'A musical inspired by Alexandre Dumas: friendship, identity and freedom. Its concert staging presented the central songs and scenes of the work.' },
    facts: [['Ruolo', 'Role', 'Liriche', 'Lyrics'], ['Musiche', 'Music', 'Tiziano Barbafiera', 'Tiziano Barbafiera'], ['Libretto', 'Book', 'Claudio Crocetti e Brunella Platania', 'Claudio Crocetti and Brunella Platania'], ['Regia', 'Director', 'Sandro Querci', 'Sandro Querci']],
    image: 'https://oooh.events/event_data/371941_394851/20f5247d-4d4e-4355-a60d-043da497f53e/event-og.jpg',
    imageAlt: { it: 'Locandina de Il ragazzo dalla maschera di ferro', en: 'Poster for The Boy in the Iron Mask' },
    imageCredit: { it: 'Locandina evento · OOOH.Events', en: 'Event poster · OOOH.Events' },
    source: { it: 'Scheda dello spettacolo', en: 'Production page', href: 'https://oooh.events/evento/il-ragazzo-dalla-maschera-di-ferro-biglietti/' },
    media: [['TgR Rai', 'TgR Rai', 'Servizio dedicato allo spettacolo', 'Feature on the production', 'https://drive.google.com/file/d/1ZKRcIgP8FFsvyMq5XEA3__CaxGog3lik/view?usp=drive_link'], ['Fratello mio', 'Fratello mio', 'Clip video', 'Video clip', 'https://www.youtube.com/watch?v=C9ttplyIgJ8'], ['Luna', 'Luna', 'Clip video', 'Video clip', 'https://www.youtube.com/watch?v=CVEsSoQQ-to'], ['Ouverture live', 'Live overture', 'Live a Volterra', 'Live in Volterra', 'https://www.youtube.com/watch?v=tbNk50VvSvk']]
  },
  'teatro-sweeney': {
    title: { it: 'Sweeney Todd', en: 'Sweeney Todd' },
    eyebrow: { it: 'MUSICAL · 2019', en: 'MUSICAL · 2019' },
    role: { it: 'Adattamento italiano di Emiliano Palmieri', en: 'Italian adaptation by Emiliano Palmieri' },
    summary: { it: 'L’edizione italiana del capolavoro di Stephen Sondheim, tra humour nero, thriller e grande orchestra. Emiliano Palmieri firma l’adattamento italiano delle liriche.', en: 'The Italian staging of Stephen Sondheim’s masterpiece, combining black humour, thriller tension and a full orchestral score. Emiliano Palmieri adapted the Italian lyrics.' },
    facts: [['Ruolo', 'Role', 'Adattamento italiano delle liriche', 'Italian lyric adaptation'], ['Musica e testi', 'Music and lyrics', 'Stephen Sondheim', 'Stephen Sondheim'], ['Libretto', 'Book', 'Hugh Wheeler', 'Hugh Wheeler'], ['Regia', 'Director', 'Claudio Insegno', 'Claudio Insegno']],
    image: 'https://unavaligiariccadisogni.wordpress.com/wp-content/uploads/2019/11/locandina-web-con-credits.jpg?h=595&w=417',
    imageAlt: { it: 'Locandina italiana di Sweeney Todd', en: 'Italian Sweeney Todd poster' },
    imageCredit: { it: 'Locandina di produzione · fonte Una valigia ricca di sogni', en: 'Production poster · source Una valigia ricca di sogni' },
    source: { it: 'Recensione e crediti', en: 'Review and credits', href: 'https://musicalcafe.it/sweeney-todd-la-nostra-recensione/' },
    media: [['Video', 'Video', 'Sweeney Todd · YouTube', 'Sweeney Todd · YouTube', 'https://www.youtube.com/watch?v=eZ6q7tuZJXA'], ['Recensione', 'Review', 'BroadwayWorld · Teatro Olimpico', 'BroadwayWorld · Teatro Olimpico', 'https://www.broadwayworld.com/italy/article/BWW-Review-SWEENEY-TODD-IL-DIABOLICO-BARBIERE-DI-FLEEET-STREET-al-Teatro-Olimpico-20191106'], ['Video e materiali', 'Video and materials', 'Ricerca delle produzioni italiane', 'Italian production search', 'https://www.youtube.com/results?search_query=Sweeney+Todd+Claudio+Insegno+Emiliano+Palmieri']]
  },
  'teatro-kinky': {
    title: { it: 'Kinky Boots', en: 'Kinky Boots' },
    eyebrow: { it: 'MUSICAL · 2018–2020', en: 'MUSICAL · 2018–2020' },
    role: { it: 'Adattamento italiano premiato MTI 2019', en: 'MTI 2019 award-winning Italian adaptation' },
    summary: { it: 'La prima edizione italiana del musical con musica e testi di Cyndi Lauper. Emiliano Palmieri cura l’adattamento delle liriche, riconosciuto con il premio MTI 2019 per il miglior adattamento.', en: 'The first Italian production of the musical with music and lyrics by Cyndi Lauper. Emiliano Palmieri adapted the lyrics, receiving the 2019 MTI award for best adaptation.' },
    facts: [['Ruolo', 'Role', 'Adattamento italiano delle liriche', 'Italian lyric adaptation'], ['Musica e testi', 'Music and lyrics', 'Cyndi Lauper', 'Cyndi Lauper'], ['Libretto', 'Book', 'Harvey Fierstein', 'Harvey Fierstein'], ['Regia', 'Director', 'Claudio Insegno', 'Claudio Insegno']],
    crop: 'kinky', source: { it: 'Recensione sullo spettacolo', en: 'Review of the show', href: 'https://www.rivistamusical.com/review-kinky-boots/' },
    media: [['Video e materiali', 'Video and materials', 'Ricerca della produzione italiana', 'Italian production search', 'https://www.youtube.com/results?search_query=Kinky+Boots+Claudio+Insegno+Emiliano+Palmieri'], ['Approfondimento', 'Background', 'Kinky Boots · Wikipedia', 'Kinky Boots · Wikipedia', 'https://it.wikipedia.org/wiki/Kinky_Boots_(musical)']]
  },
  'teatro-peter-pan': {
    title: { it: 'Peter Pan', en: 'Peter Pan' },
    eyebrow: { it: 'DANZA · 2013', en: 'DANCE · 2013' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Una nuova creazione per MaggioBimbi ispirata al romanzo di James Matthew Barrie: danza, canto e immaginazione per un pubblico di bambini e famiglie.', en: 'A new MaggioBimbi production inspired by J. M. Barrie’s novel: dance, song and imagination for children and families.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Testi', 'Lyrics', 'Anna Muscionico', 'Anna Muscionico'], ['Coreografie', 'Choreography', 'Francesco Ventriglia', 'Francesco Ventriglia'], ['Produzione', 'Production', 'Maggio Musicale Fiorentino', 'Maggio Musicale Fiorentino']],
    crop: 'peter-pan', source: { it: 'Archivio e crediti', en: 'Archive and credits', href: 'https://www.operaworld.es/festival-del-maggio-musicale-fiorentino-2013/' },
    media: [['Approfondimenti', 'More information', 'Maggio Musicale Fiorentino', 'Maggio Musicale Fiorentino', 'https://www.youtube.com/results?search_query=Peter+Pan+Maggio+Musicale+Fiorentino+Francesco+Ventriglia+Emiliano+Palmieri']]
  },
  'teatro-fabbrica': {
    title: { it: 'La fabbrica del cioccolato', en: 'The Chocolate Factory' },
    eyebrow: { it: 'MUSICAL E DANZA · 2012', en: 'MUSICAL AND DANCE · 2012' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Uno spettacolo di MaggioBimbi ispirato all’omonimo film, con i danzatori di MaggioDanza e la partecipazione di giovani interpreti.', en: 'A MaggioBimbi production inspired by the film, with MaggioDanza dancers and young performers.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Testi', 'Lyrics', 'Anna Muscionico', 'Anna Muscionico'], ['Coreografie', 'Choreography', 'Francesco Ventriglia', 'Francesco Ventriglia'], ['Produzione', 'Production', 'MaggioDanza · Maggio Musicale Fiorentino', 'MaggioDanza · Maggio Musicale Fiorentino']],
    crop: 'fabbrica', source: { it: 'Archivio del Maggio', en: 'Maggio archive', href: 'https://archiviostorico.maggiofiorentino.com/maggio-web/cgi-bin/pagina.pl?RicFrmPagInd=117&RicFrmPagRap=16&SchedaIndice=20261&Sezione=indici' },
    media: [['Approfondimenti', 'More information', 'Produzione MaggioBimbi', 'MaggioBimbi production', 'https://www.youtube.com/results?search_query=La+fabbrica+del+cioccolato+MaggioBimbi+Emiliano+Palmieri']]
  },
  'teatro-pinocchio': {
    title: { it: 'Pinocchio', en: 'Pinocchio' },
    eyebrow: { it: 'DANZA · 2011', en: 'DANCE · 2011' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Nuova creazione di MaggioDanza per MaggioBimbi: il racconto di Collodi diventa una partitura originale pensata per danza e pubblico giovane.', en: 'A new MaggioDanza creation for MaggioBimbi: Collodi’s tale becomes an original score conceived for dance and young audiences.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Testi', 'Lyrics', 'Anna Muscionico', 'Anna Muscionico'], ['Coreografie', 'Choreography', 'Francesco Ventriglia', 'Francesco Ventriglia'], ['Produzione', 'Production', 'MaggioDanza · Maggio Musicale Fiorentino', 'MaggioDanza · Maggio Musicale Fiorentino']],
    crop: 'pinocchio', source: { it: 'Archivio e notizie', en: 'Archive and news', href: 'https://maggiofiorentino.blogspot.com/2011/10/al-piccolo-teatro-torna-pinocchio.html?m=0' },
    media: [['Approfondimenti · Video', 'More information · Video', 'La storia di Pinocchio · balletto, MaggioDanza', 'The story of Pinocchio · ballet, MaggioDanza', 'https://www.youtube.com/watch?v=aNUbRX3d4FU']]
  },
  'teatro-zakharova': {
    title: { it: 'Zakharova Supergame', en: 'Zakharova Supergame' },
    eyebrow: { it: 'BALLETTO · 2009', en: 'BALLET · 2009' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Balletto creato per Svetlana Zakharova e presentato al Teatro Bol’šoj di Mosca: una partitura elettronica e contemporanea per un immaginario classico e visionario.', en: 'A ballet created for Svetlana Zakharova and premiered at Moscow’s Bolshoi Theatre: an electronic, contemporary score for a visionary classical world.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Interprete', 'Performer', 'Svetlana Zakharova', 'Svetlana Zakharova'], ['Coreografie', 'Choreography', 'Francesco Ventriglia', 'Francesco Ventriglia'], ['Teatro', 'Theatre', 'Bol’šoj, Mosca', 'Bolshoi Theatre, Moscow']],
    image: 'assets/zakharova-original.webp', imageAlt: { it: 'Visual originale ispirato al balletto elettronico Zakharova Supergame', en: 'Original visual inspired by the electronic ballet Zakharova Supergame' }, imageCredit: { it: 'Visual originale per il sito', en: 'Original visual for this website' },
    source: { it: 'Archivio del Gala del Teatro Bol’šoj', en: 'Bolshoi Theatre gala archive', href: 'https://bolshoitheatre.com/performance/bolshoi_Svetlana_Zakharova_Ballet_Gala/' },
    media: [['Video e materiali', 'Video and materials', 'Ricerca del balletto al Bol’šoj', 'Bolshoi ballet search', 'https://www.youtube.com/results?search_query=Zakharova+Supergame+Bolshoi+Emiliano+Palmieri']]
  },
  'teatro-charlot': {
    title: { it: 'Buon compleanno Charlot', en: 'Happy Birthday, Charlot' },
    eyebrow: { it: 'CONCERTO ORCHESTRALE · MI.TO.', en: 'ORCHESTRAL CONCERT · MI.TO.' },
    role: { it: 'Composizione di Emiliano Palmieri', en: 'Composition by Emiliano Palmieri' },
    summary: { it: 'Spettacolo creato per piccoli musicisti e ballerini, impegnati nella costruzione di una fiaba musicale in omaggio a Charlot, a cento anni dalla nascita del personaggio.', en: 'A work created for young musicians and dancers, who build a musical tale in homage to Charlot one hundred years after the character’s birth.' },
    facts: [['Ruolo', 'Role', 'Compositore', 'Composer'], ['Formato', 'Format', 'Concerto per orchestra / fiaba musicale', 'Orchestral concert / musical tale'], ['Festival', 'Festival', 'MITO SettembreMusica', 'MITO SettembreMusica'], ['Regia e coreografie', 'Direction and choreography', 'Francesco Ventriglia', 'Francesco Ventriglia']],
    image: 'assets/charlot-original.webp', imageAlt: { it: 'Visual originale per Buon compleanno Charlot', en: 'Original visual for Happy Birthday, Charlot' }, imageCredit: { it: 'Visual originale per il sito', en: 'Original visual for this website' },
    source: { it: 'Programma MITO SettembreMusica', en: 'MITO SettembreMusica programme', href: 'https://www.byterfly.eu/islandora/object/mitosmpg%3A2093/datastream/PDF/content/mitosmpg_2093.pdf' },
    media: [['Video e materiali', 'Video and materials', 'Ricerca dei materiali dello spettacolo', 'Search the production material', 'https://www.youtube.com/results?search_query=Buon+compleanno+Charlot+Emiliano+Palmieri']]
  },
  'teatro-normale': {
    title: { it: 'Normale', en: 'Normale' },
    eyebrow: { it: 'DANZA CONTEMPORANEA · 2008', en: 'CONTEMPORARY DANCE · 2008' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Normale, anche la follia vuole i suoi applausi: una creazione per i ballerini allievi dell’Accademia della Scala, presentata a Pergine Spettacolo Aperto in un ex ospedale psichiatrico.', en: 'Normale, even madness wants its applause: a work for dancers from the Accademia della Scala, staged at Pergine Spettacolo Aperto in a former psychiatric hospital.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Coreografie', 'Choreography', 'Francesco Ventriglia', 'Francesco Ventriglia'], ['Festival', 'Festival', 'Pergine Spettacolo Aperto', 'Pergine Spettacolo Aperto'], ['Interpreti', 'Performers', 'Allievi dell’Accademia della Scala', 'Accademia della Scala students']],
    image: 'assets/normale-original.webp', imageAlt: { it: 'Visual originale per Normale', en: 'Original visual for Normale' }, imageCredit: { it: 'Visual originale per il sito', en: 'Original visual for this website' },
    source: { it: 'Scheda dell’autore · MITO', en: 'Artist profile · MITO', href: 'https://www.mitosettembremusica.it/it/programma/artisti/palmieri-e.html' },
    media: [['Video e materiali', 'Video and materials', 'Ricerca dei materiali dello spettacolo', 'Search the production material', 'https://www.youtube.com/results?search_query=Normale+Emiliano+Palmieri']]
  },
  'teatro-mare': {
    title: { it: 'Il mare in catene', en: 'The Sea in Chains' },
    eyebrow: { it: 'DANZA CONTEMPORANEA · BIENNALE DI VENEZIA 2007', en: 'CONTEMPORARY DANCE · VENICE BIENNALE 2007' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Progetto con ballerini del Teatro alla Scala presentato alla 52ª Biennale di Venezia Danza: una lettura poetica della sessualità e dell’amore delle persone con disabilità.', en: 'A project with Teatro alla Scala dancers presented at the 52nd Venice Dance Biennale: a poetic reflection on the sexuality and love of people with disabilities.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Festival', 'Festival', '52ª Biennale di Venezia Danza', '52nd Venice Dance Biennale'], ['Collaborazione', 'Collaboration', 'Ballerini del Teatro alla Scala', 'Teatro alla Scala dancers'], ['Anno', 'Year', '2007', '2007']],
    image: 'assets/mare-original.webp', imageAlt: { it: 'Visual originale per Il mare in catene', en: 'Original visual for The Sea in Chains' }, imageCredit: { it: 'Visual originale per il sito', en: 'Original visual for this website' },
    source: { it: 'Scheda dell’autore · MITO', en: 'Artist profile · MITO', href: 'https://www.mitosettembremusica.it/it/programma/artisti/palmieri-e.html' },
    media: [['Video e materiali', 'Video and materials', 'Ricerca dei materiali dello spettacolo', 'Search the production material', 'https://www.youtube.com/results?search_query=Il+mare+in+catene+Emiliano+Palmieri']]
  },
  'teatro-africa': {
    title: { it: 'A Step for Africa', en: 'A Step for Africa' },
    eyebrow: { it: 'DANZA · EVENTO BENEFICO EMERGENCY', en: 'DANCE · EMERGENCY BENEFIT EVENT' },
    role: { it: 'Musica originale di Emiliano Palmieri', en: 'Original music by Emiliano Palmieri' },
    summary: { it: 'Passo a tre composto per l’evento di beneficenza organizzato da Emergency e interpretato da Luciana Savignano.', en: 'A pas de trois composed for a benefit event organised by Emergency and performed by Luciana Savignano.' },
    facts: [['Ruolo', 'Role', 'Musica originale', 'Original music'], ['Formato', 'Format', 'Passo a tre', 'Pas de trois'], ['Evento', 'Event', 'Gala di beneficenza Emergency', 'Emergency benefit gala'], ['Interprete', 'Performer', 'Luciana Savignano', 'Luciana Savignano']],
    image: 'assets/africa-original.webp', imageAlt: { it: 'Visual originale per A Step for Africa', en: 'Original visual for A Step for Africa' }, imageCredit: { it: 'Visual originale per il sito', en: 'Original visual for this website' },
    source: { it: 'Scheda dell’autore · MITO', en: 'Artist profile · MITO', href: 'https://www.mitosettembremusica.it/it/programma/artisti/palmieri-e.html' },
    media: [['Video e materiali', 'Video and materials', 'Ricerca dei materiali dello spettacolo', 'Search the production material', 'https://www.youtube.com/results?search_query=A+Step+for+Africa+Emiliano+Palmieri+Emergency']]
  }
};

Object.entries(theatreProductions).forEach(([slug, detail]) => { pages[slug] = { type: 'detail', it: detail.title.it, en: detail.title.en, detail }; });

const appleSearch = (query) => `https://music.apple.com/it/search?term=${encodeURIComponent(query)}`;

const theatreArchiveItems = [
  { slug: 'teatro-ragazzo', title: { it: 'Il ragazzo dalla maschera di ferro', en: 'The Boy in the Iron Mask' }, type: { it: 'MUSICAL', en: 'MUSICAL' }, description: { it: 'Liriche, video TG Rai e clip del musical.', en: 'Lyrics, Rai feature and musical clips.' }, image: 'https://i.ytimg.com/vi/C9ttplyIgJ8/hqdefault.jpg', alt: { it: 'Video di Fratello mio dal musical Il ragazzo dalla maschera di ferro', en: 'Fratello mio video from The Boy in the Iron Mask' } },
  { slug: 'teatro-charlot', title: { it: 'Buon compleanno Charlot', en: 'Happy Birthday, Charlot' }, type: { it: 'CONCERTO ORCHESTRALE · MI.TO.', en: 'ORCHESTRAL CONCERT · MI.TO.' }, description: { it: 'Fiaba musicale per giovani musicisti e ballerini.', en: 'A musical tale for young musicians and dancers.' }, image: 'assets/charlot-original.webp', alt: { it: 'Visual originale per Buon compleanno Charlot', en: 'Original visual for Happy Birthday, Charlot' } },
  { slug: 'teatro-normale', title: { it: 'Normale', en: 'Normale' }, type: { it: 'DANZA CONTEMPORANEA · 2008', en: 'CONTEMPORARY DANCE · 2008' }, description: { it: 'Musica originale per Pergine Spettacolo Aperto.', en: 'Original music for Pergine Spettacolo Aperto.' }, image: 'assets/normale-original.webp', alt: { it: 'Visual originale per Normale', en: 'Original visual for Normale' } },
  { slug: 'teatro-mare', title: { it: 'Il mare in catene', en: 'The Sea in Chains' }, type: { it: 'BIENNALE DI VENEZIA · 2007', en: 'VENICE BIENNALE · 2007' }, description: { it: 'Musica originale per la 52ª Biennale di Venezia Danza.', en: 'Original music for the 52nd Venice Dance Biennale.' }, image: 'assets/mare-original.webp', alt: { it: 'Visual originale per Il mare in catene', en: 'Original visual for The Sea in Chains' } },
  { slug: 'teatro-africa', title: { it: 'A Step for Africa', en: 'A Step for Africa' }, type: { it: 'DANZA · EMERGENCY', en: 'DANCE · EMERGENCY' }, description: { it: 'Passo a tre per l’evento di beneficenza.', en: 'Pas de trois for the benefit event.' }, image: 'assets/africa-original.webp', alt: { it: 'Visual originale per A Step for Africa', en: 'Original visual for A Step for Africa' } }
];

const discographyItems = [
  { title: 'Christmas Spirit Everywhere', artist: 'Garryson Rochelle e Giulia Luzi', platform: 'Spotify', href: 'https://open.spotify.com/intl-it/album/49RwdG8h6j0xAFoY79crTA' },
  { title: 'Prescindere da te', artist: 'Giulia Luzi', platform: 'Apple Music', href: appleSearch('Prescindere da te Giulia Luzi') },
  { title: 'Nina è brava', artist: 'La Zero', platform: 'Apple Music', href: appleSearch('Nina è brava La Zero') },
  { title: 'Ci si innamora', artist: 'Desirè Capaldo', platform: 'Spotify', href: 'https://open.spotify.com/intl-it/album/6bH509DsOnR13KCawRp3El' },
  { title: 'Cullami', artist: 'Giulia Luzi', platform: 'Spotify', href: 'https://open.spotify.com/intl-it/track/43KBvIHpsR49MXrqp9koIm' },
  { title: 'Regresa a mí', artist: 'Ale Ortega', platform: 'Apple Music', href: 'http://music.apple.com/it/album/regresa-a-m%C3%AD/1661690659?i=1661690667' },
  { title: 'Noite de Lua', artist: 'Selma Hernandes', platform: 'Apple Music', href: 'https://music.apple.com/it/album/noite-de-lua/1132209298?i=1132209753' },
  { title: 'Quello che sono', artist: 'Manuel Foresta', platform: 'Apple Music', href: 'https://music.apple.com/it/album/quello-che-sono/978636198?i=978636605' },
  { title: 'Déjà vu', artist: 'Manuel Foresta', platform: 'Spotify', href: 'https://open.spotify.com/intl-it/track/3zSVYhdowbc0TSqZUGofli' },
  { title: 'Due anelli', artist: 'Niccolò Centioni', platform: 'Apple Music', href: 'https://music.apple.com/it/album/due-anelli-from-i-cesaroni-5-single/1527070247' },
  { title: 'Spiegami perché', artist: 'Matteo Branciamore', platform: 'Apple Music', href: 'https://music.apple.com/it/album/spiegami-perch%C3%A9/1459295739?i=1459295743' },
  { title: 'Italian Boy', artist: 'Serena Rizzetto e Lorenzo Federici', platform: 'Apple Music', href: 'https://music.apple.com/it/album/italian-boy-feat-serena-rizzetto/550523454?i=550523632' },
  { title: 'L’amore imperfetto', artist: 'Veronica Liberati', platform: 'Apple Music', href: 'https://music.apple.com/it/album/lamore-imperfetto/6824482497?i=6824482498' },
  { title: 'Parole su parole', artist: 'Eleonora Cadeddu e Lorenzo Federici', platform: 'Apple Music', href: 'https://music.apple.com/it/album/parole-su-parole-single/441230694' },
  { title: 'Je t’aime', artist: 'Un medico in famiglia', platform: 'Apple Music', href: 'https://music.apple.com/it/album/je-taime/1179047181?i=1179048677' },
  { title: 'Odiami senza rancore', artist: 'Mariangela', platform: 'Discogs', href: 'https://www.discogs.com/it/release/4022428-Mariangela-Preparati-A-Volare' },
  { title: 'M’ama o M’amerà', artist: 'Mariangela', platform: 'Discogs', href: 'https://www.discogs.com/it/release/8805084-Mariangela-MAma-O-MAmer%C3%A0' },
  { title: 'Quando partivano i lenti', artist: 'Il Bagatto', platform: 'Discogs', href: 'https://www.discogs.com/it/release/12768917-Il-Bagatto-Pioggia-DEstateQuando-Partivano-I-Lenti' },
  { title: 'Oro trasparente', artist: 'Matteo Branciamore', platform: 'Apple Music', href: 'https://music.apple.com/it/song/due-anelli/1459295746' },
  { title: 'Amica nemica', artist: 'Giulia Luzi', platform: 'Apple Music', href: 'https://music.apple.com/it/song/6/446810771' },
  { title: 'EMMA RE', artist: 'Emma Re', platform: 'Apple Music', href: 'https://music.apple.com/it/song/fatalit%C3%A0/317992304' },
  { title: '…preparati a volare', artist: 'Mariangela', platform: 'Discogs', href: 'https://www.discogs.com/it/release/4022428-Mariangela-Preparati-A-Volare' },
  { title: 'Hit Mania Estate 2018', artist: 'Compilation', platform: 'IBS', href: 'https://www.ibs.it/hit-mania-estate-2018-rivista-cd-vari/e/8058964884633?gclid=Cj0KCQiA1NebBhDDARIsAANiDD1BxuRidBvHtKFy_mrP_xIpxmXI5PzhWSWeynzhc4A-RIEcXbFGOGcaAkkpEALw_wcB' },
  { title: 'Milano Marittima Chill Vibes', artist: 'Compilation', platform: 'Apple Music', href: 'https://music.apple.com/bm/album/noite-de-lua/1137054043?i=1137054463' },
  { title: 'The Voice of Italy', artist: 'Compilation', platform: 'Apple Music', href: 'https://music.apple.com/it/album/quello-che-sono/978636198?i=978636605' },
  { title: 'Hit Mania Club Dance Vol. 2', artist: 'Compilation', platform: 'Archivio senza link', href: null },
  { title: 'Hit Mania Champions 2006', artist: 'Compilation', platform: 'Discogs', href: 'https://www.discogs.com/it/release/7517359-Various-Hit-Mania-Champions-2006' },
  { title: 'Hot Parade 2006', artist: 'Compilation', platform: 'Discogs', href: 'https://www.discogs.com/it/release/14599032-Various-Hot-Parade-2006/image/SW1hZ2U6NjM4MTMzNjQ=' },
  { title: 'Striscia la Compilation', artist: 'Compilation', platform: 'Discogs', href: 'https://www.discogs.com/it/release/2536354-Various-Striscia-La-Compilation-2006/image/SW1hZ2U6NDMyMDE0MA==' },
  { title: 'Sapore Italiano', artist: 'Emiliano Palmieri', platform: 'Warner Chappell', href: 'https://www.warnerchappellpm.com/track/elbroar-er1137-06/MjYwOTgyNDctNmY2OWI1' },
  { title: 'Hit Mania Baby', artist: 'Compilation', platform: 'Amazon', href: 'https://www.amazon.it/Hit-Mania-Baby/dp/B0060ZENWK' },
  { title: 'Because I Love You', artist: 'Claravox', platform: 'Apple Music', href: 'https://music.apple.com/it/album/because-i-love-you-single/365680452' },
  { title: 'Normale', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/normale/290853128' },
  { title: 'Il mare in catene', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/deep-within-il-mare-dentro/6789901089' },
  { title: 'La storia di Pinocchio', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/la-storia-di-pinocchio/6787707486' },
  { title: 'Portofino', artist: 'The Fuzzy Dice', platform: 'Apple Music', href: 'https://music.apple.com/it/album/portofino-single/1634273819' },
  { title: 'Bella Señorita', artist: 'The Fuzzy Dice feat. Pamela Petrarolo', platform: 'Apple Music', href: 'https://music.apple.com/it/album/bella-se%C3%B1orita-feat-pamela-petrarolo-single/1707578892' },
  { title: 'Zakharova Supergame', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/zakharova-supergame-single/6787608584' },
  { title: 'Sparta', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'http://music.apple.com/us/album/sparta-single/6787393565' },
  { title: 'Wonka', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/wonka/6789550704' },
  { title: 'La voz de los hombres', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/la-voz-de-los-hombres-single/6786005584' },
  { title: 'La moglie del custode', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/la-moglie-del-custode-single/6786143724' },
  { title: 'Next Flight Home', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/next-flight-home-single/6784958992' },
  { title: 'My Dolce Vita', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/my-dolce-vita-single/6785067635' },
  { title: 'Mechanics of the Heart', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/mechanics-of-the-heart-single/6784869684' },
  { title: 'Peter e Wendy', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/us/album/peter-e-wendy-single/6786156098' },
  { title: 'Hallowe’en · EP', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/halloween-ep/6781190537' },
  { title: 'Diamanti', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/diamanti-single/6784408857' },
  { title: 'Lord Voldemort', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/lord-voldemort-single/6783355747' },
  { title: 'Twinkie — Un viaggio straordinario', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/twinkie-un-viaggio-straordinario/6782221675' },
  { title: 'Indaco', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/indaco-single/6781619094' },
  { title: 'A December Night', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/a-december-night-single/6783992510' },
  { title: 'Love Wrapped in Lights', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/love-wrapped-in-lights/6781533418?i=6781533569' },
  { title: 'Emotiva', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/emotiva-single/6780608386' },
  { title: 'Emergency', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/emergency-single/6781603186' },
  { title: 'Buon compleanno Charlot', artist: 'Emiliano Palmieri', platform: 'Apple Music', href: 'https://music.apple.com/it/album/buon-compleanno-charlot-ep/6782683931' }
];

const tvArchiveItems = [
  { label: 'GERONIMO STILTON', labelClass: 'stilton', title: 'Geronimo’s Christmas is Fabumouse!', text: { it: 'Sing along ufficiale in inglese · The Lost Christmas Treasure', en: 'Official English sing-along · The Lost Christmas Treasure' }, href: 'https://www.youtube.com/watch?v=DcCX21Z7Tdk', image: 'https://i.ytimg.com/vi/DcCX21Z7Tdk/hqdefault.jpg', alt: 'Geronimo Stilton, Geronimo’s Christmas is Fabumouse!' },
  { label: 'VERISSIMO', labelClass: 'verissimo', title: 'Christmas Spirit Everywhere', text: { it: 'Canale 5 · 19 dicembre 2026 · Giulia Luzi & Garryson Rochelle', en: 'Canale 5 · 19 December 2026 · Giulia Luzi & Garryson Rochelle' }, href: 'https://mediasetinfinity.mediaset.it/video/verissimo/garrison-e-giulia-luzi-in-christmas-spirit-everywhere_F314717301027C61', image: 'assets/tv-verissimo.webp', alt: 'Giulia Luzi e Garryson Rochelle cantano Christmas Spirit Everywhere a Verissimo' },
  { label: 'GERONIMO STILTON', labelClass: 'stilton', title: 'Natale stratopico', text: { it: 'Colonna sonora originale di Emiliano Palmieri', en: 'Original soundtrack by Emiliano Palmieri' }, href: 'https://www.youtube.com/watch?v=vSF28JvekCI', image: 'https://i.ytimg.com/vi/vSF28JvekCI/hqdefault.jpg', alt: 'Geronimo Stilton, Natale stratopico' },
  { label: '', labelClass: 'magica', title: 'La porta magica', text: { it: 'Rai 2 · 14 dicembre 2026 · Christmas Spirit Everywhere', en: 'Rai 2 · 14 December 2026 · Christmas Spirit Everywhere' }, href: 'https://drive.google.com/file/d/1efeojxqhmTINUIzjIq5NkWuBKEtehLYZ/view', image: 'assets/tv-la-porta-magica.webp', alt: 'La porta magica, Rai 2' },
  { label: 'CHRISTMAS SPIRIT EVERYWHERE', labelClass: 'christmas', title: 'Christmas Spirit Everywhere', text: { it: 'Giulia Luzi & Garryson Rochelle · videoclip ufficiale', en: 'Giulia Luzi & Garryson Rochelle · official video' }, href: 'https://www.youtube.com/watch?v=lUkIdNA8eIE', image: 'https://i.ytimg.com/vi/lUkIdNA8eIE/hqdefault.jpg', alt: 'Videoclip ufficiale di Christmas Spirit Everywhere' },
  { label: 'I CESARONI', labelClass: 'cesaroni', title: 'Due anelli', text: { it: 'Niccolò Centioni · videoclip', en: 'Niccolò Centioni · video clip' }, href: 'https://drive.google.com/file/d/1qV5ZU54D3541xr95Trxdd4ef7AAaLHbF/view', image: 'https://files.supersite.aruba.it/media/14216_27efcc6cebf72e311f65109a4128c3509ea81bc5.jpeg/v1/w_0,h_172,dpr_2/27efcc6cebf72e311f65109a4128c3509ea81bc5.webp', alt: 'Label originale di I Cesaroni per Due anelli' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Je t’aime', text: { it: 'Sigla TV · cast', en: 'TV theme · cast' }, href: 'https://www.youtube.com/watch?v=_Zger3XEQCk', image: 'https://files.supersite.aruba.it/media/14216_168ab86fdde199b49b4f63ada870819201dc34f9.jpeg/v1/w_0,h_172,dpr_2/168ab86fdde199b49b4f63ada870819201dc34f9.webp', alt: 'Label originale di Un medico in famiglia per Je t’aime' },
  { label: 'THE VOICE OF ITALY', labelClass: 'voice', title: 'Déjà vu', text: { it: 'Manuel Foresta', en: 'Manuel Foresta' }, href: 'https://www.youtube.com/watch?v=KsU46JmuwKQ', image: 'https://files.supersite.aruba.it/media/14216_54ae6982137f665ff846e56071166530f06b75b8.jpeg/v1/w_0,h_172,dpr_2/54ae6982137f665ff846e56071166530f06b75b8.webp', alt: 'Label originale di The Voice of Italy per Déjà vu' },
  { label: 'WINX', labelClass: 'winx', title: 'Going Home', text: { it: 'Clip ufficiale in inglese', en: 'Official English clip' }, href: 'https://www.youtube.com/watch?v=NIP3KL40ZW8', image: 'https://files.supersite.aruba.it/media/14216_8503890930fe7b5520af5f1b5a956ff27025901c.webp/v1/w_0,h_180,dpr_2/winx_club_the_magic_is_back_poster.webp', alt: 'Label originale Winx per Going Home' },
  { label: 'WINX', labelClass: 'winx', title: 'Winx of Courage', text: { it: 'Clip ufficiale in inglese', en: 'Official English clip' }, href: 'https://www.youtube.com/watch?v=936lqv902O8', image: 'https://files.supersite.aruba.it/media/14216_8503890930fe7b5520af5f1b5a956ff27025901c.webp/v1/w_0,h_180,dpr_2/winx_club_the_magic_is_back_poster.webp', alt: 'Label originale Winx per Winx of Courage' },
  { label: 'GORMITI', labelClass: 'gormiti', title: 'New Age Gormiti', text: { it: 'The New Era · contenuto video', en: 'The New Era · video content' }, href: 'https://drive.google.com/file/d/1nGBwzDdYE5QhmimTLp0ct4mBtrRbcYPK/view?usp=sharing', image: 'https://files.supersite.aruba.it/media/14216_ecbcaa28182d5c3f7f10a525571d9ca8a8c9a070.jpeg/v1/w_0,h_180,dpr_2/gormiti-feature.webp', alt: 'Label originale Gormiti The New Era' },
  { label: 'SANREMO GIOVANI 2018', labelClass: 'sanremo', title: 'Nina è brava', text: { it: 'La Zero · esibizione', en: 'La Zero · performance' }, href: 'https://www.youtube.com/watch?v=QmtOpsxV06Y', image: 'https://files.supersite.aruba.it/media/14216_3b54b463fddd40c61919dc4c71fab30b733b7ca9.jpeg/v1/w_0,h_172,dpr_2/3b54b463fddd40c61919dc4c71fab30b733b7ca9.webp', alt: 'Label originale Sanremo Giovani 2018' },
  { label: 'AMICI', labelClass: 'amici', title: 'M’ama o M’amerà', text: { it: 'Sfida serale', en: 'Evening challenge' }, href: 'https://www.youtube.com/watch?v=zu8K2-3fXZM', image: 'https://files.supersite.aruba.it/media/14216_f2912e914455f8a52e472df10cac6b08212de970.jpeg/v1/w_0,h_172,dpr_2/f2912e914455f8a52e472df10cac6b08212de970.webp', alt: 'Label originale di Amici' },
  { label: 'AMICI', labelClass: 'amici', title: 'M’ama o M’amerà · seconda clip', text: { it: 'Sfida', en: 'Challenge' }, href: 'https://www.youtube.com/watch?v=3aHEzTRCxRw', image: 'https://files.supersite.aruba.it/media/14216_788dfcccdeebf6fc080f66cad8c0cd5361989f92.jpeg/v1/w_0,h_172,dpr_2/788dfcccdeebf6fc080f66cad8c0cd5361989f92.webp', alt: 'Seconda label originale di Amici' },
  { label: 'STRISCIA LA NOTIZIA', labelClass: 'striscia', title: 'M’ama o M’amerà', text: { it: 'Stacchetto Veline', en: 'Veline bumper' }, href: 'https://www.youtube.com/watch?v=IoaBnBybRao', image: 'https://files.supersite.aruba.it/media/14216_439d99c0bea6a972d7e6d77ed54ab75819f21856.png/v1/w_0,h_138,dpr_2/439d99c0bea6a972d7e6d77ed54ab75819f21856.webp', alt: 'Label originale Striscia la notizia' },
  { label: 'STRISCIA LA NOTIZIA', labelClass: 'striscia', title: 'Odiami senza rancore', text: { it: 'Clip', en: 'Clip' }, href: 'https://drive.google.com/file/d/1hbZALkbcM3WB3Lu9Vf6gUInV8wucriE2/view', image: 'https://files.supersite.aruba.it/media/14216_439d99c0bea6a972d7e6d77ed54ab75819f21856.png/v1/x_1,y_0,w_275,h_138,dpr_2/439d99c0bea6a972d7e6d77ed54ab75819f21856.webp', alt: 'Label originale Striscia la notizia per Odiami senza rancore' },
  { label: 'STRISCIA LA NOTIZIA', labelClass: 'striscia', title: 'M’ama o M’amerà · versione 1', text: { it: 'Clip', en: 'Clip' }, href: 'https://www.youtube.com/watch?v=oIZ3f6zuYz4', image: 'https://files.supersite.aruba.it/media/14216_439d99c0bea6a972d7e6d77ed54ab75819f21856.png/v1/w_0,h_138,dpr_2/439d99c0bea6a972d7e6d77ed54ab75819f21856.webp', alt: 'Label originale Striscia la notizia per M’ama o M’amerà' },
  { label: 'VIVA RAI 2 · FIORELLO', labelClass: 'rai', title: 'Portofino', text: { it: 'Intervento TV', en: 'TV feature' }, href: 'https://drive.google.com/file/d/1UQrmGWpU3wu2a58iXrqNTOFGdQOvoJkR/view?usp=sharing', image: 'https://files.supersite.aruba.it/media/14216_f71684817c2fca4234ab1c37fa0e261d0be8b827.jpeg/v1/x_0,y_0,w_275,h_155,dpr_2/f71684817c2fca4234ab1c37fa0e261d0be8b827.webp', alt: 'Label originale Viva Rai 2' },
  { label: 'STORIE ITALIANE', labelClass: 'rai', title: 'Bella Señorita', text: { it: 'Rai 1', en: 'Rai 1' }, href: 'https://drive.google.com/file/d/1bqZGp5vLmr64MkgejpMbZE0QCwD5-rR2/view', image: 'https://files.supersite.aruba.it/media/14216_b0bfb37d725c8c91e58a682d608156a928b5a5b2.png/v1/x_0,y_0,w_275,h_155,dpr_2/b0bfb37d725c8c91e58a682d608156a928b5a5b2.webp', alt: 'Label originale Storie Italiane' },
  { label: 'TAMBUR BATTENTE SHOW', labelClass: 'rai', title: 'Bella Señorita', text: { it: 'Intervento TV', en: 'TV feature' }, href: 'https://drive.google.com/file/d/1mFwpPFqucMPrZ3P0fLix5DKQas8ip9OI/view?usp=sharing', image: 'https://files.supersite.aruba.it/media/14216_355bd17c813938954b073bf6563c55a82c3a018e.jpeg/v1/x_0,y_0,w_275,h_155,dpr_2/355bd17c813938954b073bf6563c55a82c3a018e.webp', alt: 'Label originale Tambur Battente Show' },
  { label: 'DOMENICA IN / BUONA DOMENICA', labelClass: 'domenica', title: 'M’ama o M’amerà', text: { it: 'Archivio televisivo', en: 'Television archive' }, href: 'https://www.youtube.com/watch?v=_nqsnoedgEc', image: 'https://files.supersite.aruba.it/media/14216_8f7fa93ecb81bbce4996d7228003a555e65f32fe.jpeg/v1/w_0,h_172,dpr_2/8f7fa93ecb81bbce4996d7228003a555e65f32fe.webp', alt: 'Label originale Domenica In e Buona Domenica' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Sigla · stagione 6', text: { it: 'Video originale', en: 'Original video' }, href: 'https://drive.google.com/file/d/1GfCNMVuqM2wi9UyTItHrr9TgYPdGz8Xc/view', image: 'https://files.supersite.aruba.it/media/14216_c30d22fadeb6b37c422e9c14c4460482f4f02150.jpeg/v1/w_0,h_172,dpr_2/c30d22fadeb6b37c422e9c14c4460482f4f02150.webp', alt: 'Label originale Un medico in famiglia 6' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Sigla · stagione 7', text: { it: 'Video originale', en: 'Original video' }, href: 'https://drive.google.com/file/d/1LHMffgdAD43Hp7-oRLFm0dMn-cCSmbn_/view', image: 'https://files.supersite.aruba.it/media/14216_718a6fc6b492a6e62b019a0e6352525576344af1.jpeg/v1/w_0,h_172,dpr_2/718a6fc6b492a6e62b019a0e6352525576344af1.webp', alt: 'Label originale Un medico in famiglia 7' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Sigla · stagione 8', text: { it: 'Video originale', en: 'Original video' }, href: 'https://drive.google.com/file/d/1zVPuUzPuWg9hxolcPYakRiQB-ShUzvWr/view', image: 'https://files.supersite.aruba.it/media/14216_6afc2e4b10ef6db15319619ce8b4cb219718db9c.jpeg/v1/w_0,h_172,dpr_2/6afc2e4b10ef6db15319619ce8b4cb219718db9c.webp', alt: 'Label originale Un medico in famiglia 8' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Sigla · stagione 9', text: { it: 'Video originale', en: 'Original video' }, href: 'https://drive.google.com/file/d/1x4V-iSA9nd-O5P9c7AECE8oZi1qdejha/view', image: 'https://files.supersite.aruba.it/media/14216_791dc8673e9f07a51024b8dfc086b175dc47ae88.jpeg/v1/w_0,h_172,dpr_2/791dc8673e9f07a51024b8dfc086b175dc47ae88.webp', alt: 'Label originale Un medico in famiglia 9' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Sigla · stagione 10', text: { it: 'Video originale', en: 'Original video' }, href: 'https://www.youtube.com/watch?v=k22hqHUJTT4', image: 'https://files.supersite.aruba.it/media/14216_0a13c73f0267549baf0c89a68992c2cd9ccdeb98.jpeg/v1/w_0,h_172,dpr_2/0a13c73f0267549baf0c89a68992c2cd9ccdeb98.webp', alt: 'Label originale Un medico in famiglia 10' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Tempo · prima prova', text: { it: 'Clip di lavorazione', en: 'Work-in-progress clip' }, href: 'https://drive.google.com/file/d/1RyRcn2gRMgkghZpMEbOotpLkcRGPjMrV/view', image: 'https://files.supersite.aruba.it/media/14216_4a79260e2772ba03aceb9f3abffbb78df29ce37a.png/v1/w_0,h_172,dpr_2/4a79260e2772ba03aceb9f3abffbb78df29ce37a.webp', alt: 'Label originale Un medico in famiglia Tempo' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Parole su parole · prova', text: { it: 'Clip di lavorazione', en: 'Work-in-progress clip' }, href: 'https://drive.google.com/file/d/1l3nY273xiOw2LonRuAAbl1hYKYsLuFmC/view', image: 'https://files.supersite.aruba.it/media/14216_2638de4fa9b79032cff4cacdddb4accc9e221f92.png/v1/w_0,h_172,dpr_2/2638de4fa9b79032cff4cacdddb4accc9e221f92.webp', alt: 'Label originale Un medico in famiglia Parole su parole' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Io e lei · prova', text: { it: 'Clip di lavorazione', en: 'Work-in-progress clip' }, href: 'https://drive.google.com/file/d/1TWMWu1KORM_XNiTRYmk6DCYADC7OpQ2d/view', image: 'https://files.supersite.aruba.it/media/14216_6b3606f9cd4c996da3509d2eddda62859696a783.jpeg/v1/w_0,h_172,dpr_2/6b3606f9cd4c996da3509d2eddda62859696a783.webp', alt: 'Label originale Un medico in famiglia Io e lei' },
  { label: 'UN MEDICO IN FAMIGLIA', labelClass: 'medico', title: 'Parole su parole · cast', text: { it: 'Clip di lavorazione', en: 'Work-in-progress clip' }, href: 'https://drive.google.com/file/d/1bB4uzk63hh9eicPWAxphvm3UIpb-mdN4/view', image: 'https://files.supersite.aruba.it/media/14216_2be06bc9960def783d5f9cf768a465b778ecc440.jpeg/v1/w_0,h_172,dpr_2/2be06bc9960def783d5f9cf768a465b778ecc440.webp', alt: 'Label originale Un medico in famiglia Parole su parole con il cast' },
  { label: 'I CESARONI', labelClass: 'cesaroni', title: 'Parole su parole', text: { it: 'Clip della serie', en: 'Series clip' }, href: 'https://drive.google.com/file/d/1ysiesKcxGPlFnSF_HoQUOCb_Hjs6RlOO/view', image: 'https://files.supersite.aruba.it/media/14216_8c694fd90473fae003181d9e56bae2eeaeb19691.jpeg/v1/w_0,h_172,dpr_2/8c694fd90473fae003181d9e56bae2eeaeb19691.webp', alt: 'Label originale I Cesaroni Parole su parole' },
  { label: 'TOP OF THE POPS', labelClass: 'tops', title: 'Top of the Pops', text: { it: 'Archivio TV', en: 'TV archive' }, href: 'https://drive.google.com/file/d/1AOgdH4U1cBdVlQzrk4R_MMNRtWa9qchQ/view', image: 'https://files.supersite.aruba.it/media/14216_11cdc33df52cbc29a3185bd01583afbabbd547a7.png/v1/w_0,h_275,dpr_2/11cdc33df52cbc29a3185bd01583afbabbd547a7.webp', alt: 'Label originale Top of the Pops' },
  { label: 'SHOWREEL', labelClass: 'archive', title: 'Mariangela', text: { it: 'Showreel', en: 'Showreel' }, href: 'https://www.youtube.com/watch?v=mh_RysVJYDo', image: 'https://files.supersite.aruba.it/media/14216_ad6f54b97367dde125b1a390fdd7aa38aef0c091.jpeg/v1/w_0,h_190,dpr_2/ad6f54b97367dde125b1a390fdd7aa38aef0c091.webp', alt: 'Showreel Mariangela' },
  { label: 'VIDEOCLIP', labelClass: 'archive', title: 'Bella Señorita', text: { it: 'The Fuzzy Dice feat. Pamela Petrarolo', en: 'The Fuzzy Dice feat. Pamela Petrarolo' }, href: 'https://www.youtube.com/watch?v=TjqAjkNOeVs', image: 'https://files.supersite.aruba.it/media/14216_9fbbb7ae88a2cdff9d20be4b4b2f1f5cec2087f1.webp/v1/w_0,h_180,dpr_2/632x632bb-17.webp', alt: 'Bella Señorita video clip' },
  { label: 'VIDEOCLIP', labelClass: 'archive', title: 'Portofino', text: { it: 'The Fuzzy Dice', en: 'The Fuzzy Dice' }, href: 'https://www.youtube.com/watch?v=vUeofxyRiF8', image: 'https://files.supersite.aruba.it/media/14216_cca1a9bce2e07277b06b3d5a5f18a1a4a2ff0feb.webp/v1/w_0,h_180,dpr_2/632x632bb-18.webp', alt: 'Portofino video clip' },
  { label: 'VIDEOCLIP', labelClass: 'archive', title: 'Prescindere da te', text: { it: 'Giulia Luzi', en: 'Giulia Luzi' }, href: 'https://www.youtube.com/watch?v=YOJ1tRy7DCY', image: 'https://files.supersite.aruba.it/media/14216_b1147a024a009d366ccce8cc236027b43802ab15.webp/v1/w_0,h_180,dpr_2/14216_145c56286f502e6be2a0c246a4be06c2f8252049.webp', alt: 'Prescindere da te video clip' },
  { label: 'VIDEOCLIP', labelClass: 'archive', title: 'Non ci si abitua mai', text: { it: 'Niccolò Centioni', en: 'Niccolò Centioni' }, href: 'https://www.youtube.com/watch?v=VcK4kKztMmw', image: 'https://files.supersite.aruba.it/media/14216_8c341fa8c16e2eb6e1f6a84687ed39c4bf73b6d0.webp/v1/w_0,h_180,dpr_2/632x632bb-26.webp', alt: 'Non ci si abitua mai video clip' },
  { label: 'VIDEOCLIP', labelClass: 'archive', title: 'Italian Boy', text: { it: 'Lorenzo Federici', en: 'Lorenzo Federici' }, href: 'https://www.youtube.com/watch?si=ZtwSC3D2Elhlidnx&v=Jk83K8OwgyU&feature=youtu.be', image: 'https://files.supersite.aruba.it/media/14216_232208e664ad7f0bbab69515df2cf8fde4f13a14.webp/v1/w_0,h_180,dpr_2/632x632bb-31.webp', alt: 'Italian Boy video clip' },
  { label: 'VIDEOCLIP', labelClass: 'archive', title: 'Because I Love You', text: { it: 'Claravox', en: 'Claravox' }, href: 'https://www.youtube.com/watch?v=96-E0j9CBtw', image: 'https://files.supersite.aruba.it/media/14216_1086a69bb8c2d7aace3df29a3eb390d1ee28024a.webp/v1/w_0,h_180,dpr_2/632x632bb-35.webp', alt: 'Because I Love You video clip' }
];

const translations = {
  it: { page: 'PAGINA', original: 'Portfolio ufficiale', fullscreen: 'Schermo intero', exitFullscreen: 'Esci', search: 'Cerca nel sito', preview: 'SITO UFFICIALE', brandNote: 'Compositore · Autore · Arrangiatore<br>La Forma della Voce Studio.', productions: 'Tutti gli spettacoli', credits: 'Crediti', watch: 'Guarda / ascolta' },
  en: { page: 'PAGE', original: 'Official portfolio', fullscreen: 'Full screen', exitFullscreen: 'Exit', search: 'Search the site', preview: 'OFFICIAL WEBSITE', brandNote: 'Composer · Author · Arranger<br>La Forma della Voce Studio.', productions: 'All theatre productions', credits: 'Credits', watch: 'Watch / listen' }
};

const image = document.querySelector('#page-image');
const title = document.querySelector('#section-title');
const caption = document.querySelector('#preview-caption');
const kicker = document.querySelector('#section-kicker');
const hotspots = document.querySelector('#hotspots');
const pageOverlays = document.querySelector('#page-overlays');
const mobileStageSummarySlot = document.querySelector('#mobile-stage-summary-slot');
const template = document.querySelector('#hotspot-template');
const search = document.querySelector('#page-search');
const menuToggle = document.querySelector('.menu-toggle');
const fullscreenButton = document.querySelector('#fullscreen-button');
const desktopLanguage = document.querySelector('.desktop-language');
const mobileLanguage = document.querySelector('.mobile-language');
const navButtons = [...document.querySelectorAll('[data-page]')];
const resolutionNote = document.querySelector('#resolution-note');
const previewStage = document.querySelector('#preview-stage');
const previewToolbar = document.querySelector('.preview-toolbar');
const detailView = document.querySelector('#detail-view');
const theatreArchive = document.querySelector('#theatre-archive');
const theatreArchiveGrid = document.querySelector('#theatre-archive-grid');
const discographyLibrary = document.querySelector('#discography-library');
const publicationGrid = document.querySelector('#publication-grid');
const tvArchive = document.querySelector('#tv-archive');
const tvArchiveMenu = document.querySelector('#tv-archive-menu');
const tvArchiveGrid = document.querySelector('#tv-archive-grid');
const soundtracksPanel = document.querySelector('#soundtracks-panel');
const soundtracksLinks = document.querySelector('#soundtracks-links');
const studioPanel = document.querySelector('#studio-panel');
const studioServices = document.querySelector('#studio-services');
const studioContacts = document.querySelector('#studio-contacts');
const multimediaPanel = document.querySelector('#multimedia-panel');
const multimediaLinks = document.querySelector('#multimedia-links');
const contactPanel = document.querySelector('#contact-panel');
const contactLinks = document.querySelector('#contact-links');
let language = 'it';

// ---- Indirizzi veri per ogni pagina (es. /teatro/kinky/): leggibili da Google e condivisibili ----
const pathOverrides = { home: '/', pubblicita: '/brand/', servizi: '/contatti/', bio: '/biografia/' };
function pathFor(slug) {
  if (pathOverrides[slug]) return pathOverrides[slug];
  if (pages[slug]?.type === 'detail') return `/teatro/${slug.replace(/^teatro-/, '')}/`;
  if (pages[slug]?.type === 'news') return `/news/${slug.replace(/^news-/, '')}/`;
  return `/${slug}/`;
}
function slugFromPath(pathname) {
  const clean = `/${pathname.replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '')}/`.replace('//', '/');
  return Object.keys(pages).find(slug => pathFor(slug) === clean) || null;
}
function hashSlug() { const slug = location.hash.replace(/^#\/?/, '').trim(); return pages[slug] ? slug : null; }
function currentSlug() { return hashSlug() || slugFromPath(location.pathname) || 'home'; }
function syncAddress() { const slug = hashSlug(); if (slug && history.replaceState) history.replaceState(null, '', pathFor(slug)); }
function moveToPageStart() {
  window.requestAnimationFrame(() => {
    window.scrollTo({ top: 0, left: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });
}
function goTo(slug) {
  if (!pages[slug]) return;
  if (currentSlug() !== slug) history.pushState(null, '', pathFor(slug));
  render(); moveToPageStart();
}
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;' })[char]); }

function menuLabel(slug) {
  if (slug === 'studio') return language === 'it' ? 'Studio + contatti' : 'Studio + contact';
  return pages[slug][language];
}

function createHomeStyleMenu(slug, archive = false) {
  const nav = document.createElement('nav');
  nav.className = `site-home-menu${archive ? ' site-home-menu--archive' : ''}`;
  nav.setAttribute('aria-label', language === 'it' ? 'Menu principale' : 'Main menu');
  const links = mainPageSlugs.map(item => `<a href="#/${escapeHTML(item)}"${item === slug ? ' aria-current="page"' : ''}>${escapeHTML(menuLabel(item))}</a>`).join('');
  nav.innerHTML = `<div class="site-home-menu__links">${links}</div><div class="site-home-menu__socials" aria-label="${language === 'it' ? 'Canali social' : 'Social channels'}"><a href="https://www.instagram.com/laformadellavocestudio/" target="_blank" rel="noreferrer" aria-label="Instagram">◎</a><a href="https://www.youtube.com/channel/UCi5Bo_CLA63Hed9Zp6EDZsw" target="_blank" rel="noreferrer" aria-label="YouTube">▶</a><a href="https://it.linkedin.com/in/emilianopalmieri" target="_blank" rel="noreferrer" aria-label="LinkedIn">in</a></div><button type="button" class="site-home-menu__language" aria-label="${language === 'it' ? 'Passa alla versione inglese' : 'Switch to Italian'}">${language === 'it' ? 'EN' : 'IT'}</button>`;
  nav.querySelector('.site-home-menu__language').addEventListener('click', toggleLanguage);
  return nav;
}

function hotSpotsFor(slug) {
  const menu = [];
  if (slug === 'home') return [...menu,
    { target: 'teatro', label: language === 'it' ? 'Apri Teatro' : 'Open Theatre', x: 2.4, y: 62.1, w: 31.2, h: 28.3 },
    { target: 'soundtracks', label: language === 'it' ? 'Apri Cinema' : 'Open Cinema', x: 35.2, y: 62.1, w: 31.2, h: 28.3 },
    { target: 'studio', label: language === 'it' ? 'Apri Produzioni' : 'Open Productions', x: 68.0, y: 62.1, w: 30.2, h: 28.3 }
  ];
  if (slug === 'teatro') return [...menu,
    { target: 'teatro-ragazzo', label: language === 'it' ? 'Apri Il ragazzo dalla maschera di ferro' : 'Open The Boy in the Iron Mask', x: 2.5, y: 31.5, w: 30.8, h: 22.5 },
    { target: 'teatro-ragazzo', label: language === 'it' ? 'Scopri il progetto' : 'Discover the project', x: 4.7, y: 54.3, w: 12.5, h: 5.6 },
    { href: 'https://drive.google.com/file/d/1ZKRcIgP8FFsvyMq5XEA3__CaxGog3lik/view?usp=drive_link', label: 'Guarda TgR Rai', x: 34.0, y: 34.8, w: 20.4, h: 26.3 },
    { href: 'https://www.youtube.com/watch?v=C9ttplyIgJ8', label: 'Guarda Fratello mio', x: 55.5, y: 34.8, w: 20.4, h: 26.3 },
    { href: 'https://www.youtube.com/watch?v=CVEsSoQQ-to', label: 'Guarda Luna', x: 77.2, y: 34.8, w: 20.4, h: 26.3 },
    { target: 'teatro-sweeney', label: 'Apri Sweeney Todd', x: 1.7, y: 66.7, w: 15.7, h: 25.0 },
    { target: 'teatro-kinky', label: 'Apri Kinky Boots', x: 18.2, y: 66.7, w: 15.6, h: 25.0 },
    { target: 'teatro-peter-pan', label: 'Apri Peter Pan', x: 34.4, y: 66.7, w: 15.5, h: 25.0 },
    { target: 'teatro-fabbrica', label: language === 'it' ? 'Apri La fabbrica del cioccolato' : 'Open The Chocolate Factory', x: 50.5, y: 66.7, w: 15.5, h: 25.0 },
    { target: 'teatro-pinocchio', label: 'Apri Pinocchio', x: 66.5, y: 66.7, w: 15.5, h: 25.0 },
    { target: 'teatro-zakharova', label: 'Apri Zakharova Supergame', x: 82.6, y: 66.7, w: 15.5, h: 25.0 }
  ];
  if (slug === 'discografia') return [...menu,
    { href: appleSearch('Nina è brava La Zero'), label: 'Apri Nina è brava', x: 2.4, y: 33.0, w: 23.1, h: 20.2 },
    { href: 'https://www.discogs.com/it/release/8805084-Mariangela-MAma-O-MAmer%C3%A0', label: 'Apri M’ama o M’amerà', x: 26.6, y: 33.0, w: 23.0, h: 20.2 },
    { href: 'https://music.apple.com/it/album/due-anelli-from-i-cesaroni-5-single/1527070247', label: 'Apri Due anelli', x: 50.9, y: 33.0, w: 23.0, h: 20.2 },
    { href: 'https://music.apple.com/it/album/je-taime/1179047181?i=1179048677', label: 'Apri Je t’aime', x: 75.0, y: 33.0, w: 22.7, h: 20.2 },
    { href: 'https://open.spotify.com/intl-it/track/3zSVYhdowbc0TSqZUGofli', label: 'Apri Déjà vu', x: 2.4, y: 54.7, w: 23.1, h: 20.2 },
    { href: 'https://www.youtube.com/results?search_query=Winx+Club+The+Magic+is+Back+Going+Home+official', label: 'Apri Going Home', x: 26.6, y: 54.7, w: 23.0, h: 20.2 },
    { href: 'https://www.youtube.com/results?search_query=Winx+Club+The+Magic+is+Back+Winx+of+Courage+official', label: 'Apri Winx of Courage', x: 50.9, y: 54.7, w: 23.0, h: 20.2 },
    { href: 'https://www.youtube.com/results?search_query=Gormiti+The+New+Era+New+Age+official', label: 'Apri New Age Gormiti', x: 75.0, y: 54.7, w: 22.7, h: 20.2 },
    { href: 'https://music.apple.com/us/artist/emiliano-palmieri/273748841', label: 'Apri catalogo Apple Music', x: 30.0, y: 91.0, w: 15.6, h: 6.3 },
    { href: 'https://music.amazon.in/albums/B0H5XFSM85', label: 'Apri Amazon Music', x: 46.3, y: 91.0, w: 17.0, h: 6.3 },
    { href: 'https://open.spotify.com/search/Emiliano%20Palmieri', label: 'Apri Spotify', x: 64.0, y: 91.0, w: 15.4, h: 6.3 }
  ];
  if (slug === 'soundtracks') return [...menu,
    { href: 'https://www.youtube.com/watch?v=NIP3KL40ZW8', label: 'Guarda Going Home — clip ufficiale inglese', x: 1.8, y: 27.5, w: 53.8, h: 34.0 },
    { href: 'https://www.youtube.com/watch?v=936lqv902O8', label: 'Guarda Winx of Courage — clip ufficiale inglese', x: 57.7, y: 27.5, w: 37.5, h: 20.4 },
    { href: 'https://youtu.be/VR0i6lthTDM?si=WzqBpWhC0GJ_oVyb', label: 'Guarda il trailer Winx', x: 57.7, y: 52.4, w: 20.1, h: 6.4 },
    { href: 'https://drive.google.com/file/d/1nGBwzDdYE5QhmimTLp0ct4mBtrRbcYPK/view?usp=sharing', label: 'Apri Gormiti The New Era', x: 1.8, y: 67.1, w: 23.6, h: 26.0 },
    { href: 'https://www.youtube.com/watch?v=Zjt09g9UK28', label: 'Guarda American Assassin', x: 26.2, y: 67.1, w: 23.6, h: 26.0 },
    { href: 'https://www.youtube.com/watch?v=p_CigYMjfUA', label: 'Guarda Silent Land', x: 50.7, y: 67.1, w: 23.5, h: 26.0 },
    { href: 'https://www.youtube.com/watch?v=vSF28JvekCI', label: 'Guarda Geronimo Stilton — Natale stratopico', x: 75.0, y: 67.2, w: 23.3, h: 25.7 }
  ];
  if (slug === 'pubblicita') return [...menu,
    { href: 'https://www.myfaba.it/faba-starter-set-canta-con-zoey/', label: 'Apri FABA+ Canta con Zoey', x: 1.68, y: 32.2, w: 23.64, h: 36.0 },
    { href: 'https://drive.google.com/file/d/1QXm6DvadB8e7iMVfEEuNL2EnCX-iDR2V/view', label: 'Guarda lo spot Ceramol', x: 26.12, y: 32.2, w: 23.64, h: 36.0 },
    { href: 'https://www.atr-aircraft.com/about-us/media-hub/video/', label: 'Apri il contenuto ATR', x: 50.57, y: 32.2, w: 23.64, h: 36.0 }
  ];
  if (slug === 'studio') return [...menu, { href: 'mailto:studio@emilianopalmieri.net?subject=Richiesta%20informazioni', label: language === 'it' ? 'Scrivi allo studio' : 'Write to the studio', x: 4.6, y: 85.8, w: 20.4, h: 7.0 }];
  if (slug === 'multimedia') return [...menu,
    { href: 'https://www.myfaba.it/faba-starter-set-canta-con-zoey/', label: 'Apri Canta con Zoey', x: 2.5, y: 32.6, w: 47.0, h: 55.0 },
    { href: 'https://www.toyscenter.it/prodotto/starter-set-faba-ed-speciale-tommy/', label: 'Apri Tommy Topolino Canterino', x: 51.2, y: 32.6, w: 46.3, h: 55.0 }
  ];
  if (slug === 'servizi') return [...menu,
    { href: 'mailto:studio@emilianopalmieri.net', label: 'Scrivi allo studio', x: 66.5, y: 43.5, w: 30.3, h: 42.5 },
    { href: 'https://www.instagram.com/laformadellavocestudio/', label: 'Apri Instagram dello studio', x: 69.5, y: 56.8, w: 24.5, h: 7.8 }
  ];
  if (slug === 'tv') return menu;
  return menu;
}

function renderHotspots(slug) {
  hotspots.replaceChildren();
  const stageText = document.querySelector('#stage-text');
  if (stageText) {
    const items = [...new Set(hotSpotsFor(slug).filter(spot => !spot.action).map(spot => spot.label))];
    stageText.innerHTML = items.length ? `<h2>${escapeHTML(pages[slug][language])}</h2><p>${escapeHTML(pages[slug].alt || '')}</p><ul>${items.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>` : '';
  }
  hotSpotsFor(slug).forEach(({ target, href, action, label, x, y, w, h }) => {
    const node = href ? Object.assign(document.createElement('a'), { className: 'hotspot', href, target: '_blank', rel: 'noopener noreferrer' }) : template.content.firstElementChild.cloneNode(true);
    Object.assign(node.style, { left: `${x}%`, top: `${y}%`, width: `${w}%`, height: `${h}%` });
    node.setAttribute('aria-label', label);
    node.addEventListener('click', () => {
      if (action === 'language') return toggleLanguage();
      if (href) return; // link vero: il browser apre direttamente la pagina
      return goTo(target);
    });
    hotspots.append(node);
  });
}

function renderTheatreArchive() {
  const titleText = language === 'it' ? 'Orchestra, danza e progetti speciali.' : 'Orchestra, dance and special projects.';
  const copyText = language === 'it' ? 'Una seconda fila di copertine: ogni spettacolo apre la propria pagina con crediti, fonti e materiali disponibili.' : 'A second row of covers: every production opens its own page with credits, sources and available material.';
  theatreArchive.querySelector('h2').textContent = titleText;
  theatreArchive.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = copyText;
  theatreArchiveGrid.innerHTML = theatreArchiveItems.map(item => `<button class="archive-cover-card" type="button" data-go="${escapeHTML(item.slug)}"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt[language])}" loading="lazy"><span>${escapeHTML(item.type[language])}</span><h3>${escapeHTML(item.title[language])}</h3><p>${escapeHTML(item.description[language])}</p><i aria-hidden="true">↗</i></button>`).join('');
  theatreArchiveGrid.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => goTo(button.dataset.go)));
}

function renderDiscographyLibrary() {
  const titleText = language === 'it' ? 'Apri ogni singolo, album e raccolta.' : 'Open every single, album and collection.';
  const copyText = language === 'it' ? 'Ogni pubblicazione collegata apre la piattaforma indicata. I titoli privi di link restano consultabili nell’archivio.' : 'Each linked release opens the stated platform. Titles without a link remain visible in the archive.';
  discographyLibrary.querySelector('h2').textContent = titleText;
  discographyLibrary.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = copyText;
  publicationGrid.innerHTML = discographyItems.map(item => {
    const body = `<span>${escapeHTML(item.artist)}</span><strong>${escapeHTML(item.title)}</strong><i>${escapeHTML(item.platform)}${item.href ? ' ↗' : ''}</i>`;
    return item.href
      ? `<a href="${escapeHTML(item.href)}" target="_blank" rel="noreferrer">${body}</a>`
      : `<div class="publication-card publication-card--unlinked" aria-label="${escapeHTML(item.title)} — ${escapeHTML(item.platform)}">${body}</div>`;
  }).join('');
}

function renderTVArchive() {
  const titleText = language === 'it' ? 'Sigle, programmi e videoclip.' : 'Themes, programmes and video clips.';
  const copyText = language === 'it' ? 'Le label originali dell’archivio sostituiscono le immagini generate: ogni card apre il video o il materiale pubblicato.' : 'Original archive labels replace generated imagery: every card opens the published video or source material.';
  tvArchiveMenu.replaceChildren(createHomeStyleMenu('tv', true));
  tvArchive.querySelector('h2').textContent = titleText;
  tvArchive.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = copyText;
  tvArchiveGrid.innerHTML = tvArchiveItems.map(item => `<a class="tv-archive-card" href="${escapeHTML(item.href)}" target="_blank" rel="noreferrer"><span class="tv-media-frame"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" loading="lazy"></span>${item.label ? `<span class="program-label ${escapeHTML(item.labelClass)}">${escapeHTML(item.label)}</span>` : ''}<strong>${escapeHTML(item.title)}</strong><em>${escapeHTML(item.text[language])}</em><i aria-hidden="true">↗</i></a>`).join('');
}

function renderPageOverlays(slug) {
  pageOverlays.replaceChildren();
  mobileStageSummarySlot.replaceChildren();
  if (pages[slug]?.image) {
    const nativeMenuCover = document.createElement('div');
    nativeMenuCover.className = 'native-menu-cover';
    nativeMenuCover.setAttribute('aria-hidden', 'true');
    pageOverlays.append(nativeMenuCover, createHomeStyleMenu(slug));
  }
  if (slug === 'home') {
    const primaryMask = document.createElement('div');
    primaryMask.className = 'home-cta-mask';
    primaryMask.setAttribute('aria-hidden', 'true');
    const secondaryMask = document.createElement('div');
    secondaryMask.className = 'home-cta-mask home-cta-mask--secondary';
    secondaryMask.setAttribute('aria-hidden', 'true');
    const journey = document.createElement('a');
    journey.className = 'home-journey-button';
    journey.href = '#/bio';
    journey.setAttribute('aria-label', language === 'it' ? 'Apri biografia e percorso' : 'Open biography and journey');
    journey.innerHTML = `<span class="journey-copy"><small>${language === 'it' ? 'BIOGRAFIA' : 'BIOGRAPHY'}</small><strong>${language === 'it' ? 'Scopri il percorso' : 'Discover the journey'}</strong></span><b aria-hidden="true">→</b>`;
    pageOverlays.append(primaryMask, secondaryMask, journey);
  }
  if (slug === 'teatro') {
    const materialsMask = document.createElement('div');
    materialsMask.className = 'theatre-materials-mask';
    materialsMask.setAttribute('aria-hidden', 'true');
    pageOverlays.append(materialsMask);
  }
  if (slug === 'libri') {
    const ereader = document.createElement('a');
    ereader.className = 'twinkie-ereader';
    ereader.href = 'https://www.amazon.it/dp/B0DDL6G547';
    ereader.target = '_blank';
    ereader.rel = 'noreferrer';
    ereader.setAttribute('aria-label', language === 'it' ? 'Apri Twinkie in edizione Kindle su Amazon' : 'Open Twinkie Kindle edition on Amazon');
    ereader.innerHTML = `<span class="twinkie-ereader-brand">AMAZON KINDLE</span><span class="twinkie-ereader-screen"><img src="assets/twinkie-official.webp" alt="${language === 'it' ? 'Label originale di Twinkie – Un viaggio straordinario' : 'Original label for Twinkie – An extraordinary journey'}"></span><small>${language === 'it' ? 'EDIZIONE DIGITALE · APRI SU AMAZON ↗' : 'DIGITAL EDITION · OPEN ON AMAZON ↗'}</small>`;
    const description = document.createElement('section');
    description.className = 'twinkie-description';
    description.innerHTML = `<p>${language === 'it'
      ? '“Twinkie, un viaggio straordinario” è una celebrazione della gentilezza, dell’amore e della fantasia, valori che illuminano la nostra vita e ci danno la forza di affrontare le avversità. Un racconto toccante che vi ricorderà quanto sia importante continuare a sognare e a diffondere gioia nel mondo.'
      : '“Twinkie, an extraordinary journey” celebrates kindness, love and imagination: values that light up our lives and give us the strength to face adversity. A moving story that reminds us how important it is to keep dreaming and spread joy in the world.'}</p><div class="twinkie-actions"><a href="https://www.amazon.it/dp/B0DDL6G547" target="_blank" rel="noreferrer">${language === 'it' ? 'Acquista su Kindle' : 'Buy on Kindle'} <i aria-hidden="true">↗</i></a><div class="twinkie-audiobook-soon" aria-label="${language === 'it' ? 'Audiolibro in arrivo' : 'Audiobook coming soon'}"><small>${language === 'it' ? 'AUDIOLIBRO' : 'AUDIOBOOK'}</small><strong>${language === 'it' ? 'In arrivo' : 'Coming soon'}</strong></div></div>`;
    pageOverlays.append(ereader, description);
  }
  if (slug === 'soundtracks') {
    const trailer = document.createElement('div');
    trailer.className = 'soundtrack-trailer-label';
    trailer.setAttribute('aria-hidden', 'true');
    trailer.textContent = 'TRAILER ↗';
    pageOverlays.append(trailer);
  }
  if (pages[slug]?.image) {
    const mobileCopy = {
      home: {
        eyebrow: language === 'it' ? 'COMPOSITORE · AUTORE · ARRANGIATORE' : 'COMPOSER · AUTHOR · ARRANGER',
        title: language === 'it' ? 'Musica per teatro, cinema e produzioni internazionali.' : 'Music for theatre, film and international productions.',
        text: language === 'it' ? 'Esplora il percorso artistico e i progetti selezionati.' : 'Explore the artistic journey and selected projects.',
        href: '#/bio',
        action: language === 'it' ? 'Scopri il percorso' : 'Discover the journey'
      },
      soundtracks: {
        eyebrow: language === 'it' ? 'CINEMA · ANIMAZIONE · CORTOMETRAGGI' : 'FILM · ANIMATION · SHORT FILMS',
        title: language === 'it' ? 'Colonne sonore e clip ufficiali.' : 'Soundtracks and official clips.',
        text: language === 'it' ? 'Scorri per aprire tutte le produzioni collegate.' : 'Scroll to open every linked production.'
      },
      teatro: {
        eyebrow: language === 'it' ? 'MUSICAL · ORCHESTRA · DANZA' : 'MUSICAL · ORCHESTRA · DANCE',
        title: language === 'it' ? 'Produzioni per la scena e spettacoli dal vivo.' : 'Stage productions and live performances.',
        text: language === 'it' ? 'Scorri per entrare nelle pagine dei singoli spettacoli.' : 'Scroll to enter each production page.'
      },
      discografia: {
        eyebrow: language === 'it' ? 'SINGOLI · ALBUM · RACCOLTE' : 'SINGLES · ALBUMS · COLLECTIONS',
        title: language === 'it' ? 'La discografia, in un archivio consultabile.' : 'The discography, in a browsable archive.',
        text: language === 'it' ? 'Scorri per aprire le pubblicazioni sulle piattaforme.' : 'Scroll to open releases on their platforms.'
      },
      pubblicita: {
        eyebrow: language === 'it' ? 'SPOT · CAMPAGNE · SONIC IDENTITY' : 'SPOTS · CAMPAIGNS · SONIC IDENTITY',
        title: language === 'it' ? 'Musica e identità sonora per i brand.' : 'Music and sonic identity for brands.',
        text: language === 'it' ? 'FABA+, Ceramol, ATR e Madison Cinemas: canzoni, spot e sound logo per raccontare un brand con la musica.' : 'FABA+, Ceramol, ATR and Madison Cinemas: songs, spots and sound logos that tell a brand’s story through music.',
        cards: [
          { img: 'assets/brand-card-faba.webp', label: 'FABA+', href: 'https://www.myfaba.it/faba-starter-set-canta-con-zoey/' },
          { img: 'assets/brand-card-ceramol.webp', label: 'Ceramol', href: 'https://drive.google.com/file/d/1QXm6DvadB8e7iMVfEEuNL2EnCX-iDR2V/view' },
          { img: 'assets/brand-card-atr.webp', label: 'ATR', href: 'https://www.atr-aircraft.com/about-us/media-hub/video/' },
          { img: 'assets/brand-card-madison.webp', label: 'Madison Cinemas' }
        ]
      },
      libri: {
        eyebrow: language === 'it' ? 'TWINKIE · EDIZIONE DIGITALE' : 'TWINKIE · DIGITAL EDITION',
        title: language === 'it' ? 'Un viaggio straordinario, anche su Kindle.' : 'An extraordinary journey, also on Kindle.',
        text: language === 'it'
          ? '“Twinkie, un viaggio straordinario” è una celebrazione della gentilezza, dell’amore e della fantasia, valori che illuminano la nostra vita e ci danno la forza di affrontare le avversità. Un racconto toccante che vi ricorderà quanto sia importante continuare a sognare e a diffondere gioia nel mondo. Audiolibro in arrivo.'
          : '“Twinkie, an extraordinary journey” celebrates kindness, love and imagination: values that light up our lives and give us the strength to face adversity. A moving story that reminds us how important it is to keep dreaming and spread joy in the world. Audiobook coming soon.',
        href: 'https://www.amazon.it/dp/B0DDL6G547',
        action: language === 'it' ? 'Apri su Amazon Kindle ↗' : 'Open on Amazon Kindle ↗',
        external: true
      },
      studio: {
        eyebrow: language === 'it' ? 'LA FORMA DELLA VOCE STUDIO' : 'LA FORMA DELLA VOCE STUDIO',
        title: language === 'it' ? 'Scrittura, produzione e registrazione.' : 'Writing, production and recording.',
        text: language === 'it' ? 'Scorri per servizi e contatti diretti.' : 'Scroll for services and direct contacts.'
      },
      multimedia: {
        eyebrow: 'FABA+ · CONTENUTI INTERATTIVI',
        title: language === 'it' ? 'Musica, storie e immaginazione per bambini.' : 'Music, stories and imagination for children.',
        text: language === 'it' ? 'Scorri per i collegamenti ufficiali ai progetti.' : 'Scroll for official project links.'
      },
      servizi: {
        eyebrow: language === 'it' ? 'SERVIZI E CONTATTI' : 'SERVICES & CONTACT',
        title: language === 'it' ? 'Parliamone.' : 'Let’s talk.',
        text: language === 'it' ? 'Scrivi allo studio o scegli il canale più comodo.' : 'Write to the studio or choose the most convenient channel.'
      }
    }[slug];
    if (mobileCopy) {
      const summary = document.createElement(mobileCopy.href ? 'a' : 'section');
      summary.className = `mobile-stage-summary${mobileCopy.href ? ' mobile-stage-summary--link' : ''}`;
      if (mobileCopy.href) {
        summary.href = mobileCopy.href;
        if (mobileCopy.external) {
          summary.target = '_blank';
          summary.rel = 'noreferrer';
        }
      }
      const links = mobileCopy.cards ? `<div class="mobile-stage-cards">${mobileCopy.cards.map(card => {
        const img = `<img src="${escapeHTML(card.img)}" alt="${escapeHTML(card.label)}" width="790" height="678" loading="lazy">`;
        return card.href ? `<a href="${escapeHTML(card.href)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(card.label)}">${img}</a>` : `<div class="mobile-stage-cards__static">${img}</div>`;
      }).join('')}</div>` : '';
      summary.innerHTML = `<span>${mobileCopy.eyebrow}</span><strong>${mobileCopy.title}</strong><p>${mobileCopy.text}</p>${mobileCopy.action ? `<b>${mobileCopy.action}</b>` : ''}${links}`;
      mobileStageSummarySlot.append(summary);
    }
  }
}

function renderLinkCards(container, items) {
  container.innerHTML = items.map(item => {
    const inner = `<span class="info-link-kicker">${escapeHTML(item.kicker[language])}</span><strong>${escapeHTML(item.title[language])}</strong><p>${escapeHTML(item.text[language])}</p>`;
    if (!item.href) return `<article class="info-link-card info-link-card--static ${escapeHTML(item.className || '')}">${inner}</article>`;
    const newWindow = item.href.startsWith('mailto:') ? '' : ' target="_blank" rel="noreferrer"';
    return `<a class="info-link-card ${escapeHTML(item.className || '')}" href="${escapeHTML(item.href)}"${newWindow}><span class="info-link-kicker">${escapeHTML(item.kicker[language])}</span><strong>${escapeHTML(item.title[language])}</strong><p>${escapeHTML(item.text[language])}</p><i aria-hidden="true">${item.href.startsWith('mailto:') ? '✉' : '↗'}</i></a>`;
  }).join('');
}

function renderSoundtracksPanel() {
  soundtracksPanel.querySelector('h2').textContent = language === 'it' ? 'Colonne sonore e clip ufficiali.' : 'Soundtracks and official clips.';
  soundtracksPanel.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = language === 'it' ? 'Approfondimenti e materiali video collegati ai progetti in pagina.' : 'Further information and video material linked to the projects on this page.';
  renderLinkCards(soundtracksLinks, [
    { kicker: { it: 'GERONIMO STILTON', en: 'GERONIMO STILTON' }, title: { it: 'Natale stratopico', en: 'Natale stratopico' }, text: { it: 'Colonna sonora originale di Emiliano Palmieri.', en: 'Original soundtrack by Emiliano Palmieri.' }, href: 'https://www.youtube.com/watch?v=vSF28JvekCI' },
    { kicker: { it: 'GERONIMO STILTON · INGLESE', en: 'GERONIMO STILTON · ENGLISH' }, title: { it: 'Geronimo’s Christmas is Fabumouse!', en: 'Geronimo’s Christmas is Fabumouse!' }, text: { it: 'Sing along ufficiale in inglese dallo speciale The Lost Christmas Treasure.', en: 'Official English sing-along from the special The Lost Christmas Treasure.' }, href: 'https://www.youtube.com/watch?v=DcCX21Z7Tdk' },
    { kicker: { it: 'CORTOMETRAGGIO', en: 'SHORT FILM' }, title: { it: 'Incontriamoci', en: 'Incontriamoci' }, text: { it: 'Musica originale di Emiliano Palmieri.', en: 'Original score by Emiliano Palmieri.' } },
    { kicker: { it: 'CORTOMETRAGGIO', en: 'SHORT FILM' }, title: { it: 'La moglie del custode', en: 'The Caretaker’s Wife' }, text: { it: 'Musica originale di Emiliano Palmieri. Premio Machiavelli Music Publishing per la miglior colonna sonora a Torino; selezionato al Premio Napoli CineCì’ 2016.', en: 'Original music by Emiliano Palmieri. Machiavelli Music Publishing award for best original score in Turin; selected for Premio Napoli CineCì’ 2016.' }, href: 'https://www.youtube.com/watch?v=31Px33o0dFA' },
    { kicker: { it: 'WINX · INGLESE', en: 'WINX · ENGLISH' }, title: { it: 'Going Home', en: 'Going Home' }, text: { it: 'Clip ufficiale di Winx Club: The Magic is Back.', en: 'Official clip from Winx Club: The Magic is Back.' }, href: 'https://www.youtube.com/watch?v=NIP3KL40ZW8' },
    { kicker: { it: 'WINX · INGLESE', en: 'WINX · ENGLISH' }, title: { it: 'Winx of Courage', en: 'Winx of Courage' }, text: { it: 'Clip ufficiale di Winx Club: The Magic is Back.', en: 'Official clip from Winx Club: The Magic is Back.' }, href: 'https://www.youtube.com/watch?v=936lqv902O8' },
    { kicker: { it: 'CORTOMETRAGGIO', en: 'SHORT FILM' }, title: { it: 'L’ultimo pescatore', en: 'The Last Fisherman' }, text: { it: 'Musica originale per il film di Gianluca Della Monica.', en: 'Original score for Gianluca Della Monica’s film.' }, href: 'https://www.youtube.com/watch?v=cJ1J9Lh5GhE' },
    { kicker: { it: 'FILM', en: 'FILM' }, title: { it: 'Carmen', en: 'Carmen' }, text: { it: 'Musica originale. Video ufficiale.', en: 'Original score. Official video.' }, href: 'https://www.youtube.com/watch?v=UyjVNHAfjHA' },
    { kicker: { it: 'FILM', en: 'FILM' }, title: { it: 'Burnout', en: 'Burnout' }, text: { it: 'Musica originale. Video ufficiale.', en: 'Original score. Official video.' }, href: 'https://www.youtube.com/watch?v=cRZ3LQLRZB8' },
    { kicker: { it: 'CORTOMETRAGGIO', en: 'SHORT FILM' }, title: { it: 'Cenere', en: 'Cenere' }, text: { it: 'Vincitore del Festival Cinema Mamma Roma.', en: 'Winner at Festival Cinema Mamma Roma.' }, href: 'https://www.youtube.com/watch?v=e7uWjYYBhXY' },
    { kicker: { it: 'CORTOMETRAGGIO', en: 'SHORT FILM' }, title: { it: 'Next Flight Home', en: 'Next Flight Home' }, text: { it: 'Musica originale. Video ufficiale.', en: 'Original score. Official video.' }, href: 'https://www.youtube.com/watch?v=tW_Jpz_gbho&list=RDtW_Jpz_gbho&start_radio=1' }
  ]);
}

function renderStudioPanel() {
  studioPanel.querySelector('h2').textContent = language === 'it' ? 'Scrittura, produzione e registrazione.' : 'Writing, production and recording.';
  studioPanel.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = language === 'it' ? 'Servizi dello studio e contatti diretti per progetti discografici, audiovisivi e live.' : 'Studio services and direct contacts for recording, audiovisual and live projects.';
  const services = [
    { title: { it: 'Testi e melodie', en: 'Lyrics and melodies' }, text: { it: 'Ideazione e sviluppo di brani originali.', en: 'Conception and development of original songs.' } },
    { title: { it: 'Arrangiamenti e orchestrazioni', en: 'Arrangements and orchestrations' }, text: { it: 'Dalla demo alla partitura e alla produzione.', en: 'From demo to score and production.' } },
    { title: { it: 'Colonne sonore', en: 'Soundtracks' }, text: { it: 'Musica per cinema, TV, teatro e contenuti digitali.', en: 'Music for film, TV, theatre and digital content.' } },
    { title: { it: 'Registrazioni vocali', en: 'Vocal recording' }, text: { it: 'Direzione, registrazione ed editing della voce.', en: 'Voice direction, recording and editing.' } },
    { title: { it: 'Editing, mix e master', en: 'Editing, mix and master' }, text: { it: 'Finalizzazione musicale per la pubblicazione.', en: 'Music finalisation for release.' } },
    { title: { it: 'Jingle e pubblicazioni digitali', en: 'Jingles and digital releases' }, text: { it: 'Identità sonore e supporto per la distribuzione.', en: 'Sonic identities and distribution support.' } }
  ];
  studioServices.innerHTML = services.map(service => `<a class="service-card" href="mailto:studio@emilianopalmieri.net?subject=${encodeURIComponent(service.title[language])}"><span>${language === 'it' ? 'SERVIZIO' : 'SERVICE'}</span><strong>${escapeHTML(service.title[language])}</strong><p>${escapeHTML(service.text[language])}</p><i aria-hidden="true">✉</i></a>`).join('');
  renderLinkCards(studioContacts, [
    { kicker: { it: 'E-MAIL', en: 'E-MAIL' }, title: { it: 'Scrivi allo studio', en: 'Write to the studio' }, text: { it: 'studio@emilianopalmieri.net', en: 'studio@emilianopalmieri.net' }, href: 'mailto:studio@emilianopalmieri.net' },
    { kicker: { it: 'INSTAGRAM', en: 'INSTAGRAM' }, title: { it: '@laformadellavocestudio', en: '@laformadellavocestudio' }, text: { it: 'Novità, sessioni e progetti dello studio.', en: 'News, sessions and studio projects.' }, href: 'https://www.instagram.com/laformadellavocestudio/' },
    { kicker: { it: 'YOUTUBE', en: 'YOUTUBE' }, title: { it: 'Canale ufficiale', en: 'Official channel' }, text: { it: 'Videoclip, showreel e materiali musicali.', en: 'Video clips, showreels and music content.' }, href: 'https://www.youtube.com/channel/UCi5Bo_CLA63Hed9Zp6EDZsw' },
    { kicker: { it: 'LINKEDIN', en: 'LINKEDIN' }, title: { it: 'Emiliano Palmieri', en: 'Emiliano Palmieri' }, text: { it: 'Profilo professionale e crediti.', en: 'Professional profile and credits.' }, href: 'https://it.linkedin.com/in/emilianopalmieri' }
  ]);
}

function renderMultimediaPanel() {
  multimediaPanel.querySelector('h2').textContent = language === 'it' ? 'Contenuti interattivi per bambini.' : 'Interactive content for children.';
  multimediaPanel.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = language === 'it' ? 'Le pagine ufficiali dei progetti FABA+ collegati al portfolio.' : 'Official project pages for the FABA+ work featured in the portfolio.';
  renderLinkCards(multimediaLinks, [
    { kicker: { it: 'FABA+', en: 'FABA+' }, title: { it: 'Canta con Zoey', en: 'Sing with Zoey' }, text: { it: 'Pagina ufficiale del prodotto FABA+.', en: 'Official FABA+ product page.' }, href: 'https://www.myfaba.it/faba-starter-set-canta-con-zoey/' },
    { kicker: { it: 'FABA+', en: 'FABA+' }, title: { it: 'Tommy Topolino Canterino', en: 'Tommy the Singing Mouse' }, text: { it: 'Starter set in edizione speciale.', en: 'Special-edition starter set.' }, href: 'https://www.toyscenter.it/prodotto/starter-set-faba-ed-speciale-tommy/' },
    { kicker: { it: 'FABA', en: 'FABA' }, title: { it: 'Mondo FABA', en: 'FABA world' }, text: { it: 'Scopri il catalogo e i contenuti interattivi.', en: 'Explore the catalogue and interactive content.' }, href: 'https://www.myfaba.it/' }
  ]);
}

function renderContactPanel() {
  contactPanel.querySelector('h2').textContent = language === 'it' ? 'Parliamone.' : 'Let’s talk.';
  contactPanel.querySelector('.archive-panel-heading > p:not(.eyebrow)').textContent = language === 'it' ? 'Scrivi allo studio o segui i canali ufficiali.' : 'Write to the studio or follow the official channels.';
  renderLinkCards(contactLinks, [
    { kicker: { it: 'E-MAIL', en: 'E-MAIL' }, title: { it: 'studio@emilianopalmieri.net', en: 'studio@emilianopalmieri.net' }, text: { it: 'Contatti professionali e richieste di collaborazione.', en: 'Professional contacts and collaboration enquiries.' }, href: 'mailto:studio@emilianopalmieri.net' },
    { kicker: { it: 'INSTAGRAM', en: 'INSTAGRAM' }, title: { it: '@laformadellavocestudio', en: '@laformadellavocestudio' }, text: { it: 'Segui lo studio su Instagram.', en: 'Follow the studio on Instagram.' }, href: 'https://www.instagram.com/laformadellavocestudio/' },
    { kicker: { it: 'YOUTUBE', en: 'YOUTUBE' }, title: { it: 'Canale YouTube', en: 'YouTube channel' }, text: { it: 'Videoclip, sigle e showreel.', en: 'Videos, themes and showreels.' }, href: 'https://www.youtube.com/channel/UCi5Bo_CLA63Hed9Zp6EDZsw' },
    { kicker: { it: 'LINKEDIN', en: 'LINKEDIN' }, title: { it: 'Profilo LinkedIn', en: 'LinkedIn profile' }, text: { it: 'Crediti e percorso professionale.', en: 'Credits and professional background.' }, href: 'https://it.linkedin.com/in/emilianopalmieri' }
  ]);
}

function renderNews(item) {
  const credits = item.credits.map(([itLabel, enLabel, itValue, enValue]) => `<div><dt>${escapeHTML(language === 'it' ? itLabel : enLabel)}</dt><dd>${escapeHTML(language === 'it' ? itValue : enValue)}</dd></div>`).join('');
  const more = item.more.map(([label, href]) => `<a class="detail-media-card" href="${escapeHTML(href)}" target="_blank" rel="noopener noreferrer"><span>${/search/.test(href) ? (language === 'it' ? 'Cerca su' : 'Search on') : (language === 'it' ? 'Ascolta su' : 'Listen on')}</span><strong>${escapeHTML(label)}</strong><i aria-hidden="true">↗</i></a>`).join('');
  detailView.innerHTML = `<div class="detail-global-menu"></div><div class="detail-inner news-inner"><button class="detail-back" type="button" data-go="home">← ${language === 'it' ? 'Torna alla Home' : 'Back to Home'}</button>
    <header class="news-hero"><p class="eyebrow">${escapeHTML(item.eyebrow[language])}</p><h1>${escapeHTML(item.title[language])}</h1><p>${escapeHTML(item.text[language])}</p></header>
    <div class="news-player"><iframe src="https://www.youtube-nocookie.com/embed/${escapeHTML(item.youtubeId)}" title="${escapeHTML(item.title[language])} — YouTube" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>
    <div class="news-body">${item.body[language].map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div>
    ${item.clipId ? `<section class="news-clip"><p class="eyebrow">${language === 'it' ? 'VIDEOCLIP UFFICIALE' : 'OFFICIAL VIDEO'}</p><div class="news-player"><iframe src="https://www.youtube-nocookie.com/embed/${escapeHTML(item.clipId)}" title="${escapeHTML(item.title[language])} — ${language === 'it' ? 'videoclip ufficiale' : 'official video'}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div></section>` : ''}
    <dl class="detail-facts news-credits">${credits}</dl>
    <div class="news-actions"><a class="news-alert__link news-alert__link--primary" href="${escapeHTML(item.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.listen[language])} <i aria-hidden="true">↗</i></a>${item.clipHref ? `<a class="news-alert__link" href="${escapeHTML(item.clipHref)}" target="_blank" rel="noopener noreferrer">${language === 'it' ? 'Guarda il videoclip' : 'Watch the video'} <i aria-hidden="true">↗</i></a>` : ''}</div>
    <div class="detail-media-grid news-more">${more}</div></div>`;
  detailView.querySelector('.detail-global-menu').append(createHomeStyleMenu('home', true));
  detailView.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => goTo(button.dataset.go)));
}

function renderBio() {
  const timeline = language === 'it'
    ? [['2006', 'Disco d’oro', 'M’ama o M’amerà', '#/discografia'], ['2007', 'Biennale di Venezia', 'Il mare in catene', '#/teatro-mare'], ['2009', 'Teatro Bol’šoj', 'Zakharova Supergame', '#/teatro-zakharova'], ['2013–2014', 'Maggio e MI.TO.', 'Produzioni per danza e orchestra', '#/teatro'], ['2018', 'Festival di Sanremo', 'Festival della Canzone Italiana', 'https://www.youtube.com/watch?v=QmtOpsxV06Y'], ['2019', 'MTI', 'Miglior adattamento per Kinky Boots', '#/teatro-kinky'], ['2025–2026', 'WINX e FABA+', 'Nuove produzioni internazionali e per l’infanzia', '#/soundtracks'], ['2026', 'Geronimo Stilton', 'Natale stratopico · Colonna sonora originale', 'https://www.youtube.com/watch?v=vSF28JvekCI'], ['2027', 'Alberta Ballet', 'Canada · Prossimamente', 'https://www.albertaballet.com/shows/snow-white']]
    : [['2006', 'Gold record', 'M’ama o M’amerà', '#/discografia'], ['2007', 'Venice Biennale', 'Il mare in catene', '#/teatro-mare'], ['2009', 'Bolshoi Theatre', 'Zakharova Supergame', '#/teatro-zakharova'], ['2013–2014', 'Maggio and MI.TO.', 'Dance and orchestral productions', '#/teatro'], ['2018', 'Sanremo Music Festival', 'Italian Song Festival', 'https://www.youtube.com/watch?v=QmtOpsxV06Y'], ['2019', 'MTI', 'Best adaptation for Kinky Boots', '#/teatro-kinky'], ['2025–2026', 'WINX and FABA+', 'New international and children’s productions', '#/soundtracks'], ['2026', 'Geronimo Stilton', 'Natale stratopico · Original soundtrack', 'https://www.youtube.com/watch?v=vSF28JvekCI'], ['2027', 'Alberta Ballet', 'Canada · Coming soon', 'https://www.albertaballet.com/shows/snow-white']];
  const paragraphs = language === 'it'
    ? [`Emiliano Palmieri è autore, compositore, arrangiatore e adattatore. Il suo lavoro attraversa teatro musicale, televisione, cinema, discografia e progetti per l’infanzia, con una particolare attenzione alla forma melodica e al racconto musicale.`, `Dopo il Disco d’oro per M’ama o M’amerà, il percorso si è sviluppato tra la Biennale di Venezia, il Teatro Bol’šoj di Mosca per Zakharova Supergame, il Maggio Musicale Fiorentino e MI.TO. SettembreMusica. In televisione firma musiche e canzoni per Un medico in famiglia, I Cesaroni e The Voice of Italy; nel teatro musicale cura anche adattamenti italiani, fra cui Kinky Boots e Sweeney Todd.`, `Con La Forma della Voce Studio lavora su testi, melodie, arrangiamenti, orchestrazioni, colonne sonore, registrazioni vocali e produzioni per l’audiovisivo. I progetti più recenti includono il reboot internazionale di WINX e contenuti sonori FABA+ per bambini.`]
    : [`Emiliano Palmieri is an author, composer, arranger and adaptor. His work spans musical theatre, television, film, recorded music and children’s projects, with a particular focus on melody and musical storytelling.`, `After receiving a gold record for M’ama o M’amerà, his path has included the Venice Biennale, Moscow’s Bolshoi Theatre for Zakharova Supergame, Maggio Musicale Fiorentino and MI.TO. SettembreMusica. His television work includes Un medico in famiglia, I Cesaroni and The Voice of Italy; in musical theatre he has also created Italian adaptations including Kinky Boots and Sweeney Todd.`, `Through La Forma della Voce Studio, he works on lyrics, melodies, arrangements, orchestrations, soundtracks, vocal recording and audiovisual production. Recent work includes the international WINX reboot and FABA+ audio content for children.`];
  detailView.innerHTML = `<div class="detail-global-menu"></div><div class="detail-inner bio-inner"><button class="detail-back" type="button" data-go="home">← ${language === 'it' ? 'Torna alla Home' : 'Back to Home'}</button><section class="bio-hero"><p class="eyebrow">${language === 'it' ? 'BIOGRAFIA' : 'BIOGRAPHY'}</p><h1>${language === 'it' ? 'Una carriera tra parole, musica e scena.' : 'A career across words, music and stage.'}</h1><p>${language === 'it' ? 'Autore · Compositore · Arrangiatore · Adattatore' : 'Author · Composer · Arranger · Adaptor'}</p></section><div class="bio-columns">${paragraphs.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div><section class="detail-section"><p class="eyebrow">${language === 'it' ? 'TAPPE' : 'MILESTONES'}</p><div class="bio-timeline">${timeline.map(([year, title, text, href, reveal]) => reveal && new Date() < new Date(`${reveal}T00:00:00`) ? `<article class="bio-timeline__locked"><div aria-hidden="true"><span>${escapeHTML(year)}</span><strong>${escapeHTML(title)}</strong><p>${escapeHTML(text)}</p></div><em>${language === 'it' ? 'Svelato il 25 dicembre' : 'Revealed on 25 December'}</em></article>` : href ? `<a class="bio-timeline__link" href="${escapeHTML(href)}"${href.startsWith('#/') ? '' : ' target="_blank" rel="noopener noreferrer"'}><span>${escapeHTML(year)}</span><strong>${escapeHTML(title)} <i aria-hidden="true">${href.startsWith('#/') ? '→' : '↗'}</i></strong><p>${escapeHTML(text)}</p></a>` : `<article><span>${escapeHTML(year)}</span><strong>${escapeHTML(title)}</strong><p>${escapeHTML(text)}</p></article>`).join('')}</div></section><section class="detail-section bio-actions"><a class="detail-source" href="https://it.linkedin.com/in/emilianopalmieri" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a><a class="detail-source detail-source--outline" href="mailto:studio@emilianopalmieri.net">${language === 'it' ? 'Contatta lo studio' : 'Contact the studio'} <span aria-hidden="true">✉</span></a></section></div>`;
  detailView.querySelector('.detail-global-menu').append(createHomeStyleMenu('home', true));
  detailView.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => goTo(button.dataset.go)));
}

function detailVisual(detail) {
  if (detail.image) return `<figure class="detail-visual detail-visual--image"><img src="${escapeHTML(detail.image)}" alt="${escapeHTML(detail.imageAlt[language])}" loading="eager"><figcaption>${escapeHTML(detail.imageCredit[language])}</figcaption></figure>`;
  return `<figure class="detail-visual detail-visual--image detail-visual--card"><img src="assets/teatro-card-${escapeHTML(detail.crop)}.webp" alt="${escapeHTML(detail.title?.[language] || '')}" width="741" height="675" loading="eager"><figcaption>${language === 'it' ? 'Visual della sezione Teatro' : 'Theatre-section visual'}</figcaption></figure>`;
}

function renderDetail(detail) {
  const facts = detail.facts.map(([itLabel, enLabel, itValue, enValue]) => `<div><dt>${escapeHTML(language === 'it' ? itLabel : enLabel)}</dt><dd>${escapeHTML(language === 'it' ? itValue : enValue)}</dd></div>`).join('');
  const media = detail.media.map(([itLabel, enLabel, itText, enText, href]) => `<a class="detail-media-card" href="${escapeHTML(href)}" target="_blank" rel="noreferrer"><span>${escapeHTML(language === 'it' ? itLabel : enLabel)}</span><strong>${escapeHTML(language === 'it' ? itText : enText)}</strong><i aria-hidden="true">↗</i></a>`).join('');
  detailView.innerHTML = `<div class="detail-global-menu"></div><div class="detail-inner"><button class="detail-back" type="button" data-go="teatro">← ${escapeHTML(translations[language].productions)}</button><div class="detail-hero-grid"><div class="detail-copy"><p class="eyebrow">${escapeHTML(detail.eyebrow[language])}</p><h1>${escapeHTML(detail.title[language])}</h1><p class="detail-role">${escapeHTML(detail.role[language])}</p><p class="detail-summary">${escapeHTML(detail.summary[language])}</p><a class="detail-source" href="${escapeHTML(detail.source.href)}" target="_blank" rel="noreferrer">${escapeHTML(detail.source[language])} <span aria-hidden="true">↗</span></a></div>${detailVisual(detail)}</div><section class="detail-section"><p class="eyebrow">${escapeHTML(translations[language].credits)}</p><dl class="detail-facts">${facts}</dl></section><section class="detail-section"><p class="eyebrow">${escapeHTML(translations[language].watch)}</p><div class="detail-media-grid">${media}</div></section></div>`;
  detailView.querySelector('.detail-global-menu').append(createHomeStyleMenu('teatro', true));
  detailView.querySelectorAll('[data-go]').forEach(button => button.addEventListener('click', () => goTo(button.dataset.go)));
}


// ---- News in Home: ogni notizia resta visibile per "days" giorni dalla data "start", poi sparisce da sola ----
const newsItems = [
  {
    id: 'christmas-spirit-everywhere-2026', start: '2026-11-30', days: 15,
    title: { it: 'Christmas Spirit Everywhere', en: 'Christmas Spirit Everywhere' },
    text: { it: 'Il duetto natalizio di Garryson Rochelle e Giulia Luzi. Emiliano Palmieri è coautore del brano e produttore.', en: 'The Christmas duet by Garryson Rochelle and Giulia Luzi. Emiliano Palmieri is co-writer and producer of the song.' },
    action: { it: 'Leggi la notizia', en: 'Read the news' }, page: 'news-christmas-spirit',
    listen: { it: 'Ascolta su YouTube', en: 'Listen on YouTube' }, href: 'https://youtu.be/FXW86wF_VSw', youtubeId: 'FXW86wF_VSw', clipId: 'lUkIdNA8eIE', clipHref: 'https://www.youtube.com/watch?v=lUkIdNA8eIE',
    eyebrow: { it: 'NOVITÀ · NATALE 2026', en: 'NEWS · CHRISTMAS 2026' },
    credits: [['Interpreti', 'Performers', 'Garryson Rochelle e Giulia Luzi', 'Garryson Rochelle and Giulia Luzi'], ['Coautore', 'Co-writer', 'Emiliano Palmieri', 'Emiliano Palmieri'], ['Produzione', 'Producer', 'Emiliano Palmieri', 'Emiliano Palmieri'], ['Genere', 'Genre', 'Brano natalizio · duetto', 'Christmas song · duet']],
    body: {
      it: ['“Christmas Spirit Everywhere” è il duetto natalizio che unisce le voci di Garryson Rochelle e Giulia Luzi. Emiliano Palmieri firma il brano come coautore e ne cura la produzione.', 'Per Emiliano Palmieri è un nuovo capitolo della collaborazione con Giulia Luzi, attrice e cantante romana, interprete di brani presenti nella sua discografia come “Prescindere da te”, “Cullami” e “Je T’aime”, sigla della fiction Rai “Un medico in famiglia”.'],
      en: ['“Christmas Spirit Everywhere” is the Christmas duet that brings together the voices of Garryson Rochelle and Giulia Luzi. Emiliano Palmieri co-wrote the song and produced it.', 'For Emiliano Palmieri it is a new chapter in his collaboration with Giulia Luzi, the Roman actress and singer who performs songs from his discography such as “Prescindere da te”, “Cullami” and “Je T’aime”, the theme song of the Rai TV series “Un medico in famiglia”.']
    },
    more: [['Spotify', 'https://open.spotify.com/intl-it/album/49RwdG8h6j0xAFoY79crTA'], ['Apple Music', 'https://music.apple.com/it/search?term=Christmas%20Spirit%20Everywhere%20Giulia%20Luzi']]
  }
];
newsItems.forEach(item => { if (item.page) pages[item.page] = { type: 'news', it: item.title.it, en: item.title.en, news: item }; });
const newsAlerts = document.querySelector('#news-alerts');
function activeNews(now = new Date()) {
  return newsItems.filter(item => {
    const start = new Date(`${item.start}T00:00:00`); const end = new Date(start); end.setDate(end.getDate() + (item.days || 15));
    return now >= start && now < end;
  }).sort((a, b) => b.start.localeCompare(a.start)).slice(0, 3);
}
function dismissedNews() { try { return JSON.parse(localStorage.getItem('ep-news-dismissed') || '[]'); } catch (error) { return []; } }
function renderNewsAlerts(slug) {
  const items = slug === 'home' ? activeNews().filter(item => !dismissedNews().includes(item.id)) : [];
  newsAlerts.hidden = !items.length;
  newsAlerts.setAttribute('aria-label', language === 'it' ? 'Novità' : 'News');
  newsAlerts.innerHTML = items.map(item => `<article class="news-alert"><span class="news-alert__label">${language === 'it' ? 'NOVITÀ' : 'NEWS'}</span><div class="news-alert__copy"><strong>${escapeHTML(item.title[language])}</strong><p>${escapeHTML(item.text[language])}</p></div><div class="news-alert__actions">${item.page ? `<a class="news-alert__link news-alert__link--primary" href="#/${escapeHTML(item.page)}">${escapeHTML(item.action[language])} <i aria-hidden="true">→</i></a>` : ''}<a class="news-alert__link" href="${escapeHTML(item.href)}" target="_blank" rel="noopener noreferrer">${escapeHTML((item.listen || item.action)[language])} <i aria-hidden="true">↗</i></a></div><button class="news-alert__close" type="button" data-news="${escapeHTML(item.id)}" aria-label="${language === 'it' ? 'Chiudi questa notizia' : 'Close this news'}">×</button></article>`).join('');
  newsAlerts.querySelectorAll('[data-news]').forEach(button => button.addEventListener('click', () => {
    try { localStorage.setItem('ep-news-dismissed', JSON.stringify([...dismissedNews(), button.dataset.news])); } catch (error) { /* nessuna memoria disponibile */ }
    button.closest('.news-alert').remove(); if (!newsAlerts.children.length) newsAlerts.hidden = true;
  }));
}


// ---- Player audio della Discografia (M’ama o M’amerà): un solo audio condiviso tra versione desktop e smartphone ----
const featuredTrack = { title: 'M’ama o M’amerà', src: 'assets/audio/mama-o-mamera.mp3', cover: 'assets/cover-mama-o-mamera.webp', peaks: [0.9, 0.78, 0.98, 0.68, 0.97, 0.66, 0.84, 0.8, 0.81, 0.89, 0.7, 0.93, 0.72, 0.99, 0.74, 0.8, 0.64, 0.65, 0.87, 0.72, 0.88, 0.72, 0.93, 0.72, 0.93, 0.76, 0.8, 0.88, 0.81, 0.86, 0.77, 0.92, 0.69, 0.91, 1.0, 0.95, 0.82, 0.88, 0.88, 0.79, 0.96, 0.63, 0.95, 0.72, 0.97, 0.68, 0.83, 0.83, 0.76, 0.93, 0.77, 0.86, 0.63, 0.93, 0.65, 0.75, 0.79, 0.8, 0.89, 0.75, 0.92, 0.74, 0.93, 0.76, 0.88, 0.67, 0.77, 0.8, 0.8, 0.93, 0.92, 0.69, 0.46, 0.48, 0.43, 0.39, 0.36, 0.33, 0.43, 0.33, 0.41, 0.38, 0.32, 0.27, 0.23, 0.2, 0.15, 0.13, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12, 0.12] };
let trackAudio = null; const trackViews = new Set();
function formatTime(value) { if (!Number.isFinite(value)) return '0:00'; const m = Math.floor(value / 60); const sec = Math.floor(value % 60); return `${m}:${String(sec).padStart(2, '0')}`; }
function getTrackAudio() {
  if (trackAudio) return trackAudio;
  trackAudio = new Audio(); trackAudio.preload = 'metadata'; trackAudio.src = featuredTrack.src; trackAudio.volume = 0.85;
  ['timeupdate', 'play', 'pause', 'ended', 'loadedmetadata', 'volumechange'].forEach(type => trackAudio.addEventListener(type, () => trackViews.forEach(update => update())));
  return trackAudio;
}
function createTrackPlayer(variant) {
  const audio = getTrackAudio();
  const root = document.createElement('section');
  root.className = `track-player track-player--${variant}`;
  root.setAttribute('aria-label', language === 'it' ? `Player: ${featuredTrack.title}` : `Player: ${featuredTrack.title}`);
  const bars = featuredTrack.peaks.map((peak, index) => `<i style="--h:${Math.round(peak * 100)}%" data-i="${index}"></i>`).join('');
  root.innerHTML = `<div class="track-player__controls"><button type="button" class="track-player__prev" aria-label="${language === 'it' ? 'Ricomincia' : 'Restart'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2v14H6zM20 5v14L9 12z"/></svg></button><button type="button" class="track-player__play" aria-label="${language === 'it' ? 'Riproduci' : 'Play'}"><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button><button type="button" class="track-player__next" aria-label="${language === 'it' ? 'Avanti di 10 secondi' : 'Forward 10 seconds'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg></button></div>
    <img class="track-player__cover" src="${featuredTrack.cover}" alt="" width="258" height="195"><strong class="track-player__title">${featuredTrack.title}</strong>
    <div class="track-player__wave" role="slider" tabindex="0" aria-label="${language === 'it' ? 'Posizione nel brano' : 'Track position'}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">${bars}</div>
    <span class="track-player__time">0:00 / 0:00</span>
    <label class="track-player__volume"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.6"/></svg><input type="range" min="0" max="1" step="0.01" value="${audio.volume}" aria-label="${language === 'it' ? 'Volume' : 'Volume'}"></label>`;
  const play = root.querySelector('.track-player__play'); const wave = root.querySelector('.track-player__wave'); const time = root.querySelector('.track-player__time'); const volume = root.querySelector('input[type=range]');
  const barNodes = [...wave.children];
  const update = () => {
    if (!root.isConnected) { if (root.dataset.mounted) trackViews.delete(update); return; }
    root.dataset.mounted = '1';
    const progress = audio.duration ? audio.currentTime / audio.duration : 0;
    root.classList.toggle('is-playing', !audio.paused);
    play.setAttribute('aria-label', audio.paused ? (language === 'it' ? 'Riproduci' : 'Play') : (language === 'it' ? 'Pausa' : 'Pause'));
    time.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
    const cut = Math.round(progress * barNodes.length); barNodes.forEach((bar, index) => bar.classList.toggle('is-past', index < cut));
    wave.setAttribute('aria-valuenow', String(Math.round(progress * 100))); volume.value = audio.volume;
  };
  trackViews.add(update);
  play.addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
  root.querySelector('.track-player__prev').addEventListener('click', () => { audio.currentTime = 0; update(); });
  root.querySelector('.track-player__next').addEventListener('click', () => { if (audio.duration) audio.currentTime = Math.min(audio.duration - 0.1, audio.currentTime + 10); update(); });
  const seek = event => { const box = wave.getBoundingClientRect(); const ratio = Math.min(1, Math.max(0, (event.clientX - box.left) / box.width)); if (audio.duration) { audio.currentTime = ratio * audio.duration; update(); } };
  wave.addEventListener('click', seek);
  wave.addEventListener('keydown', event => { if (!audio.duration) return; if (event.key === 'ArrowRight') audio.currentTime = Math.min(audio.duration, audio.currentTime + 5); else if (event.key === 'ArrowLeft') audio.currentTime = Math.max(0, audio.currentTime - 5); else if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); play.click(); } });
  volume.addEventListener('input', () => { audio.volume = Number(volume.value); });
  requestAnimationFrame(update);
  return root;
}

function render() {
  const slug = currentSlug(); const page = pages[slug]; const isDetail = page.type === 'detail'; const isBio = page.type === 'bio' || page.type === 'news'; const isInner = isDetail || isBio; const hidePreview = isInner || slug === 'tv';
  document.documentElement.lang = language; document.title = `${page[language]} — Emiliano Palmieri`;
  previewStage.hidden = hidePreview; caption.hidden = hidePreview || slug === 'home'; previewToolbar.hidden = isInner; detailView.hidden = !isInner; detailView.replaceChildren();
  theatreArchive.hidden = slug !== 'teatro'; discographyLibrary.hidden = slug !== 'discografia'; tvArchive.hidden = slug !== 'tv'; soundtracksPanel.hidden = slug !== 'soundtracks'; studioPanel.hidden = slug !== 'studio'; multimediaPanel.hidden = slug !== 'multimedia'; contactPanel.hidden = slug !== 'servizi';
  navButtons.forEach(button => { const active = button.dataset.page === slug || (isDetail && button.dataset.page === 'teatro') || (isBio && button.dataset.page === 'home'); button.setAttribute('aria-current', active ? 'page' : 'false'); button.textContent = pages[button.dataset.page][language]; });
  document.querySelectorAll('.eyebrow')[0].textContent = translations[language].preview;
  document.querySelector('.brand-note').innerHTML = translations[language].brandNote;
  search.placeholder = translations[language].search; desktopLanguage.textContent = language === 'it' ? 'EN' : 'IT'; mobileLanguage.textContent = language === 'it' ? 'EN' : 'IT';
  fullscreenButton.textContent = document.body.classList.contains('fullscreen-preview') ? translations[language].exitFullscreen : translations[language].fullscreen;
  renderPageOverlays(slug);
  renderNewsAlerts(slug);
  if (slug === 'discografia') {
    pageOverlays.append(createTrackPlayer('stage'));
    mobileStageSummarySlot.prepend(createTrackPlayer('mobile'));
  } else if (trackAudio && !trackAudio.paused) trackAudio.pause();
  if (isInner) {
    hotspots.replaceChildren();
    if (page.type === 'news') renderNews(page.news); else if (isBio) renderBio(); else renderDetail(page.detail);
  } else {
    title.textContent = page[language]; kicker.textContent = translations[language].page;
    if (!hidePreview) {
      image.src = page.image; image.width = page.width; image.height = page.height; image.alt = page.alt; caption.textContent = page.caption; resolutionNote.textContent = ''; resolutionNote.hidden = true; renderHotspots(slug);
    } else {
      hotspots.replaceChildren();
      resolutionNote.textContent = language === 'it' ? 'Archivio dei contenuti pubblicati' : 'Published-content archive';
    }
    if (slug === 'teatro') renderTheatreArchive();
    if (slug === 'discografia') renderDiscographyLibrary();
    if (slug === 'tv') renderTVArchive();
    if (slug === 'soundtracks') renderSoundtracksPanel();
    if (slug === 'studio') renderStudioPanel();
    if (slug === 'multimedia') renderMultimediaPanel();
    if (slug === 'servizi') renderContactPanel();
  }
  document.body.classList.remove('menu-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.querySelector('span:last-child').textContent = 'Menu';
}

navButtons.forEach(button => button.addEventListener('click', () => goTo(button.dataset.page)));
window.addEventListener('hashchange', () => { if (!hashSlug()) return; syncAddress(); render(); moveToPageStart(); });
window.addEventListener('popstate', () => { render(); moveToPageStart(); });
// i link interni scritti come "#/pagina" diventano navigazioni sugli indirizzi veri; le ancore "#id" scorrono nella pagina
document.addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
  const href = link.getAttribute('href');
  if (href.startsWith('#/')) { const slug = href.slice(2); if (pages[slug]) { event.preventDefault(); goTo(slug); } return; }
  const target = href.length > 1 && document.getElementById(href.slice(1));
  if (target) { event.preventDefault(); target.scrollIntoView(); target.focus?.({ preventScroll: true }); }
});
syncAddress();
function toggleLanguage() { language = language === 'it' ? 'en' : 'it'; render(); }
desktopLanguage.addEventListener('click', toggleLanguage); mobileLanguage.addEventListener('click', toggleLanguage);
menuToggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.querySelector('span:last-child').textContent = open ? (language === 'it' ? 'Chiudi' : 'Close') : 'Menu';
});
// ---- Ricerca nel sito: cerca in pagine, spettacoli, pubblicazioni, archivio TV, link e servizi ----
const searchResults = document.querySelector('#search-results');
let searchIndex = null; let searchIndexLanguage = null; let searchMatches = []; let searchActive = -1;
function normalizeSearch(value) { return String(value || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`]/g, "'").toLowerCase().replace(/\s+/g, ' ').trim(); }
function cleanHotspotLabel(label) { return String(label || '').replace(/^(apri|guarda|ascolta|acquista|scopri|open|watch|listen|buy|discover)\s+(il|lo|la|i|gli|le|l'|the)?\s*/i, '').trim(); }
function buildSearchIndex() {
  const entries = []; const seen = new Set();
  const add = (slug, title, text = '') => {
    if (!pages[slug] || !title) return;
    const key = `${slug}|${normalizeSearch(title).replace(/^(il|lo|la|i|gli|le|l'|the) /, '')}`; if (seen.has(key)) return; seen.add(key);
    entries.push({ slug, title: String(title).trim(), section: pages[slug].type === 'detail' ? menuLabel('teatro') : (pages[slug].type === 'bio' || pages[slug].type === 'news') ? (language === 'it' ? 'Home · Novità' : 'Home · News') : menuLabel(slug), haystack: normalizeSearch(`${title} ${text} ${pages[slug][language]}`) });
  };
  [...mainPageSlugs, 'servizi'].forEach(slug => add(slug, pages[slug][language], `${pages[slug].caption || ''} ${pages[slug].it} ${pages[slug].en}`));
  activeNews().forEach(item => add(item.page || 'home', item.title[language], `${item.text[language]} novità news`));
  add('bio', pages.bio[language], language === 'it' ? 'biografia percorso chi sono autore compositore arrangiatore' : 'biography journey about author composer arranger');
  Object.entries(theatreProductions).forEach(([slug, detail]) => add(slug, detail.title[language], `${detail.eyebrow?.[language] || ''} ${detail.role?.[language] || ''} ${detail.summary?.[language] || ''} ${(detail.facts || []).map(fact => fact.join(' ')).join(' ')}`));
  mainPageSlugs.forEach(slug => hotSpotsFor(slug).forEach(spot => { if (spot.action || mainPageSlugs.includes(spot.target)) return; const title = cleanHotspotLabel(spot.label); if (title && !/^(il )?progetto$/i.test(title)) add(spot.target && pages[spot.target]?.type === 'detail' ? spot.target : slug, title, spot.label); }));
  const panels = [
    ['teatro', renderTheatreArchive, [theatreArchiveGrid]], ['discografia', renderDiscographyLibrary, [publicationGrid]], ['tv', renderTVArchive, [tvArchiveGrid]],
    ['soundtracks', renderSoundtracksPanel, [soundtracksLinks]], ['studio', renderStudioPanel, [studioServices, studioContacts]],
    ['multimedia', renderMultimediaPanel, [multimediaLinks]], ['servizi', renderContactPanel, [contactLinks]]
  ];
  panels.forEach(([slug, renderPanel, containers]) => {
    try { renderPanel(); } catch (error) { return; }
    containers.forEach(container => container.querySelectorAll(':scope > a, :scope > button, :scope > div').forEach(card => {
      const heading = card.querySelector('h3, strong'); const title = heading ? heading.textContent : card.textContent;
      add(card.dataset.go && pages[card.dataset.go] ? card.dataset.go : slug, title, card.textContent);
    }));
  });
  return entries;
}
function hideSearchResults() { searchResults.hidden = true; searchResults.replaceChildren(); search.setAttribute('aria-expanded', 'false'); searchActive = -1; }
function highlightSearchTarget(title) {
  const wanted = normalizeSearch(title); if (!wanted) return;
  const candidates = [...document.querySelectorAll('.preview-main h3, .preview-main strong, .preview-main .hotspot, .detail-view h2, .detail-view h1')].filter(node => !node.closest('[hidden]'));
  const target = candidates.find(node => normalizeSearch(node.textContent || node.getAttribute('aria-label')).includes(wanted) || normalizeSearch(node.getAttribute('aria-label')).includes(wanted));
  if (!target) return;
  const card = target.closest('a, button, article') || target;
  card.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
  card.classList.add('search-hit'); window.setTimeout(() => card.classList.remove('search-hit'), 2400);
}
function openSearchResult(index) {
  const match = searchMatches[index]; if (!match) return;
  hideSearchResults(); search.value = ''; search.blur();
  goTo(match.slug);
  window.setTimeout(() => highlightSearchTarget(match.title), 450);
}
function renderSearchResults() {
  const query = normalizeSearch(search.value);
  if (!query) { hideSearchResults(); return; }
  if (!searchIndex || searchIndexLanguage !== language) { searchIndex = buildSearchIndex(); searchIndexLanguage = language; }
  const words = query.split(' ');
  searchMatches = searchIndex.filter(entry => words.every(word => entry.haystack.includes(word)))
    .map(entry => { const title = normalizeSearch(entry.title); return { ...entry, score: (title.startsWith(query) ? 4 : 0) + (title.includes(query) ? 2 : 0) + (mainPageSlugs.includes(entry.slug) && title === normalizeSearch(entry.section) ? 1 : 0) }; })
    .sort((a, b) => b.score - a.score).slice(0, 8);
  searchActive = searchMatches.length ? 0 : -1;
  searchResults.innerHTML = searchMatches.length
    ? searchMatches.map((match, index) => `<button type="button" role="option" class="search-result" data-index="${index}" aria-selected="${index === searchActive}"><strong>${escapeHTML(match.title)}</strong><span>${escapeHTML(match.section)}</span></button>`).join('')
    : `<p class="search-empty">${language === 'it' ? 'Nessun risultato. Prova con un altro titolo o nome.' : 'No results. Try another title or name.'}</p>`;
  searchResults.querySelectorAll('[data-index]').forEach(button => button.addEventListener('click', () => openSearchResult(Number(button.dataset.index))));
  searchResults.hidden = false; search.setAttribute('aria-expanded', 'true');
}
function moveSearchActive(step) {
  if (!searchMatches.length) return;
  searchActive = (searchActive + step + searchMatches.length) % searchMatches.length;
  searchResults.querySelectorAll('[data-index]').forEach(button => button.setAttribute('aria-selected', String(Number(button.dataset.index) === searchActive)));
  searchResults.querySelector(`[data-index="${searchActive}"]`)?.scrollIntoView({ block: 'nearest' });
}
search.addEventListener('input', renderSearchResults);
search.addEventListener('focus', () => { if (search.value.trim()) renderSearchResults(); });
search.addEventListener('keydown', event => {
  if (event.key === 'ArrowDown') { event.preventDefault(); moveSearchActive(1); }
  else if (event.key === 'ArrowUp') { event.preventDefault(); moveSearchActive(-1); }
  else if (event.key === 'Enter') { event.preventDefault(); if (searchActive >= 0) openSearchResult(searchActive); }
  else if (event.key === 'Escape') { search.value = ''; hideSearchResults(); }
});
document.addEventListener('click', event => { if (!event.target.closest('.search-box, .search-results')) hideSearchResults(); });
fullscreenButton.addEventListener('click', () => { document.body.classList.toggle('fullscreen-preview'); render(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && document.body.classList.contains('fullscreen-preview')) { document.body.classList.remove('fullscreen-preview'); render(); } });
render();
