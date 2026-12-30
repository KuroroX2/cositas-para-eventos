# Línea editorial de Cositas para Eventos
Guía para Antigravity (Nano Banana en Gemini). Claude hace el código; aquí solo se generan imágenes.

**La idea en una frase: todo tiene la misma carita.** Un dino, una palta o un cohete deben parecer hermanos. Si un dibujo es lindo pero no parece de la familia, no sirve.

## 1. Reglas fijas (nunca cambian)
| Parte | Regla |
|---|---|
| Ojos | Óvalos negros grandes, separados, con un brillo blanco grande arriba y uno chico abajo |
| Boca | Sonrisa abierta chica, negra, con lengüita rosada, entre los ojos y un poco más abajo |
| Mejillas | Dos óvalos rosados, por fuera de los ojos |
| Contorno | Negro, grueso, parejo, puntas redondas. Igual en todos |
| Color | Pastel plano, 2 a 4 colores, una sola sombra suave. Sin degradados fuertes |
| Forma | Rechoncha y redondeada, cabeza grande, sin puntas filosas |
| Vista | De frente, figura completa, centrada |
| Prohibido | Texto, fondo con escena, sombra en el suelo, 3D, brillos realistas, personajes conocidos (Sanrio, Pokémon, Disney u otros) |

Referencia obligatoria: `Stikers/Thiago/assets/dino_grande_color.png`. **Adjuntarla en todos los pedidos.**

## 2. Instrucción base (copiar siempre, cambiar solo lo que va entre corchetes)
> Using the attached dinosaur as the exact style reference, draw [SUBJECT] as a new original character of the same family. Same line weight, same eyes, same mouth, same blush, same flat pastel coloring and same level of detail as the reference. Cute kawaii chibi, thick uniform black outline with rounded ends, big glossy black oval eyes set wide apart with one large and one small white highlight, tiny open smile with pink tongue, pink oval blush cheeks, chubby rounded shape. Front view, full figure, centered, plain solid white background. No text, no scenery, no floor shadow, no 3D, no gradients.

## 3. Orden de trabajo
1. **Primero una lámina de prueba de 6:** conejo, gato, flor, palta, cohete y libro en una sola imagen. Mostrarla antes de seguir.
2. Aprobada esa lámina, adjuntarla **junto con el dino** en los pedidos siguientes.
3. Hacer cada categoría en una misma conversación, de a un dibujo por imagen.
4. Al terminar una categoría, poner todos juntos en una lámina y comparar ojos, grosor de línea y tamaño de cara. Rehacer los que desentonen.

## 4. Catálogo (el nombre del archivo es el que usa la web)
- **Animalitos:** conejo, gato, oso, panda, zorro, pollito, chanchito
- **Fantasía:** unicornio, estrella, fantasma, luna, arcoiris, robot
- **Naturaleza:** flor, hongo, sol, nube, cactus, gota
- **Colegio:** libro, lapiz, calculadora, matraz, mundo, paleta, nota, mochila
- **Comida:** frutilla, palta, helado, sandia, dona, huevo
- **Deportes:** futbol, basquet, tenis, medalla
- **Transportes:** auto, bus, cohete, barco

Los animalitos llevan además la pose `-asomado`: agregar `lying on its tummy, front paws forward, wide horizontal pose`. Debe quedar 1,4 veces más ancha que alta; se usa en las etiquetas angostas.

## 5. Entrega
- PNG con fondo transparente; si no se puede, blanco parejo. Lado largo de 1500 px o más.
- Un dibujo por archivo, en `Stikers/dibujos/`: `palta.png`, `conejo.png`, `conejo-asomado.png`.
- No tocar otros archivos del proyecto. Avisar qué quedó listo y qué quedó dudoso.

## 6. Objetos en foto, para mostrar los stickers puestos
La web ya pega el diseño del cliente en objetos dibujados. Con estas fotos se verá real. **Sin ningún sticker, texto ni marca:** el diseño lo pone la web.

> Product photo of [OBJECT], completely blank, no label, no text, no logo, straight front view at eye level, soft daylight from the left, pastel light blue wall and white table, soft shadow, realistic, clean and minimal, 4:5 vertical.

| Archivo | Objeto |
|---|---|
| `foto-lapices.png` | three pastel wooden pencils lying parallel, seen from above, long smooth unprinted barrels |
| `foto-botella.png` | one plain lilac kids water bottle, matte |
| `foto-lonchera.png` | one plain pink kids lunch box |
| `foto-cuaderno.png` | one plain purple spiral notebook, seen straight from above |
| `foto-caja.png` | one closed kraft cardboard shipping box, front face flat to the camera |
| `foto-sobre.png` | one closed white envelope, back side, seen from above |
| `foto-notebook.png` | one closed silver laptop lid, seen from above |

Guardar en `Stikers/objetos/`. Todas con la misma luz.
