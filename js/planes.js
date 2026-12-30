// Dos productos que son más que una plancha repetida:
// «Ya lo hice» (hojas semanales + stickers) y el kit para emprendedores.
const Planes = (() => {
  const E = Etiquetas, { linea, enDos, figuraDibujo, borde, rejilla, marco } = E, TINTA = '#3d2a4f';

  /* ---------- Ya lo hice ---------- */
  const TAREAS = {
    'Lavarme los dientes': 'diente', 'Hacer mi cama': 'cama', 'Ordenar mi mochila': 'mochila', 'Hacer las tareas': 'lapiz',
    'Ordenar mis juguetes': 'cajon', 'Vestirme solo': 'polera', 'Vestirme sola': 'polera', 'Lavarme las manos': 'jabon', 'Comer toda mi comida': 'plato', 'Probar algo nuevo': 'palta',
    'Bañarme': 'gota', 'Leer un rato': 'libro', 'Acostarme a la hora': 'luna', 'Levantarme a la hora': 'sol', 'Poner la mesa': 'plato', 'Llevar mi plato': 'vaso',
    'Cuidar a mi mascota': 'pata', 'Regar las plantas': 'maceta', 'Sacar la basura': 'basura', 'Ropa sucia al canasto': 'polera', 'Guardar mis zapatos': 'zapatilla', 'Apagar las pantallas': 'tele',
    'Tomar agua': 'vaso', 'Comer fruta': 'frutilla', 'Hacer deporte': 'futbol', 'Practicar música': 'nota', 'Estudiar': 'calculadora', 'Ser amable': 'corazon'
  };
  const EDADES = {
    chicos: { nombre: '3 a 5 años', tareas: ['Lavarme los dientes', 'Lavarme las manos', 'Ordenar mis juguetes', 'Comer toda mi comida', 'Acostarme a la hora'] },
    medianos: { nombre: '6 a 9 años', tareas: ['Lavarme los dientes', 'Hacer mi cama', 'Ordenar mi mochila', 'Hacer las tareas', 'Ordenar mis juguetes', 'Acostarme a la hora'] },
    grandes: { nombre: '10 años o más', tareas: ['Lavarme los dientes', 'Hacer mi cama', 'Ordenar mi mochila', 'Estudiar', 'Leer un rato', 'Apagar las pantallas', 'Poner la mesa'] }
  };
  // Lo que se escribe a mano también recibe un dibujo, si se reconoce de qué trata.
  const PISTAS = [[/dient/, 'diente'], [/cama/, 'cama'], [/mochila|colacion|lonchera/, 'mochila'], [/tarea|estudi|escrib/, 'lapiz'], [/juguet|pieza|orden/, 'cajon'], [/ropa|vestir|uniforme/, 'polera'], [/mano|jabon/, 'jabon'],
    [/banar|ducha|agua/, 'gota'], [/leer|libro|lectura/, 'libro'], [/dorm|acost|siesta/, 'luna'], [/despert|levant/, 'sol'], [/perr|gat|mascota/, 'pata'], [/plant|regar/, 'maceta'], [/basura|recicl/, 'basura'], [/zapat/, 'zapatilla'],
    [/pantalla|tele|celular|tablet|juego/, 'tele'], [/comer|comida|almuerzo|desayun|mesa|loza|plato/, 'plato'], [/fruta|verdura/, 'frutilla'], [/deport|futbol|entren|correr/, 'futbol'], [/music|piano|guitarra|cantar/, 'nota']];
  const icono = t => { if (Object.hasOwn(TAREAS, t)) return TAREAS[t]; const s = t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''), p = PISTAS.find(([r]) => r.test(s)); return p ? p[1] : 'estrella'; };

  const SEMANAS = 4, MAX_TAREAS = 9, LOGRO = { mm: 18, col: 9, fil: 11, sep: 3 }, PREMIO = { mm: 36, n: 4 };
  const POR_PLANCHA = LOGRO.col * LOGRO.fil;
  const ELOGIOS = ['¡Lo hice!', '¡Bien!', '¡Bravo!', '¡Súper!', '¡Genial!', '¡Eso!'];
  const DIAS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  // Un pack alcanza para pegar un sticker por tarea, todos los días del mes.
  const planchasLogros = n => Math.ceil((n || 6) * 7 * SEMANAS / POR_PLANCHA);

  const logro = (op, i, x, y, mm) => { const p = E.PALETAS[op.paleta]; return E.sello({ ...op, x, y, mm, uno: ELOGIOS[i % ELOGIOS.length], dos: '', grande: true, color: p.colores[i % p.colores.length], tinta: p.tinta, foto: op.fotos && E.turno(op.fotos, i), logo: '' }); };
  const completa = (op, i, x, y, mm) => { const p = E.PALETAS[op.paleta]; return E.sello({ ...op, x, y, mm, uno: '¡Semana', dos: 'completa!', color: p.colores[i % p.colores.length], tinta: p.tinta, foto: op.fotos && E.turno(op.fotos, i), logo: '' }); };

  // El interior de la hoja semanal, en milímetros. «pegados» la muestra en uso.
  function semana(op, n = 0, pegados = 0) {
    const p = E.PALETAS[op.paleta], color = p.colores[n % p.colores.length], suave = p.colores[(n + 1) % p.colores.length], osc = p.tinta === '#ffffff' ? TINTA : p.tinta, clara = p.tinta === '#ffffff';
    const filas = op.tareas.length ? op.tareas : Array(6).fill(''), alto = Math.min(40, 188 / filas.length), X = 8, TX = 56, CX = (191 - TX) / 7, Y = 61;
    let s = `<rect width="210" height="297" fill="#fff"/><rect x="${X}" y="8" width="194" height="41" rx="8" fill="${color}"${borde(color, .5)}/>`;
    const con = op.fotos || (E.DIBUJOS[op.dibujo] && E.DIBUJOS[op.dibujo].r), x0 = con ? 50 : 16;
    s += (op.fotos ? E.retrato(E.turno(op.fotos, n), op.forma, 12.5, 11, 35, 35) : con ? `<circle cx="30" cy="28.500" r="17.500" fill="#fff" opacity=".75"/>` + figuraDibujo(op.dibujo, 15, 13.5, 30, 30) : '');
    s += linea('¡Ya lo hice!', op.letra, x0, 17.5, 80, 7.5, p.tinta, 'start') + linea(op.nombre, op.letra, x0, 31, 92, 15, p.tinta, 'start') + linea('Semana del ________ al ________', op.letra, x0, 43, 92, 4.4, p.tinta, 'start');
    s += `<rect x="150" y="14" width="44" height="29" rx="6" fill="#fff" opacity=".85"/>` + linea('Semana', op.letra, 172, 20.5, 38, 5.5, osc) + linea(String(n + 1), op.letra, 172, 33, 38, 17, osc);
    DIAS.forEach((d, i) => { s += linea(d, op.letra, X + TX + CX * (i + .5), 55.5, CX - 2, 6, osc); });
    filas.forEach((t, f) => {
      const y = Y + f * alto, c = y + alto / 2, d = Math.min(18.2, alto - 1.6), ic = Math.min(15, alto - 5);
      s += `<rect x="${X}" y="${(y + .6).toFixed(2)}" width="194" height="${(alto - 1.2).toFixed(2)}" rx="5" fill="${f % 2 ? suave : color}" opacity="${clara ? .16 : .42}"/>`;
      s += t ? figuraDibujo(icono(t), X + 2.5, c - ic / 2, 15, ic) + E.renglonesTarea(t, op.letra, X + 20, c, TX - 21, 5.4, osc) : `<path d="M${X + 6} ${(c + 4).toFixed(2)}h${TX - 12}" stroke="${osc}" stroke-width=".5" opacity=".55"/>`;
      for (let i = 0; i < 7; i++) {
        const cx = X + TX + CX * (i + .5), k = f * 7 + i;
        s += `<circle cx="${cx.toFixed(2)}" cy="${c.toFixed(2)}" r="${(d / 2).toFixed(2)}" fill="#fff" stroke="${osc}" stroke-width=".45" stroke-dasharray="1.6 1.4" stroke-opacity=".55"/>`;
        if (i * filas.length + f < pegados) s += `<g transform="rotate(${[-7, 5, -3, 8, -5][k % 5]} ${cx} ${c})">${logro(op, k, cx - 9, c - 9, 18)}</g>`;
      }
    });
    const py = Y + filas.length * alto + 4, ph = 289 - py, r = Math.min(36, ph) / 2;
    s += `<rect x="${X}" y="${py}" width="150" height="${ph}" rx="8" fill="${suave}"${borde(suave, .5)}/>` + linea('Mi premio de la semana', op.letra, X + 75, py + 9, 130, 7.5, p.tinta)
      + (op.premio ? linea(op.premio, op.letra, X + 75, py + 9 + (ph - 9) / 2, 136, 13, p.tinta) : `<path d="M${X + 14} ${py + ph - 8}h122" stroke="${p.tinta}" stroke-width=".6" opacity=".6"/>`);
    s += `<circle cx="182" cy="${py + ph / 2}" r="${r}" fill="#fff" stroke="${osc}" stroke-width=".6" stroke-dasharray="2.400 2" stroke-opacity=".6"/>` + linea('Pega aquí tu', op.letra, 182, py + ph / 2 - 3, 25, 4, osc) + linea('sticker grande', op.letra, 182, py + ph / 2 + 3, 27, 4, osc);
    return s;
  }
  const hojaSemana = (op, n) => marco(semana(op, n), `Hoja semanal ${n + 1} de ${E.escapar(op.nombre)}`);
  function planchaLogros(op) {
    const L = LOGRO, G = PREMIO, x0 = (210 - L.col * L.mm - (L.col - 1) * L.sep) / 2, y0 = (297 - G.mm - 5 - L.fil * L.mm - (L.fil - 1) * L.sep) / 2, paso = (210 - 2 * x0 - G.mm) / (G.n - 1);
    let s = '';
    for (let i = 0; i < G.n; i++) s += completa(op, i, x0 + i * paso, y0, G.mm);
    for (let f = 0; f < L.fil; f++) for (let c = 0; c < L.col; c++) s += logro(op, c + f * 4, x0 + c * (L.mm + L.sep), y0 + G.mm + 5 + f * (L.mm + L.sep), L.mm);
    return marco(s, `Plancha A4 con ${POR_PLANCHA} stickers de logro y ${G.n} de semana completa`);
  }

  /* ---------- Kit para emprendedores ---------- */
  const AVISOS = {
    fragil: { nombre: 'Frágil', uno: '¡Frágil!', dos: 'Trátame con cuidado', d: 'vaso' },
    frio: { nombre: 'Mantener en frío', uno: 'Mantener en frío', dos: 'Refrigerar al recibir', d: 'copo' },
    arriba: { nombre: 'Este lado arriba', uno: 'Este lado arriba', dos: 'No me des vuelta', d: 'flechas' },
    mano: { nombre: 'Hecho a mano', uno: 'Hecho a mano', dos: 'Cada pieza es única', d: 'corazon' }
  };
  const KIT = 32;
  const mitades = t => { const p = t.split(' '), m = Math.ceil(p.length / 2); return [p.slice(0, m).join(' '), p.slice(m).join(' ')]; };
  function piezas(op) {
    const p = E.PALETAS[op.paleta], n = p.colores.length, tono = i => p.colores[i % n], t = p.tinta, L = op.letra;
    const placa = (x, y, w, h, c, dentro) => `<g transform="translate(${x} ${y})" data-pieza><rect width="${w}" height="${h}" rx="4" fill="${c}"${borde(c, .4)}/>${dentro}</g>`;
    const emblema = (x, y, l) => op.logo === 'falta' ? `<rect x="${x}" y="${y + l * .2}" width="${l}" height="${l * .6}" rx="2" fill="#fff" stroke="#8d7f99" stroke-width=".4" stroke-dasharray="1.200 1"/>${linea('Tu logo', 'clara', x + l / 2, y + l / 2, l * .8, l * .22, TINTA)}`
      : op.logo ? `<g transform="translate(${x} ${y}) scale(${l / 100})"><use href="#logo-propio"/></g>` : figuraDibujo(op.dibujo, x, y, l, l);
    const vacio = !op.logo && !(E.DIBUJOS[op.dibujo] || {}).r, [a, b] = mitades(op.nombre);
    return {
      marca: (i, x, y, mm) => E.sello({ ...op, x, y, mm, uno: vacio ? a : op.nombre, dos: vacio ? b : '', color: tono(i), tinta: t }),
      gracias: (i, x, y, mm) => E.sello({ ...op, x, y, mm, logo: '', dibujo: 'corazon', color: tono(i), tinta: t }),
      aviso: (i, x, y) => { const v = AVISOS[op.aviso]; return placa(x, y, 96, 26, tono(i), `<circle cx="15" cy="13" r="11" fill="#fff"/>${figuraDibujo(v.d, 7, 5, 16, 16)}${linea(v.uno, L, 60, 9.8, 64, 9, t)}${linea(v.dos, L, 60, 19.3, 62, 4.8, t)}`); },
      red: (i, x, y) => { const cx = vacio ? 48 : 60, w = vacio ? 88 : 64; return placa(x, y, 96, 26, tono(i), (vacio ? '' : emblema(5, 3, 20)) + linea(op.red ? 'Síguenos en' : '¡Vuelve pronto!', L, cx, 8.2, w, op.red ? 5 : 7, t) + linea(op.red || op.nombre, L, cx, 17.8, w, op.red ? 8 : 6, t)); },
      precio: (i, x, y) => placa(x, y, 30, 18, tono(i), linea(op.nombre, L, 15, 3.4, 26, 3, t) + `<rect x="2" y="6.200" width="26" height="9.800" rx="2.500" fill="#fff"/>${linea('$', L, 4, 11.1, 5, 6, t === '#ffffff' ? TINTA : t, 'start')}`),
      envio: (i, x, y) => { const o = t === '#ffffff' ? TINTA : t; return placa(x, y, 96, 40, tono(i), `<rect x="2.500" y="2.500" width="91" height="26" rx="2.500" fill="#fff"/>${linea('Para:', L, 6, 8, 14, 4.4, o, 'start')}${linea('Dirección:', L, 6, 19, 22, 4.4, o, 'start')}<path d="M20 10h69M30 21h59" stroke="${o}" stroke-width=".35" opacity=".6"/>${emblema(4, 29.5, vacio ? 0.01 : 9.5)}${linea(`De: ${op.nombre}`, L, vacio ? 6 : 17, 34.3, vacio ? 84 : 73, 5.2, t, 'start')}`); }
    };
  }
  function planchaKit(op) {
    const z = piezas(op), x0 = 7.5, y0 = 15.5; let y = y0, s = '';
    for (let i = 0; i < 4; i++) s += z.marca(i, x0 + i * 50, y, 45) + z.gracias(i + 2, x0 + i * 50, y + 49, 45);
    y += 98;
    for (let i = 0; i < 2; i++) s += z.aviso(i + 1, x0 + i * 99, y) + z.red(i + 3, x0 + i * 99, y + 30) + z.envio(i, x0 + i * 99, y + 60);
    y += 104;
    for (let f = 0; f < 3; f++) for (let c = 0; c < 6; c++) s += z.precio(c + f, x0 + c * 33, y + f * 21);
    return marco(s, `Plancha A4 con ${KIT} stickers para el negocio ${E.escapar(op.nombre)}`);
  }

  return { TAREAS, EDADES, AVISOS, SEMANAS, MAX_TAREAS, POR_PLANCHA, KIT, PREMIOS: PREMIO.n, planchasLogros, icono, logro, completa, semana, hojaSemana, planchaLogros, piezas, planchaKit };
})();
