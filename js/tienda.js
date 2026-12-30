// Papelería y juegos: catálogo y pedido por WhatsApp
const PRODUCTOS = [
  {
    "id": "invitacion-fisica",
    "titulo": "Invitación Física Personalizada",
    "grupo": "papeleria",
    "precio": 1800,
    "unidad": "Por unidad (mín. 20)",
    "img": "/assets/tienda/invitacion-1.webp",
    "texto": "Tarjeta de invitación impresa en papel texturado de alto gramaje, ilustración a medida y código de pase."
  },
  {
    "id": "sobre-itinerario",
    "titulo": "Sobre + Itinerario de Boda",
    "grupo": "papeleria",
    "precio": 2200,
    "unidad": "Por unidad (mín. 20)",
    "img": "/assets/tienda/sobre-itinerario.webp",
    "texto": "Sobre con tarjeta de itinerario ilustrada paso a paso para que tus invitados no se pierdan ningún momento."
  },
  {
    "id": "desafio-fotos-tarjeta",
    "titulo": "Tarjetas Desafío de Fotos",
    "grupo": "juegos",
    "precio": 18000,
    "unidad": "Pack 30 tarjetas",
    "img": "/assets/tienda/desafio-fotos-frente.webp",
    "texto": "Tarjetas doble cara con retos fotográficos divertidos para repartir en cada mesa durante la celebración."
  },
  {
    "id": "captura-amor-qr",
    "titulo": "Cartel Captura el Amor (QR + Retos)",
    "grupo": "juegos",
    "precio": 14000,
    "unidad": "Set de 2 láminas",
    "img": "/assets/tienda/captura-amor.webp",
    "texto": "Láminas con código QR para subir fotos y lista de 12 desafíos fotográficos con premio al más votado."
  },
  {
    "id": "numeros-mesa",
    "titulo": "Números de Mesa Botánicos",
    "grupo": "carteles",
    "precio": 16000,
    "unidad": "Set de 10 mesas",
    "img": "/assets/tienda/mesa-1.webp",
    "texto": "Tarjetas numeradas para identificar cada mesa con tipografía elegante y detalles en acuarela verde."
  },
  {
    "id": "busca-tu-mesa",
    "titulo": "Plano Busca tu Mesa",
    "grupo": "carteles",
    "precio": 22000,
    "unidad": "Lámina gran formato",
    "img": "/assets/tienda/busca-tu-mesa.webp",
    "texto": "Organizador visual de mesas para recibir a tus invitados en la entrada del salón con claridad y estilo."
  },
  {
    "id": "quien-tiene-novio",
    "titulo": "Raspa y Gana: ¿Quién tiene al novio?",
    "grupo": "juegos",
    "precio": 24000,
    "unidad": "Pack 40 tarjetas",
    "img": "/assets/tienda/quien-tiene-novio.webp",
    "texto": "Divertido juego raspa y gana para sorprender a los invitados durante el banquete o la fiesta."
  },
  {
    "id": "quien-tiene-novia",
    "titulo": "Raspa y Gana: ¿Quién tiene a la novia?",
    "grupo": "juegos",
    "precio": 24000,
    "unidad": "Pack 40 tarjetas",
    "img": "/assets/tienda/quien-tiene-novia.webp",
    "texto": "Versión novia del juego raspa y gana para repartir entre los invitados y premiar al ganador."
  },
  {
    "id": "encuentra-invitado",
    "titulo": "Bingo: Encuentra al Invitado",
    "grupo": "juegos",
    "precio": 15000,
    "unidad": "Pack 40 tarjetas",
    "img": "/assets/tienda/encuentra-invitado.webp",
    "texto": "Dinámica rompehielos donde los invitados deben conversar entre sí para completar el tablero."
  },
  {
    "id": "conos-petalos",
    "titulo": "Conos para Pétalos o Arroz",
    "grupo": "papeleria",
    "precio": 18000,
    "unidad": "Pack 30 conos",
    "img": "/assets/tienda/cono-petalos.webp",
    "texto": "Conos armados y personalizados con nombres y fecha para la salida de la ceremonia."
  },
  {
    "id": "etiqueta-pantuflas",
    "titulo": "Etiquetas para Pantuflas de Baile",
    "grupo": "papeleria",
    "precio": 12000,
    "unidad": "Pack 40 etiquetas",
    "img": "/assets/tienda/etiqueta-pantuflas.webp",
    "texto": "Tags o fajas personalizadas para entregar pantuflas cómodas en la pista de baile."
  },
  {
    "id": "kit-resaca",
    "titulo": "Kit Anti-Resaca Personalizado",
    "grupo": "recuerdos",
    "precio": 25000,
    "unidad": "Pack 25 sobres/etiquetas",
    "img": "/assets/tienda/kit-resaca.webp",
    "texto": "Sobres kraft con sello de lacre e ilustración para armar el kit de recuperación post-fiesta."
  },
  {
    "id": "sopla-burbujas",
    "titulo": "Tarjetas Sopla Burbujas",
    "grupo": "recuerdos",
    "precio": 28000,
    "unidad": "Pack 40 unidades",
    "img": "/assets/tienda/sopla-burbujas.webp",
    "texto": "Tarjetas de agradecimiento con espacio para burbujero, perfectas para la salida de los novios."
  },
  {
    "id": "deja-tu-huella",
    "titulo": "Cuadro ¡Deja tu Huella!",
    "grupo": "recuerdos",
    "precio": 16000,
    "unidad": "Lámina + cartel guía",
    "img": "/assets/tienda/deja-tu-huella.webp",
    "texto": "Árbol de huellas con instrucciones para que cada invitado deje su marca y recuerdo imborrable."
  },
  {
    "id": "abraza-arbol",
    "titulo": "Cartel ¡Abraza este Árbol!",
    "grupo": "carteles",
    "precio": 9500,
    "unidad": "Lámina A4 / A3",
    "img": "/assets/tienda/abraza-arbol.webp",
    "texto": "Cartel botánico con humor para decorar jardines o zonas de descanso al aire libre."
  },
  {
    "id": "rincon-fumador",
    "titulo": "Cartel Rincón del Fumador",
    "grupo": "carteles",
    "precio": 8500,
    "unidad": "Lámina A4",
    "img": "/assets/tienda/rincon-fumador.webp",
    "texto": "Señalética amable y estética para delimitar la zona de fumadores manteniendo la armonía visual."
  },
  {
    "id": "fotos-recuerdo",
    "titulo": "Cartel Fotos del Recuerdo",
    "grupo": "carteles",
    "precio": 9500,
    "unidad": "Lámina A4",
    "img": "/assets/tienda/fotos-recuerdo.webp",
    "texto": "Guía visual para tu estación de cámara instantánea y libro de dedicatorias."
  },
  {
    "id": "carta-bar",
    "titulo": "Carta de Tragos (Bar Love)",
    "grupo": "carteles",
    "precio": 11000,
    "unidad": "Lámina para barra",
    "img": "/assets/tienda/carta-bar.webp",
    "texto": "Menú de cócteles y tragos personalizado para lucir en la barra libre de tu evento."
  },
  {
    "id": "vales-shot",
    "titulo": "Vales por un Shot",
    "grupo": "juegos",
    "precio": 12000,
    "unidad": "Pack 40 cupones",
    "img": "/assets/tienda/vales-shot.webp",
    "texto": "Cupones canjeables en barra para premiar a los ganadores de juegos o animar la pista."
  },
  {
    "id": "desafios-cocteles",
    "titulo": "Desafíos de Cócteles & Fiesta",
    "grupo": "juegos",
    "precio": 15000,
    "unidad": "Kit tarjetas + ruta",
    "img": "/assets/tienda/desafios-cocteles.webp",
    "texto": "Tarjetas de retos de baile, canto y shots + tarjeta de ruta de cócteles para timbrar en barra."
  }
];

{
  const COLORES = ['menta', 'limon', 'cielo', 'durazno'];
  const GRUPOS = { todo: 'Todo', papeleria: 'Papelería', carteles: 'Carteles', recuerdos: 'Recuerdos', juegos: 'Juegos' };
  const $ = id => document.getElementById(id);
  const plata = n => '$' + n.toLocaleString('es-CL');
  const CLAVE = 'cositas_cart_v1';
  let grupo = Object.hasOwn(GRUPOS, location.hash.slice(1)) ? location.hash.slice(1) : 'todo', pedido = [], reloj;

  try {
    // Se descartan los productos que ya no se venden.
    pedido = JSON.parse(localStorage.getItem(CLAVE) || '[]').filter(l => l.qty > 0 && PRODUCTOS.some(p => p.id === l.id));
  } catch { pedido = []; }

  function mostrar() {
    $('filtros').innerHTML = Object.entries(GRUPOS).map(([k, t]) => `<button type="button" data-g="${k}" aria-pressed="${k === grupo}">${t}</button>`).join('');
    $('productos').innerHTML = PRODUCTOS.filter(p => grupo === 'todo' || p.grupo === grupo).map((p, i) => `
      <li class="prod"><div class="foto papel ${COLORES[(i + Math.floor(i / 4)) % 4]}"><img src="${p.img}" alt="${p.titulo}" loading="${i < 4 ? 'eager' : 'lazy'}"></div>
        <div class="dato"><h3>${p.titulo}</h3><p>${p.texto}</p><p class="pre">${plata(p.precio)} <span>${p.unidad}</span></p>
        <button type="button" class="btn" data-suma="${p.id}" aria-label="Agregar ${p.titulo}">Agregar</button></div></li>`).join('');
  }

  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch { /* sin almacenamiento */ }
    $('cuenta').textContent = pedido.reduce((n, l) => n + l.qty, 0);
    $('resumen').hidden = !pedido.length;
    $('total').textContent = plata(pedido.reduce((n, l) => n + l.qty * PRODUCTOS.find(p => p.id === l.id).precio, 0));
    $('items').innerHTML = pedido.map(l => {
      const p = PRODUCTOS.find(x => x.id === l.id);
      return `<div class="item"><img src="${p.img}" alt=""><div><b>${p.titulo}</b><br>${plata(p.precio * l.qty)}
        <div class="cantidad"><button type="button" data-resta="${p.id}" aria-label="Quitar uno de ${p.titulo}">−</button><output>${l.qty}</output><button type="button" data-suma="${p.id}" aria-label="Agregar otro de ${p.titulo}">+</button></div></div></div>`;
    }).join('') || '<p>Todavía no agregas nada. Elige algo del catálogo y aparecerá aquí.</p>';
  }

  function cambiar(id, n) {
    const l = pedido.find(x => x.id === id);
    if (l) l.qty += n; else if (n > 0) pedido.push({ id, qty: n });
    pedido = pedido.filter(x => x.qty > 0);
    guardar();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.g) { grupo = b.dataset.g; mostrar(); document.querySelector(`[data-g="${grupo}"]`).focus(); }
    const id = b.dataset.suma || b.dataset.resta;
    if (!id) return;
    const enCajon = b.closest('dialog'), atributo = b.dataset.suma ? 'suma' : 'resta';
    cambiar(id, b.dataset.suma ? 1 : -1);
    if (enCajon) ($('items').querySelector(`[data-${atributo}="${id}"]`) || $('cerrar')).focus();
    else {
      $('aviso').textContent = `Agregado: ${PRODUCTOS.find(p => p.id === id).titulo}`;
      $('aviso').classList.add('si');
      clearTimeout(reloj); reloj = setTimeout(() => $('aviso').classList.remove('si'), 2400);
    }
  });
  $('verPedido').addEventListener('click', () => $('cajon').showModal());
  $('cerrar').addEventListener('click', () => $('cajon').close());
  $('cajon').addEventListener('click', e => { if (e.target === $('cajon')) $('cajon').close(); });
  $('pedir').addEventListener('click', () => {
    const lineas = pedido.map(l => { const p = PRODUCTOS.find(x => x.id === l.id); return `• ${l.qty} × ${p.titulo} (${plata(p.precio * l.qty)})`; });
    const nota = $('nota').value.trim();
    const texto = ['¡Hola! Quiero pedir:', ...lineas, `Total estimado: ${$('total').textContent}`, nota && `Mi evento: ${nota}`].filter(Boolean).join('\n');
    window.open('https://wa.me/56997874977?text=' + encodeURIComponent(texto), '_blank', 'noopener');
  });
  mostrar(); guardar();
}
