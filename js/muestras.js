// Dibujos de ejemplo: cuadernos, sellos y planchas a gusto.
const Muestras = (() => {
  const T = '#3d2a4f', F = `font-family="'Mochiy Pop One',sans-serif" fill="${T}" text-anchor="middle"`;
  const materias = [['Lenguaje', '#ffc9de', 'conejo'], ['Matemática', '#c4f0dc', 'gato'], ['Ciencias', '#d9ccff', 'nube']];
  const cuaderno = nombre => materias.map(([m, c, d], i) => `
    <g transform="translate(${3 + i * 7} ${1 + i * 9.5}) rotate(${[-5, 2, -2][i]} 29 14)"><rect width="58" height="27" rx="4" fill="#fff"/><rect x="1.200" y="1.200" width="55.600" height="24.600" rx="3" fill="${c}"/>
    <use href="#d-${d}" x="3" y="5" width="18" height="17"/><text x="39" y="12.500" font-size="${Math.min(6.4, 40 / Math.max(nombre.length, 1) * 1.15)}" ${F}>${nombre.replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`)}</text><rect x="23.500" y="15.500" width="31" height="7" rx="3.500" fill="#fff"/><text x="39" y="20.700" font-size="4.300" ${F}>${m}</text></g>`).join('');
  const ondas = Array.from({ length: 16 }, (_, i) => `<circle cx="${25 + 20 * Math.cos(i * Math.PI / 8)}" cy="${25 + 20 * Math.sin(i * Math.PI / 8)}" r="4.600" fill="#fff"/>`).join('');
  const sello = () => `${ondas}<circle cx="25" cy="25" r="20" fill="#fff"/><circle cx="25" cy="25" r="18.500" fill="#c4f0dc"/>
    <use href="#d-flor" x="15.500" y="9.500" width="19" height="17"/><text x="25" y="33.500" font-size="4.900" ${F}>Hecho con</text><text x="25" y="39" font-size="4.900" ${F}>cariño</text>`;
  const foto = () => `<g transform="rotate(-6 24 25)"><rect x="5" y="4" width="37" height="42" rx="4" fill="#fff"/><rect x="8" y="7" width="31" height="29" rx="2" fill="#bfe3ff"/><use href="#d-oso" x="12" y="10" width="23" height="24"/></g><circle cx="59" cy="26" r="17.500" fill="#fff"/><circle cx="59" cy="26" r="15.500" fill="#fff0a8"/><use href="#d-zorro" x="48" y="15" width="22" height="22"/>`;
  const palo = (y, x, c, e, d, nombre) => `<g transform="translate(${x} ${y})"><rect width="6" height="10" rx="2" fill="#ff9fb8"/><rect x="5" width="54" height="10" fill="${c}"/><path d="m59 0 13 5-13 5Z" fill="#f3d3a6"/><path d="m67 3.100 5 1.900-5 1.900Z" fill="${T}"/><svg x="13" y=".6" width="42" height="8.800" viewBox="0 0 45 9">${Etiquetas.etiqueta({ w: 45, h: 9, color: e, tinta: T, dibujo: d, nombre, letra: 'pop' })}</svg></g>`;
  const lapices = n => palo(3, 2, '#ffd447', '#fff', 'oso', n) + palo(20, 7, '#6fc7a0', '#ffc9de', 'gato', n) + palo(37, 1, '#7fb2f5', '#fff0a8', 'zorro', n);
  const pack = n => `<g transform="translate(2 0) scale(.82)">${cuaderno(n)}</g><g transform="rotate(-4 40 44)">${palo(38, 6, '#ffd447', '#ffc9de', 'oso', n)}</g>`;
  const logros = () => `<g transform="rotate(-4 32 25)"><rect x="8" y="2" width="50" height="46" rx="4" fill="#fff"/><rect x="11" y="5" width="44" height="8" rx="3" fill="#ffc9de"/><text x="33" y="11" font-size="5.200" ${F}>¡Ya lo hice!</text>${['diente', 'cama', 'mochila'].map((d, i) => `<rect x="11" y="${15 + i * 10.5}" width="44" height="9" rx="2.500" fill="${['#d9ccff', '#bfe3ff', '#c4f0dc'][i]}"/><use href="#d-${d}" x="12.500" y="${16 + i * 10.5}" width="9" height="7"/>${[0, 1, 2, 3].map(j => `<circle cx="${27.5 + j * 7.2}" cy="${19.5 + i * 10.5}" r="2.800" fill="#fff"/>`).join('')}<use href="#d-estrella" x="24.500" y="${16.6 + i * 10.5}" width="6" height="6"/>`).join('')}</g><circle cx="62" cy="34" r="14" fill="#fff"/><circle cx="62" cy="34" r="12.500" fill="#fff0a8"/><use href="#d-dino" x="53" y="23.500" width="18" height="15"/><text x="62" y="43" font-size="3.700" ${F}>¡Lo hice!</text>`;
  const negocio = () => `<g transform="rotate(-5 26 18)"><rect x="3" y="4" width="46" height="17" rx="3.500" fill="#fff"/><rect x="4.200" y="5.200" width="43.600" height="14.600" rx="2.600" fill="#ffd3bd"/><circle cx="12" cy="12.500" r="6" fill="#fff"/><use href="#d-vaso" x="7.500" y="8" width="9" height="9"/><text x="32" y="15" font-size="6" ${F}>¡Frágil!</text></g><g transform="rotate(4 25 38)"><rect x="8" y="27" width="34" height="19" rx="3.500" fill="#fff"/><rect x="9.200" y="28.200" width="31.600" height="16.600" rx="2.600" fill="#c4f0dc"/><rect x="11.500" y="33" width="27" height="9.500" rx="2" fill="#fff"/><text x="15" y="40" font-size="5.500" ${F}>$</text></g><circle cx="59" cy="28" r="18" fill="#fff"/><circle cx="59" cy="28" r="16.300" fill="#ffc9de"/><use href="#d-corazon" x="50" y="14.500" width="18" height="14"/><text x="59" y="34.500" font-size="4.200" ${F}>Gracias por</text><text x="59" y="39.500" font-size="4.200" ${F}>tu compra</text>`;
  function pintar(nombre) {
    document.querySelectorAll('[data-m]').forEach(s => {
      const m = s.dataset.m;
      s.innerHTML = m === 'cuaderno' ? cuaderno(nombre) : m === 'sello' ? sello() : m === 'foto' ? foto() : m === 'lapices' ? lapices(nombre) : m === 'pack' ? pack(nombre) : m === 'logros' ? logros() : m === 'negocio' ? negocio()
        : Etiquetas.suelta({ w: 45, h: 17, paleta: 'dulce', color: '#d9ccff', dibujo: 'oso', nombre, letra: 'pop' });
      s.setAttribute('aria-hidden', 'true');
    });
  }
  const dibujo = k => { const d = Etiquetas.DIBUJOS[k]; return d.r ? `<svg viewBox="0 0 ${d.r * 100} 100" aria-hidden="true"><use href="#d-${k}"/></svg>` : '<span class="solo">Sin dibujo</span>'; };
  // El laminado brilla distinto según dónde esté el cursor o el dedo.
  function brillo(hoja) {
    hoja.addEventListener('pointermove', e => {
      const r = hoja.getBoundingClientRect();
      hoja.style.setProperty('--bx', `${((e.clientX - r.left) / r.width * 100).toFixed(1)}%`);
      hoja.style.setProperty('--by', `${((e.clientY - r.top) / r.height * 100).toFixed(1)}%`);
    });
  }
  return { pintar, dibujo, brillo };
})();
