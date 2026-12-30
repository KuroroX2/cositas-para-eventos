{
  const E = Etiquetas, $ = id => document.getElementById(id);
  let dibujo = 'dino', laminado = 'estrellitas';
  E.simbolos();
  $('caras').insertAdjacentHTML('beforeend', Object.keys(E.DIBUJOS).filter(k => k !== 'ninguno').map(k => Muestras.opcion('dibujo', k, k === dibujo, Muestras.dibujo(k), E.DIBUJOS[k].nombre)).join(''));
  $('laminados').insertAdjacentHTML('beforeend', Muestras.laminados(laminado));
  $('trae').innerHTML = E.TAMANOS.map(t => `<li><strong>${t.col * t.fil}</strong><span><b>${t.nombre}</b> de ${t.cm}: ${t.uso}</span></li>`).join('');
  Muestras.brillo($('hoja'));

  function pintar() {
    const nombre = E.limpiar($('nombre').value) || 'Su nombre', op = { dibujo, nombre, letra: 'pop', paleta: 'dulce' };
    $('abanico').innerHTML = ['#bfe3ff', '#c4f0dc', '#fff0a8'].map(color => E.suelta({ ...op, w: 45, h: 32, color })).join('');
    $('hoja').innerHTML = E.plancha(op) + `<div class="lamina" data-l="${laminado}"></div>`;
    Muestras.pintar(nombre);
  }
  $('nombre').addEventListener('input', pintar);
  $('caras').addEventListener('change', e => { dibujo = e.target.value; pintar(); });
  $('laminados').addEventListener('change', e => { laminado = e.target.value; $('hoja').querySelector('.lamina').dataset.l = laminado; });
  $('pide').addEventListener('submit', e => {
    e.preventDefault();
    location.href = '/stickers/#' + new URLSearchParams({ n: E.limpiar($('nombre').value), d: dibujo, l: laminado });
  });
  pintar();
  E.listas().then(pintar);
}
