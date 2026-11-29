// Dades del mapa físic de la Comunitat Valenciana.
// Coordenades en % respecte a l'imatge del mapa (0,0 = dalt a l'esquerra).
// Verificades visualment superposant una quadrícula del 5% sobre la imatge.

// BASE_URL = '/' en local i '/mapacomunitat/' en GitHub Pages.
// Sense este prefix les imatges donen 404 en el desplegament.
const B = import.meta.env.BASE_URL

export const IMG = {
  src: `${B}mapa-fisic.jpg`,
  tapat: `${B}mapa-tapado.jpg`,
  w: 768,
  h: 929,
}

// Categories del joc
export const CATEGORIES = {
  rius: {
    id: 'rius',
    nom: 'Rius',
    emoji: '🌊',
    color: '#0284c7',
    colorSoft: '#e0f2fe',
    desc: 'L’aigua que baixa de les muntanyes fins al mar.',
  },
  relleu: {
    id: 'relleu',
    nom: 'Relleu',
    emoji: '⛰️',
    color: '#c2410c',
    colorSoft: '#ffedd5',
    desc: 'Muntanyes, serres i cims de la nostra terra.',
  },
  ciutats: {
    id: 'ciutats',
    nom: 'Ciutats',
    emoji: '🏙️',
    color: '#7c3aed',
    colorSoft: '#ede9fe',
    desc: 'Les tres capitals de la Comunitat Valenciana.',
  },
  costa: {
    id: 'costa',
    nom: 'Costa',
    emoji: '🏝️',
    color: '#0d9488',
    colorSoft: '#ccfbf1',
    desc: 'Caps, badies i illes del nostre litoral.',
  },
  embalses: {
    id: 'embalses',
    nom: 'Embassaments',
    emoji: '💧',
    color: '#0369a1',
    colorSoft: '#e0f2fe',
    desc: 'Pantans que guarden aigua per a tot l’any.',
  },
}

/**
 * tipus:
 *  - 'point'  → punt concret (cim, ciutat, cap)
 *  - 'label'  → zona / etiqueta allargada (serra, sistema, riu)
 */
export const ELEMENTS = [
  // ───────────────────────── RIELLS I RIUS ─────────────────────────
  {
    id: 'senia', nom: 'Riu de la Sénia', cat: 'rius', tipus: 'label', x: 85, y: 13,
    desc: 'Naix a la Serra de Gúdar i mor en la mar a la zona de la Sénia, al nord de Castelló.',
    dada: 'Tanca la frontera nord de la nostra terra.',
  },
  {
    id: 'millars', nom: 'Riu Millars', cat: 'rius', tipus: 'label', x: 66, y: 30,
    desc: 'També escrit Mijares. Recorre el nord de Castelló i desemboca prop d’Onda.',
    dada: 'El riu dels goblins… de la Plana!',
  },
  {
    id: 'palancia', nom: 'Riu Palancia', cat: 'rius', tipus: 'label', x: 63, y: 37,
    desc: 'Baixa per la Serra d’Espadán fins a Sagunt, on desemboca en la mar.',
    dada: 'Travessa l’antic ibers Sagunt.',
  },
  {
    id: 'turia', nom: 'Riu Túria', cat: 'rius', tipus: 'label', x: 55, y: 42,
    desc: 'Naix en la Serra de Javalambre i arriba a València, on forma el famós Jardí del Túria.',
    dada: 'El riu que travessa València.',
  },
  {
    id: 'xucquer', nom: 'Riu Xúquer', cat: 'rius', tipus: 'label', x: 51, y: 52,
    desc: 'El riu més llarg de la nostra terra. En castellà se’n diu Júcar.',
    dada: 'Té uns 220 km de llarg.',
  },
  {
    id: 'magro', nom: 'Riu Magro', cat: 'rius', tipus: 'label', x: 57.5, y: 51.5,
    desc: 'Afluït del Xúquer que naix en la Serra de Martés i passa per Requena i Alzira.',
    dada: 'S’unix al Xúquer.',
  },
  {
    id: 'cabriel', nom: 'Riu Cabriel', cat: 'rius', tipus: 'label', x: 37, y: 51,
    desc: 'Riu de l’interior que naix a Conca i forma part de la frontera oest.',
    dada: 'Un dels rius més pintorescos de l’interior.',
  },
  {
    id: 'serpis', nom: 'Riu Serpis', cat: 'rius', tipus: 'label', x: 63, y: 61,
    desc: 'Naix en la Serra de Gallinera i desemboca a Gandia.',
    dada: 'El riu de la Safor.',
  },
  {
    id: 'vinalopo', nom: 'Riu Vinalopó', cat: 'rius', tipus: 'label', x: 51, y: 78,
    desc: 'Travessa el interior d’Alacant per Elda, Villena i Elx.',
    dada: 'S’assequa sovint en estiu.',
  },
  {
    id: 'segura', nom: 'Riu Segura', cat: 'rius', tipus: 'label', x: 46, y: 87,
    desc: 'Naix en la Serra de Segura i mor en la mar a Guardamar, al sud.',
    dada: 'Tanca la frontera sud de la nostra terra.',
  },

  // ───────────────────────── RELLEU ─────────────────────────
  {
    id: 'tossal_rei', nom: 'Tossal del Rei', cat: 'relleu', tipus: 'point', x: 73, y: 9,
    altitud: '1.259 m', desc: 'El cim més alt de la franja nord, en la Serra de la Tinença.',
    dada: '1.259 m',
  },
  {
    id: 'mola_ares', nom: 'Mola d’Ares', cat: 'relleu', tipus: 'point', x: 69, y: 16,
    altitud: '1.321 m', desc: 'Cim de la Serra dels Ports, en la frontera amb Aragó.',
    dada: '1.321 m',
  },
  {
    id: 'penyagolosa', nom: 'Penyagolosa', cat: 'relleu', tipus: 'point', x: 64, y: 23,
    altitud: '1.813 m', desc: 'El cim més alt de la província de Castelló. Un volcà extint!',
    dada: '1.813 m',
  },
  {
    id: 'rapita', nom: 'Ràpita', cat: 'relleu', tipus: 'point', x: 57, y: 29.5,
    altitud: '1.106 m', desc: 'Cim de la Serra d’Espadán, ple de pins i roures.',
    dada: '1.106 m',
  },
  {
    id: 'aitana', nom: 'Aitana', cat: 'relleu', tipus: 'point', x: 64, y: 70,
    altitud: '1.557 m', desc: 'El sostre d’Alacant i de la Serra de Aitana.',
    dada: '1.557 m',
  },
  {
    id: 'sistema_iberico', nom: 'Sistema Ibèric', cat: 'relleu', tipus: 'label', x: 37, y: 24,
    desc: 'Gran sistema muntanyós que forma la frontera oest de Castelló i València.',
    dada: 'Frontera amb Aragó',
  },
  {
    id: 'subbetica', nom: 'Cordillera Subbètica', cat: 'relleu', tipus: 'label', x: 40, y: 72,
    desc: 'Serra calcària que baixa des de l’interior d’Alacant cap al sud.',
    dada: 'Rellame del Sud',
  },
  {
    id: 'espadan', nom: 'Serra d’Espadán', cat: 'relleu', tipus: 'label', x: 63, y: 33,
    desc: 'Serra de la província de Castelló, amb el cim de la Ràpita.',
    dada: 'Pins i roures',
  },
  {
    id: 'calderona', nom: 'Serra Calderona', cat: 'relleu', tipus: 'label', x: 57, y: 37,
    desc: 'Massís que protegeix València per la banda del nord.',
    dada: 'El pulmó de València',
  },
  {
    id: 'chiva', nom: 'Serra de Chiva', cat: 'relleu', tipus: 'label', x: 45, y: 47,
    desc: 'Serra a l’oest de València, entre Xiva i Buñol.',
    dada: 'Terres de Cid',
  },
  {
    id: 'marters', nom: 'Serra de Martés', cat: 'relleu', tipus: 'label', x: 43, y: 51,
    desc: 'Serra de l’interior, a la conca del Xúquer.',
    dada: 'Interior de València',
  },
  {
    id: 'enguera', nom: 'Serra d’Enguera', cat: 'relleu', tipus: 'label', x: 44, y: 61,
    desc: 'Serra entre la Plana i la Ribera, prop d’Enguera.',
    dada: 'Entre dues terres',
  },
  {
    id: 'mariola', nom: 'Serra de Mariola', cat: 'relleu', tipus: 'label', x: 51, y: 68,
    desc: 'Serra famosa per les seues plantes aromàtiques i l’herbolaris.',
    dada: 'Plantes medicinals',
  },
  {
    id: 'grana', nom: 'Serra de la Grana', cat: 'relleu', tipus: 'label', x: 50, y: 72,
    desc: 'Serra del nord d’Alacant, prop de la Vall d’Albaida.',
    dada: 'Nord d’Alacant',
  },
  {
    id: 'safor', nom: 'Serra de la Safor', cat: 'relleu', tipus: 'label', x: 63, y: 65,
    desc: 'Serra que mira a la mar, amb el riu Serpis al seu costat.',
    dada: 'Mira al Mediterrani',
  },
  {
    id: 'crevillente', nom: 'Serra de Crevillent', cat: 'relleu', tipus: 'label', x: 43, y: 79,
    desc: 'Serra de l’interior d’Alacant, coneguda pels seus mosaics.',
    dada: 'Mosaics de Crevillent',
  },
  {
    id: 'utiel', nom: 'Serra d’Utiel', cat: 'relleu', tipus: 'label', x: 43, y: 43,
    desc: 'Serra de l’oest de València, terra de vi de Requena.',
    dada: 'Terra de vi',
  },
  {
    id: 'javalambre', nom: 'Serra de Javalambre', cat: 'relleu', tipus: 'label', x: 46, y: 27,
    desc: 'Alta muntanya del nord-oest, on naix el riu Túria.',
    dada: 'On naix el Túria',
  },

  // ───────────────────────── CIUTATS ─────────────────────────
  {
    id: 'castello', nom: 'Castelló de la Plana', cat: 'ciutats', tipus: 'point', x: 71.5, y: 31,
    desc: 'Capital de la província de Castelló. Té una plaça enorme: la plaça de l’Ajuntament.',
    dada: 'Capital de Castelló',
  },
  {
    id: 'valencia', nom: 'València', cat: 'ciutats', tipus: 'point', x: 58, y: 47,
    desc: 'Capital de la Comunitat Valenciana i de la província. Ciutat de ciència i festes!',
    dada: 'Capital autonòmica',
  },
  {
    id: 'alacant', nom: 'Alacant', cat: 'ciutats', tipus: 'point', x: 57.5, y: 79.5,
    desc: 'Capital de la província d’Alacant, amb el castell de Santa Bàrbara damunt del turó.',
    dada: 'Capital d’Alacant',
  },

  // ───────────────────────── COSTA ─────────────────────────
  {
    id: 'capicorb', nom: 'Capicorb', cat: 'costa', tipus: 'point', x: 79, y: 27,
    desc: 'Cap de la costa de Castelló, prop d’Alcossebre.',
    dada: 'Castelló',
  },
  {
    id: 'columbretes', nom: 'Illes Columbretes', cat: 'costa', tipus: 'point', x: 86, y: 38,
    desc: 'Arxipèlag volcànic davant de la costa de Castelló. Reserva natural.',
    dada: 'Volcans en la mar',
  },
  {
    id: 'san_antonio', nom: 'Cap de Sant Antoni', cat: 'costa', tipus: 'point', x: 77, y: 66.5,
    desc: 'Península que tanca la badia de Dénia.',
    dada: 'Dénia',
  },
  {
    id: 'nau', nom: 'Cap de la Nau', cat: 'costa', tipus: 'point', x: 76, y: 68.5,
    desc: 'El punt més oriental de la Comunitat Valenciana.',
    dada: 'Punt més a l’est',
  },
  {
    id: 'escaleta', nom: 'Punta de l’Escaleta', cat: 'costa', tipus: 'point', x: 70, y: 74.5,
    desc: 'Cap de la costa d’Alacant, entre Altea i el Campello.',
    dada: 'Alacant',
  },
  {
    id: 'santa_pola', nom: 'Cap de Santa Pola', cat: 'costa', tipus: 'point', x: 62, y: 85.5,
    desc: 'Cap del sud d’Alacant, davant de les llacunes de Santa Pola.',
    dada: 'Llacunes salades',
  },
  {
    id: 'badia', nom: 'Badia de València', cat: 'costa', tipus: 'label', x: 73, y: 47,
    desc: 'Gran badia entre el cap de Sant Antoni i el de la Nau.',
    dada: 'El golf de València',
  },
  {
    id: 'albufera', nom: 'L’Albufera', cat: 'costa', tipus: 'point', x: 60, y: 48.5,
    desc: 'Llacune salada famosa pels arròs i les barquetes de vela llatina.',
    dada: 'Terra d’arròs',
  },

  // ───────────────────────── EMBASSAMENTS ─────────────────────────
  {
    id: 'contreras', nom: 'Embassament de Contreras', cat: 'embalses', tipus: 'label', x: 35, y: 43.5,
    desc: 'Gran pantà de l’interior, al riu Cabriel.',
    dada: 'Riu Cabriel',
  },
  {
    id: 'maria_cristina', nom: 'Embassament de Maria Cristina', cat: 'embalses', tipus: 'label', x: 38, y: 35.5,
    desc: 'Pantà del riu Guadalaviar, prop de la frontera amb Aragó.',
    dada: 'Riu Guadalaviar',
  },
  {
    id: 'tous', nom: 'Embassament de Tous', cat: 'embalses', tipus: 'point', x: 51, y: 57.5,
    desc: 'El pantà més gran de la província de València, al Xúquer.',
    dada: 'Riu Xúquer',
  },
  {
    id: 'pedrera', nom: 'Embassament de la Pedrera', cat: 'embalses', tipus: 'label', x: 42, y: 90,
    desc: 'Pantà del sud, al riu Segura.',
    dada: 'Riu Segura',
  },
]

// Files per categoria (ordenades) per a modes de joc
export const byCat = (cat) => ELEMENTS.filter((e) => e.cat === cat)

export const CATA = Object.keys(CATEGORIES)

// Dades curioses per a la pantalla d’exploració
export const DADES = [
  { emoji: '⛰️', t: 'El cim més alt', v: 'Penyagolosa, 1.813 m', x: 64, y: 23 },
  { emoji: '🌊', t: 'El riu més llarg', v: 'El Xúquer, ~220 km', x: 51, y: 52 },
  { emoji: '🏝️', t: 'Punt més a l’est', v: 'Cap de la Nau', x: 76, y: 68.5 },
  { emoji: '🏙️', t: 'Capital', v: 'València', x: 58, y: 47 },
  { emoji: '💧', t: 'El llac més famós', v: 'L’Albufera', x: 60, y: 48.5 },
]
