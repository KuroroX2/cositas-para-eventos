// ==========================================================================
// COSITAS PARA EVENTOS — TIENDA & CARRITO (PÁGINA SEPARADA)
// ==========================================================================

const CATALOG = [
  // --- INVITACIONES WEB ---
  {
    id: 'web-matrimonio',
    title: 'Invitación Web Matrimonio',
    category: 'web',
    categoryLabel: '💻 Invitación Web',
    tags: ['web', 'matrimonio'],
    price: 45000,
    unit: 'Página web completa',
    illus: { icon: '💍', title: 'Invitación Web Boda', sub: 'RSVP · Mapas · Galería' },
    desc: 'Invitación web interactiva con confirmación RSVP en vivo, restricciones alimentarias, mesa de regalos y galería.',
    features: ['Confirmación RSVP en tiempo real', 'Integración Google Maps & Waze', 'Cuenta regresiva y música de fondo', 'Lista de regalos o datos bancarios']
  },
  {
    id: 'web-cumpleanos',
    title: 'Invitación Web Cumpleaños',
    category: 'web',
    categoryLabel: '💻 Invitación Web',
    tags: ['web', 'cumpleanos'],
    price: 35000,
    unit: 'Página web completa',
    illus: { icon: '🎂', title: 'Invitación Web Cumple', sub: 'Temática · RSVP · Waze' },
    desc: 'Invitación digital alegre y adaptable a cualquier edad o temática, con confirmación rápida y mapa.',
    features: ['Diseño temático personalizado', 'Confirmación de asistencia en línea', 'Sugerencias de regalo y dress code']
  },
  {
    id: 'web-bautizo',
    title: 'Invitación Web Bautizo / Baby',
    category: 'web',
    categoryLabel: '💻 Invitación Web',
    tags: ['web', 'bautizo'],
    price: 35000,
    unit: 'Página web completa',
    illus: { icon: '🕊️', title: 'Web Bautizo & Baby', sub: 'Tonos Pastel · RSVP' },
    desc: 'Página web en tonos pastel para bautizos o baby showers con detalles de ceremonia y lista de deseos.',
    features: ['Sección de padrinos y ceremonia', 'Confirmación RSVP con acompañantes', 'Lista de deseos / regalos']
  },
  {
    id: 'web-caza-fotos',
    title: 'Web Caza de Fotos + Álbum QR',
    category: 'web',
    categoryLabel: '💻 Dinámica en Vivo',
    tags: ['web', 'matrimonio', 'cumpleanos', 'graduacion'],
    price: 35000,
    unit: 'Servicio por evento',
    illus: { icon: '📸', title: 'Photo Quest QR', sub: 'Muro en Vivo · Ranking' },
    desc: 'Muro de fotos interactivo con misiones para los invitados durante la fiesta y ranking en vivo.',
    features: ['Código QR único para mesas', 'Desafíos fotográficos personalizados', 'Descarga del álbum completo']
  },

  // --- PRODUCTOS REALES DE CARPETA PRODUCTOS ---
  {
    id: 'invitacion-fisica',
    title: 'Invitación Física Personalizada',
    category: 'matrimonio',
    categoryLabel: '💍 Matrimonio',
    tags: ['matrimonio'],
    price: 1800,
    unit: 'Por unidad (mín. 20)',
    image: '/assets/productos/invitacion-1.png',
    desc: 'Tarjeta de invitación impresa en papel texturado de alto gramaje, ilustración a medida y código de pase.',
    features: ['Papel premium 300g', 'Personalizada con nombres y código de pase', 'Adaptable a otros estilos y eventos']
  },
  {
    id: 'sobre-itinerario',
    title: 'Sobre + Itinerario de Boda',
    category: 'matrimonio',
    categoryLabel: '💍 Matrimonio',
    tags: ['matrimonio'],
    price: 2200,
    unit: 'Por unidad (mín. 20)',
    image: '/assets/productos/sobre-itinerario.jpeg',
    desc: 'Sobre con tarjeta de itinerario ilustrada paso a paso para que tus invitados no se pierdan ningún momento.',
    features: ['Sobre calado o clásico incluido', 'Íconos personalizados de horarios', 'Ideal para ceremonias y recepción']
  },
  {
    id: 'desafio-fotos-tarjeta',
    title: 'Tarjetas Desafío de Fotos',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio', 'cumpleanos', 'graduacion'],
    price: 18000,
    unit: 'Pack 30 tarjetas',
    image: '/assets/productos/desafio-fotos-frente.png',
    desc: 'Tarjetas doble cara con retos fotográficos divertidos para repartir en cada mesa durante la celebración.',
    features: ['Impresión frente y reverso', 'Retos personalizables por evento', 'Fomenta la participación de todos']
  },
  {
    id: 'captura-amor-qr',
    title: 'Cartel Captura el Amor (QR + Retos)',
    category: 'matrimonio',
    categoryLabel: '💍 Dinámicas',
    tags: ['matrimonio'],
    price: 14000,
    unit: 'Set de 2 láminas',
    image: '/assets/productos/captura-amor.png',
    desc: 'Láminas con código QR para subir fotos y lista de 12 desafíos fotográficos con premio al más votado.',
    features: ['Incluye QR funcional de tu álbum', '12 desafíos editables', 'Formato ideal para portarretratos']
  },
  {
    id: 'numeros-mesa',
    title: 'Números de Mesa Botánicos',
    category: 'matrimonio',
    categoryLabel: '💍 Señalética',
    tags: ['matrimonio', 'graduacion'],
    price: 16000,
    unit: 'Set de 10 mesas',
    image: '/assets/productos/mesa-1.png',
    desc: 'Tarjetas numeradas para identificar cada mesa con tipografía elegante y detalles en acuarela verde.',
    features: ['Numeración del 1 en adelante', 'Cartulina rígida 300g', 'Personalizable con nombres']
  },
  {
    id: 'busca-tu-mesa',
    title: 'Plano Busca tu Mesa (Seating Chart)',
    category: 'matrimonio',
    categoryLabel: '💍 Señalética',
    tags: ['matrimonio', 'graduacion'],
    price: 22000,
    unit: 'Lámina gran formato',
    image: '/assets/productos/busca-tu-mesa.jpeg',
    desc: 'Organizador visual de mesas para recibir a tus invitados en la entrada del salón con claridad y estilo.',
    features: ['Listado ordenado por mesa o apellido', 'Diseño a juego con los números de mesa', 'Listo para enmarcar o caballete']
  },
  {
    id: 'quien-tiene-novio',
    title: 'Raspa y Gana: ¿Quién tiene al novio?',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio'],
    price: 24000,
    unit: 'Pack 40 tarjetas',
    image: '/assets/productos/quien-tiene-novio.png',
    desc: 'Divertido juego raspa y gana para sorprender a los invitados durante el banquete o la fiesta.',
    features: ['Incluye stickers raspables colocados', 'Versión novio y novia', 'Premio sorpresa customizable']
  },
  {
    id: 'quien-tiene-novia',
    title: 'Raspa y Gana: ¿Quién tiene a la novia?',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio'],
    price: 24000,
    unit: 'Pack 40 tarjetas',
    image: '/assets/productos/quien-tiene-novia.png',
    desc: 'Versión novia del juego raspa y gana para repartir entre los invitados y premiar al ganador.',
    features: ['Stickers raspables incluidos', 'Personalizable con foto o ilustración', 'Ideal para combinar con la versión novio']
  },
  {
    id: 'encuentra-invitado',
    title: 'Bingo: Encuentra al Invitado',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 15000,
    unit: 'Pack 40 tarjetas',
    image: '/assets/productos/encuentra-invitado.jpg',
    desc: 'Dinámica rompehielos donde los invitados deben conversar entre sí para completar el tablero.',
    features: ['Consignas personalizables', 'Ideal para cóctel o sobremesa', 'Diseño limpio y fácil de leer']
  },
  {
    id: 'conos-petalos',
    title: 'Conos para Pétalos o Arroz',
    category: 'matrimonio',
    categoryLabel: '💍 Papelería',
    tags: ['matrimonio', 'bautizo'],
    price: 18000,
    unit: 'Pack 30 conos',
    image: '/assets/productos/cono-petalos.jpeg',
    desc: 'Conos armados y personalizados con nombres y fecha para la salida de la ceremonia.',
    features: ['Papel texturado resistente', 'Listos para rellenar', 'Personalización con iniciales']
  },
  {
    id: 'etiqueta-pantuflas',
    title: 'Etiquetas para Pantuflas de Baile',
    category: 'matrimonio',
    categoryLabel: '💍 Papelería',
    tags: ['matrimonio', 'cumpleanos'],
    price: 12000,
    unit: 'Pack 40 etiquetas',
    image: '/assets/productos/etiqueta-pantuflas.png',
    desc: 'Tags o fajas personalizadas para entregar pantuflas cómodas en la pista de baile.',
    features: ['Frases divertidas a elección', 'Troqueladas o en cinta', 'Colores combinables con tu evento']
  },
  {
    id: 'kit-resaca',
    title: 'Kit Anti-Resaca Personalizado',
    category: 'matrimonio',
    categoryLabel: '💍 Recuerdos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 25000,
    unit: 'Pack 25 sobres/etiquetas',
    image: '/assets/productos/kit-resaca.jpeg',
    desc: 'Sobres kraft con sello de lacre e ilustración para armar el kit de recuperación post-fiesta.',
    features: ['Diseño personalizado con nombres', 'Tamaño ideal para analgésicos y dulces', 'Acabado prolijo y divertido']
  },
  {
    id: 'sopla-burbujas',
    title: 'Tarjetas Sopla Burbujas',
    category: 'matrimonio',
    categoryLabel: '💍 Recuerdos',
    tags: ['matrimonio', 'bautizo'],
    price: 28000,
    unit: 'Pack 40 unidades',
    image: '/assets/productos/sopla-burbujas.jpeg',
    desc: 'Tarjetas de agradecimiento con espacio para burbujero, perfectas para la salida de los novios.',
    features: ['Incluye diseño personalizado', 'Ideal para fotos mágicas al aire libre', 'Adaptable a bautizos y cumpleaños']
  },
  {
    id: 'deja-tu-huella',
    title: 'Cuadro ¡Deja tu Huella!',
    category: 'matrimonio',
    categoryLabel: '💍 Recuerdos',
    tags: ['matrimonio', 'bautizo'],
    price: 16000,
    unit: 'Lámina + cartel guía',
    image: '/assets/productos/deja-tu-huella.png',
    desc: 'Árbol de huellas con instrucciones para que cada invitado deje su marca y recuerdo imborrable.',
    features: ['Papel artístico de alto gramaje', 'Cartel de instrucciones incluido', 'Adaptable a bautizos y baby shower']
  },
  {
    id: 'abraza-arbol',
    title: 'Cartel ¡Abraza este Árbol!',
    category: 'matrimonio',
    categoryLabel: '💍 Señalética',
    tags: ['matrimonio'],
    price: 9500,
    unit: 'Lámina A4 / A3',
    image: '/assets/productos/abraza-arbol.png',
    desc: 'Cartel botánico con humor para decorar jardines o zonas de descanso al aire libre.',
    features: ['Impresión en papel rígido', 'Colores vibrantes y nítidos', 'Ideal para bodas campestres']
  },
  {
    id: 'rincon-fumador',
    title: 'Cartel Rincón del Fumador',
    category: 'matrimonio',
    categoryLabel: '💍 Señalética',
    tags: ['matrimonio', 'graduacion'],
    price: 8500,
    unit: 'Lámina A4',
    image: '/assets/productos/rincon-fumador.png',
    desc: 'Señalética amable y estética para delimitar la zona de fumadores manteniendo la armonía visual.',
    features: ['Tipografía elegante', 'Personalizable con nombres y fecha', 'Listo para marco o atril']
  },
  {
    id: 'fotos-recuerdo',
    title: 'Cartel Fotos del Recuerdo',
    category: 'matrimonio',
    categoryLabel: '💍 Señalética',
    tags: ['matrimonio', 'cumpleanos', 'bautizo'],
    price: 9500,
    unit: 'Lámina A4',
    image: '/assets/productos/fotos-recuerdo.png',
    desc: 'Guía visual para tu estación de cámara instantánea y libro de dedicatorias.',
    features: ['Pasos claros para invitados', 'Estilo botánico minimalista', 'Compatible con Polaroid / Instax']
  },
  {
    id: 'carta-bar',
    title: 'Carta de Tragos (Bar Love)',
    category: 'matrimonio',
    categoryLabel: '💍 Señalética',
    tags: ['matrimonio', 'cumpleanos', 'graduacion'],
    price: 11000,
    unit: 'Lámina para barra',
    image: '/assets/productos/carta-bar.png',
    desc: 'Menú de cócteles y tragos personalizado para lucir en la barra libre de tu evento.',
    features: ['Lista de tragos 100% editable', 'Diseño limpio fácil de leer de noche', 'Personalizable con tu temática']
  },
  {
    id: 'vales-shot',
    title: 'Vales por un Shot',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio', 'cumpleanos', 'graduacion'],
    price: 12000,
    unit: 'Pack 40 cupones',
    image: '/assets/productos/vales-shot.png',
    desc: 'Cupones canjeables en barra para premiar a los ganadores de juegos o animar la pista.',
    features: ['Cortados y listos para repartir', 'Fecha y nombres personalizados', 'Papel grueso resistente']
  },
  {
    id: 'desafios-cocteles',
    title: 'Desafíos de Cócteles & Fiesta',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 15000,
    unit: 'Kit tarjetas + ruta',
    image: '/assets/productos/desafios-cocteles.png',
    desc: 'Tarjetas de retos de baile, canto y shots + tarjeta de ruta de cócteles para timbrar en barra.',
    features: ['Retos divertidos para la fiesta', 'Incluye tarjeta Ruta de Cócteles', 'Ideal para activar la pista']
  },
  {
    id: 'desafios-memes',
    title: 'Desafíos Wisin & Yandel / Memes',
    category: 'matrimonio',
    categoryLabel: '💍 Juegos',
    tags: ['matrimonio', 'cumpleanos'],
    price: 14000,
    unit: 'Pack 20 tarjetas',
    image: '/assets/productos/desafios-memes.png',
    desc: 'Tarjetas temáticas de pose y retos virales estilo Wisin & Yandel y memes para fotos épicas.',
    features: ['Humor actual y cercano', 'Perfecto para photobooth o mesas', 'Impresión full color']
  },

  // --- EJEMPLOS ADAPTABLES PARA OTROS EVENTOS ---
  {
    id: 'cumple-kit-fiesta',
    title: 'Kit Cumpleaños Completo',
    category: 'cumpleanos',
    categoryLabel: '🎂 Cumpleaños',
    tags: ['cumpleanos'],
    price: 26000,
    unit: 'Kit personalizado',
    illus: { icon: '🎈', title: 'Kit Cumpleaños', sub: 'Banderines · Toppers · Etiquetas' },
    desc: 'Ejemplo de papelería para cumpleaños: banderín con nombre, cake topper, etiquetas para dulces y botellitas.',
    features: ['Temática a elección (infantil o adulto)', 'Banderín + Topper de torta', '24 etiquetas adhesivas personalizadas']
  },
  {
    id: 'cumple-cartas-ia',
    title: 'Cartas Coleccionables con IA',
    category: 'cumpleanos',
    categoryLabel: '🎂 Recuerdos IA',
    tags: ['cumpleanos', 'matrimonio'],
    price: 38000,
    unit: 'Pack 20 sobres',
    illus: { icon: '🃏', title: 'Cartas TCG con IA', sub: 'Ilustración · Foil · Sobre' },
    desc: 'Sobres coleccionables estilo TCG con el festejado o invitados transformados en ilustración épica con IA.',
    features: ['Ilustración personalizada con IA', 'Habilidades y estadísticas graciosas', 'Sobres sellados listos para regalar']
  },
  {
    id: 'bautizo-estampitas',
    title: 'Estampitas & Recuerdos de Bautizo',
    category: 'bautizo',
    categoryLabel: '👶 Bautizo',
    tags: ['bautizo'],
    price: 22000,
    unit: 'Pack 30 unidades',
    illus: { icon: '🕊️', title: 'Recuerdos Bautizo', sub: 'Estampitas · Tags · Pastel' },
    desc: 'Ejemplo de papelería para bautizo en tonos celeste, rosa o beige: tarjetas recordatorias con nombre y fecha.',
    features: ['Papel texturado premium', 'Diseño dulce y minimalista', 'Incluye tags para bolsitas']
  },
  {
    id: 'baby-juegos',
    title: 'Juegos de Mesa Baby Shower',
    category: 'bautizo',
    categoryLabel: '👶 Baby Shower',
    tags: ['bautizo'],
    price: 18000,
    unit: 'Kit 30 invitados',
    illus: { icon: '🍼', title: 'Juegos Baby Shower', sub: 'Bingo · Adivina · Deseos' },
    desc: 'Pack de juegos impresos para baby shower: Bingo del bebé, "¿Quién conoce mejor a mamá?" y tarjetas de deseos.',
    features: ['3 dinámicas distintas incluidas', 'Colores neutros, rosa o celeste', 'Listo para repartir en mesa']
  },
  {
    id: 'graduacion-pases-gala',
    title: 'Pack Gala & Graduación VIP',
    category: 'graduacion',
    categoryLabel: '🎓 Graduación',
    tags: ['graduacion'],
    price: 28000,
    unit: 'Pack 30 personas',
    illus: { icon: '🎓', title: 'Pack Gala VIP', sub: 'Pases · Menú · Mesas' },
    desc: 'Ejemplo elegante para graduaciones o fiestas de gala: pases VIP con código, números de mesa y menú impreso.',
    features: ['Estética sobria en negro y dorado', 'Pases personalizados con nombre', 'Números de mesa a juego']
  }
];

let currentFilter = 'all';
let currentSearch = '';
let cart = loadCart();

document.addEventListener('DOMContentLoaded', () => {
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
    // ignore
  }
}

function formatCLP(amount) {
  return `$${amount.toLocaleString('es-CL')} CLP`;
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const empty = document.getElementById('emptyState');
  if (!grid) return;

  const q = currentSearch.trim().toLowerCase();
  const filtered = CATALOG.filter(item => {
    const matchCat = currentFilter === 'all' || item.tags.includes(currentFilter);
    const matchQ =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      item.categoryLabel.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  grid.innerHTML = filtered
    .map(item => {
      const thumb = item.image
        ? `<img src="${item.image}" alt="${item.title}" loading="lazy">`
        : `<div class="store-illus">
             <div class="store-illus-icon">${item.illus.icon}</div>
             <div class="store-illus-title">${item.illus.title}</div>
             <div class="store-illus-sub">${item.illus.sub}</div>
           </div>`;

      return `
        <article class="store-card" data-id="${item.id}">
          <div class="store-thumb" data-quick-view="${item.id}" role="button" tabindex="0">
            ${thumb}
            <span class="store-cat-pill">${item.categoryLabel}</span>
          </div>
          <div class="store-body">
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.desc}</p>
            <div class="card-footer">
              <div class="card-price">
                ${item.unit}
                <strong>${formatCLP(item.price)}</strong>
              </div>
              <div class="store-actions">
                <button type="button" class="btn btn-secondary btn-sm" data-quick-view="${item.id}">Ver</button>
                <button type="button" class="btn btn-primary btn-sm" data-add-cart="${item.id}">+ Agregar</button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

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
  if (entry.qty <= 0) cart = cart.filter(c => c.id !== productId);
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
    subtitle.textContent = totalItems === 1 ? '1 producto seleccionado' : `${totalItems} productos seleccionados`;
  }

  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding:48px 16px; color:var(--text-muted);">Tu carrito está vacío. Agrega productos del catálogo para armar tu pedido.</div>`;
    if (footer) footer.style.display = 'none';
    if (totalEl) totalEl.textContent = '$0 CLP';
    return;
  }

  if (footer) footer.style.display = 'block';

  let totalAmount = 0;
  container.innerHTML = cart
    .map(entry => {
      const p = CATALOG.find(item => item.id === entry.id);
      if (!p) return '';
      const sub = p.price * entry.qty;
      totalAmount += sub;

      const media = p.image
        ? `<img src="${p.image}" alt="${p.title}">`
        : `<div class="dark-cart-illus">${p.illus.icon}</div>`;

      return `
        <div class="dark-cart-item">
          ${media}
          <div>
            <div style="font-weight:700; font-size:0.9rem; margin-bottom:2px;">${p.title}</div>
            <div style="font-size:0.8rem; color:var(--text-muted);">${formatCLP(p.price)} c/u · <strong>${formatCLP(sub)}</strong></div>
          </div>
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="dark-qty-btn" data-qty-dec="${p.id}">−</button>
            <span>${entry.qty}</span>
            <button type="button" class="dark-qty-btn" data-qty-inc="${p.id}">+</button>
            <button type="button" class="dark-remove-btn" data-remove-cart="${p.id}">✕</button>
          </div>
        </div>
      `;
    })
    .join('');

  if (totalEl) totalEl.textContent = formatCLP(totalAmount);
}

function openQuickView(productId) {
  const modal = document.getElementById('productModal');
  const product = CATALOG.find(p => p.id === productId);
  if (!modal || !product) return;

  const mediaEl = document.getElementById('modalMedia');
  mediaEl.innerHTML = product.image
    ? `<img src="${product.image}" alt="${product.title}">`
    : `<div class="store-illus">
         <div class="store-illus-icon">${product.illus.icon}</div>
         <div class="store-illus-title">${product.illus.title}</div>
         <div class="store-illus-sub">${product.illus.sub}</div>
       </div>`;

  document.getElementById('modalCategory').textContent = product.categoryLabel;
  document.getElementById('modalTitle').textContent = product.title;
  document.getElementById('modalDesc').textContent = product.desc;
  document.getElementById('modalUnit').textContent = product.unit;
  document.getElementById('modalPrice').textContent = formatCLP(product.price);
  document.getElementById('modalFeatures').innerHTML = product.features.map(f => `<li><span>✓</span> ${f}</li>`).join('');

  document.getElementById('modalAddBtn').onclick = () => {
    addToCart(product.id);
    modal.close();
  };

  modal.showModal();
}

function bindEvents() {
  document.querySelectorAll('#categoryFilters .tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      currentFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('#categoryFilters .tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderCatalog();
    });
  });

  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) {
    searchInput.addEventListener('input', e => {
      currentSearch = e.target.value;
      renderCatalog();
    });
  }

  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    currentSearch = '';
    if (searchInput) searchInput.value = '';
    currentFilter = 'all';
    document.querySelectorAll('#categoryFilters .tab-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-filter') === 'all'));
    renderCatalog();
  });

  document.getElementById('catalogGrid')?.addEventListener('click', e => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) return addToCart(addBtn.getAttribute('data-add-cart'));
    const viewTrigger = e.target.closest('[data-quick-view]');
    if (viewTrigger) openQuickView(viewTrigger.getAttribute('data-quick-view'));
  });

  const productModal = document.getElementById('productModal');
  document.getElementById('closeModalBtn')?.addEventListener('click', () => productModal?.close());
  productModal?.addEventListener('click', e => {
    if (e.target === productModal) productModal.close();
  });

  const cartDrawer = document.getElementById('cartDrawer');
  document.getElementById('openCartBtn')?.addEventListener('click', () => cartDrawer?.showModal());
  document.getElementById('closeCartBtn')?.addEventListener('click', () => cartDrawer?.close());
  cartDrawer?.addEventListener('click', e => {
    if (e.target === cartDrawer) cartDrawer.close();
  });

  document.getElementById('cartItemsContainer')?.addEventListener('click', e => {
    const inc = e.target.closest('[data-qty-inc]');
    if (inc) return updateQty(inc.getAttribute('data-qty-inc'), 1);
    const dec = e.target.closest('[data-qty-dec]');
    if (dec) return updateQty(dec.getAttribute('data-qty-dec'), -1);
    const rem = e.target.closest('[data-remove-cart]');
    if (rem) return removeFromCart(rem.getAttribute('data-remove-cart'));
  });

  document.getElementById('clearCartBtn')?.addEventListener('click', clearCart);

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
    if (notes) msg += `%0A*Temática / Fecha:* ${encodeURIComponent(notes)}`;
    msg += `%0A%0A¿Cómo coordinamos la personalización?`;

    window.open(`https://wa.me/56997874977?text=${msg}`, '_blank', 'noopener');
  });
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

