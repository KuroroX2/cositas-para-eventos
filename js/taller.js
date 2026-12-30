// Personalizador de stickers: marcar cosas, cuadernos, sellos y fotos.
{
  const E = Etiquetas, $ = id => document.getElementById(id), tiene = (o, k) => Object.hasOwn(o, k);
  const PRODUCTOS = { pack: 'Pack escolar', cosas: 'Marcar cosas', lapices: 'Lápices', cuadernos: 'Cuadernos', sellos: 'Sellos', foto: 'Con tu foto', logros: 'Ya lo hice', negocio: 'Kit para emprendedores' };
  const TEXTOS = { segunda: 26, curso: 16, colegio: 40, uno: 26, dos: 26, premio: 34, red: 30 }, maximo = id => TEXTOS[id] || 30;
  const conRamos = () => e.k === 'cuadernos' || e.k === 'pack', conNombre = () => e.k !== 'sellos' && e.k !== 'foto', deSello = () => e.k === 'sellos' || e.k === 'negocio';
  const N = Ramos.NIVELES, plantilla = () => N[nivel][idioma] || N[nivel].bi;
  let nivel = 'basica', idioma = 'es', tocados = false;
  const FRASES = [['Hecho con', 'cariño'], ['Gracias por', 'tu compra'], ['Un regalo', 'para ti'], ['Gracias', 'por venir'], ['Ábreme', 'con cuidado'], ['Feliz', 'cumpleaños']];
  const inicial = { k: 'cosas', nombre: '', segunda: '', curso: '', colegio: '', ramos: [...N.basica.es.base], tareas: [...Planes.EDADES.medianos.tareas], premio: '', red: '', aviso: 'fragil', veces: null, imagen: 'ramo', figura: 'dibujo', formato: 'mediano', estilo: 'nombre', uno: 'Hecho con', dos: 'cariño', forma: 'circulo', medida: 'mediano', d: 'dino', p: 'dulce', t: 'pop', l: 'estrellitas', h: '', c: 1 };
  const e = { ...inicial };
  let categoria = 'animales', colorElegido = false, pagina = 0, foto = '', zoom = 1, propios = [], vista = 'puesto', hojas = 1, mias = [];

  /* Lo escolar comparte diseño; los sellos y las fotos guardan cada uno el suyo,
     así la marca de un negocio no aparece con el dibujo de los cuadernos. */
  const grupo = k => k === 'sellos' || k === 'foto' || k === 'negocio' ? k : 'escolar', DISENO = ['nombre', 'segunda', 'figura', 'd', 'p', 't', 'l', 'h', 'forma', 'medida', 'uno', 'dos'];
  const guardados = { sellos: { d: 'flor' }, foto: { uno: '', dos: '' }, negocio: { d: 'flor', p: 'rosa', uno: 'Gracias por', dos: 'tu compra' } }, cantidades = {};
  function cambiar(k) {
    const antes = e.k, a = grupo(antes), b = grupo(k);
    cantidades[antes] = e.c;
    if (a !== b) {
      guardados[a] = { colorElegido, ...Object.fromEntries(DISENO.map(x => [x, e[x]])) };
      for (const x of DISENO) e[x] = guardados[b] && x in guardados[b] ? guardados[b][x] : inicial[x];
      colorElegido = !!(guardados[b] && guardados[b].colorElegido);
      E.colorPropio(e.h); categoria = E.DIBUJOS[e.d].c || categoria;
    }
    // El curso escrito en una sección se aprovecha en la otra.
    e.k = k; e.c = cantidades[k] || 1; pagina = 0;
    if (conRamos() && !e.curso && /\d|k[ií]nder|medio|básico/i.test(e.segunda)) e.curso = E.limpiar(e.segunda, 16);
    if ((k === 'cosas' || k === 'lapices') && !e.segunda && e.curso) e.segunda = e.curso;
  }

  /* El diseño viaja después del #, que no se envía al servidor: el link de
     WhatsApp abre la misma plancha, lista para imprimir. */
  const CLAVES = { pack: 'n:nombre cu:curso co:colegio r:ramos v:veces pr:imagen e:estilo', lapices: 'n:nombre a:segunda', cosas: 'n:nombre a:segunda', cuadernos: 'n:nombre cu:curso co:colegio r:ramos v:veces pr:imagen fo:forma f:formato e:estilo', sellos: 'i:figura x:uno y:dos fo:forma m:medida', foto: 'x:uno y:dos fo:forma m:medida', logros: 'n:nombre ta:tareas pm:premio fo:forma', negocio: 'n:nombre i:figura x:uno y:dos re:red av:aviso fo:forma' };
  const pares = k => `${CLAVES[k]} d:d p:p h:h t:t l:l c:c`.split(' ').map(x => x.split(':'));
  const IMAGENES = { ramo: 'Un dibujo por ramo', dibujo: 'El mismo dibujo', foto: 'Tu foto en todos' }, CORTAS = { ramo: '1', dibujo: '0', foto: 'f' };
  const FIGURAS = { dibujo: 'Un dibujo', logo: 'Tu logo', texto: 'Solo texto' };
  const usaLogo = () => deSello() && e.figura === 'logo', usaFoto = () => e.k === 'foto' || usaLogo() || (conRamos() && e.imagen === 'foto');
  const AVISOS = Object.fromEntries(Object.entries(Planes.AVISOS).map(([k, a]) => [k, a.nombre]));
  const OPCIONES = { aviso: AVISOS, imagen: IMAGENES, figura: FIGURAS, d: E.DIBUJOS, p: E.PALETAS, t: E.LETRAS, l: E.LAMINADOS, formato: E.FORMATOS, estilo: E.ESTILOS, forma: E.FORMAS, medida: E.MEDIDAS };
  function leer() {
    const h = location.hash.slice(1), atajos = { 'pack-escolar': 'pack', 'marcar-cosas': 'cosas', lapices: 'lapices', cuadernos: 'cuadernos', sellos: 'sellos', 'a-tu-gusto': 'foto', 'ya-lo-hice': 'logros', emprendedores: 'negocio' };
    if (tiene(atajos, h)) { if (atajos[h] !== e.k) cambiar(atajos[h]); return; }
    const q = new URLSearchParams(h);
    if (tiene(PRODUCTOS, q.get('k'))) {
      if (q.get('k') !== e.k) cambiar(q.get('k'));
      // Lo que el link no trae estaba vacío o en su valor inicial.
      for (const [, larga] of pares(e.k)) e[larga] = larga === 'nombre' || tiene(TEXTOS, larga) ? '' : larga === 'ramos' || larga === 'tareas' ? [] : inicial[larga];
    }
    for (const [corta, larga] of pares(e.k)) {
      if (!q.has(corta)) continue;
      const v = q.get(corta);
      if (larga === 'nombre') e.nombre = E.limpiar(v);
      else if (larga === 'h') { if (/^[0-9a-f]{6}$/i.test(v)) { e.h = `#${v}`; E.colorPropio(e.h); } }
      else if (larga === 'veces') e.veces = v.split('.').map(x => Math.min(99, Math.max(0, parseInt(x, 10) || 0)));
      else if (tiene(TEXTOS, larga)) e[larga] = E.limpiar(v, TEXTOS[larga]);
      else if (larga === 'ramos') e.ramos = [...new Set(v.split('|').map(r => E.limpiar(r, 40)).filter(Boolean))].slice(0, 24);
      else if (larga === 'tareas') e.tareas = [...new Set(v.split('|').map(r => E.limpiar(r, 28)).filter(Boolean))].slice(0, Planes.MAX_TAREAS);
      else if (larga === 'imagen') e.imagen = Object.keys(CORTAS).find(k => CORTAS[k] === v) || 'ramo';
      else if (larga === 'c') { const c = parseInt(v, 10); if (c >= 1 && c <= 50) e.c = c; }
      else if (tiene(OPCIONES[larga], v)) e[larga] = v;
    }
    if (e.veces && e.veces.length !== e.ramos.length) e.veces = null;
    if (q.has('p')) colorElegido = true;
    if (q.has('r')) { tocados = true; ubicar(); }
    propios = e.ramos.filter(r => !tiene(E.RAMOS, r)); mias = e.tareas.filter(t => !tiene(Planes.TAREAS, t));
  }
  // Un link guardado abre en el nivel e idioma que más se le parecen.
  function ubicar() {
    let mejor = 0;
    for (const n in N) for (const i in Ramos.IDIOMAS) if (N[n][i]) { const b = N[n][i].base, x = b.filter(y => e.ramos.includes(y)).length, c = x / (b.length + e.ramos.length - x); if (c > mejor) { mejor = c; nivel = n; idioma = i; } }
  }
  function enlace() {
    const q = new URLSearchParams({ k: e.k });
    for (const [corta, larga] of pares(e.k)) { const v = larga === 'ramos' || larga === 'tareas' ? e[larga].join('|') : larga === 'imagen' ? CORTAS[e.imagen] : larga === 'veces' ? (e.veces || []).join('.') : larga === 'h' ? (e.p === 'propio' ? e.h.slice(1) : '') : e[larga]; if (v !== '') q.set(corta, v); }
    return `${location.origin}/stickers/#${q}`;
  }
  let espera;
  const guardar = () => { clearTimeout(espera); espera = setTimeout(() => history.replaceState(null, '', enlace()), 300); };

  /* ---------- Plancha ---------- */
  const LAPICES = E.LAPICES.col * E.LAPICES.fil;
  const porCuad = () => { const f = E.FORMATOS[e.k === 'pack' ? 'mediano' : e.formato]; return f.col * f.fil; };
  const suma = () => e.veces.reduce((a, b) => a + b, 0);
  const hojasRamos = () => Math.max(1, Math.ceil((e.veces ? suma() : e.ramos.length) / porCuad()));
  // Cuántas etiquetas trae cada unidad pedida: una hoja, o un pack completo.
  const porHoja = () => e.k === 'pack' ? E.TOTAL + LAPICES + porCuad() * hojasRamos() : e.k === 'cosas' ? E.TOTAL : e.k === 'lapices' ? LAPICES : e.k === 'cuadernos' ? porCuad() : e.k === 'negocio' ? Planes.KIT : e.k === 'logros' ? planchas() * (Planes.POR_PLANCHA + Planes.PREMIOS) : E.MEDIDAS[e.medida].col * E.MEDIDAS[e.medida].fil;
  const planchas = () => Planes.planchasLogros(e.tareas.length);
  const minimo = () => e.k === 'cuadernos' ? hojasRamos() : 1;
  // Reparto automático: los ramos se turnan hasta llenar las hojas.
  const reparto = () => { const n = porCuad() * (e.k === 'pack' ? hojasRamos() : Math.max(e.c, hojasRamos())), r = e.ramos.length; return e.ramos.map((_, i) => Math.floor(n / r) + (i < n % r ? 1 : 0)); };
  function base() {
    const op = { paleta: e.p, letra: e.t, dibujo: e.d, nombre: e.nombre || (conRamos() ? 'Tu nombre' : e.k === 'negocio' ? 'Tu negocio' : 'Su nombre'), segunda: e.k === 'pack' ? e.curso : e.segunda, curso: e.curso, colegio: e.colegio, ramos: e.ramos, porRamo: e.imagen === 'ramo', formato: e.k === 'pack' ? 'mediano' : e.formato, estilo: e.estilo, uno: e.uno, dos: e.dos, forma: e.forma, medida: e.medida, tareas: e.tareas, premio: e.premio, red: e.red, aviso: e.aviso };
    if (conRamos() && e.veces) op.orden = e.ramos.flatMap((r, i) => Array(e.veces[i]).fill(r));
    if (e.k === 'foto') Object.assign(op, { dibujo: 'ninguno', foto });
    else if (deSello() && e.figura !== 'dibujo') Object.assign(op, { dibujo: 'ninguno', logo: e.figura === 'logo' && (foto || 'falta') });
    else if (conRamos() && usaFoto()) Object.assign(op, { conFoto: true, foto });
    return op;
  }
  const hojaSVG = i => e.k === 'negocio' ? Planes.planchaKit(base()) : e.k === 'logros' ? (i < Planes.SEMANAS ? Planes.hojaSemana(base(), i) : Planes.planchaLogros(base())) : e.k === 'cosas' || (e.k === 'pack' && i === 0) ? E.plancha(base()) : e.k === 'lapices' || (e.k === 'pack' && i === 1) ? E.planchaLapices(base()) : conRamos() ? E.planchaCuadernos(base(), e.k === 'pack' ? i - 2 : i) : E.planchaSellos(base());
  function muestra() {
    const op = base(), p = E.PALETAS[e.p], color = p.colores[0], tinta = p.tinta;
    if (e.k === 'cosas' || e.k === 'pack') return E.suelta({ ...op, w: 45, h: 17 });
    if (e.k === 'logros') return `<svg viewBox="0 0 100 100" aria-hidden="true" class="cuadrada">${Planes.logro(op, 0, 0, 0, 100)}</svg>`;
    if (e.k === 'negocio') return `<svg viewBox="0 0 100 100" aria-hidden="true" class="cuadrada">${Planes.piezas(op).marca(0, 0, 0, 100)}</svg>`;
    if (e.k === 'lapices') return E.suelta({ ...op, w: 45, h: 9 });
    if (e.k === 'cuadernos') { const ramo = e.ramos[0] || ''; return `<svg viewBox="0 0 90 42" aria-hidden="true">${E.cuaderno({ ...op, w: 90, h: 42, color, tinta, ramo, dibujo: e.imagen === 'ramo' && ramo ? E.RAMOS[ramo] || 'lapiz' : e.d })}</svg>`; }
    return `<svg viewBox="0 0 100 100" aria-hidden="true" class="cuadrada">${E.sello({ ...op, mm: 100, color, tinta })}</svg>`;
  }
  function pintar() {
    e.c = Math.max(e.c, minimo());
    const deLogros = e.k === 'logros', paginas = deLogros ? Planes.SEMANAS + planchas() : e.k === 'pack' ? 2 + hojasRamos() : e.k === 'cuadernos' && e.veces ? e.c : e.k === 'cuadernos' && e.ramos.length && (porHoja() % e.ramos.length || e.ramos.length > porHoja()) ? e.c : 1;
    pagina = Math.min(pagina, paginas - 1);
    $('hoja').innerHTML = hojaSVG(pagina) + (deLogros && pagina < Planes.SEMANAS ? '' : `<div class="lamina" data-l="${e.l}"></div>`);
    $('escena').innerHTML = vista === 'puesto' ? Escenas[e.k](base()) : '';
    $('escena').hidden = vista !== 'puesto'; $('hoja').hidden = vista === 'puesto';
    $('vistas').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === vista));
    $('mini').innerHTML = muestra();
    hojas = paginas; $('paginas').hidden = paginas < 2 || vista === 'puesto';
    $('pagina').textContent = `Hoja ${pagina + 1} de ${paginas}${e.k === 'pack' ? `: ${['útiles', 'lápices'][pagina] || 'cuadernos'}` : deLogros ? (pagina < Planes.SEMANAS ? `: semana ${pagina + 1}` : ': stickers') : ''}`;
    $('cantidad').textContent = e.c;
    $('menos').disabled = e.c <= minimo(); $('mas1').disabled = e.c >= 50; $('tope').hidden = e.c < 50;
    const n = porHoja(), total = n * e.c, r = e.ramos.length;
    const packs = e.c === 1 ? 'Un pack' : `${e.c} packs`;
    let resumen = deLogros ? `${packs} para un mes: ${Planes.SEMANAS} hojas semanales y ${n} stickers en ${planchas()} planchas A4` : e.k === 'negocio' ? `${total} stickers para tu negocio en ${e.c === 1 ? 'una hoja A4' : `${e.c} hojas A4`}` : e.k === 'pack' ? `${e.c === 1 ? 'Un pack' : `${e.c} packs`} de ${paginas} hojas A4: ${E.TOTAL} etiquetas para útiles, ${LAPICES} para lápices y ${porCuad() * hojasRamos()} para cuadernos` : `${total} stickers en ${e.c === 1 ? 'una hoja A4' : `${e.c} hojas A4`}`;
    if (e.k === 'cuadernos' && r > 1 && !e.veces) resumen += total % r ? `, ${Math.floor(total / r)} o ${Math.ceil(total / r)} de cada ramo` : `, ${total / r} de cada ramo`;
    $('resumen').textContent = `${resumen}.`;
    $('llega').textContent = deLogros ? 'Las hojas semanales van en papel grueso semibrillo. Los stickers se recortan con tijeras.' : 'Llega la hoja completa, para recortar con tijeras.';
    $('color').textContent = `${E.PALETAS[e.p].uno ? '' : 'Mezcla '}${E.PALETAS[e.p].nombre}`;
    if (conRamos()) cuantas();
    avisos(); botones();
  }

  /* ---------- Cuántas de cada ramo ---------- */
  function cuantas() {
    $('grupoVeces').hidden = !e.ramos.length;
    const v = e.veces || reparto(), n = porCuad() * (e.k === 'pack' ? hojasRamos() : e.c), usadas = v.reduce((a, b) => a + b, 0);
    $('veces').innerHTML = e.ramos.map((r, i) => `<li><span>${E.escapar(r)}</span><span class="cantidad"><button type="button" data-ramo="${i}" data-suma="-1" aria-label="Quitar una de ${E.escapar(r)}"${v[i] ? '' : ' disabled'}>−</button><output>${v[i]}</output><button type="button" data-ramo="${i}" data-suma="1" aria-label="Agregar una de ${E.escapar(r)}">+</button></span></li>`).join('');
    $('cuentaVeces').textContent = !e.veces ? 'Las repartimos parejo. Cambia las que quieras.' : usadas < n ? `Usas ${usadas} de ${n}. ${n - usadas === 1 ? 'La que sobra va' : `Las ${n - usadas} que sobran van`} solo con el nombre.` : `Usas las ${n}. Si agregas más, se suma otra hoja.`;
    $('automatico').hidden = !e.veces;
  }

  /* ---------- Avisos de texto ---------- */
  const visible = x => !x.closest('[hidden]');
  const largos = () => ['nombre', ...Object.keys(TEXTOS)].map($).filter(x => visible(x) && x.value.replace(/\s+/g, ' ').trim().length > maximo(x.id));
  function avisos() {
    const l = largos(), a = $('avisoTexto');
    document.querySelectorAll('.campo[id]').forEach(x => x.toggleAttribute('aria-invalid', l.includes(x)));
    let t = '', x = l[0];
    if (x) t = `No cabe completo: entran ${maximo(x.id)} letras y quedaría “${e[x.id]}”. Acórtalo para poder pedir.`;
    else if (['pack', 'cosas', 'lapices'].includes(e.k) && e.nombre) {
      const op = base(), mm = Math.min(E.letraMenor({ ...op, w: 45, h: 9 }), e.k !== 'lapices' ? E.letraMenor({ ...op, w: 31, h: 11.5 }) : 9);
      if (mm < 2) t = 'Con tanto texto, en las etiquetas más chicas la letra queda muy pequeña. Un nombre más corto se lee mejor.';
      x = $('nombre');
    }
    a.hidden = !t; a.classList.toggle('leve', !l.length); if (a.textContent !== t) a.textContent = t;
    if (x) { const g = x.closest('.grupo'); if (a.parentElement !== g) g.append(a); }
  }

  /* ---------- Controles ---------- */
  const radio = (grupo, valor, actual, dentro, nombre, extra = '') => `<label title="${nombre}" ${extra}><input type="radio" name="${grupo}" value="${valor}"${valor === actual ? ' checked' : ''} aria-label="${nombre}">${dentro}</label>`;
  const mezcla = c => c.length === 1 ? c[0] : `conic-gradient(${c.map((x, i) => `${x} ${i * 60}deg ${i * 60 + 60}deg`).join(',')})`;
  function disenos() {
    $('categorias').innerHTML = Object.entries(Dibujos.CATEGORIAS).map(([k, t]) => `<button type="button" data-c="${k}" aria-pressed="${k === categoria}">${t}</button>`).join('');
    $('disenos').innerHTML = Object.entries(E.DIBUJOS).filter(([, d]) => d.c === categoria || (!d.c && !deSello() && e.k !== 'logros')).map(([k, d]) => radio('d', k, e.d, `${d.r ? Muestras.dibujo(k) : '<b class="sin">Abc</b>'}<span>${d.r ? d.nombre : 'Sin dibujo'}</span>`, d.r ? d.nombre : 'Sin dibujo', `style="--f:${E.PALETAS[d.p].colores[0]}"`)).join('');
  }
  const casilla = r => `<label><input type="checkbox" name="ramo" value="${E.escapar(r)}"${e.ramos.includes(r) ? ' checked' : ''}><span>${E.escapar(r)}</span></label>`;
  function ramos() {
    const p = plantilla(), aparte = [...new Set([...propios, ...e.ramos])].filter(r => !p.base.includes(r) && !p.mas.includes(r));
    $('niveles').innerHTML = Object.entries(N).map(([k, n]) => `<button type="button" data-nivel="${k}" aria-pressed="${k === nivel}">${n.nombre}</button>`).join('');
    $('idiomas').innerHTML = Object.entries(Ramos.IDIOMAS).filter(([k]) => N[nivel][k]).map(([k, t]) => `<button type="button" data-idioma="${k}" aria-pressed="${k === idioma}">${t}</button>`).join('');
    $('ramos').innerHTML = [...p.base, ...p.mas.filter(r => e.ramos.includes(r)), ...aparte].map(casilla).join('');
    const resto = p.mas.filter(r => !e.ramos.includes(r));
    $('masRamos').innerHTML = resto.map(casilla).join(''); $('grupoMas').hidden = !resto.length;
  }
  // Cambiar de plantilla conserva los ramos que la persona escribió a mano.
  function usar(n, i) {
    nivel = n; idioma = N[n][i] ? i : i === 'pyp' ? 'bi' : 'es';
    e.ramos = [...plantilla().base, ...propios.filter(r => e.ramos.includes(r))].slice(0, 24); e.veces = null; e.c = minimo(); pagina = 0;
  }
  // «7° A», «2° medio» o «Kínder» bastan para adivinar la plantilla.
  function adivinar() {
    if (tocados) return;
    const t = e.curso.toLowerCase(), d = parseInt((t.match(/\d/) || [])[0], 10), medio = /medio|media/.test(t);
    const n = /k[ií]nder|^pk|^k\b/.test(t) ? 'kinder' : medio && d >= 3 && d <= 4 ? 'superior' : medio && d ? 'media' : d === 7 || d === 8 ? 'septimo' : d >= 1 && d <= 6 ? 'basica' : '';
    if (n && n !== nivel) { usar(n, idioma); ramos(); }
  }
  function tareas() {
    const T = Planes.TAREAS, igual = a => a.length === e.tareas.length && a.every(t => e.tareas.includes(t)), marca = t => `<label><input type="checkbox" name="tarea" value="${E.escapar(t)}"${e.tareas.includes(t) ? ' checked' : ''}><span>${E.escapar(t)}</span></label>`;
    $('edades').innerHTML = Object.entries(Planes.EDADES).map(([k, x]) => `<button type="button" data-edad="${k}" aria-pressed="${igual(x.tareas)}">${x.nombre}</button>`).join('');
    $('tareas').innerHTML = [...Object.keys(T), ...new Set([...mias, ...e.tareas.filter(t => !tiene(T, t))])].map(marca).join('');
    const n = e.tareas.length; $('cuentaTareas').textContent = !n ? 'Sin tareas marcadas, la hoja va con líneas para escribirlas a mano.' : n >= Planes.MAX_TAREAS ? `Ya van ${n}, el máximo que cabe. Quita una para poner otra.` : `${n} ${n === 1 ? 'tarea' : 'tareas'}. Caben hasta ${Planes.MAX_TAREAS}.`;
  }
  function estilos() {
    const p = E.PALETAS[e.p];
    $('estilos').innerHTML = Object.entries(E.ESTILOS).map(([k, t], i) => radio('estilo', k, e.estilo, `<svg viewBox="0 0 90 42" aria-hidden="true">${E.cuaderno({ ...base(), w: 90, h: 42, estilo: k, color: p.colores[i % p.colores.length], tinta: p.tinta, ramo: 'Ciencias', curso: e.curso || '2° B', dibujo: e.imagen === 'ramo' ? 'matraz' : e.d })}</svg><span>${t}</span>`, t)).join('');
  }
  function controles() {
    document.querySelectorAll('[data-para]').forEach(x => { x.hidden = !x.dataset.para.split(' ').includes(e.k); });
    $('grupoDisenos').hidden = e.k === 'foto' || (e.k === 'cuadernos' && e.imagen !== 'dibujo') || (deSello() && e.figura !== 'dibujo');
    $('grupoFoto').hidden = !usaFoto();
    $('grupoFormas').hidden = !(deSello() || e.k === 'logros' || usaFoto()) || (e.k === 'pack' && !usaFoto());
    $('tituloFoto').textContent = usaLogo() ? 'Tu logo' : 'Tu foto'; $('nombreFoto').textContent = `${foto ? 'Cambiar' : 'Elegir'} ${usaLogo() ? 'logo' : 'foto'}`;
    $('ayudaFoto').textContent = usaLogo() ? 'Mejor si es un PNG sin fondo. El archivo no sale de tu equipo: después nos lo mandas por WhatsApp.' : 'Sirve una cara o tu mascota. La foto no sale de tu equipo: después nos la mandas por WhatsApp.';
    $('ajuste').hidden = !foto || usaLogo();
    $('tituloMas').textContent = e.k === 'cuadernos' || e.k === 'sellos' || e.k === 'foto' ? 'Tamaño, letra y brillo' : 'Letra y brillo';
    $('etiquetaNombre').textContent = e.k === 'negocio' ? '¿Cómo se llama tu negocio?' : '¿Qué nombre ponemos?'; $('nombre').placeholder = e.k === 'negocio' ? 'Ej.: Dulces Martina' : 'Ej.: Martina Rojas';
    $('tituloFrase').textContent = e.k === 'negocio' ? '¿Qué dice el sello para agradecer?' : '¿Qué dice?'; $('tituloFigura').textContent = e.k === 'negocio' ? '¿Qué imagen lleva tu marca?' : '¿Qué lleva el sello?'; $('tituloForma').textContent = e.k === 'logros' ? 'Forma de los stickers' : 'Forma';
    $('avisosKit').innerHTML = Object.entries(AVISOS).map(([k, t]) => radio('aviso', k, e.aviso, `<b>${t}</b>`, t)).join(''); tareas();
    $('t-cant').textContent = e.k === 'logros' ? '¿Cuántos packs de un mes?' : e.k === 'pack' ? '¿Cuántos packs?' : '¿Cuántas hojas?';
    $('tituloDiseno').textContent = e.k === 'pack' && e.imagen !== 'dibujo' ? 'Elige un diseño para los útiles' : 'Elige un diseño';
    $('figuras').innerHTML = Object.entries(FIGURAS).map(([k, t]) => radio('figura', k, e.figura, `<b>${t}</b>`, t)).join('');
    // La foto se pide junto a la opción que la necesita.
    const ancla = $(conRamos() ? 'grupoImagen' : deSello() ? 'grupoFigura' : 'grupoNombre');
    if (ancla.nextElementSibling !== $('grupoFoto')) ancla.after($('grupoFoto'));
    $('imagenes').innerHTML = Object.entries(IMAGENES).map(([k, t]) => radio('imagen', k, e.imagen, `<b>${t}</b>`, t)).join('');
    $('secciones').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === e.k));
    for (const id of ['nombre', ...Object.keys(TEXTOS)]) if (E.limpiar($(id).value, maximo(id)) !== e[id]) $(id).value = e[id];
    disenos(); ramos(); estilos();
    $('paletas').innerHTML = Object.entries(E.PALETAS).filter(([k]) => k !== 'propio' || e.p === k).map(([k, p]) => radio('p', k, e.p, `<i style="background:${mezcla(p.colores)}"></i>`, p.uno ? p.nombre : `Mezcla ${p.nombre}`)).join('') + `<label class="propio" title="Elige tu color"><input type="color" id="colorPropio" value="${E.PALETAS.propio.colores[0]}" aria-label="Elige tu color exacto"><span>Elegir color</span></label>`;
    $('letras').innerHTML = Object.entries(E.LETRAS).map(([k, t]) => radio('t', k, e.t, `<span style="font:${t.peso} 19px/1.4 '${t.familia}'">${t.nombre}</span>`, t.nombre)).join('');
    $('laminados').innerHTML = Object.entries(E.LAMINADOS).map(([k, l]) => radio('l', k, e.l, `<b>${l.nombre}</b><small>${l.texto}</small>`, l.nombre)).join('');
    $('formatos').innerHTML = Object.entries(E.FORMATOS).map(([k, f]) => radio('formato', k, e.formato, `<b>${f.nombre}</b><small>${f.cm}, ${f.col * f.fil} por hoja</small>`, f.nombre)).join('');
    $('medidas').innerHTML = Object.entries(E.MEDIDAS).map(([k, m]) => radio('medida', k, e.medida, `<b>${m.nombre}</b><small>${m.col * m.fil} por hoja</small>`, m.nombre)).join('');
    $('formas').innerHTML = Object.entries(E.FORMAS).map(([k, f]) => radio('forma', k, e.forma, `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${f.d}" fill="${E.PALETAS[e.p].colores[0]}"/></svg><span>${f.nombre}</span>`, f.nombre)).join('');
  }
  function todo() { controles(); pintar(); }
  const enfocar = sel => { const x = document.querySelector(sel); if (x) x.focus({ preventScroll: true }); };

  $('frases').innerHTML = FRASES.map((f, i) => `<button type="button" data-frase="${i}">${f.join(' ')}</button>`).join('');

  $('secciones').addEventListener('click', ev => {
    const b = ev.target.closest('[data-k]'); if (!b || b.dataset.k === e.k) return;
    cambiar(b.dataset.k); $('error').hidden = true;
    todo(); guardar();
  });
  $('taller').addEventListener('input', ev => {
    const { id, value } = ev.target;
    if (id === 'nombre' || tiene(TEXTOS, id)) {
      e[id] = E.limpiar(value, maximo(id));
      if (e.nombre) $('error').hidden = true;
      if (id === 'curso') adivinar();
      if (conRamos()) estilos();
      pintar(); guardar();
    }
    if (id === 'colorPropio') { e.h = value; e.p = 'propio'; colorElegido = true; E.colorPropio(value); pintar(); guardar(); }
    if (id === 'zoom') { zoom = +value; E.ponerFoto(foto, zoom); }
  });
  $('taller').addEventListener('change', ev => {
    const { name, value, id } = ev.target;
    if (name === 'tarea') {
      if (ev.target.checked && e.tareas.length >= Planes.MAX_TAREAS) { ev.target.checked = false; return; }
      e.tareas = ev.target.checked ? [...e.tareas, value] : e.tareas.filter(x => x !== value);
      tareas(); pintar(); guardar(); const x = [...document.querySelectorAll('input[name=tarea]')].find(y => y.value === value); if (x) x.focus({ preventScroll: true });
      return;
    }
    if (name === 'ramo') {
      if (ev.target.checked && e.ramos.length >= 24) { ev.target.checked = false; return; }
      e.ramos = ev.target.checked ? [...e.ramos, value] : e.ramos.filter(x => x !== value);
      tocados = true; e.veces = null; e.c = minimo(); pagina = 0; ramos(); pintar(); guardar();
      const x = [...document.querySelectorAll('input[name=ramo]')].find(y => y.value === value); if (x && visible(x)) x.focus({ preventScroll: true });
      return;
    }
    if (id === 'colorPropio') { controles(); return; }
    if (id === 'archivo') { cargar(ev.target.files[0]); return; }
    if (!tiene(OPCIONES, name)) return;
    e[name] = value;
    // Cada dibujo trae sus colores, hasta que la persona elige otros.
    if (name === 'p') colorElegido = true;
    if (name === 'd' && !colorElegido) e.p = E.DIBUJOS[value].p;
    if (name === 'formato') { e.c = minimo(); pagina = 0; }
    todo(); guardar(); enfocar(`input[name="${name}"][value="${value}"]`);
  });
  $('taller').addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    const { edad } = b.dataset;
    if (edad) { e.tareas = [...Planes.EDADES[edad].tareas]; pagina = 0; tareas(); pintar(); guardar(); enfocar(`[data-edad="${edad}"]`); }
    const { c, lista, nivel: n, idioma: i, frase, ramo, suma: mas } = b.dataset;
    if (ramo) {
      const antes = e.veces || reparto(), nuevo = antes.map((x, i) => i === +ramo ? Math.max(0, Math.min(99, x + +mas)) : x);
      if (Math.ceil(nuevo.reduce((a, b) => a + b, 0) / porCuad()) > 50) return;
      e.veces = nuevo; pintar(); guardar(); enfocar(`[data-ramo="${ramo}"][data-suma="${mas}"]`);
    }
    if (c) { categoria = c; disenos(); enfocar(`[data-c="${c}"]`); }
    if (n || i) { tocados = true; usar(n || nivel, i || idioma); ramos(); pintar(); guardar(); enfocar(n ? `[data-nivel="${n}"]` : `[data-idioma="${i}"]`); }
    if (lista !== undefined) { tocados = true; e.ramos = []; e.veces = null; e.c = minimo(); pagina = 0; ramos(); pintar(); guardar(); }
    if (frase) { [e.uno, e.dos] = FRASES[frase]; $('uno').value = e.uno; $('dos').value = e.dos; pintar(); guardar(); }
  });
  function agregarRamo() {
    const r = E.limpiar($('otroRamo').value, 40); if (!r) return;
    const igual = [...Object.keys(E.RAMOS), ...propios].find(x => x.toLowerCase() === r.toLowerCase()) || r;
    if (!tiene(E.RAMOS, igual) && !propios.includes(igual)) propios.push(igual);
    if (!e.ramos.includes(igual) && e.ramos.length < 24) { e.ramos.push(igual); if (e.veces) e.veces.push(1); }
    tocados = true; $('otroRamo').value = ''; ramos(); pintar(); guardar();
  }
  function agregarTarea() {
    const t = E.limpiar($('otraTarea').value, 28); if (!t || e.tareas.length >= Planes.MAX_TAREAS) return;
    const igual = [...Object.keys(Planes.TAREAS), ...mias].find(x => x.toLowerCase() === t.toLowerCase()) || t;
    if (!tiene(Planes.TAREAS, igual) && !mias.includes(igual)) mias.push(igual);
    if (!e.tareas.includes(igual)) e.tareas.push(igual);
    $('otraTarea').value = ''; tareas(); pintar(); guardar();
  }
  $('sumarTarea').addEventListener('click', agregarTarea);
  $('otraTarea').addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); agregarTarea(); } });
  $('automatico').addEventListener('click', () => { e.veces = null; pintar(); guardar(); });
  $('sumarRamo').addEventListener('click', agregarRamo);
  $('otroRamo').addEventListener('keydown', ev => { if (ev.key === 'Enter') { ev.preventDefault(); agregarRamo(); } });

  // La foto se achica y se queda en este equipo: no se sube a ninguna parte.
  async function cargar(archivo) {
    if (!archivo) return;
    $('errorFoto').hidden = true;
    const url = URL.createObjectURL(archivo);
    try {
      const im = new Image(); im.src = url; await im.decode();
      const k = Math.min(1, 900 / Math.max(im.naturalWidth, im.naturalHeight)), l = document.createElement('canvas');
      l.width = Math.round(im.naturalWidth * k); l.height = Math.round(im.naturalHeight * k);
      if (!l.width || !l.height) throw new Error('sin medidas');
      // Un PNG puede venir sin fondo, y así se conserva.
      const clara = /png|webp|svg/.test(archivo.type), x = l.getContext('2d'); if (!clara) { x.fillStyle = '#fff'; x.fillRect(0, 0, l.width, l.height); } x.drawImage(im, 0, 0, l.width, l.height);
      foto = l.toDataURL(clara ? 'image/png' : 'image/jpeg', 0.88); zoom = 1; $('zoom').value = 1;
      E.ponerFoto(foto, zoom); todo();
    } catch { $('errorFoto').textContent = 'No pudimos abrir esa imagen. Prueba con una JPG o PNG.'; $('errorFoto').hidden = false; } finally { URL.revokeObjectURL(url); }
  }

  $('sorpresa').addEventListener('click', () => {
    const azar = o => { const k = Object.keys(o).filter(x => x !== 'ninguno' && !o[x].sobrio); return k[Math.floor(Math.random() * k.length)]; };
    e.d = azar(E.DIBUJOS); e.p = azar(E.PALETAS); e.t = azar(E.LETRAS); colorElegido = false; categoria = E.DIBUJOS[e.d].c;
    if (conRamos()) e.estilo = azar(E.ESTILOS);
    if (deSello() || e.k === 'foto' || e.k === 'logros') e.forma = azar(E.FORMAS);
    todo(); guardar();
  });
  $('menos').addEventListener('click', () => { e.c--; pintar(); guardar(); });
  $('mas1').addEventListener('click', () => { e.c = Math.min(50, e.c + 1); pintar(); guardar(); });
  $('vistas').addEventListener('click', ev => { const b = ev.target.closest('[data-v]'); if (b) { vista = b.dataset.v; pintar(); } });
  $('antes').addEventListener('click', () => { pagina = (pagina + hojas - 1) % hojas; pintar(); });
  $('despues').addEventListener('click', () => { pagina = (pagina + 1) % hojas; pintar(); });

  /* ---------- Pedido ---------- */
  function valido() {
    if (conNombre() && !e.nombre) { $('error').hidden = false; $('nombre').focus(); return false; }
    const l = largos(); if (l.length) { l[0].focus(); return false; }
    if (usaFoto() && !foto) { $('errorFoto').textContent = usaLogo() ? 'Elige tu logo para ver tu plancha.' : 'Elige una foto para ver tu plancha.'; $('errorFoto').hidden = false; $('archivo').focus(); return false; }
    return true;
  }
  function actual() {
    const D = E.DIBUJOS[e.d].nombre, t = [];
    if (conNombre()) t.push(`Nombre: ${e.nombre}`);
    if (e.k === 'cosas' || e.k === 'lapices') t.push(e.segunda && `Segunda línea: ${e.segunda}`, `Diseño: ${D}`);
    if (e.k === 'logros') t.push(`Tareas: ${e.tareas.join(', ') || 'en blanco, para escribir'}`, `Premio: ${e.premio || 'en blanco, para escribir'}`, `Diseño: ${D}`, `Forma de los stickers: ${E.FORMAS[e.forma].nombre}`, `Cada pack: ${Planes.SEMANAS} hojas semanales y ${planchas()} planchas de stickers`);
    if (e.k === 'negocio') t.push(`Marca: ${e.figura === 'dibujo' ? D : FIGURAS[e.figura]}`, `Sello para agradecer: ${[e.uno, e.dos].filter(Boolean).join(' ') || 'sin texto'}`, e.red && `Red social: ${e.red}`, `Aviso: ${AVISOS[e.aviso]}`, `Forma: ${E.FORMAS[e.forma].nombre}`);
    if (conRamos()) {
      const v = e.veces || (e.k === 'pack' ? reparto() : null);
      t.push(e.curso && `Curso: ${e.curso}`, e.colegio && `Colegio: ${e.colegio}`, `Ramos: ${e.ramos.map((r, i) => !v ? r : v[i] ? `${r} (${v[i]})` : '').filter(Boolean).join(', ') || 'sin ramo'}`, e.k === 'pack' && `Diseño de los útiles: ${D}`, `Diseño${e.k === 'pack' ? ' de los cuadernos' : ''}: ${e.imagen === 'dibujo' ? D : IMAGENES[e.imagen]}`, e.imagen === 'foto' && `Forma de la foto: ${E.FORMAS[e.forma].nombre}`, `Estilo: ${E.ESTILOS[e.estilo]}`, e.k === 'cuadernos' && `Tamaño: ${E.FORMATOS[e.formato].cm}`);
    }
    if (!conNombre()) t.push(`Texto: ${[e.uno, e.dos].filter(Boolean).join(' ') || 'sin texto'}`, e.k === 'sellos' && `Diseño: ${e.figura === 'dibujo' ? D : FIGURAS[e.figura]}`, `Forma: ${E.FORMAS[e.forma].nombre}`, `Tamaño: ${E.MEDIDAS[e.medida].nombre}`);
    t.push(`Colores: ${E.PALETAS[e.p].nombre}${e.p === 'propio' ? ` ${E.PALETAS.propio.colores[0]}` : ''}`, `Letra: ${E.LETRAS[e.t].nombre}`, `Laminado: ${E.LAMINADOS[e.l].nombre}`);
    return { titulo: PRODUCTOS[e.k], detalle: conNombre() ? e.nombre : [e.uno, e.dos].filter(Boolean).join(' ') || (usaLogo() ? 'Tu logo' : usaFoto() ? 'Tu foto' : 'Sin texto'), lineas: t.filter(Boolean), c: e.c, min: minimo(), por: porHoja(), unidad: e.k === 'pack' || e.k === 'logros' ? 'pack' : 'hoja', imagen: usaFoto() ? (usaLogo() ? 'logo' : 'foto') : '', url: enlace(), svg: usaFoto() ? '' : muestra() };
  }
  const CLAVE = 'cositas-stickers', TOPE = 12;
  let pedido = [];
  try {
    const v = JSON.parse(localStorage.getItem(CLAVE) || '[]');
    if (Array.isArray(v)) pedido = v.filter(i => i && Array.isArray(i.lineas) && typeof i.url === 'string' && i.url.startsWith(`${location.origin}/stickers/#`) && i.c >= 1).slice(0, TOPE);
  } catch { /* pedido ilegible: se parte de cero */ }
  const cuantos = i => `${i.c} ${i.unidad === 'pack' ? (i.c === 1 ? 'pack' : 'packs') : i.c === 1 ? 'hoja' : 'hojas'}`;
  function anotar() { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch { /* sin almacenamiento */ } lista(); botones(); }
  function lista() {
    $('items').innerHTML = pedido.map((i, n) => `<div class="item"><span class="mini">${i.svg || `<b>${i.imagen === 'logo' ? 'Tu logo' : 'Tu foto'}</b>`}</span><div><b>${E.escapar(i.titulo)}</b><p>${E.escapar(i.detalle)}</p>
      <div class="cantidad"><button type="button" data-i="${n}" data-c="-1" aria-label="${i.c <= i.min ? 'Quitar del pedido' : 'Una menos'}: ${E.escapar(i.titulo)}">−</button><output>${i.c}</output><button type="button" data-i="${n}" data-c="1" aria-label="Una más: ${E.escapar(i.titulo)}"${i.c >= 50 ? ' disabled' : ''}>+</button><small>${cuantos(i).split(' ')[1]}</small></div>
      <div class="acciones"><button type="button" data-ver="${n}">Ver diseño</button><button type="button" data-sacar="${n}">Quitar</button></div></div></div>`).join('') || '<p>Tu pedido está vacío. Arma una plancha y agrégala.</p>';
    $('enviar').disabled = !pedido.length;
    $('notaFotos').hidden = !pedido.some(i => i.imagen);
  }
  function botones() {
    const n = pedido.length;
    $('pedir').textContent = n ? 'Agregar al pedido' : 'Pedir por WhatsApp';
    $('sumar').textContent = n ? `Ver mi pedido (${n})` : 'Agregar y armar otra plancha';
    $('verPedido').hidden = !n; $('verPedido').textContent = `Mi pedido (${n})`;
  }
  function mandar(items) {
    const varios = items.length > 1, t = [varios ? `¡Hola! Quiero ${items.length} diseños de stickers:` : `¡Hola! Quiero estos stickers: ${items[0].titulo}`];
    items.forEach((i, n) => {
      if (varios) t.push('', `*${n + 1}. ${i.titulo}*`);
      t.push(...i.lineas, `Cantidad: ${cuantos(i)} (${i.por * i.c} stickers)`);
      if (i.imagen) t.push(i.imagen === 'logo' ? 'Adjunto mi logo en este chat.' : 'Adjunto mi foto en este chat.');
      t.push(`Ver el diseño: ${i.url}`);
    });
    const comuna = E.limpiar($('comuna').value, 40), fecha = E.limpiar($('fecha').value, 40);
    if (comuna || fecha) t.push('');
    if (comuna) t.push(`Comuna: ${comuna}`);
    if (fecha) t.push(`Lo necesito para: ${fecha}`);
    window.open('https://wa.me/56997874977?text=' + encodeURIComponent(t.join('\n')), '_blank', 'noopener');
  }
  function agregar() {
    if (!valido()) return false;
    if (pedido.length >= TOPE) { avisar(`Caben ${TOPE} planchas por pedido. Envía estas y arma otro.`); return false; }
    pedido.push(actual()); anotar(); return true;
  }
  let reloj;
  function avisar(t) { $('avisoPedido').textContent = t; $('avisoPedido').classList.add('si'); clearTimeout(reloj); reloj = setTimeout(() => $('avisoPedido').classList.remove('si'), 3500); }
  const abrir = () => { lista(); $('pedido').showModal(); };
  // Con el pedido vacío se pide directo; si ya hay algo, esta plancha se suma.
  $('taller').addEventListener('submit', ev => {
    ev.preventDefault();
    if (!pedido.length) { if (valido()) mandar([actual()]); } else if (agregar()) abrir();
  });
  $('sumar').addEventListener('click', () => {
    if (pedido.length) { abrir(); return; }
    if (agregar()) { avisar('Agregada a tu pedido. Elige qué más quieres.'); $('secciones').scrollIntoView({ block: 'center' }); }
  });
  $('verPedido').addEventListener('click', abrir);
  $('cerrarPedido').addEventListener('click', () => $('pedido').close());
  $('seguir').addEventListener('click', () => { $('pedido').close(); $('secciones').scrollIntoView({ block: 'center' }); });
  $('enviar').addEventListener('click', () => { if (pedido.length) mandar(pedido); });
  $('vaciar').addEventListener('click', () => { pedido = []; anotar(); });
  $('pedido').addEventListener('click', ev => {
    if (ev.target === $('pedido')) { $('pedido').close(); return; }
    const b = ev.target.closest('button'); if (!b) return;
    const { i, c, ver, sacar } = b.dataset;
    if (sacar) { pedido.splice(+sacar, 1); anotar(); }
    if (ver) { $('pedido').close(); vista = 'plancha'; location.hash = pedido[ver].url.split('#')[1]; }
    if (i) {
      const x = pedido[i], n = x.c + +c;
      if (n < x.min) pedido.splice(+i, 1);
      else if (n <= 50) { x.c = n; x.url = x.url.replace(/([#&]c=)\d+/, `$1${n}`); }
      anotar(); const f = $('items').querySelector(`[data-i="${i}"][data-c="${c}"]`); if (f) f.focus();
    }
  });

  // Al imprimir salen todas las hojas del pedido, a tamaño real y sin brillo.
  window.addEventListener('beforeprint', () => { $('hoja').hidden = false; $('hoja').innerHTML = Array.from({ length: hojas }, (_, i) => hojaSVG(i)).join(''); });
  window.addEventListener('afterprint', pintar);
  window.addEventListener('hashchange', () => { leer(); pagina = 0; categoria = E.DIBUJOS[e.d].c || categoria; todo(); });

  // En el celular, una etiqueta de muestra acompaña mientras se elige.
  $('verHoja').addEventListener('click', () => $('vista').scrollIntoView());
  const visibles = new Set();
  const ojo = new IntersectionObserver(l => {
    l.forEach(x => visibles[x.isIntersecting ? 'add' : 'delete'](x.target.id));
    $('barra').classList.toggle('si', visibles.has('taller') && !visibles.has('vista'));
  });
  ojo.observe($('taller')); ojo.observe($('vista'));

  // Si el panel fijo no cabe en una pantalla bajita, sube lo justo para que se alcance el botón de pedir.
  new ResizeObserver(() => $('vista').style.setProperty('--alto', `${$('vista').offsetHeight}px`)).observe($('vista'));

  // Un link compartido abre directo en la plancha.
  if (location.hash.includes('k=')) vista = 'plancha';
  E.simbolos(); lista(); leer(); categoria = E.DIBUJOS[e.d].c || categoria;
  Muestras.pintar('Martina'); Muestras.brillo($('hoja')); todo();
  E.listas().then(() => { Muestras.pintar('Martina'); todo(); });
}
