// Portada: tres etiquetas de muestra para la puerta de Stickers.
{
  const pintar = () => {
    const s = (x, y, giro, op) => `<g transform="translate(${x} ${y}) rotate(${giro} 22 16)">${Etiquetas.suelta({ letra: 'pop', paleta: 'dulce', ...op }).replace(/<svg[^>]*>|<\/svg>/g, '')}</g>`;
    document.getElementById('arteStickers').innerHTML =
      s(4, 6, -8, { w: 56, h: 40, dibujo: 'flor', nombre: 'Martina', color: '#c4f0dc' }) + s(58, 14, 7, { w: 56, h: 40, dibujo: 'cohete', nombre: 'Tomás', color: '#bfe3ff' }) + s(26, 54, -3, { w: 68, h: 38, dibujo: 'gato', nombre: 'Emilia', color: '#fff0a8' });
  };
  Etiquetas.simbolos(); pintar(); Etiquetas.listas().then(pintar);
}
