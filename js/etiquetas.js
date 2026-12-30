// Dibujo de etiquetas y planchas A4. Todo se mide en milímetros, así lo que se
// ve en pantalla es lo mismo que se imprime.
const Etiquetas = (() => {
  const TINTA = '#3d2a4f';

  const PALETAS = {
    dulce:  { nombre: 'Dulce',  tinta: TINTA, colores: ['#ffc9de', '#d9ccff', '#bfe3ff', '#c4f0dc', '#fff0a8', '#ffd3bd'] },
    mar:    { nombre: 'Mar',    tinta: '#1f3a5f', colores: ['#bfe3ff', '#b8ecec', '#d3dcff', '#c4f0dc', '#e3f4ff', '#cfe0f7'] },
    frutas: { nombre: 'Frutas', tinta: '#5a2436', colores: ['#ffc2c8', '#ffd3bd', '#fff0a8', '#d6efb3', '#ffc9de', '#ffe0b0'] },
    bosque: { nombre: 'Bosque', tinta: '#2c4433', colores: ['#c9e8c0', '#e3e8b0', '#c4f0dc', '#f3dfc0', '#d6e6cf', '#bfe0d4'] },
    vivos:  { nombre: 'Vivos',  tinta: '#ffffff', colores: ['#d63a4a', '#2458d0', '#8a3fd6', '#18804a', '#c4417f', '#b8560f'] }
  };

  const LETRAS = {
    pop:     { nombre: 'Redondita', familia: 'Mochiy Pop One', peso: 400 },
    burbuja: { nombre: 'Burbuja',   familia: 'Cherry Bomb One', peso: 400 },
    recorte: { nombre: 'Recortada', familia: 'Londrina Solid', peso: 400 },
    clara:   { nombre: 'Clara',     familia: 'M PLUS Rounded 1c', peso: 800 }
  };

  const cara = (x, y, s = 1, boca = '#ff8fa3') => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="-17" cy="0" rx="7.5" ry="9" fill="#111"/><ellipse cx="17" cy="0" rx="7.5" ry="9" fill="#111"/>
      <circle cx="-14.6" cy="-3.4" r="3" fill="#fff"/><circle cx="19.4" cy="-3.4" r="3" fill="#fff"/>
      <circle cx="-19" cy="3.6" r="1.4" fill="#fff"/><circle cx="15" cy="3.6" r="1.4" fill="#fff"/>
      <ellipse cx="-28" cy="11" rx="5.5" ry="3.4" fill="#ff9fb8" opacity=".8"/><ellipse cx="28" cy="11" rx="5.5" ry="3.4" fill="#ff9fb8" opacity=".8"/>
      <path d="M-6.5 7h13c0 8-3 11-6.5 11S-6.5 15-6.5 7Z" fill="#111" stroke="#111" stroke-width="2" stroke-linejoin="round"/>
      <path d="M-3.6 14.4c1.8-2.6 5.4-2.6 7.2 0C2.4 16.6 1.2 17 0 17s-2.4-.4-3.6-2.6Z" fill="${boca}"/>
    </g>`;
  const trazo = 'stroke="#111" stroke-width="4.6" stroke-linejoin="round" stroke-linecap="round"';

  // Cada dibujo: proporción (ancho / alto) y su contenido en una caja de alto 100.
  const DIBUJOS = {
    dino: { nombre: 'Dino', r: 0.873, svg: '<image href="/assets/dibujos/dino-sentado.webp" width="87.3" height="100"/>',
            bajo: { r: 1.408, svg: '<image href="/assets/dibujos/dino-asomado.webp" width="140.8" height="100"/>' } },
    conejo: { nombre: 'Conejita', r: 1, svg: `
      <path d="M33 47C20 26 20 5 30 4s17 20 16 37M67 47C80 26 80 5 70 4S53 24 54 41" fill="#fff" ${trazo}/>
      <path d="M33 34c-5-11-5-20-2-21s7 10 7 20M67 34c5-11 5-20 2-21s-7 10-7 20" fill="#ffb3cb"/>
      <path d="M50 36c25 0 40 12 40 31S74 96 50 96 10 86 10 67s15-31 40-31Z" fill="#fff" ${trazo}/>${cara(50, 63, 1)}` },
    gato: { nombre: 'Gatito', r: 1.06, svg: `
      <path d="M53 26c7 0 13 1 18 3L87 12c3-2 6 0 6 3l1 32c3 5 4 10 4 15 0 21-18 34-45 34S8 83 8 62c0-5 1-10 4-15l1-32c0-3 3-5 6-3l16 17c5-2 11-3 18-3Z" fill="#ffd09a" ${trazo}/>
      <path d="M53 27v13M42 29l2 9M64 29l-2 9" fill="none" stroke="#e58a3c" stroke-width="4.6" stroke-linecap="round"/>
      ${cara(53, 60, 1.05)}` },
    oso: { nombre: 'Osito', r: 1.08, svg: `
      <circle cx="21" cy="25" r="16" fill="#d9a877" ${trazo}/><circle cx="87" cy="25" r="16" fill="#d9a877" ${trazo}/>
      <circle cx="21" cy="25" r="7" fill="#ffc9b5"/><circle cx="87" cy="25" r="7" fill="#ffc9b5"/>
      <path d="M54 13c29 0 46 17 46 41S82 96 54 96 8 78 8 54s17-41 46-41Z" fill="#d9a877" ${trazo}/>
      <ellipse cx="54" cy="66" rx="17" ry="14" fill="#ffe9d2"/>${cara(54, 52, 1.12)}` },
    nube: { nombre: 'Nubecita', r: 1.4, svg: `
      <path d="M35 90C16 90 5 79 5 65s10-24 23-25C31 20 46 8 66 8c19 0 33 11 37 27 18 0 32 11 32 28 0 16-13 27-31 27Z" fill="#fff" ${trazo}/>${cara(69, 54, 1.15)}` },
    estrella: { nombre: 'Estrellita', r: 1.04, svg: `
      <path d="M46 8c2.600-5 9.400-5 12 0l10 20c1 2 3 3.400 5 3.700l22 3.300c6 .8 8 7.600 4 11.600L83 62c-1.600 1.600-2.300 4-2 6l4 22c1 5.600-5 9.800-10 7.200L55 87c-2-1-4.300-1-6 0L29 97.200c-5 2.600-11-1.600-10-7.200l4-22c.3-2-.4-4.400-2-6L5 46.600C1 42.600 3 35.800 9 35l22-3.300c2-.3 4-1.700 5-3.700Z" fill="#ffe066" ${trazo}/>${cara(52, 52, .86)}` },
    ninguno: { nombre: 'Solo nombre', r: 0, svg: '' }
  };

  const LAMINADOS = {
    liso:       { nombre: 'Brillante liso', texto: 'Sin motivos' },
    estrellitas:{ nombre: 'Estrellitas chicas', texto: 'Muchas y pequeñas' },
    estrellas:  { nombre: 'Estrellas', texto: 'Más grandes' },
    arena:      { nombre: 'Arena', texto: 'Brillo finito' }
  };

  // Medidas de la plancha que ya se imprime a mano.
  const TAMANOS = [
    { id: 'grandes',  nombre: 'grandes',  cm: '4,5 × 3,2 cm',  w: 45, h: 32,   col: 4, fil: 2, sep: 3, uso: 'mochila, lonchera, cajas' },
    { id: 'medianas', nombre: 'medianas', cm: '4,5 × 1,7 cm',  w: 45, h: 17,   col: 4, fil: 5, sep: 3, uso: 'botellas, potes, estuche' },
    { id: 'chicas',   nombre: 'chicas',   cm: '3,1 × 1,15 cm', w: 31, h: 11.5, col: 6, fil: 5, sep: 2, uso: 'reglas, tijeras, pegamento' },
    { id: 'angostas', nombre: 'angostas', cm: '4,5 × 0,9 cm',  w: 45, h: 9,    col: 4, fil: 4, sep: 2, uso: 'lápices y pinceles' }
  ];
  const TOTAL = TAMANOS.reduce((n, t) => n + t.col * t.fil, 0);

  const escapar = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const lienzo = document.createElement('canvas').getContext('2d');
  function ancho(texto, letra) {
    lienzo.font = `${letra.peso} 100px "${letra.familia}"`;
    return lienzo.measureText(texto).width / 100;
  }

  function renglones(nombre, letra, w, h, max) {
    const opciones = [[nombre]];
    const partes = nombre.split(' ');
    for (let i = 1; i < partes.length && max > 1; i++) opciones.push([partes.slice(0, i).join(' '), partes.slice(i).join(' ')]);
    return opciones
      .map(l => ({ l, t: Math.min((h * 0.86) / (l.length * 1.08), w / Math.max(...l.map(x => ancho(x, letra)), 0.01)) }))
      .sort((a, b) => b.t - a.t)[0];
  }

  function etiqueta({ x = 0, y = 0, w, h, color, tinta, dibujo, nombre, letra }) {
    const d = DIBUJOS[dibujo] || DIBUJOS.dino, L = LETRAS[letra] || LETRAS.pop;
    const apaisada = w / h > 2, v = apaisada && d.bajo ? d.bajo : d;
    const id = `d-${dibujo}${apaisada && d.bajo ? '-bajo' : ''}`;
    const m = Math.min(h * 0.12, 2.6), hueco = v.r ? Math.min(h * 0.08, 2) : 0;
    let dh = h - m * 2, dw = dh * v.r;
    const tope = w * (apaisada ? 0.36 : 0.46);
    if (dw > tope) { dw = tope; dh = dw / v.r; }
    const tw = w - m * 2 - dw - hueco - (apaisada ? 1 : 0.6);
    const r = renglones(nombre, L, tw, h - m * 2, h >= 15 ? 2 : 1);
    const tam = Math.min(r.t, h * 0.56);
    const libre = Math.max(0, tw - Math.max(...r.l.map(t => ancho(t, L))) * tam);
    const corre = apaisada ? libre / 2.4 : 0;
    const cx = m + corre + dw + hueco + (tw - corre * 1) / 2;
    const texto = r.l.map((t, i) => `<text x="${cx.toFixed(2)}" y="${(h / 2 + tam * (0.35 + (i - (r.l.length - 1) / 2) * 1.08)).toFixed(2)}" font-size="${tam.toFixed(2)}" text-anchor="middle">${escapar(t)}</text>`).join('');
    return `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="${Math.min(h * 0.24, 4.5)}" fill="${color}"/>
      ${v.r ? `<use href="#${id}" x="${(m + corre).toFixed(2)}" y="${((h - dh) / 2).toFixed(2)}" width="${dw.toFixed(2)}" height="${dh.toFixed(2)}"/>` : ''}
      <g fill="${tinta}" font-family="'${L.familia}', sans-serif" font-weight="${L.peso}">${texto}</g></g>`;
  }

  function simbolos() {
    if (document.getElementById('dibujos-etiquetas')) return;
    const s = Object.entries(DIBUJOS).flatMap(([k, d]) => [[k, d], ...(d.bajo ? [[`${k}-bajo`, d.bajo]] : [])])
      .filter(([, d]) => d.r).map(([k, d]) => `<symbol id="d-${k}" viewBox="0 0 ${d.r * 100} 100">${d.svg}</symbol>`).join('');
    document.body.insertAdjacentHTML('afterbegin', `<svg id="dibujos-etiquetas" width="0" height="0" style="position:absolute" aria-hidden="true">${s}</svg>`);
  }

  const limpiar = (n, max = 22) => String(n || '').replace(/\s+/g, ' ').trim().slice(0, max);

  function suelta(op) {
    const p = PALETAS[op.paleta] || PALETAS.dulce;
    return `<svg viewBox="0 0 ${op.w} ${op.h}" role="img" aria-label="Etiqueta con el nombre ${escapar(op.nombre)}">${etiqueta({ ...op, color: op.color || p.colores[0], tinta: op.tinta || p.tinta })}</svg>`;
  }

  function plancha(op) {
    const p = PALETAS[op.paleta] || PALETAS.dulce;
    const alto = TAMANOS.reduce((s, t) => s + t.h * t.fil + t.sep * (t.fil - 1), 0), entre = 4.5;
    let y = (297 - alto - entre * (TAMANOS.length - 1)) / 2, out = '';
    TAMANOS.forEach(t => {
      const x0 = (210 - t.col * t.w - (t.col - 1) * t.sep) / 2;
      for (let f = 0; f < t.fil; f++) for (let c = 0; c < t.col; c++) {
        // El corrimiento evita que se repita el mismo color hacia abajo.
        const color = p.colores[(c + f * (t.col === 6 ? 1 : 4) + (t.col === 6 ? f : 0)) % p.colores.length];
        out += etiqueta({ ...op, x: x0 + c * (t.w + t.sep), y: y + f * (t.h + t.sep), w: t.w, h: t.h, color, tinta: p.tinta });
      }
      y += t.h * t.fil + t.sep * (t.fil - 1) + entre;
    });
    return `<svg viewBox="0 0 210 297" role="img" aria-label="Plancha A4 con ${TOTAL} etiquetas a nombre de ${escapar(op.nombre)}"><rect width="210" height="297" fill="#fff"/>${out}</svg>`;
  }

  const listas = () => Promise.all(Object.values(LETRAS).map(l => document.fonts.load(`${l.peso} 40px "${l.familia}"`, 'Añí'))).catch(() => {});
  return { ancho, escapar, PALETAS, LETRAS, DIBUJOS, LAMINADOS, TAMANOS, TOTAL, simbolos, suelta, plancha, limpiar, listas };
})();
