// Portada: el mismo nombre aparece en los tres mundos.
{
  const E = Etiquetas, $ = id => document.getElementById(id), T = '#3d2a4f', POP = E.LETRAS.pop;
  // Texto centrado que se achica para caber en su espacio.
  const texto = (t, x, y, ancho, max) => `<text x="${x}" y="${y}" font-size="${Math.min(max, ancho / E.ancho(t, POP)).toFixed(2)}" text-anchor="middle" fill="${T}" font-family="'Mochiy Pop One',sans-serif">${E.escapar(t)}</text>`;

  const evento = n => `<svg viewBox="0 0 200 160" aria-hidden="true">
    <g transform="rotate(-4 62 90)"><path d="M18 30h88v112a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5Z" fill="#e3bd90"/><path d="M18 30h88v22l-7 5-8-5-9 5-9-5-9 5-9-5-9 5-9-5-8 5-7-5-5 3Z" fill="#cfa475"/>
      <circle cx="62" cy="54" r="11" fill="#b92763"/><path d="M62 60c-9-5-7-11-3.500-11 1.800 0 3 1 3.500 2.500C62.500 50 63.700 49 65.500 49 69 49 71 55 62 60Z" fill="#ffc9de"/>
      <rect x="27" y="78" width="70" height="46" rx="8" fill="#fff"/>${texto('El cumple de', 62, 93, 58, 8)}${texto(n, 62, 112, 58, 15)}</g>
    <g transform="rotate(5 150 100)"><path d="M118 138h64l-7 9h-50Z" fill="#ffd3bd"/><rect x="116" y="52" width="68" height="88" rx="7" fill="#fff"/><rect x="121" y="57" width="58" height="78" rx="4" fill="#fff0a8"/>
      ${texto('Mesa', 150, 77, 40, 12)}${texto('1', 150, 112, 40, 36)}${texto(n, 150, 127, 50, 9)}</g></svg>`;

  const invitacion = n => `<svg viewBox="0 0 200 160" aria-hidden="true"><g transform="translate(9 4) scale(.91) rotate(4 100 80)"><rect x="54" y="0" width="92" height="166" rx="16" fill="${T}"/><rect x="60" y="6" width="80" height="154" rx="11" fill="#fff"/>
      <path d="M60 17A11 11 0 0 1 71 6h58a11 11 0 0 1 11 11v49H60Z" fill="#bfe3ff"/><use href="#d-nube" x="78" y="20" width="44" height="32"/><circle cx="69" cy="17" r="2.500" fill="#fff"/><circle cx="131" cy="26" r="3" fill="#fff"/><circle cx="68" cy="52" r="3" fill="#fff"/><circle cx="132" cy="55" r="2" fill="#fff"/>
      ${texto('Te invita', 100, 83, 60, 8)}${texto(n, 100, 101, 68, 17)}${texto('Sábado, 16:00', 100, 116, 60, 7.5)}
      <rect x="69" y="126" width="62" height="19" rx="9.500" fill="#b92763"/><text x="100" y="138.200" font-size="7.500" text-anchor="middle" fill="#fff" font-family="'Mochiy Pop One',sans-serif">Voy a ir</text></g></svg>`;

  function pintar() {
    const nombre = E.limpiar($('nombre').value, 16) || 'Tu nombre';
    $('arteStickers').innerHTML = [['conejo', '#d9ccff'], ['gato', '#c4f0dc'], ['dino', '#fff0a8']].map(([dibujo, color]) => E.suelta({ w: 45, h: 32, dibujo, color, nombre, letra: 'pop', paleta: 'dulce' })).join('');
    $('arteEventos').innerHTML = evento(nombre);
    $('arteInvitaciones').innerHTML = invitacion(nombre);
    $('hoja').innerHTML = E.plancha({ dibujo: 'dino', nombre, letra: 'pop', paleta: 'dulce' });
    Muestras.pintar(nombre);
    // El nombre escrito aquí sigue puesto al entrar a los stickers.
    const n = E.limpiar($('nombre').value, 16);
    document.querySelector('.puerta.rosa').href = n && n !== 'Martina' ? '/stickers/#' + new URLSearchParams({ n }) : '/stickers/';
  }
  E.simbolos();
  $('nombre').addEventListener('input', pintar);
  $('nombre').addEventListener('focus', () => $('nombre').select());
  pintar();
  E.listas().then(pintar);
}
