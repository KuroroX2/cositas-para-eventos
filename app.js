// ==========================================================================
// COSITAS PARA EVENTOS — EDITORIAL CATALOG, MOOD SWITCHER & CART
// ==========================================================================

const MOODS = {
  matrimonio: {
    label: 'Matrimonio Botánico',
    bg: 'linear-gradient(135deg, #eaf3f0, #f5efe6)',
    accent: '#2f6f5e',
    swatches: ['#2f6f5e', '#d6c7b2', '#18181b', '#faf9f6'],
    tag: 'Colección Boda',
    title: 'Evelyn & Yimmy',
    sub: '21 de Noviembre · Pirque',
    chips: ['Invitación Web RSVP', 'Raspa y Gana', 'Números de Mesa']
  },
  cumpleanos: {
    label: 'Cumpleaños Vibrante',
    bg: 'linear-gradient(135deg, #fdf0eb, #fce7f3)',
    accent: '#d95d39',
    swatches: ['#d95d39', '#e11d48', '#f59e0b', '#18181b'],
    tag: 'Colección Fiesta',
    title: '¡Celebramos tus 30!',
    sub: 'Música · Trivia · Cartas IA',
    chips: ['Invitación Web', 'Cartas TCG IA', 'Kit Banderines']
  },
  bautizo: {
    label: 'Bautizo & Baby Pastel',
    bg: 'linear-gradient(135deg, #ecf6fc, #f5f3ff)',
    accent: '#0284c7',
    swatches: ['#0284c7', '#a78bfa', '#f9a8d4', '#faf9f6'],
    tag: 'Colección Dulce',
    title: 'Bautizo de Lucas',
    sub: 'Tonos suaves · Recuerdos · Huellas',
    chips: ['Estampitas', 'Árbol de Huellas', 'Juegos de Mesa']
  },
  graduacion: {
    label: 'Graduación & Gala',
    bg: 'linear-gradient(135deg, #f3effd, #ede9fe)',
    accent: '#7c3aed',
    swatches: ['#7c3aed', '#b78a41', '#18181b', '#faf9f6'],
    tag: 'Colección Gala',
    title: 'Generación 2026',
    sub: 'Pases VIP · Mesas · Photo Quest',
    chips: ['Pases VIP', 'Seating Chart', 'Muro QR en Vivo']
  }
};

const CATALOG = [
  // --- INVITACIONES WEB ---
  {
    id: 'web-matrimonio',
    title: 'Invitación Web Matrimonio',
    category: 'web',
    categoryLabel: 'Invitación Web · Matrimonio',
    tags: ['web', 'matrimonio'],
    price: 45000,
    unit: 'Página web completa',
    mockup: { kicker: 'Invitación Digital', title: 'Nuestra Boda', sub: 'RSVP · Mapas · Galería', bg: 'bg-sage', line: 'line-sage' },
    desc: 'Invitación web interactiva con confirmación RSVP en vivo, restricciones alimentarias, mesa de regalos y galería.',
    features: ['Confirmación RSVP en tiempo real', 'Integración Google Maps & Waze', 'Cuenta regresiva y música de fondo', 'Lista de regalos o datos bancarios']
  },
  {
    id: 'web-cumpleanos',
    title: 'Invitación Web Cumpleaños',
    category: 'web',
    categoryLabel: 'Invitación Web · Cumpleaños',
    tags: ['web', 'cumpleanos'],
    price: 35000,
    unit: 'Página web completa',
    mockup: { kicker: 'Invitación Digital', title: 'Happy Birthday', sub: 'Temática · RSVP · Waze', bg: 'bg-coral', line: 'line-coral' },
    desc: 'Invitación digital alegre y adaptable a cualquier edad o temática, con confirmación rápida y mapa.',
    features: ['Diseño temático personalizado', 'Confirmación de asistencia en línea', 'Sugerencias de regalo y dress code']
  },
  {
    id: 'web-bautizo',
    title: 'Invitación Web Bautizo / Baby',
    category: 'web',
    categoryLabel: 'Invitación Web · Bautizo',
    tags: ['web', 'bautizo'],
    price: 35000,
    unit: 'Página web completa',
    mockup: { kicker: 'Invitación Digital', title: 'Bautizo & Baby', sub: 'Padrinos · Ceremonia · RSVP', bg: 'bg-sky', line: 'line-sky' },
    desc: 'Página web en tonos pastel para bautizos o baby showers con detalles de ceremonia y lista de deseos.',
    features: ['Sección de padrinos y ceremonia', 'Confirmación RSVP con acompañantes', 'Lista de deseos / regalos']
  },
  {
    id: 'web-caza-fotos',
    title: 'Web Caza de Fotos + Álbum QR',
    category: 'web',
    categoryLabel: 'Invitación Web · Dinámica',
    tags: ['web', 'matrimonio', 'cumpleanos', 'graduacion'],
    price: 35000,
    unit: 'Servicio por evento',
    mockup: { kicker: 'Dinámica en Vivo', title: 'Photo Quest QR', sub: 'Misiones · Likes · Álbum', bg: 'bg-plum', line: 'line-plum' },
    desc: 'Muro de fotos interactivo con misiones para los invitados durante la fiesta y ranking en vivo.',
    features: ['Código QR único para mesas', 'Desafíos fotográficos personalizados', 'Descarga del álbum completo']
  },

  // --- PRODUCTOS REALES DE CARPETA PRODUCTOS ---
  {
    id: 'invitacion-fisica',
    title: 'Invitación Física Personalizada',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Papelería',
    tags: ['matrimonio'],
    price: 1800,
    unit: 'Por unidad (mín. 20)',
    image: 'assets/productos/invitacion-1.png',
    desc: 'Tarjeta de invitación impresa en papel texturado de alto gramaje, ilustración a medida y código de pase.',
    features: ['Papel premium 300g', 'Personalizada con nombres y código de pase', 'Adaptable a botánico, pixel art o editorial']
  },
  {
    id: 'sobre-itinerario',
    title: 'Sobre + Itinerario de Boda',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Papelería',
    tags: ['matrimonio'],
    price: 2200,
    unit: 'Por unidad (mín. 20)',
    image: 'assets/productos/sobre-itinerario.jpeg',
    desc: 'Sobre con tarjeta de itinerario ilustrada paso a paso para que tus invitados no se pierdan ningún momento.',
    features: ['Sobre calado o clásico incluido', 'Íconos personalizados de horarios', 'Ideal para ceremonias y recepción']
  },
  {
    id: 'desafio-fotos-tarjeta',
    title: 'Tarjetas Desafío de Fotos',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Juegos',
    tags: ['matrimonio', 'cumpleanos', 'graduacion'],
    price: 18000,
    unit: 'Pack 30 tarjetas',
    image: 'assets/productos/desafio-fotos-frente.png',
    desc: 'Tarjetas doble cara con retos fotográficos divertidos para repartir en cada mesa durante la celebración.',
    features: ['Impresión frente y reverso', 'Retos personalizables por evento', 'Fomenta la participación de todos']
  },
  {
    id: 'captura-amor-qr',
    title: 'Cartel Captura el Amor (QR + Retos)',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Dinámicas',
    tags: ['matrimonio'],
    price: 14000,
    unit: 'Set de 2 láminas',
    image: 'assets/productos/captura-amor.png',
    desc: 'Láminas con código QR para subir fotos y lista de 12 desafíos fotográficos con premio al más votado.',
    features: ['Incluye QR funcional de tu álbum', '12 desafíos editables', 'Formato ideal para portarretratos']
  },
  {
    id: 'numeros-mesa',
    title: 'Números de Mesa Botánicos',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Señalética',
    tags: ['matrimonio', 'graduacion'],
    price: 16000,
    unit: 'Set de 10 mesas',
    image: 'assets/productos/mesa-1.png',
    desc: 'Tarjetas numeradas para identificar cada mesa con tipografía elegante y detalles en acuarela verde.',
    features: ['Numeración del 1 en adelante', 'Cartulina rígida 300g', 'Personalizable con nombres']
  },
  {
    id: 'busca-tu-mesa',
    title: 'Plano Busca tu Mesa (Seating Chart)',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Señalética',
    tags: ['matrimonio', 'graduacion'],
    price: 22000,
    unit: 'Lámina gran formato',
    image: 'assets/productos/busca-tu-mesa.jpeg',
    desc: 'Organizador visual de mesas para recibir a tus invitados en la entrada del salón con claridad y estilo.',
    features: ['Listado ordenado por mesa o apellido', 'Diseño a juego con los números de mesa', 'Listo para enmarcar o caballete']
  },
  {
    id: 'quien-tiene-novio',
    title: 'Raspa y Gana: ¿Quién tiene al novio/a?',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Juegos',
    tags: ['matrimonio'],
    price: 24000,
    unit: 'Pack 40 tarjetas',
    image: 'assets/productos/quien-tiene-novio.png',
    desc: 'Divertido juego raspa y gana con versión novio y novia para sorprender a los invitados en la fiesta.',
    features: ['Incluye stickers raspables colocados', 'Versión novio y novia', 'Premio sorpresa customizable']
  },
  {
    id: 'encuentra-invitado',
    title: 'Bingo: Encuentra al Invitado',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Juegos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 15000,
    unit: 'Pack 40 tarjetas',
    image: 'assets/productos/encuentra-invitado.jpg',
    desc: 'Dinámica rompehielos donde los invitados deben conversar entre sí para completar el tablero.',
    features: ['Consignas personalizables', 'Ideal para cóctel o sobremesa', 'Diseño limpio y fácil de leer']
  },
  {
    id: 'conos-petalos',
    title: 'Conos para Pétalos o Arroz',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Papelería',
    tags: ['matrimonio', 'bautizo'],
    price: 18000,
    unit: 'Pack 30 conos',
    image: 'assets/productos/cono-petalos.jpeg',
    desc: 'Conos armados y personalizados con nombres y fecha para la salida de la ceremonia.',
    features: ['Papel texturado resistente', 'Listos para rellenar', 'Personalización con iniciales']
  },
  {
    id: 'etiqueta-pantuflas',
    title: 'Etiquetas para Pantuflas de Baile',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Papelería',
    tags: ['matrimonio', 'cumpleanos'],
    price: 12000,
    unit: 'Pack 40 etiquetas',
    image: 'assets/productos/etiqueta-pantuflas.png',
    desc: 'Tags o fajas personalizadas para entregar pantuflas cómodas en la pista de baile.',
    features: ['Frases divertidas a elección', 'Troqueladas o en cinta', 'Colores combinables con tu evento']
  },
  {
    id: 'kit-resaca',
    title: 'Kit Anti-Resaca Personalizado',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Recuerdos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 25000,
    unit: 'Pack 25 sobres/etiquetas',
    image: 'assets/productos/kit-resaca.jpeg',
    desc: 'Sobres kraft con sello de lacre e ilustración para armar el kit de recuperación post-fiesta.',
    features: ['Diseño personalizado con nombres', 'Tamaño ideal para analgésicos y dulces', 'Acabado prolijo y divertido']
  },
  {
    id: 'sopla-burbujas',
    title: 'Tarjetas Sopla Burbujas',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Recuerdos',
    tags: ['matrimonio', 'bautizo'],
    price: 28000,
    unit: 'Pack 40 unidades',
    image: 'assets/productos/sopla-burbujas.jpeg',
    desc: 'Tarjetas de agradecimiento con espacio para burbujero, perfectas para la salida de los novios.',
    features: ['Incluye diseño personalizado', 'Ideal para fotos mágicas al aire libre', 'Adaptable a bautizos y cumpleaños']
  },
  {
    id: 'deja-tu-huella',
    title: 'Cuadro ¡Deja tu Huella!',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Recuerdos',
    tags: ['matrimonio', 'bautizo'],
    price: 16000,
    unit: 'Lámina + cartel guía',
    image: 'assets/productos/deja-tu-huella.png',
    desc: 'Árbol de huellas con instrucciones para que cada invitado deje su marca y recuerdo imborrable.',
    features: ['Papel artístico de alto gramaje', 'Cartel de instrucciones incluido', 'Adaptable a bautizos y baby shower']
  },
  {
    id: 'abraza-arbol',
    title: 'Cartel ¡Abraza este Árbol!',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Señalética',
    tags: ['matrimonio'],
    price: 9500,
    unit: 'Lámina A4 / A3',
    image: 'assets/productos/abraza-arbol.png',
    desc: 'Cartel botánico con humor para decorar jardines o zonas de descanso al aire libre.',
    features: ['Impresión en papel rígido', 'Colores vibrantes y nítidos', 'Ideal para bodas campestres']
  },
  {
    id: 'rincon-fumador',
    title: 'Cartel Rincón del Fumador',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Señalética',
    tags: ['matrimonio', 'graduacion'],
    price: 8500,
    unit: 'Lámina A4',
    image: 'assets/productos/rincon-fumador.png',
    desc: 'Señalética amable y estética para delimitar la zona de fumadores manteniendo la armonía visual.',
    features: ['Tipografía elegante', 'Personalizable con nombres y fecha', 'Listo para marco o atril']
  },
  {
    id: 'fotos-recuerdo',
    title: 'Cartel Fotos del Recuerdo',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Señalética',
    tags: ['matrimonio', 'cumpleanos', 'bautizo'],
    price: 9500,
    unit: 'Lámina A4',
    image: 'assets/productos/fotos-recuerdo.png',
    desc: 'Guía visual para tu estación de cámara instantánea y libro de dedicatorias.',
    features: ['Pasos claros para invitados', 'Estilo botánico minimalista', 'Compatible con Polaroid / Instax']
  },
  {
    id: 'carta-bar',
    title: 'Carta de Tragos (Bar Love)',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Señalética',
    tags: ['matrimonio', 'cumpleanos', 'graduacion'],
    price: 11000,
    unit: 'Lámina para barra',
    image: 'assets/productos/carta-bar.png',
    desc: 'Menú de cócteles y tragos personalizado para lucir en la barra libre de tu evento.',
    features: ['Lista de tragos 100% editable', 'Diseño limpio fácil de leer de noche', 'Personalizable con tu temática']
  },
  {
    id: 'vales-shot',
    title: 'Vales por un Shot',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Juegos',
    tags: ['matrimonio', 'cumpleanos', 'graduacion'],
    price: 12000,
    unit: 'Pack 40 cupones',
    image: 'assets/productos/vales-shot.png',
    desc: 'Cupones canjeables en barra para premiar a los ganadores de juegos o animar la pista.',
    features: ['Cortados y listos para repartir', 'Fecha y nombres personalizados', 'Papel grueso resistente']
  },
  {
    id: 'desafios-cocteles',
    title: 'Desafíos de Cócteles & Fiesta',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Juegos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 15000,
    unit: 'Kit tarjetas + ruta',
    image: 'assets/productos/desafios-cocteles.png',
    desc: 'Tarjetas de retos de baile, canto y shots + tarjeta de ruta de cócteles para timbrar en barra.',
    features: ['Retos divertidos para la fiesta', 'Incluye tarjeta Ruta de Cócteles', 'Ideal para activar la pista']
  },
  {
    id: 'desafios-memes',
    title: 'Desafíos Wisin & Yandel / Memes',
    category: 'matrimonio',
    categoryLabel: 'Matrimonio · Juegos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 14000,
    unit: 'Pack 20 tarjetas',
    image: 'assets/productos/desafios-memes.png',
    desc: 'Tarjetas temáticas de pose y retos virales estilo Wisin & Yandel y memes para fotos épicas.',
    features: ['Humor actual y cercano', 'Perfecto para photobooth o mesas', 'Impresión full color']
  },

  // --- EJEMPLOS ADAPTABLES PARA OTROS EVENTOS ---
  {
    id: 'cumple-kit-fiesta',
    title: 'Kit Cumpleaños Completo',
    category: 'cumpleanos',
    categoryLabel: 'Cumpleaños · Papelería',
    tags: ['cumpleanos'],
    price: 26000,
    unit: 'Kit personalizado',
    mockup: { kicker: 'Ejemplo Cumpleaños', title: 'Banderín + Topper', sub: '24 Etiquetas · Temático', bg: 'bg-coral', line: 'line-coral' },
    desc: 'Ejemplo de papelería para cumpleaños: banderín con nombre, cake topper, etiquetas para dulces y botellitas.',
    features: ['Temática a elección (infantil o adulto)', 'Banderín + Topper de torta', '24 etiquetas adhesivas personalizadas']
  },
  {
    id: 'cumple-cartas-ia',
    title: 'Cartas Coleccionables con IA',
    category: 'cumpleanos',
    categoryLabel: 'Cumpleaños · Recuerdos',
    tags: ['cumpleanos', 'matrimonio'],
    price: 38000,
    unit: 'Pack 20 sobres',
    mockup: { kicker: 'Edición Limitada', title: 'Cartas Foil IA', sub: 'Sobre Sellado · Colección', bg: 'bg-coral', line: 'line-coral' },
    desc: 'Sobres coleccionables estilo TCG con el festejado o invitados transformados en ilustración épica con IA.',
    features: ['Ilustración personalizada con IA', 'Habilidades y estadísticas graciosas', 'Sobres sellados listos para regalar']
  },
  {
    id: 'bautizo-estampitas',
    title: 'Estampitas & Recuerdos de Bautizo',
    category: 'bautizo',
    categoryLabel: 'Bautizo · Papelería',
    tags: ['bautizo'],
    price: 22000,
    unit: 'Pack 30 unidades',
    mockup: { kicker: 'Ejemplo Bautizo', title: 'Recuerdo Especial', sub: 'Papel Texturado · Pastel', bg: 'bg-sky', line: 'line-sky' },
    desc: 'Ejemplo de papelería para bautizo en tonos celeste, rosa o beige: tarjetas recordatorias con nombre y fecha.',
    features: ['Papel texturado premium', 'Diseño dulce y minimalista', 'Incluye tags para bolsitas']
  },
  {
    id: 'baby-juegos',
    title: 'Juegos de Mesa Baby Shower',
    category: 'bautizo',
    categoryLabel: 'Baby Shower · Juegos',
    tags: ['bautizo'],
    price: 18000,
    unit: 'Kit 30 invitados',
    mockup: { kicker: 'Ejemplo Baby Shower', title: 'Bingo & Deseos', sub: '3 Dinámicas Impresas', bg: 'bg-sky', line: 'line-sky' },
    desc: 'Pack de juegos impresos para baby shower: Bingo del bebé, "¿Quién conoce mejor a mamá?" y tarjetas de deseos.',
    features: ['3 dinámicas distintas incluidas', 'Colores neutros, rosa o celeste', 'Listo para repartir en mesa']
  },
  {
    id: 'graduacion-pases-gala',
    title: 'Pack Gala & Graduación VIP',
    category: 'graduacion',
    categoryLabel: 'Graduación · Papelería',
    tags: ['graduacion'],
    price: 28000,
    unit: 'Pack 30 personas',
    mockup: { kicker: 'Ejemplo Gala', title: 'Pase VIP 2026', sub: 'Menú · Números de Mesa', bg: 'bg-plum', line: 'line-plum' },
    desc: 'Ejemplo elegante para graduaciones o fiestas de gala: pases VIP con código, números de mesa y menú impreso.',
    features: ['Estética sobria en negro, dorado o lila', 'Pases personalizados con nombre', 'Números de mesa a juego']
  }
];

const CATEGORY_LABELS = {
  matrimonio: 'Matrimonio',
  cumpleanos: 'Cumpleaños',
  bautizo: 'Bautizo / Baby',
  graduacion: 'Graduación',
  web: 'Invitación Web'
};

let currentFilter = 'all';
let currentSearch = '';
let currentMood = 'matrimonio';
let cart = loadCart();

document.addEventListener('DOMContentLoaded', () => {
  renderMood('matrimonio');
  renderCatalog();
  renderCart();
  bindEvents();
});

function loadCart() {
  try {
    const saved = localStorage.getItem('cositas_cart_v1');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem('cositas_cart_v1', JSON.stringify(cart));
  } catch {
    // ignore storage errors
  }
}

function formatCLP(amount) {
  return `$${amount.toLocaleString('es-CL')} CLP`;
}

// --------------------------------------------------------------------------
// 1. Interactive Mood Switcher
// --------------------------------------------------------------------------
function renderMood(moodKey) {
  currentMood = moodKey;
  const data = MOODS[moodKey];
  if (!data) return;

  const paletteEl = document.getElementById('moodPalette');
  const stageEl = document.getElementById('moodStage');

  if (paletteEl) {
    paletteEl.innerHTML =
      data.swatches.map(hex => `<span class="swatch" style="background:${hex}"></span>`).join('') +
      `<span class="palette-label">Paleta sugerida: ${data.label}</span>`;
  }

  if (stageEl) {
    stageEl.style.background = data.bg;
    stageEl.innerHTML = `
      <div class="stage-card">
        <span class="stage-tag" style="color:${data.accent}">${data.tag}</span>
        <h3 class="stage-title">${data.title}</h3>
        <p class="stage-sub">${data.sub}</p>
        <div class="stage-chips">
          ${data.chips.map(c => `<span class="stage-chip">${c}</span>`).join('')}
        </div>
      </div>
    `;
  }
}

// --------------------------------------------------------------------------
// 2. Render Catalog
// --------------------------------------------------------------------------
function renderMiniMockup(mockup) {
  return `
    <div class="mini-stationery ${mockup.bg}">
      <div class="mini-sheet">
        <span class="mini-sheet-kicker">${mockup.kicker}</span>
        <div class="mini-sheet-title">${mockup.title}</div>
        <div class="mini-sheet-line ${mockup.line}"></div>
        <div class="mini-sheet-sub">${mockup.sub}</div>
      </div>
    </div>
  `;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const empty = document.getElementById('emptyState');
  if (!grid) return;

  const query = currentSearch.trim().toLowerCase();
  const filtered = CATALOG.filter(item => {
    const matchesCat = currentFilter === 'all' || item.tags.includes(currentFilter);
    const matchesSearch =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query) ||
      item.categoryLabel.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map(item => {
      const catLabel = CATEGORY_LABELS[item.category] || 'Evento';
      const thumbHtml = item.image
        ? `<img src="${item.image}" alt="${item.title}" loading="lazy">`
        : renderMiniMockup(item.mockup);

      return `
        <article class="product-card" data-id="${item.id}">
          <div class="product-thumb" data-quick-view="${item.id}" role="button" tabindex="0" aria-label="Ver detalles de ${item.title}">
            ${thumbHtml}
            <span class="cat-badge">${catLabel}</span>
          </div>
          <div class="product-body">
            <h3 class="product-title">${item.title}</h3>
            <p class="product-desc">${item.desc}</p>
            <div class="product-footer">
              <div class="product-price">
                <span>${item.unit}</span>
                <strong>${formatCLP(item.price)}</strong>
              </div>
              <div class="product-actions">
                <button type="button" class="btn btn-sm btn-outline" data-quick-view="${item.id}">Ver</button>
                <button type="button" class="btn btn-sm btn-dark" data-add-cart="${item.id}">+ Agregar</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

// --------------------------------------------------------------------------
// 3. Cart Operations
// --------------------------------------------------------------------------
function addToCart(productId) {
  const item = CATALOG.find(p => p.id === productId);
  if (!item) return;

  const existing = cart.find(c => c.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }

  saveCart();
  renderCart();
  showToast(`✓ "${item.title}" agregado al carrito`);
}

function updateQty(productId, delta) {
  const entry = cart.find(c => c.id === productId);
  if (!entry) return;
  entry.qty += delta;
  if (entry.qty <= 0) {
    cart = cart.filter(c => c.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId) {
  cart = cart.filter(c => c.id !== productId);
  saveCart();
  renderCart();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
}

function renderCart() {
  const badge = document.getElementById('cartBadge');
  const subtitle = document.getElementById('cartSubtitle');
  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartTotal');
  const footer = document.getElementById('cartFooter');

  const totalItems = cart.reduce((sum, entry) => sum + entry.qty, 0);
  if (badge) badge.textContent = totalItems;
  if (subtitle) {
    subtitle.textContent =
      totalItems === 1 ? '1 producto seleccionado' : `${totalItems} productos seleccionados`;
  }

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="cart-empty">
        <p>Tu selección está vacía.</p>
        <p>Explora el catálogo y agrega invitaciones web, juegos o papelería para tu evento.</p>
      </div>
    `;
    if (footer) footer.style.display = 'none';
    if (totalEl) totalEl.textContent = '$0 CLP';
    return;
  }

  if (footer) footer.style.display = 'block';

  let totalAmount = 0;
  container.innerHTML = cart
    .map(entry => {
      const product = CATALOG.find(p => p.id === entry.id);
      if (!product) return '';
      const subtotal = product.price * entry.qty;
      totalAmount += subtotal;

      const mediaHtml = product.image
        ? `<img src="${product.image}" alt="${product.title}" class="cart-item-img">`
        : `<div class="cart-item-illus ${product.mockup.bg}">${product.title.charAt(0)}</div>`;

      return `
        <div class="cart-item">
          ${mediaHtml}
          <div>
            <div class="cart-item-title">${product.title}</div>
            <div class="cart-item-price">${formatCLP(product.price)} c/u · <strong>${formatCLP(subtotal)}</strong></div>
          </div>
          <div class="cart-qty">
            <button type="button" class="qty-btn" data-qty-dec="${product.id}" aria-label="Disminuir cantidad">−</button>
            <span>${entry.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${product.id}" aria-label="Aumentar cantidad">+</button>
            <button type="button" class="remove-btn" data-remove-cart="${product.id}" aria-label="Eliminar producto">✕</button>
          </div>
        </div>
      `;
    })
    .join('');

  if (totalEl) totalEl.textContent = formatCLP(totalAmount);
}

// --------------------------------------------------------------------------
// 4. Quick View Modal (<dialog>)
// --------------------------------------------------------------------------
function openQuickView(productId) {
  const modal = document.getElementById('productModal');
  const product = CATALOG.find(p => p.id === productId);
  if (!modal || !product) return;

  const mediaEl = document.getElementById('modalMedia');
  mediaEl.innerHTML = product.image
    ? `<img src="${product.image}" alt="${product.title}">`
    : renderMiniMockup(product.mockup);

  document.getElementById('modalCategory').textContent = product.categoryLabel;
  document.getElementById('modalTitle').textContent = product.title;
  document.getElementById('modalDesc').textContent = product.desc;
  document.getElementById('modalUnit').textContent = product.unit;
  document.getElementById('modalPrice').textContent = formatCLP(product.price);

  const featuresList = document.getElementById('modalFeatures');
  featuresList.innerHTML = product.features.map(f => `<li>✓ ${f}</li>`).join('');

  const addBtn = document.getElementById('modalAddBtn');
  addBtn.onclick = () => {
    addToCart(product.id);
    modal.close();
  };

  modal.showModal();
}

// --------------------------------------------------------------------------
// 5. Events & WhatsApp Checkout
// --------------------------------------------------------------------------
function bindEvents() {
  // Interactive Scratch Card in Hero
  const scratchCard = document.getElementById('heroScratchCard');
  const scratchOverlay = document.getElementById('heroScratchOverlay');
  if (scratchCard && scratchOverlay) {
    const toggleScratch = () => scratchOverlay.classList.toggle('revealed');
    scratchCard.addEventListener('click', toggleScratch);
    scratchCard.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleScratch();
      }
    });
  }

  // Mood Switcher tabs
  document.querySelectorAll('.mood-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.mood-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMood(tab.getAttribute('data-mood'));
    });
  });

  document.getElementById('moodFilterBtn')?.addEventListener('click', () => {
    setFilter(currentMood);
    document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Catalog filter pills
  document.querySelectorAll('#categoryFilters .filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.getAttribute('data-filter'));
    });
  });

  // Search input
  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      currentSearch = e.target.value;
      renderCatalog();
    });
  }

  // Reset filters
  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    currentSearch = '';
    if (searchInput) searchInput.value = '';
    setFilter('all');
  });

  // Direct add buttons on Web Invitations section
  document.querySelectorAll('.add-direct-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      addToCart(btn.getAttribute('data-id'));
    });
  });

  // Delegated clicks inside Catalog Grid
  document.getElementById('catalogGrid')?.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.getAttribute('data-add-cart'));
      return;
    }
    const viewTrigger = e.target.closest('[data-quick-view]');
    if (viewTrigger) {
      openQuickView(viewTrigger.getAttribute('data-quick-view'));
    }
  });

  document.getElementById('catalogGrid')?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const viewTrigger = e.target.closest('[data-quick-view]');
      if (viewTrigger) {
        e.preventDefault();
        openQuickView(viewTrigger.getAttribute('data-quick-view'));
      }
    }
  });

  // Quick View modal close & light dismiss
  const productModal = document.getElementById('productModal');
  document.getElementById('closeModalBtn')?.addEventListener('click', () => productModal?.close());
  productModal?.addEventListener('click', e => {
    if (e.target === productModal) productModal.close();
  });

  // Cart drawer open/close & light dismiss
  const cartDrawer = document.getElementById('cartDrawer');
  document.getElementById('openCartBtn')?.addEventListener('click', () => cartDrawer?.showModal());
  document.getElementById('closeCartBtn')?.addEventListener('click', () => cartDrawer?.close());
  cartDrawer?.addEventListener('click', e => {
    if (e.target === cartDrawer) cartDrawer.close();
  });

  // Delegated clicks inside Cart Drawer
  document.getElementById('cartItemsContainer')?.addEventListener('click', e => {
    const inc = e.target.closest('[data-qty-inc]');
    if (inc) return updateQty(inc.getAttribute('data-qty-inc'), 1);

    const dec = e.target.closest('[data-qty-dec]');
    if (dec) return updateQty(dec.getAttribute('data-qty-dec'), -1);

    const rem = e.target.closest('[data-remove-cart]');
    if (rem) return removeFromCart(rem.getAttribute('data-remove-cart'));
  });

  document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);

  // WhatsApp Checkout
  document.getElementById('checkoutWhatsappBtn')?.addEventListener('click', () => {
    if (cart.length === 0) return;

    const eventType = document.getElementById('cartEventType')?.value || 'Evento';
    const notes = document.getElementById('cartEventNotes')?.value.trim();

    let total = 0;
    const lines = cart.map(entry => {
      const p = CATALOG.find(item => item.id === entry.id);
      if (!p) return '';
      const sub = p.price * entry.qty;
      total += sub;
      return `• ${entry.qty}x ${p.title} (${formatCLP(sub)})`;
    });

    let msg = `¡Hola Cositas para Eventos! ✨ Quiero cotizar/pedir para mi *${eventType}*:%0A%0A${lines.join('%0A')}%0A%0A*Total estimado:* ${formatCLP(total)}`;
    if (notes) {
      msg += `%0A*Temática / Fecha:* ${encodeURIComponent(notes)}`;
    }
    msg += `%0A%0A¿Cómo coordinamos la personalización?`;

    window.open(`https://wa.me/56997874977?text=${msg}`, '_blank', 'noopener');
  });
}

function setFilter(filter) {
  currentFilter = filter;
  document.querySelectorAll('#categoryFilters .filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === filter);
  });
  renderCatalog();
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('cartToast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}
