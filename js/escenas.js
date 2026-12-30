// Muestra el diseño puesto en objetos. Medidas en milímetros, a escala real entre sí.
const Escenas = (() => {
  const g = (id, paradas, giro = '') => `<linearGradient id="${id}" ${giro || 'x2="1" y2="0"'}>${paradas.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
  const V = 'x2="0" y2="1"';
  const defs = `<defs>
    ${g('e-pared', [[0, '#e9f5ff'], [1, '#d3eaff']], V)}${g('e-mesa', [[0, '#fff'], [1, '#e8e0f7']], V)}
    ${g('e-cil', [[0, '#1d1230', .34], [.14, '#1d1230', .06], [.26, '#fff', .62], [.38, '#fff', .08], [.7, '#1d1230', .02], [1, '#1d1230', .4]])}
    ${g('e-cilV', [[0, '#fff', .15], [.2, '#fff', .65], [.42, '#fff', 0], [.72, '#1d1230', .08], [1, '#1d1230', .42]], V)}
    ${g('e-luz', [[0, '#fff', .5], [.35, '#fff', 0], [1, '#1d1230', .13]], 'x2="1" y2="1"')}
    ${g('e-kraft', [[0, '#d9b083'], [1, '#c39562']], V)}${g('e-kraft2', [[0, '#b98a57'], [1, '#a97a49']], V)}
    ${g('e-metal', [[0, '#eceaf2'], [.5, '#c9c6d4'], [1, '#aaa6b8']], 'x2="1" y2="1"')}
    <filter id="e-difuso" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
    <filter id="e-pega" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy=".7" stdDeviation=".8" flood-color="#1d1230" flood-opacity=".38"/></filter></defs>`;
  const sombra = (x, y, rx, ry = 6) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#3d2a4f" opacity=".3" filter="url(#e-difuso)"/>`;
  const pega = s => `<g filter="url(#e-pega)">${s}</g>`;
  const fondo = (w, h, mesa) => `<rect width="${w}" height="${h}" fill="url(#e-pared)"/><rect y="${mesa}" width="${w}" height="${h - mesa}" fill="url(#e-mesa)"/>`;
  const marco = (w, h, s, texto) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${texto}">${defs}${s}</svg>`;

  function lapiz(x, y, giro, color, etiqueta) {
    const r = 11;
    return `<g transform="translate(${x} ${y}) rotate(${giro})">
      <rect x="4" y="${r + 1}" width="168" height="5" rx="2.500" fill="#3d2a4f" opacity=".35" filter="url(#e-difuso)"/>
      <rect width="11" height="${r}" rx="3" fill="#ff9fb8"/><rect x="9" width="9" height="${r}" fill="#d7d3e0"/><path d="M11.500 0v${r}M15 0v${r}" stroke="#9b96a8" stroke-width=".8"/>
      <rect x="18" width="132" height="${r}" fill="${color}"/><path d="M150 0 174 ${r * .38}v${r * .24}L150 ${r}c2-2 2-3 0-${r * .33}c2-2 2-3 0-${r * .33}c2-1 2-2 0-${r * .34}Z" fill="#f3d3a6"/><path d="m167 ${r * .27} 9 ${r * .23}-9 ${r * .23}Z" fill="#3d2a4f"/>
      <g transform="translate(58 0) scale(1.222)">${etiqueta}</g><rect width="174" height="${r}" fill="url(#e-cilV)" clip-path="url(#e-lapiz)"/></g>`;
  }

  const botella = etiqueta => `<path d="M44 34h36v10H44Z" fill="#8f7bd6"/><rect x="38" y="14" width="48" height="24" rx="6" fill="#a996ea"/><path d="M46 14v24M54 14v24M62 14v24M70 14v24M78 14v24" stroke="#8f7bd6" stroke-width="1.600"/>
      <path d="M42 42h40c10 3 14 12 14 24v124c0 8-5 13-13 13H41c-8 0-13-5-13-13V66c0-12 4-21 14-24Z" fill="#cfc2ff"/>
      <g transform="translate(34 92) scale(1.250)">${pega(etiqueta)}</g>
      <path d="M42 42h40c10 3 14 12 14 24v124c0 8-5 13-13 13H41c-8 0-13-5-13-13V66c0-12 4-21 14-24Z" fill="url(#e-cil)"/><rect x="38" y="14" width="48" height="24" rx="6" fill="url(#e-cil)"/>`;
  const recorteLapiz = '<clipPath id="e-lapiz"><path d="M0 0h150l24 4.200v2.600L150 11H0Z"/></clipPath>';

  // op: datos del diseño; pieza(w, h, i) dibuja una etiqueta de ese tamaño.
  function cosas(op) {
    const p = Etiquetas.PALETAS[op.paleta], n = p.colores.length;
    const pieza = (w, h, i) => Etiquetas.etiqueta({ ...op, w, h, color: p.colores[i % n], tinta: p.tinta });
    return marco(250, 290, `${fondo(250, 290, 150)}${recorteLapiz}
      ${sombra(62, 203, 42)}${sombra(172, 200, 74, 8)}
      ${botella(pieza(45, 32, 4))}
      <path d="M146 100c0-22 52-22 52 0" fill="none" stroke="#e98fae" stroke-width="8" stroke-linecap="round"/>
      <rect x="108" y="98" width="128" height="102" rx="17" fill="#ffb3cb"/><path d="M108 128h128" stroke="#e98fae" stroke-width="2.600"/><rect x="164" y="121" width="16" height="15" rx="4" fill="#fff"/><rect x="108" y="98" width="128" height="102" rx="17" fill="url(#e-luz)"/>
      <g transform="translate(138.500 144) scale(1.500)">${pega(pieza(45, 32, 2))}</g>
      ${lapiz(24, 226, -3, '#ffd447', pieza(45, 9, 0))}${lapiz(54, 246, 2, '#6fc7a0', pieza(45, 9, 1))}${lapiz(30, 268, -1.500, '#7fb2f5', pieza(45, 9, 3))}`, `Stickers a nombre de ${Etiquetas.escapar(op.nombre)} puestos en una botella, una lonchera y tres lápices`);
  }

  function libretas(op) {
    const p = Etiquetas.PALETAS[op.paleta], F = Etiquetas.FORMATOS[op.formato], ramos = op.ramos.length ? op.ramos : [''], n = ramos.length;
    const tapas = ['#b9a6f5', '#8fcdf5', '#f59fbd'];
    return (x, y, giro, i) => {
      const ramo = ramos[i % n], k = Math.min(1.35, 122 / F.w), w = F.w * k;
      return `<g transform="translate(${x} ${y}) rotate(${giro})"><rect x="3" y="7" width="150" height="200" rx="7" fill="#3d2a4f" opacity=".35" filter="url(#e-difuso)"/>
        <rect x="4" y="3" width="148" height="200" rx="6" fill="#fff"/><path d="M151 8v190M149.500 8v190" stroke="#d9d3e6" stroke-width=".7"/>
        <rect width="148" height="200" rx="7" fill="${tapas[i]}"/><path d="M15 0v200" stroke="#1d1230" stroke-opacity=".13" stroke-width="2"/>
        ${[0, 1, 2, 3].map(j => `<circle cx="${35 + j * 31}" cy="${172 + (j % 2) * 9}" r="5" fill="#fff" opacity=".28"/>`).join('')}
        <rect width="148" height="200" rx="7" fill="url(#e-luz)"/>
        <g transform="translate(${18 + (128 - w) / 2} 42) scale(${k})">${pega(Etiquetas.cuaderno({ ...op, w: F.w, h: F.h, color: p.colores[(n > 1 ? i % n : i) % p.colores.length], tinta: p.tinta, ramo, dibujo: op.porRamo && ramo ? Etiquetas.RAMOS[ramo] || 'lapiz' : op.dibujo }))}</g>
        ${Array.from({ length: 13 }, (_, j) => `<circle cx="8" cy="${13 + j * 14.500}" r="2.300" fill="#1d1230" opacity=".5"/><path d="M8 ${13 + j * 14.5}c-13-1-13-8 0-7" fill="none" stroke="#a5a0b3" stroke-width="2.200" stroke-linecap="round"/>`).join('')}</g>`;
    };
  }
  function cuadernos(op) {
    const uno = libretas(op);
    return marco(250, 290, `<rect width="250" height="290" fill="url(#e-mesa)"/>${uno(88, 4, 9, 1)}${uno(24, 72, -5, 0)}`, 'Etiquetas puestas en dos cuadernos');
  }

  const seis = ['#ffd447', '#6fc7a0', '#7fb2f5', '#f59fbd', '#b9a6f5', '#ffae7a'];
  const angosta = op => { const p = Etiquetas.PALETAS[op.paleta]; return i => Etiquetas.etiqueta({ ...op, w: 45, h: 9, color: p.colores[i % p.colores.length], tinta: p.tinta }); };
  function lapices(op) {
    const pieza = angosta(op);
    return marco(250, 290, `<rect width="250" height="290" fill="url(#e-mesa)"/>${recorteLapiz}
      ${seis.map((c, i) => `<g transform="translate(${[14, 26, 8, 22, 12, 28][i]} ${26 + i * 43}) scale(1.200)">${lapiz(0, 0, [-2, 1.5, -1, 2, -1.5, 1][i], c, pieza(i + 1))}</g>`).join('')}`, `Etiquetas a nombre de ${Etiquetas.escapar(op.nombre)} puestas en seis lápices`);
  }
  function pack(op) {
    const p = Etiquetas.PALETAS[op.paleta], pieza = angosta(op);
    return marco(250, 290, `${fondo(250, 290, 150)}${recorteLapiz}<g transform="translate(76 -2)">${libretas(op)(14, 14, 4, 0)}</g>${sombra(56, 219, 42)}<g transform="translate(-6 16)">${botella(Etiquetas.etiqueta({ ...op, w: 45, h: 32, color: p.colores[4 % p.colores.length], tinta: p.tinta }))}</g>
      ${lapiz(20, 236, -2, seis[0], pieza(1))}${lapiz(48, 256, 1.5, seis[1], pieza(2))}${lapiz(26, 274, -1, seis[2], pieza(3))}`, `Pack escolar a nombre de ${Etiquetas.escapar(op.nombre)} en una botella, un cuaderno y tres lápices`);
  }

  function sellos(op) {
    const p = Etiquetas.PALETAS[op.paleta], n = p.colores.length;
    const pieza = (mm, i) => pega(Etiquetas.sello({ ...op, mm, color: p.colores[i % n], tinta: p.tinta }));
    return marco(250, 290, `${fondo(250, 290, 120)}${sombra(158, 172, 84, 9)}${sombra(52, 175, 42, 7)}
      <path d="m92 72 14-22h108l16 22Z" fill="url(#e-kraft2)"/><rect x="92" y="72" width="138" height="98" rx="2" fill="url(#e-kraft)"/><path d="M150 50h22l2 22v98h-26V72Z" fill="#fff" opacity=".34"/><path d="M92 73h138" stroke="#8f6438" stroke-width="1.200" opacity=".6"/>
      <g transform="translate(131 88)">${pieza(60, 0)}</g>
      <path d="M20 64h62l3 108H17Z" fill="#fff"/><path d="M20 64h62l.6 22H19.400Z" fill="#efe9f8"/><path d="M20 64h62l3 108H17Z" fill="url(#e-luz)"/><path d="M34 64c0-26 34-26 34 0" fill="none" stroke="#b92763" stroke-width="2.600"/>
      <g transform="translate(30 96)">${pieza(42, 1)}</g>
      <g transform="translate(46 188) rotate(-5)"><rect x="2" y="5" width="150" height="88" rx="4" fill="#3d2a4f" opacity=".35" filter="url(#e-difuso)"/><rect width="150" height="88" rx="4" fill="#fdf6ff"/><path d="M2 88 60 40M148 88 90 40" stroke="#d9cfe8" stroke-width="1.300"/><path d="M1 2h148L81 52c-4 3-8 3-12 0Z" fill="#fff" stroke="#d9cfe8" stroke-width="1.300" stroke-linejoin="round"/><rect width="150" height="88" rx="4" fill="url(#e-luz)" opacity=".5"/><g transform="translate(52 24)">${pieza(46, 2)}</g></g>`, 'Sellos puestos en una caja, una bolsa y un sobre');
  }

  function foto(op) {
    const p = Etiquetas.PALETAS[op.paleta], n = p.colores.length;
    const pieza = (mm, i) => pega(Etiquetas.sello({ ...op, mm, color: p.colores[i % n], tinta: p.tinta }));
    return marco(250, 290, `${fondo(250, 290, 150)}${sombra(130, 186, 110, 8)}
      <rect x="26" y="34" width="198" height="138" rx="10" fill="url(#e-metal)"/><rect x="27" y="35" width="196" height="136" rx="9" fill="none" stroke="#fff" stroke-opacity=".7"/><path d="M14 172h222l-5 10c-1 2-3 3-5 3H24c-2 0-4-1-5-3Z" fill="#b8b4c5"/><path d="M14 172h222" stroke="#fff" stroke-width="1.500"/>
      <g transform="translate(44 50) rotate(-7 32 32)">${pieza(66, 0)}</g><g transform="translate(134 82) rotate(6 32 32)">${pieza(72, 1)}</g>
      ${sombra(74, 272, 42)}<path d="M100 212c30-4 30 42 0 38" fill="none" stroke="#efe9f8" stroke-width="8"/><path d="M42 200h62v58c0 8-6 13-13 13H55c-7 0-13-5-13-13Z" fill="#fff"/><g transform="translate(50 212)">${pieza(46, 2)}</g><path d="M42 200h62v58c0 8-6 13-13 13H55c-7 0-13-5-13-13Z" fill="url(#e-cil)" opacity=".75"/><ellipse cx="73" cy="200" rx="31" ry="5" fill="#e2dbef"/>
      <g transform="translate(154 208) rotate(7)"><rect x="2" y="4" width="70" height="70" rx="6" fill="#3d2a4f" opacity=".3" filter="url(#e-difuso)"/><rect width="70" height="70" rx="6" fill="#ffc9de"/><rect width="70" height="70" rx="6" fill="url(#e-luz)"/><g transform="translate(10 10)">${pieza(50, 3)}</g></g>`, 'Tu foto en stickers puestos en un computador, un tazón y una libreta');
  }
  return { lapices, pack, cosas, cuadernos, sellos, foto };
})();
