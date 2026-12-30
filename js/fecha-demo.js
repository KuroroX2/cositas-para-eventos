// Los demos siempre ocurren el primer sábado después de tres meses contados
// desde hoy, para que la cuenta regresiva nunca venza.
// Uso: <span data-fecha="larga">En tres meses más</span>
const FechaDemo = (() => {
  const MES = 'Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre'.split(' ');
  const d = new Date();
  d.setHours(12, 0, 0, 0);
  const dia = d.getDate();
  d.setMonth(d.getMonth() + 3);
  if (d.getDate() !== dia) d.setDate(0); // 30 de noviembre + 3 meses = fin de febrero
  d.setDate(d.getDate() + (6 - d.getDay()));
  const mas = n => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const dos = n => String(n).padStart(2, '0');
  const iso = x => `${x.getFullYear()}-${dos(x.getMonth() + 1)}-${dos(x.getDate())}`;
  const corta = x => `${x.getDate()} de ${MES[x.getMonth()]}`;
  const F = {
    iso: iso(d),
    corta: corta(d),
    sabado: `Sábado, ${corta(d)}`,
    larga: `Sábado, ${corta(d)} ${d.getFullYear()}`,
    mayuscula: `SÁBADO ${corta(d).toUpperCase()} DE ${d.getFullYear()}`,
    puntos: `${dos(d.getDate())} • ${dos(d.getMonth() + 1)} • ${d.getFullYear()}`,
    anio: String(d.getFullYear()),
    limite: corta(mas(-30)).toLowerCase(),
    // Hora local sin zona, para los calendarios. "dias" sirve si termina de madrugada.
    calendario: (hora, dias = 0) => `${iso(mas(dias)).replace(/-/g, '')}T${hora.replace(':', '')}00`
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-fecha]').forEach(x => { x.textContent = F[x.dataset.fecha]; });
  });
  return F;
})();
window.FechaDemo = FechaDemo;
