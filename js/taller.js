// Personalizador de stickers: marcar cosas, cuadernos, sellos y fotos.
{
  const E = Etiquetas, $ = id => document.getElementById(id), tiene = (o, k) => Object.hasOwn(o, k);
  const PRODUCTOS = { cosas: 'Marcar cosas', cuadernos: 'Cuadernos', sellos: 'Sellos', foto: 'Con tu foto' };
  const TEXTOS = { segunda: 18, curso: 14, colegio: 26, uno: 18, dos: 18 };
  const LISTAS = {
    Jardín: ['Comunicaciones'],
    Básica: ['Lenguaje', 'Matemática', 'Ciencias', 'Historia', 'Inglés', 'Artes', 'Música', 'Ed. Física'],
    Media: ['Lenguaje', 'Matemática', 'Biología', 'Física', 'Química', 'Historia', 'Inglés', 'Filosofía', 'Artes', 'Ed. Física']
  };
  const FRASES = [['Hecho con', 'cariño'], ['Gracias por', 'tu compra'], ['Un regalo', 'para ti'], ['Gracias', 'por venir'], ['Ábreme', 'con cuidado'], ['Feliz', 'cumpleaños']];
  const inicial = { k: 'cosas', nombre: '', segunda: '', curso: '', colegio: '', ramos: [...LISTAS.Básica], imagen: 'ramo', formato: 'mediano', estilo: 'nombre', uno: 'Hecho con', dos: 'cariño', forma: 'circulo', medida: 'mediano', d: 'dino', p: 'dulce', t: 'pop', l: 'estrellitas', c: 1 };
  const e = { ...inicial };
  let categoria = 'animales', colorElegido = false, pagina = 0, foto = '', zoom = 1, propios = [], vista = 'puesto', hojas = 1;

  /* El diseño viaja después del #, que no se envía al servidor: el link de
     WhatsApp abre la misma plancha, lista para imprimir. */
  const CLAVES = { cosas: 'n:nombre a:segunda', cuadernos: 'n:nombre cu:curso co:colegio r:ramos pr:imagen fo:forma f:formato e:estilo', sellos: 'x:uno y:dos fo:forma m:medida', foto: 'x:uno y:dos fo:forma m:medida' };
  const pares = k => `${CLAVES[k]} d:d p:p t:t l:l c:c`.split(' ').map(x => x.split(':'));
  const IMAGENES = { ramo: 'Un dibujo por ramo', dibujo: 'El mismo dibujo', foto: 'Tu foto en todos' }, CORTAS = { ramo: '1', dibujo: '0', foto: 'f' };
  const usaFoto = () => e.k === 'foto' || (e.k === 'cuadernos' && e.imagen === 'foto');
  const OPCIONES = { imagen: IMAGENES, d: E.DIBUJOS, p: E.PALETAS, t: E.LETRAS, l: E.LAMINADOS, formato: E.FORMATOS, estilo: E.ESTILOS, forma: E.FORMAS, medida: E.MEDIDAS };
  function leer() {
    const h = location.hash.slice(1), atajos = { cuadernos: 'cuadernos', sellos: 'sellos', 'a-tu-gusto': 'foto' };
    if (tiene(atajos, h)) { e.k = atajos[h]; if (e.k === 'foto') e.uno = e.dos = ''; return; }
    const q = new URLSearchParams(h);
    if (tiene(PRODUCTOS, q.get('k'))) e.k = q.get('k');
    for (const [corta, larga] of pares(e.k)) {
      if (!q.has(corta)) continue;
      const v = q.get(corta);
      if (larga === 'nombre') e.nombre = E.limpiar(v);
      else if (tiene(TEXTOS, larga)) e[larga] = E.limpiar(v, TEXTOS[larga]);
      else if (larga === 'ramos') e.ramos = [...new Set(v.split('|').map(r => E.limpiar(r, 18)).filter(Boolean))].slice(0, 24);
      else if (larga === 'imagen') e.imagen = Object.keys(CORTAS).find(k => CORTAS[k] === v) || 'ramo';
      else if (larga === 'c') { const c = parseInt(v, 10); if (c >= 1 && c <= 50) e.c = c; }
      else if (tiene(OPCIONES[larga], v)) e[larga] = v;
    }
    if (q.has('p')) colorElegido = true;
    propios = e.ramos.filter(r => !tiene(E.RAMOS, r));
  }
  function enlace() {
    const q = new URLSearchParams({ k: e.k });
    for (const [corta, larga] of pares(e.k)) { const v = larga === 'ramos' ? e.ramos.join('|') : larga === 'imagen' ? CORTAS[e.imagen] : e[larga]; if (v !== '') q.set(corta, v); }
    return `${location.origin}/stickers/#${q}`;
  }
  let espera;
  const guardar = () => { clearTimeout(espera); espera = setTimeout(() => history.replaceState(null, '', enlace()), 300); };

  /* ---------- Plancha ---------- */
  const porHoja = () => e.k === 'cosas' ? E.TOTAL : e.k === 'cuadernos' ? E.FORMATOS[e.formato].col * E.FORMATOS[e.formato].fil : E.MEDIDAS[e.medida].col * E.MEDIDAS[e.medida].fil;
  const minimo = () => e.k === 'cuadernos' ? Math.max(1, Math.ceil(e.ramos.length / porHoja())) : 1;
  const base = () => ({ paleta: e.p, letra: e.t, dibujo: e.d, nombre: e.nombre || (e.k === 'cuadernos' ? 'Tu nombre' : 'Su nombre'), segunda: e.segunda, curso: e.curso, colegio: e.colegio, ramos: e.ramos, porRamo: e.imagen === 'ramo', formato: e.formato, estilo: e.estilo, uno: e.uno, dos: e.dos, forma: e.forma, medida: e.medida, ...(e.k === 'foto' ? { dibujo: 'ninguno', foto } : e.k === 'cuadernos' && usaFoto() ? { conFoto: true, foto } : {}) });
  const hojaSVG = i => e.k === 'cosas' ? E.plancha(base()) : e.k === 'cuadernos' ? E.planchaCuadernos(base(), i) : E.planchaSellos(base());
  function muestra() {
    const op = base(), p = E.PALETAS[e.p], color = p.colores[0], tinta = p.tinta;
    if (e.k === 'cosas') return E.suelta({ ...op, w: 45, h: 17 });
    if (e.k === 'cuadernos') { const ramo = e.ramos[0] || ''; return `<svg viewBox="0 0 90 42" aria-hidden="true">${E.cuaderno({ ...op, w: 90, h: 42, color, tinta, ramo, dibujo: e.imagen === 'ramo' && ramo ? E.RAMOS[ramo] || 'lapiz' : e.d })}</svg>`; }
    return `<svg viewBox="0 0 100 100" aria-hidden="true" class="cuadrada">${E.sello({ ...op, mm: 100, color, tinta })}</svg>`;
  }
  function pintar() {
    e.c = Math.max(e.c, minimo());
    const paginas = e.k === 'cuadernos' && e.ramos.length && (porHoja() % e.ramos.length || e.ramos.length > porHoja()) ? e.c : 1;
    pagina = Math.min(pagina, paginas - 1);
    $('hoja').innerHTML = hojaSVG(pagina) + `<div class="lamina" data-l="${e.l}"></div>`;
    $('escena').innerHTML = vista === 'puesto' ? Escenas[e.k](base()) : '';
    $('escena').hidden = vista !== 'puesto'; $('hoja').hidden = vista === 'puesto';
    $('vistas').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === vista));
    $('mini').innerHTML = muestra();
    hojas = paginas; $('paginas').hidden = paginas < 2 || vista === 'puesto';
    $('pagina').textContent = `Hoja ${pagina + 1} de ${paginas}`;
    $('cantidad').textContent = e.c;
    $('menos').disabled = e.c <= minimo();
    const n = porHoja(), total = n * e.c, r = e.ramos.length;
    let resumen = `${total} stickers en ${e.c === 1 ? 'una hoja A4' : `${e.c} hojas A4`}`;
    if (e.k === 'cuadernos' && r > 1) resumen += total % r ? `, ${Math.floor(total / r)} o ${Math.ceil(total / r)} de cada ramo` : `, ${total / r} de cada ramo`;
    $('resumen').textContent = `${resumen}.`;
    $('color').textContent = `${E.PALETAS[e.p].uno ? '' : 'Mezcla '}${E.PALETAS[e.p].nombre}`;
  }

  /* ---------- Controles ---------- */
  const radio = (grupo, valor, actual, dentro, nombre, extra = '') => `<label title="${nombre}" ${extra}><input type="radio" name="${grupo}" value="${valor}"${valor === actual ? ' checked' : ''} aria-label="${nombre}">${dentro}</label>`;
  const mezcla = c => c.length === 1 ? c[0] : `conic-gradient(${c.map((x, i) => `${x} ${i * 60}deg ${i * 60 + 60}deg`).join(',')})`;
  function disenos() {
    $('categorias').innerHTML = Object.entries(Dibujos.CATEGORIAS).map(([k, t]) => `<button type="button" data-c="${k}" aria-pressed="${k === categoria}">${t}</button>`).join('');
    $('disenos').innerHTML = Object.entries(E.DIBUJOS).filter(([, d]) => d.c === categoria || !d.c).map(([k, d]) => radio('d', k, e.d, `${d.r ? Muestras.dibujo(k) : '<b class="sin">Abc</b>'}<span>${d.r ? d.nombre : 'Sin dibujo'}</span>`, d.r ? d.nombre : 'Sin dibujo', `style="--f:${E.PALETAS[d.p].colores[0]}"`)).join('');
  }
  function ramos() {
    $('ramos').innerHTML = [...Object.keys(E.RAMOS), ...propios].map(r => `<label><input type="checkbox" name="ramo" value="${E.escapar(r)}"${e.ramos.includes(r) ? ' checked' : ''}><span>${E.escapar(r)}</span></label>`).join('');
  }
  function estilos() {
    const p = E.PALETAS[e.p];
    $('estilos').innerHTML = Object.entries(E.ESTILOS).map(([k, t], i) => radio('estilo', k, e.estilo, `<svg viewBox="0 0 90 42" aria-hidden="true">${E.cuaderno({ ...base(), w: 90, h: 42, estilo: k, color: p.colores[i % p.colores.length], tinta: p.tinta, ramo: 'Ciencias', curso: e.curso || '2° B', dibujo: e.imagen === 'ramo' ? 'matraz' : e.d })}</svg><span>${t}</span>`, t)).join('');
  }
  function controles() {
    document.querySelectorAll('[data-para]').forEach(x => { x.hidden = !x.dataset.para.split(' ').includes(e.k); });
    $('grupoDisenos').hidden = e.k === 'foto' || (e.k === 'cuadernos' && e.imagen !== 'dibujo');
    $('grupoFoto').hidden = !usaFoto();
    $('grupoFormas').hidden = !(e.k === 'sellos' || usaFoto());
    // La foto se pide junto a la opción que la necesita.
    const ancla = $(e.k === 'cuadernos' ? 'grupoImagen' : 'grupoNombre');
    if (ancla.nextElementSibling !== $('grupoFoto')) ancla.after($('grupoFoto'));
    $('imagenes').innerHTML = Object.entries(IMAGENES).map(([k, t]) => radio('imagen', k, e.imagen, `<b>${t}</b>`, t)).join('');
    $('secciones').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === e.k));
    for (const id of ['nombre', ...Object.keys(TEXTOS)]) if ($(id).value !== e[id]) $(id).value = e[id];
    disenos(); ramos(); estilos();
    $('paletas').innerHTML = Object.entries(E.PALETAS).map(([k, p]) => radio('p', k, e.p, `<i style="background:${mezcla(p.colores)}"></i>`, p.uno ? p.nombre : `Mezcla ${p.nombre}`)).join('');
    $('letras').innerHTML = Object.entries(E.LETRAS).map(([k, t]) => radio('t', k, e.t, `<span style="font:${t.peso} 22px/1.3 '${t.familia}'">${t.nombre}</span>`, t.nombre)).join('');
    $('laminados').innerHTML = Object.entries(E.LAMINADOS).map(([k, l]) => radio('l', k, e.l, `<b>${l.nombre}</b><small>${l.texto}</small>`, l.nombre)).join('');
    $('formatos').innerHTML = Object.entries(E.FORMATOS).map(([k, f]) => radio('formato', k, e.formato, `<b>${f.nombre}</b><small>${f.cm}, ${f.col * f.fil} por hoja</small>`, f.nombre)).join('');
    $('medidas').innerHTML = Object.entries(E.MEDIDAS).map(([k, m]) => radio('medida', k, e.medida, `<b>${m.nombre}</b><small>${m.col * m.fil} por hoja</small>`, m.nombre)).join('');
    $('formas').innerHTML = Object.entries(E.FORMAS).map(([k, f]) => radio('forma', k, e.forma, `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${f.d}" fill="${E.PALETAS[e.p].colores[0]}"/></svg><span>${f.nombre}</span>`, f.nombre)).join('');
  }
  function todo() { controles(); pintar(); }
  const enfocar = sel => { const x = document.querySelector(sel); if (x) x.focus({ preventScroll: true }); };

  $('listas').innerHTML = Object.keys(LISTAS).map(k => `<button type="button" data-lista="${k}">${k}</button>`).join('') + '<button type="button" data-lista="">Quitar todos</button>';
  $('frases').innerHTML = FRASES.map((f, i) => `<button type="button" data-frase="${i}">${f.join(' ')}</button>`).join('');

  $('secciones').addEventListener('click', ev => {
    const b = ev.target.closest('[data-k]'); if (!b || b.dataset.k === e.k) return;
    const antes = e.k; e.k = b.dataset.k; e.c = 1; pagina = 0; $('error').hidden = true;
    if (e.k === 'foto' && e.uno === inicial.uno && e.dos === inicial.dos) e.uno = e.dos = '';
    if (e.k === 'sellos' && antes === 'foto' && !e.uno && !e.dos) { e.uno = inicial.uno; e.dos = inicial.dos; }
    todo(); guardar();
  });
  $('taller').addEventListener('input', ev => {
    const { id, value } = ev.target;
    if (id === 'nombre' || tiene(TEXTOS, id)) {
      e[id] = E.limpiar(value, TEXTOS[id] || 22);
      if (e.nombre) $('error').hidden = true;
      if (e.k === 'cuadernos') estilos();
      pintar(); guardar();
    }
    if (id === 'zoom') { zoom = +value; E.ponerFoto(foto, zoom); }
  });
  $('taller').addEventListener('change', ev => {
    const { name, value, id } = ev.target;
    if (name === 'ramo') {
      e.ramos = [...$('ramos').querySelectorAll(':checked')].map(x => x.value); e.c = minimo(); pagina = 0; pintar(); guardar(); return;
    }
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
    const { c, lista, frase } = b.dataset;
    if (c) { categoria = c; disenos(); enfocar(`[data-c="${c}"]`); }
    if (lista !== undefined) { e.ramos = lista ? [...LISTAS[lista]] : []; e.c = minimo(); pagina = 0; ramos(); pintar(); guardar(); }
    if (frase) { [e.uno, e.dos] = FRASES[frase]; $('uno').value = e.uno; $('dos').value = e.dos; pintar(); guardar(); }
  });
  function agregarRamo() {
    const r = E.limpiar($('otroRamo').value, 18); if (!r) return;
    const igual = [...Object.keys(E.RAMOS), ...propios].find(x => x.toLowerCase() === r.toLowerCase()) || r;
    if (!tiene(E.RAMOS, igual) && !propios.includes(igual)) propios.push(igual);
    if (!e.ramos.includes(igual) && e.ramos.length < 24) e.ramos.push(igual);
    $('otroRamo').value = ''; ramos(); pintar(); guardar();
  }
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
      const x = l.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, l.width, l.height); x.drawImage(im, 0, 0, l.width, l.height);
      foto = l.toDataURL('image/jpeg', 0.88); zoom = 1; $('zoom').value = 1; $('ajuste').hidden = false; $('nombreFoto').textContent = 'Cambiar foto';
      E.ponerFoto(foto, zoom); estilos(); pintar();
    } catch { $('errorFoto').hidden = false; } finally { URL.revokeObjectURL(url); }
  }

  $('sorpresa').addEventListener('click', () => {
    const azar = o => { const k = Object.keys(o).filter(x => x !== 'ninguno'); return k[Math.floor(Math.random() * k.length)]; };
    e.d = azar(E.DIBUJOS); e.p = azar(E.PALETAS); e.t = azar(E.LETRAS); colorElegido = false; categoria = E.DIBUJOS[e.d].c;
    if (e.k === 'cuadernos') e.estilo = azar(E.ESTILOS);
    if (e.k === 'sellos' || e.k === 'foto') e.forma = azar(E.FORMAS);
    todo(); guardar();
  });
  $('menos').addEventListener('click', () => { e.c--; pintar(); guardar(); });
  $('mas1').addEventListener('click', () => { e.c = Math.min(50, e.c + 1); pintar(); guardar(); });
  $('vistas').addEventListener('click', ev => { const b = ev.target.closest('[data-v]'); if (b) { vista = b.dataset.v; pintar(); } });
  $('antes').addEventListener('click', () => { pagina = (pagina + hojas - 1) % hojas; pintar(); });
  $('despues').addEventListener('click', () => { pagina = (pagina + 1) % hojas; pintar(); });

  $('taller').addEventListener('submit', ev => {
    ev.preventDefault();
    if ((e.k === 'cosas' || e.k === 'cuadernos') && !e.nombre) { $('error').hidden = false; $('nombre').focus(); return; }
    if (usaFoto() && !foto) { $('errorFoto').textContent = 'Elige una foto para ver tu plancha.'; $('errorFoto').hidden = false; $('archivo').focus(); return; }
    const D = E.DIBUJOS[e.d].nombre, t = [`¡Hola! Quiero esta plancha de stickers: ${PRODUCTOS[e.k]}`];
    if (e.k === 'cosas') t.push(`Nombre: ${e.nombre}`, e.segunda && `Segunda línea: ${e.segunda}`, `Diseño: ${D}`);
    if (e.k === 'cuadernos') t.push(`Nombre: ${e.nombre}`, e.curso && `Curso: ${e.curso}`, e.colegio && `Colegio: ${e.colegio}`, `Ramos: ${e.ramos.join(', ') || 'sin ramo'}`, `Diseño: ${e.imagen === 'dibujo' ? D : IMAGENES[e.imagen]}`, e.imagen === 'foto' && `Forma de la foto: ${E.FORMAS[e.forma].nombre}`, `Estilo: ${E.ESTILOS[e.estilo]}`, `Tamaño: ${E.FORMATOS[e.formato].cm}`);
    if (e.k === 'sellos' || e.k === 'foto') t.push(`Texto: ${[e.uno, e.dos].filter(Boolean).join(' ') || 'sin texto'}`, e.k === 'sellos' && `Diseño: ${D}`, `Forma: ${E.FORMAS[e.forma].nombre}`, `Tamaño: ${E.MEDIDAS[e.medida].nombre}`);
    t.push(`Colores: ${E.PALETAS[e.p].nombre}`, `Letra: ${E.LETRAS[e.t].nombre}`, `Laminado: ${E.LAMINADOS[e.l].nombre}`, `Cantidad: ${e.c} ${e.c === 1 ? 'hoja' : 'hojas'} (${porHoja() * e.c} stickers)`);
    if (usaFoto()) t.push('Adjunto mi foto en este chat.');
    t.push(`Ver el diseño: ${enlace()}`);
    window.open('https://wa.me/56997874977?text=' + encodeURIComponent(t.filter(Boolean).join('\n')), '_blank', 'noopener');
  });

  // Al imprimir salen todas las hojas del pedido, a tamaño real y sin brillo.
  window.addEventListener('beforeprint', () => { $('hoja').hidden = false; $('hoja').innerHTML = Array.from({ length: hojas }, (_, i) => hojaSVG(i)).join(''); });
  window.addEventListener('afterprint', pintar);
  window.addEventListener('hashchange', () => { leer(); categoria = E.DIBUJOS[e.d].c || categoria; todo(); });

  // En el celular, una etiqueta de muestra acompaña mientras se elige.
  $('verHoja').addEventListener('click', () => $('vista').scrollIntoView());
  const visibles = new Set();
  const ojo = new IntersectionObserver(l => {
    l.forEach(x => visibles[x.isIntersecting ? 'add' : 'delete'](x.target.id));
    $('barra').classList.toggle('si', visibles.has('taller') && !visibles.has('vista'));
  });
  ojo.observe($('taller')); ojo.observe($('vista'));

  // Un link compartido abre directo en la plancha.
  if (location.hash.includes('k=')) vista = 'plancha';
  E.simbolos(); leer(); categoria = E.DIBUJOS[e.d].c || categoria;
  Muestras.pintar('Martina'); Muestras.brillo($('hoja')); todo();
  E.listas().then(() => { Muestras.pintar('Martina'); todo(); });
}
