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

## 6. Objetos realistas, para mostrar los stickers puestos
La web pega el diseño de cada cliente en vivo sobre estas fotos. Por eso los objetos van **en blanco: sin stickers, texto, logos ni personajes.** Aquí el estilo es el contrario al de los dibujos: foto realista, no kawaii.

**Instrucción base:**
> Ultra realistic product photography of [SCENE]. Every object is completely blank: no label, no sticker, no text, no logo, no pattern. Soft daylight coming from the upper left, soft natural shadows, pastel light blue background, white table, matte materials, sharp focus on all objects, straight camera with no wide-angle distortion, 6:7 vertical composition, clean and minimal.

| Archivo | Escena (reemplaza [SCENE]) |
|---|---|
| `escena-cosas.png` | a plain lilac kids water bottle standing on the left and a plain pink kids lunch box standing on the right, both facing the camera, and in front of them three plain pastel wooden pencils (yellow, green, blue) lying horizontally and parallel, well separated |
| `escena-cuadernos.png` | two closed plain spiral notebooks seen straight from above, a purple one in front and a light blue one partly behind it, slightly rotated, large empty covers |
| `escena-sellos.png` | a closed kraft cardboard shipping box with its front face flat to the camera, a small plain white paper gift bag at its left, and a closed white envelope lying in front showing its back flap |
| `escena-foto.png` | a closed silver laptop lid facing the camera, a plain white mug and a small plain pink notebook in front of it |

**Revisar antes de entregar**
- La zona donde va el sticker queda despejada, de frente y sin brillos fuertes: centro de la botella, frente de la lonchera, cuerpo de cada lápiz, mitad de arriba del cuaderno, frente de la caja.
- Ningún objeto sale cortado y no aparecen letras ni marcas inventadas.
- Las cuatro parecen de la misma sesión de fotos.
- 1800 px o más de alto. Guardar en `Stikers/objetos/`. Si sale una buena variante, guardarla como `escena-cosas-2.png`.

**Orden sugerido:** empezar por `escena-cuadernos.png`. Con esa se prueba el montaje en la web antes de hacer las otras tres.
