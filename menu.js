// Menu del celular (portada y tienda)
(() => {
  const boton = document.querySelector('.nav-toggle');
  const menu = document.getElementById('menu');
  if (!boton || !menu) return;
  const abrir = (si) => {
    menu.classList.toggle('open', si);
    boton.setAttribute('aria-expanded', String(si));
    boton.textContent = si ? 'Cerrar' : 'Menú';
  };
  boton.addEventListener('click', () => abrir(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(false); });
})();
