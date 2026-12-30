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
  function pintar(nombre) {
    document.querySelectorAll('[data-m]').forEach(s => {
      const m = s.dataset.m;
      s.innerHTML = m === 'cuaderno' ? cuaderno(nombre) : m === 'sello' ? sello() : m === 'foto' ? foto()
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
