// Dibujo de etiquetas y planchas A4. Todo se mide en milímetros, así lo que se
// ve en pantalla es lo mismo que se imprime.
const Etiquetas = (() => {
  const TINTA = '#3d2a4f';

  const solo = (nombre, c) => ({ nombre, tinta: TINTA, uno: true, colores: [c] });
  const PALETAS = {
    dulce:  { nombre: 'Dulce',  tinta: TINTA, colores: ['#ffc9de', '#d9ccff', '#bfe3ff', '#c4f0dc', '#fff0a8', '#ffd3bd'] },
    mar:    { nombre: 'Mar',    tinta: '#1f3a5f', colores: ['#bfe3ff', '#b8ecec', '#d3dcff', '#c4f0dc', '#e3f4ff', '#cfe0f7'] },
    frutas: { nombre: 'Frutas', tinta: '#5a2436', colores: ['#ffc2c8', '#ffd3bd', '#fff0a8', '#d6efb3', '#ffc9de', '#ffe0b0'] },
    bosque: { nombre: 'Bosque', tinta: '#2c4433', colores: ['#c9e8c0', '#e3e8b0', '#c4f0dc', '#f3dfc0', '#d6e6cf', '#bfe0d4'] },
    vivos:  { nombre: 'Vivos',  tinta: '#ffffff', colores: ['#d63a4a', '#2458d0', '#8a3fd6', '#18804a', '#c4417f', '#b8560f'] },
    algodon: { nombre: 'Algodón', tinta: TINTA, colores: ['#ffc9de', '#bfe3ff', '#e6dcff', '#ffdfec', '#d6edff', '#d9ccff'] },
    rosa: solo('Rosado', '#ffc9de'), lila: solo('Lila', '#d9ccff'), cielo: solo('Celeste', '#bfe3ff'),
    menta: solo('Menta', '#c4f0dc'), limon: solo('Amarillo', '#fff0a8'), durazno: solo('Durazno', '#ffd3bd'),
    blanco: { ...solo('Blanco', '#ffffff'), sobrio: true }, negro: { ...solo('Negro', '#1e1a24'), tinta: '#ffffff', sobrio: true },
    propio: { ...solo('Tu color', '#e4572e'), tinta: '#ffffff', sobrio: true }
  };
  const luz = c => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16) / 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  // El color de la marca: la letra se vuelve blanca u oscura según cuál se lea mejor.
  function colorPropio(c) {
    if (!/^#[0-9a-f]{6}$/i.test(c)) return;
    const l = luz(c), blanco = 1.05 / (l + .05), oscuro = (l + .05) / (luz(TINTA) + .05);
    PALETAS.propio.colores = [c.toLowerCase()]; PALETAS.propio.tinta = blanco > oscuro ? '#ffffff' : TINTA;
  }
  // Una etiqueta muy clara necesita un borde para verse y poder recortarla.
  const borde = (c, g) => luz(c) > .9 ? ` stroke="#cfc8da" stroke-width="${g}"` : '';
  // Sobre un color muy oscuro, el contorno negro del dibujo se perdería.
  const halo = (c, cx, cy, r) => luz(c) < .1 ? `<circle cx="${cx.toFixed(2)}" cy="${cy.toFixed(2)}" r="${r.toFixed(2)}" fill="#fff"/>` : '';

  const LETRAS = {
    pop:     { nombre: 'Redondita', familia: 'Mochiy Pop One', peso: 400 },
    burbuja: { nombre: 'Burbuja',   familia: 'Cherry Bomb One', peso: 400 },
    recorte: { nombre: 'Recortada', familia: 'Londrina Solid', peso: 400 },
    clara:   { nombre: 'Clara',     familia: 'M PLUS Rounded 1c', peso: 800 },
    moderna: { nombre: 'Moderna',   familia: 'Jost', peso: 600, sobrio: true },
    elegante: { nombre: 'Elegante', familia: 'Playfair Display', peso: 700, sobrio: true }
  };

  const DIBUJOS = Dibujos.LISTA, dib = k => DIBUJOS[k] || Dibujos.RUTINAS[k];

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

  // Cada renglón lleva su propio tamaño: un apellido largo no achica el nombre.
  function renglones(nombre, letra, w, h, max, segunda, tope) {
    const cabe = (t, alto) => Math.min(alto, w / Math.max(ancho(t, letra), 0.01));
    // Todas las formas de partir el nombre en hasta «max» renglones.
    const partir = (p, n) => [[p.join(' ')], ...(n < 2 ? [] : p.slice(1).flatMap((_, i) => partir(p.slice(i + 1), n - 1).map(resto => [p.slice(0, i + 1).join(' '), ...resto])))];
    const opciones = partir(nombre.split(' '), max).map(l => {
      const alto = h * (!segunda ? 0.86 : l.length > 1 ? 0.62 : 0.56), t = Math.min(...l.map(x => cabe(x, Math.min(alto / (l.length * 1.08), tope))));
      return [...l.map(x => [x, t]), ...(segunda ? [[segunda, cabe(segunda, Math.min(h * (l.length > 1 ? 0.24 : 0.36), t * 0.85))]] : [])];
    });
    if (segunda) { const t = `${nombre} ${segunda}`; opciones.push([[t, cabe(t, Math.min(h * 0.8, tope))]]); }
    return opciones.sort((x, y) => y[0][1] - x[0][1])[0];
  }
  function medir({ w, h, dibujo, nombre, segunda, letra, fotos }) {
    const d = fotos ? { r: 1 } : DIBUJOS[dibujo] || DIBUJOS.dino, L = LETRAS[letra] || LETRAS.pop, apaisada = w / h > 2, v = apaisada && d.bajo ? d.bajo : d;
    const m = Math.min(h * 0.12, 2.6), hueco = v.r ? Math.min(h * 0.08, 2) : 0;
    let dh = h - m * 2, dw = dh * v.r;
    const tope = w * (apaisada ? 0.36 : 0.43);
    if (dw > tope) { dw = tope; dh = dw / v.r; }
    const tw = w - m * 2 - dw - hueco - (apaisada ? 1 : 0.6);
    return { d, L, apaisada, v, m, hueco, dh, dw, tw, r: renglones(nombre, L, tw, h - m * 2, h >= 15 ? 3 : 2, segunda, h * 0.56) };
  }
  // La letra más chica, en milímetros, que tendría una etiqueta de esa medida.
  const letraMenor = op => Math.min(...medir(op).r.map(x => x[1]));

  // Con varias fotos, «i» dice cuál le toca a esta etiqueta.
  const turno = (fotos, i = 0) => fotos[i % fotos.length];
  function etiqueta({ x = 0, y = 0, w, h, color, tinta, dibujo, nombre, segunda, letra, fotos, forma, i }) {
    const { d, L, apaisada, v, m, hueco, dh, dw, tw, r } = medir({ w, h, dibujo, nombre, segunda, letra, fotos });
    const id = `d-${dibujo}${apaisada && d.bajo ? '-bajo' : ''}`;
    const libre = Math.max(0, tw - Math.max(...r.map(([t, s]) => ancho(t, L) * s))), corre = apaisada ? libre / 2.4 : 0;
    const cx = m + corre + dw + hueco + (tw - corre) / 2, alto = r.reduce((s, [, t]) => s + t * 1.08, 0);
    let y0 = h / 2 - alto / 2;
    const texto = r.map(([t, s]) => { y0 += s * 1.08; return `<text x="${cx.toFixed(2)}" y="${(y0 - s * 0.19).toFixed(2)}" font-size="${s.toFixed(2)}" text-anchor="middle">${escapar(t)}</text>`; }).join('');
    return `<g transform="translate(${x} ${y})" data-pieza><rect width="${w}" height="${h}" rx="${Math.min(h * 0.24, 4.5)}" fill="${color}"${borde(color, .25)}/>
      ${fotos ? retrato(turno(fotos, i), forma, m + corre, (h - dh) / 2, dw, dh) : v.r ? `${halo(color, m + corre + dw / 2, h / 2, Math.min(dh * .5, h * .46))}<use href="#${id}" x="${(m + corre).toFixed(2)}" y="${((h - dh) / 2).toFixed(2)}" width="${dw.toFixed(2)}" height="${dh.toFixed(2)}"/>` : ''}
      <g fill="${tinta}" font-family="'${L.familia}', sans-serif" font-weight="${L.peso}">${texto}</g></g>`;
  }

  function simbolos() {
    if (document.getElementById('dibujos-etiquetas')) return;
    const s = Object.entries({ ...DIBUJOS, ...Dibujos.RUTINAS }).flatMap(([k, d]) => [[k, d], ...(d.bajo ? [[`${k}-bajo`, d.bajo]] : [])])
      .filter(([, d]) => d.r).map(([k, d]) => `<symbol id="d-${k}" viewBox="0 0 ${d.r * 100} 100">${d.svg}</symbol>`).join('');
    document.body.insertAdjacentHTML('afterbegin', `<svg id="dibujos-etiquetas" width="0" height="0" style="position:absolute" aria-hidden="true">${cortes()}<defs><g id="fotos-propias"></g><g id="logo-propio"></g></defs>${s}</svg>`);
  }

  const limpiar = (n, max = 30) => String(n || '').replace(/\s+/g, ' ').trim().slice(0, max);

  function suelta(op) {
    const p = PALETAS[op.paleta] || PALETAS.dulce;
    return `<svg viewBox="0 0 ${op.w} ${op.h}" role="img" aria-label="Etiqueta con el nombre ${escapar(op.nombre)}">${etiqueta({ ...op, color: op.color || p.colores[0], tinta: op.tinta || p.tinta })}</svg>`;
  }

  function plancha(op) {
    const p = PALETAS[op.paleta] || PALETAS.dulce;
    const alto = TAMANOS.reduce((s, t) => s + t.h * t.fil + t.sep * (t.fil - 1), 0), entre = 4.5;
    let y = (297 - alto - entre * (TAMANOS.length - 1)) / 2, out = '', n = 0;
    TAMANOS.forEach(t => {
      const x0 = (210 - t.col * t.w - (t.col - 1) * t.sep) / 2;
      for (let f = 0; f < t.fil; f++) for (let c = 0; c < t.col; c++) {
        // El corrimiento evita que se repita el mismo color hacia abajo.
        const color = p.colores[(c + f * (t.col === 6 ? 1 : 4) + (t.col === 6 ? f : 0)) % p.colores.length];
        out += etiqueta({ ...op, i: n++, x: x0 + c * (t.w + t.sep), y: y + f * (t.h + t.sep), w: t.w, h: t.h, color, tinta: p.tinta });
      }
      y += t.h * t.fil + t.sep * (t.fil - 1) + entre;
    });
    return `<svg viewBox="0 0 210 297" role="img" aria-label="Plancha A4 con ${TOTAL} etiquetas a nombre de ${escapar(op.nombre)}"><rect width="210" height="297" fill="#fff"/>${out}</svg>`;
  }

  /* ---------- Cuadernos ---------- */
  const RAMOS = Ramos.DIBUJO;
  const FORMATOS = {
    grande:  { nombre: 'Grande',  cm: '9 × 6 cm',   w: 90, h: 60, col: 2, fil: 4 },
    mediano: { nombre: 'Mediano', cm: '9 × 4,2 cm', w: 90, h: 42, col: 2, fil: 6 },
    chico:   { nombre: 'Chico',   cm: '6,2 × 3 cm', w: 62, h: 30, col: 3, fil: 8 }
  };
  const ESTILOS = { nombre: 'Nombre grande', renglones: 'Con renglones', titulo: 'Ramo arriba' };

  function linea(t, letra, x, y, w, max, color, ancla = 'middle') {
    if (!t) return '';
    const L = LETRAS[letra] || LETRAS.pop, s = Math.min(max, w / Math.max(ancho(t, L), 0.01));
    return `<text x="${x.toFixed(2)}" y="${(y + s * 0.35).toFixed(2)}" font-size="${s.toFixed(2)}" text-anchor="${ancla}" fill="${color}" font-family="'${L.familia}', sans-serif" font-weight="${L.peso}">${escapar(t)}</text>`;
  }
  // Un ramo largo se lee mejor en dos renglones que en uno diminuto.
  function enDos(t, letra, x, y, w, max, color) {
    const L = LETRAS[letra] || LETRAS.pop, p = t.split(' '), uno = Math.min(max, w / Math.max(ancho(t, L), 0.01));
    const mejor = p.slice(1).map((_, i) => [p.slice(0, i + 1).join(' '), p.slice(i + 1).join(' ')]).map(l => [l, Math.min(max * 0.68, w / Math.max(...l.map(q => ancho(q, L))))]).sort((a, b) => b[1] - a[1])[0];
    if (!mejor || mejor[1] <= uno) return linea(t, letra, x, y, w, max, color);
    const [l, s] = mejor;
    return l.map((q, i) => linea(q, letra, x, y + (i - 0.5) * s * 1.08, w, s, color)).join('');
  }
  // Texto alineado a la izquierda en uno o dos renglones, el que quede más grande.
  function renglonesTarea(t, letra, x, y, w, max, color) {
    const L = LETRAS[letra] || LETRAS.pop, p = t.split(' '), mide = l => Math.min(max, w / Math.max(...l.map(q => ancho(q, L)), 0.01));
    const l = [[t], ...p.slice(1).map((_, i) => [p.slice(0, i + 1).join(' '), p.slice(i + 1).join(' ')])].sort((a, b) => mide(b) - mide(a) || a.length - b.length)[0], s = mide(l);
    return l.map((q, i) => linea(q, letra, x, y + (i - (l.length - 1) / 2) * s * 1.12, w, s, color, 'start')).join('');
  }
  function figuraDibujo(k, x, y, w, h) {
    const d = dib(k); if (!d || !d.r) return '';
    const alto = Math.min(h, w / d.r), an = alto * d.r;
    return `<use href="#d-${k}" x="${(x + (w - an) / 2).toFixed(2)}" y="${(y + (h - alto) / 2).toFixed(2)}" width="${an.toFixed(2)}" height="${alto.toFixed(2)}"/>`;
  }

  // Foto con borde blanco, recortada con la forma elegida.
  function retrato(foto, forma, x, y, w, h) {
    const f = tiene(forma) ? forma : 'circulo', t = Math.min(w, h);
    return `<g transform="translate(${(x + (w - t) / 2).toFixed(2)} ${(y + (h - t) / 2).toFixed(2)}) scale(${(t / 100).toFixed(4)})"><path d="${FORMAS[f].d}" fill="#fff"/><g transform="translate(4.500 4.500) scale(.91)"><g clip-path="url(#corte-${f})"><use href="#foto-${foto}"/></g></g></g>`;
  }
  const tiene = f => Object.hasOwn(FORMAS, f);

  function cuaderno({ x = 0, y = 0, w, h, color, tinta, nombre, curso, colegio, ramo, dibujo, letra, estilo, foto, forma }) {
    const conFoto = !!foto, con = conFoto || (DIBUJOS[dibujo] && DIBUJOS[dibujo].r), figura = conFoto ? (_, ...caja) => retrato(foto, forma, ...caja) : figuraDibujo, r = Math.min(h * 0.11, 5), pie = [curso, colegio].filter(Boolean).join(' · ');
    const osc = tinta === '#ffffff' ? TINTA : tinta;
    let s = `<rect width="${w}" height="${h}" rx="${r}" fill="${color}"${borde(color, .3)}/>`;
    const raya = luz(color) > .9 ? '#cfc8da' : color;
    if (con && !conFoto && estilo !== 'titulo') s += halo(color, w * (estilo === 'renglones' ? .1725 : .19), h * .5, Math.min(h * .43, w * .15));
    if (estilo === 'renglones') {
      const x0 = con ? w * 0.34 : w * 0.06, an = w * 0.95 - x0, filas = [['Nombre', nombre], ['Curso', curso], ['Ramo', ramo], ...(colegio ? [['Colegio', colegio]] : [])];
      const alto = h * 0.84 / filas.length, eti = an * 0.27;
      s += `<rect x="${x0}" y="${h * 0.07}" width="${an}" height="${h * 0.86}" rx="${r * 0.7}" fill="#fff"/>` + (con ? figura(dibujo, w * 0.035, h * 0.12, w * 0.275, h * 0.76) : '');
      filas.forEach(([k, v], i) => {
        const cy = h * 0.08 + alto * (i + 0.5);
        s += linea(k, letra, x0 + an * 0.04, cy + alto * 0.08, eti * 0.86, h * 0.075, osc, 'start') + linea(v, letra, x0 + eti + an * 0.03, cy, an - eti - an * 0.08, Math.min(alto * 0.62, h * 0.17), osc, 'start')
          + `<path d="M${x0 + eti + an * 0.02} ${(cy + alto * 0.36).toFixed(2)}H${x0 + an * 0.96}" stroke="${raya}" stroke-width="${(h * 0.014).toFixed(2)}" stroke-linecap="round"/>`;
      });
    } else if (estilo === 'titulo') {
      s += `<path d="M${w * 0.03} ${h * 0.3}H${w * 0.97}V${h * 0.95 - r * 0.7}a${r * 0.7} ${r * 0.7} 0 0 1-${r * 0.7} ${r * 0.7}H${w * 0.03 + r * 0.7}a${r * 0.7} ${r * 0.7} 0 0 1-${r * 0.7}-${r * 0.7}Z" fill="#fff"/>` + linea(ramo || curso, letra, w / 2, h * 0.155, w * 0.86, h * 0.17, tinta);
      const x0 = con ? w * 0.36 : w * 0.07, an = w * 0.93 - x0, abajo = ramo ? pie : colegio;
      s += (con ? figura(dibujo, w * 0.06, h * 0.34, w * 0.27, h * 0.56) : '') + linea(nombre, letra, x0 + an / 2, abajo ? h * 0.54 : h * 0.62, an, h * 0.25, osc) + linea(abajo, letra, x0 + an / 2, h * 0.79, an, h * 0.1, osc);
    } else {
      const x0 = con ? w * 0.36 : w * 0.06, an = w * 0.94 - x0, cx = x0 + an / 2, hay = [ramo, pie].filter(Boolean).length;
      s += (con ? figura(dibujo, w * 0.045, h * 0.13, w * 0.29, h * 0.74) : '') + linea(nombre, letra, cx, h * [0.5, 0.36, 0.27][hay], an, h * [0.36, 0.3, 0.27][hay], tinta);
      if (ramo) s += `<rect x="${x0}" y="${h * (pie ? 0.45 : 0.57)}" width="${an}" height="${h * 0.25}" rx="${h * 0.125}" fill="#fff"/>` + enDos(ramo, letra, cx, h * (pie ? 0.575 : 0.695), an * 0.88, h * 0.15, osc);
      s += linea(pie, letra, cx, h * (ramo ? 0.835 : 0.7), an, h * 0.12, tinta);
    }
    return `<g transform="translate(${x} ${y})" data-pieza>${s}</g>`;
  }

  /* ---------- Sellos y fotos ---------- */
  const ondas = (() => {
    const n = 14, p = i => [50 + 44 * Math.cos(i * 2 * Math.PI / n), 50 + 44 * Math.sin(i * 2 * Math.PI / n)].map(v => v.toFixed(2)).join(' ');
    return `M${p(0)}${Array.from({ length: n }, (_, i) => `A10 10 0 0 1 ${p(i + 1)}`).join('')}Z`;
  })();
  const FORMAS = {
    circulo:  { nombre: 'Círculo',  d: 'M50 1A49 49 0 0 1 50 99 49 49 0 0 1 50 1Z', an: 1 },
    ondas:    { nombre: 'Ondas',    d: ondas, an: 0.94 },
    cuadrado: { nombre: 'Cuadrado', d: 'M20 1H80A19 19 0 0 1 99 20V80A19 19 0 0 1 80 99H20A19 19 0 0 1 1 80V20A19 19 0 0 1 20 1Z', an: 1.14 },
    corazon:  { nombre: 'Corazón',  d: 'M50 96C18 74 1 56 1 34 1 16 14 5 28 5c10 0 18 5 22 14C54 10 62 5 72 5c14 0 27 11 27 29 0 22-17 40-49 62Z', an: 0.86 }
  };
  const MEDIDAS = {
    chico:   { nombre: '3 cm', mm: 30, col: 6, fil: 8, sep: 3 },
    mediano: { nombre: '4 cm', mm: 40, col: 4, fil: 6, sep: 5 },
    grande:  { nombre: '5 cm', mm: 50, col: 3, fil: 5, sep: 6 }
  };
  // Se dibuja en una caja de 100 × 100 y se escala a la medida real.
  function sello({ x = 0, y = 0, mm, forma, color, tinta, dibujo, uno, dos, letra, foto, logo, grande }) {
    const f = FORMAS[forma] || FORMAS.circulo, con = foto || logo || (dib(dibujo) && dib(dibujo).r), corazon = forma === 'corazon';
    const n = [uno, dos].filter(Boolean).length, an = 74 * f.an, L = LETRAS[letra] || LETRAS.pop;
    let s = `<path d="${f.d}" fill="${color}"${borde(color, .8)}/>`;
    if (logo) {
      const t = n === 2 ? 46 : n ? 50 : corazon ? 54 : 66, y0 = n ? (corazon ? 15 : 11) : corazon ? 17 : 17;
      s += `<g transform="translate(${50 - t / 2} ${y0}) scale(${t / 100})">${logo === 'falta' ? `<rect y="22" width="100" height="56" rx="12" fill="#fff" stroke="#8d7f99" stroke-width="2" stroke-dasharray="5 4"/>${linea('Tu logo', 'clara', 50, 50, 80, 22, TINTA)}` : '<use href="#logo-propio"/>'}</g>`;
    } else if (foto) {
      s += `<g clip-path="url(#corte-${forma})"><g transform="translate(0 ${n === 2 ? -19 : n ? -15 : 0})"><use href="#foto-${foto}"/></g>${n ? `<rect y="${n === 2 ? 62 : 70}" width="100" height="40" fill="${color}"/>` : ''}</g>`;
    } else if (con) s += halo(color, 50, n ? (corazon ? 37 : n === 2 ? 33 : 36) : corazon ? 44 : 50, n ? 24 : 34) + (n ? figuraDibujo(dibujo, 28, corazon ? 17 : 13, 44, n === 2 ? 40 : 46) : figuraDibujo(dibujo, 19, corazon ? 18 : 19, 62, corazon ? 52 : 62));
    const angosto = corazon ? 0.72 : 1;
    if (n === 1) s += linea(uno || dos, letra, 50, con ? (corazon ? 70 : 77) : 50, con ? an * angosto * 0.94 : an, con ? (grande ? 17 : 13) : 24, tinta);
    if (n === 2) s += linea(uno, letra, 50, con ? (corazon ? 64 : 69) : 41, con ? an * angosto : an, con ? 12 : 19, tinta) + linea(dos, letra, 50, con ? (corazon ? 76 : 82) : 62, (con ? an * angosto : an) * (con ? 0.74 : 0.94), con ? 11 : 17, tinta);
    return `<g transform="translate(${x} ${y}) scale(${mm / 100})" data-pieza>${s}</g>`;
  }

  const marco = (dentro, texto) => `<svg viewBox="0 0 210 297" role="img" aria-label="${escapar(texto)}"><rect width="210" height="297" fill="#fff"/>${dentro}</svg>`;
  function rejilla({ w, h, col, fil, sep, sepY = sep }, fn) {
    const x0 = (210 - col * w - (col - 1) * sep) / 2, y0 = (297 - fil * h - (fil - 1) * sepY) / 2;
    let s = '';
    for (let f = 0; f < fil; f++) for (let c = 0; c < col; c++) s += fn(f * col + c, x0 + c * (w + sep), y0 + f * (h + sepY), f, c);
    return s;
  }
  const LAPICES = { w: 45, h: 9, col: 4, fil: 25, sep: 3, sepY: 2 };
  function planchaLapices(op) {
    const p = PALETAS[op.paleta];
    return marco(rejilla(LAPICES, (i, x, y, f, c) => etiqueta({ ...op, i, x, y, w: LAPICES.w, h: LAPICES.h, color: p.colores[(c + f) % p.colores.length], tinta: p.tinta })), `Plancha A4 con ${LAPICES.col * LAPICES.fil} etiquetas para lápices a nombre de ${op.nombre}`);
  }
  // Qué imagen lleva un ramo: su propia foto, la de todos, o el dibujo de siempre.
  function imagenRamo(op, ramo, lugar = 0) {
    const suya = op.fotos && (ramo ? op.deRamo[ramo] || op.comun : op.comun || turno(op.fotos, lugar));
    return suya ? { foto: suya } : { dibujo: (op.porRamo || op.fotos) && ramo ? RAMOS[ramo] || 'lapiz' : op.dibujo };
  }
  // orden: lista con el ramo de cada etiqueta, cuando la persona elige cuántas quiere.
  function planchaCuadernos(op, pagina = 0) {
    const F = FORMATOS[op.formato], p = PALETAS[op.paleta], n = F.col * F.fil, ramos = op.ramos.length ? op.ramos : [''];
    return marco(rejilla({ ...F, sep: 4 }, (i, x, y, f, c) => {
      const lugar = pagina * n + i, ramo = op.orden ? op.orden[lugar] || '' : ramos[lugar % ramos.length], k = ramo ? ramos.indexOf(ramo) : lugar;
      // Cada ramo conserva siempre el mismo color y dibujo.
      const color = p.colores[(ramos.length > 1 ? k : c + f * (F.col === 2 ? 3 : 1) + (F.col === 3 ? f * 2 : 0)) % p.colores.length];
      return cuaderno({ ...op, x, y, w: F.w, h: F.h, color, tinta: p.tinta, ramo, ...imagenRamo(op, ramo, lugar) });
    }), `Plancha A4 con ${n} etiquetas para cuadernos`);
  }
  // Cada foto se guarda una sola vez en la página y todas las piezas la reutilizan.
  // lista: { id, src, z, texto }. Sin src se dibuja un espacio reservado.
  function ponerFotos(lista) {
    const caja = document.getElementById('fotos-propias'), ids = new Set(lista.map(f => `foto-${f.id}`));
    [...caja.children].forEach(g => { if (!ids.has(g.id)) g.remove(); });
    for (const { id, src, z = 1, texto } of lista) {
      let g = document.getElementById(`foto-${id}`);
      if (!g) { g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.id = `foto-${id}`; caja.append(g); }
      const lado = 100 * z, x = 50 - lado / 2, marca = src || `sin ${texto}`;
      if (g.dataset.marca !== marca) {
        g.dataset.marca = marca;
        g.innerHTML = src ? `<image href="${src}" preserveAspectRatio="xMidYMid slice"/>` : `<rect width="100" height="100" fill="#e6dcff"/>${linea(texto, 'pop', 50, 45, 62, 20, TINTA)}`;
      }
      if (src) for (const [k, v] of [['x', x], ['y', x], ['width', lado], ['height', lado]]) g.firstChild.setAttribute(k, v);
    }
  }
  const ponerLogo = src => { document.getElementById('logo-propio').innerHTML = src ? `<image href="${src}" width="100" height="100"/>` : ''; };
  function planchaSellos(op) {
    const M = MEDIDAS[op.medida], p = PALETAS[op.paleta];
    return marco(rejilla({ w: M.mm, h: M.mm, ...M }, (i, x, y, f, c) => sello({ ...op, foto: op.fotos && turno(op.fotos, i), x, y, mm: M.mm, color: p.colores[(c + f * (M.col === 4 ? 1 : 2)) % p.colores.length], tinta: p.tinta })), `Plancha A4 con ${M.col * M.fil} sellos`);
  }
  const cortes = () => Object.entries(FORMAS).map(([k, f]) => `<clipPath id="corte-${k}"><path d="${f.d}"/></clipPath>`).join('');

  const listas = () => Promise.all(Object.values(LETRAS).map(l => document.fonts.load(`${l.peso} 40px "${l.familia}"`, 'Añí'))).catch(() => {});
  return { linea, enDos, figuraDibujo, renglonesTarea, borde, rejilla, marco, LAPICES, planchaLapices, colorPropio, letraMenor, etiqueta, RAMOS, FORMATOS, ESTILOS, FORMAS, MEDIDAS, cuaderno, sello, planchaCuadernos, planchaSellos, ponerFotos, ponerLogo, imagenRamo, turno, retrato, ancho, escapar, PALETAS, LETRAS, DIBUJOS, LAMINADOS, TAMANOS, TOTAL, simbolos, suelta, plancha, limpiar, listas };
})();
