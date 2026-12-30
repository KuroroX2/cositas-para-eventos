{
  const E = Etiquetas, $ = id => document.getElementById(id);
  const SETS = [
    ['Dino dulce', 'dino', 'dulce'], ['Conejita dulce', 'conejo', 'dulce'], ['Gatito frutal', 'gato', 'frutas'],
    ['Osito del bosque', 'oso', 'bosque'], ['Nubecita de mar', 'nube', 'mar'], ['Estrellita viva', 'estrella', 'vivos']
  ];
  const e = { n: '', d: 'dino', p: 'dulce', t: 'pop', l: 'estrellitas', c: 1 };

  // El pedido viaja después del #, que no se envía al servidor: así el link de
  // WhatsApp abre la misma plancha, lista para imprimir.
  function leer() {
    const q = new URLSearchParams(location.hash.slice(1));
    if (q.has('n')) e.n = E.limpiar(q.get('n'));
    for (const [k, lista] of [['d', E.DIBUJOS], ['p', E.PALETAS], ['t', E.LETRAS], ['l', E.LAMINADOS]]) if (Object.hasOwn(lista, q.get(k))) e[k] = q.get(k);
    const c = parseInt(q.get('c'), 10);
    if (c >= 1 && c <= 50) e.c = c;
  }
  const enlace = () => `${location.origin}/stickers/#${new URLSearchParams(e)}`;

  function controles() {
    $('sets').innerHTML = SETS.map(([nombre, d, p], i) => `<button type="button" data-set="${i}" aria-pressed="${e.d === d && e.p === p}">${E.suelta({ w: 45, h: 32, dibujo: d, paleta: p, letra: e.t, nombre: E.limpiar(e.n) || 'Nombre', color: E.PALETAS[p].colores[i % 6] })}${nombre}</button>`).join('');
    $('caras').innerHTML = Object.entries(E.DIBUJOS).map(([k, d]) => Muestras.opcion('d', k, k === e.d, Muestras.dibujo(k), d.nombre)).join('');
    $('paletas').innerHTML = Object.entries(E.PALETAS).map(([k, p]) => Muestras.opcion('p', k, k === e.p, `<b>${p.nombre}</b><span class="tonos">${p.colores.map(c => `<i style="background:${c}"></i>`).join('')}</span>`, p.nombre)).join('');
    $('letras').innerHTML = Object.entries(E.LETRAS).map(([k, t]) => Muestras.opcion('t', k, k === e.t, `<span style="font:${t.peso} 22px/1.3 '${t.familia}'">${t.nombre}</span>`, t.nombre)).join('');
    $('laminados').innerHTML = Muestras.laminados(e.l);
  }
  function hoja() {
    const nombre = E.limpiar(e.n) || 'Su nombre';
    $('hoja').innerHTML = E.plancha({ dibujo: e.d, paleta: e.p, letra: e.t, nombre }) + `<div class="lamina" data-l="${e.l}"></div>`;
    $('cantidad').textContent = e.c;
    $('menos').disabled = e.c <= 1;
    Muestras.pintar(nombre);
  }
  const guardar = () => { if (e.n) history.replaceState(null, '', enlace()); };

  E.simbolos(); leer(); $('nombre').value = e.n; controles(); hoja(); Muestras.brillo($('hoja'));
  E.listas().then(() => { controles(); hoja(); });

  let espera;
  $('nombre').addEventListener('input', () => { e.n = E.limpiar($('nombre').value); if (e.n) $('error').hidden = true; hoja(); clearTimeout(espera); espera = setTimeout(() => { controles(); guardar(); }, 250); });
  $('sets').addEventListener('click', ev => {
    const b = ev.target.closest('[data-set]'); if (!b) return;
    [, e.d, e.p] = SETS[b.dataset.set]; controles(); hoja(); guardar();
    $('sets').querySelector(`[data-set="${b.dataset.set}"]`).focus();
  });
  $('taller').addEventListener('change', ev => {
    const { name, value } = ev.target;
    const clave = name === 'laminado' ? 'l' : name;
    if (!'dptl'.includes(clave) || !clave) return;
    e[clave] = value; hoja(); guardar();
    if (clave !== 'l') { controles(); document.querySelector(`input[name="${name}"][value="${value}"]`).focus(); }
  });
  $('menos').addEventListener('click', () => { e.c = Math.max(1, e.c - 1); hoja(); guardar(); });
  $('mas1').addEventListener('click', () => { e.c = Math.min(50, e.c + 1); hoja(); guardar(); });
  window.addEventListener('hashchange', () => { if (location.hash.includes('n=')) { leer(); $('nombre').value = e.n; controles(); hoja(); } });

  $('taller').addEventListener('submit', ev => {
    ev.preventDefault();
    if (!e.n) { $('error').hidden = false; $('nombre').focus(); return; }
    const texto = ['¡Hola! Quiero esta plancha de stickers:', `Nombre: ${e.n}`, `Dibujo: ${E.DIBUJOS[e.d].nombre}`, `Colores: ${E.PALETAS[e.p].nombre}`, `Letra: ${E.LETRAS[e.t].nombre}`, `Laminado: ${E.LAMINADOS[e.l].nombre}`, `Cantidad: ${e.c} ${e.c === 1 ? 'plancha' : 'planchas'} de ${E.TOTAL} stickers`, '', `Ver la plancha: ${enlace()}`].join('\n');
    window.open('https://wa.me/56997874977?text=' + encodeURIComponent(texto), '_blank', 'noopener');
  });
}
