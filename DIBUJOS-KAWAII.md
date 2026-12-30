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

| Archivo | Escena de los productos nuevos (sección 7) |
|---|---|
| `escena-refrigerador.png` | the front door of a pastel mint retro refrigerator seen perfectly straight on, filling the whole frame, with one completely blank white A4 portrait sheet held by one pink and one blue round magnet, the sheet flat, not rotated and covering about 75% of the frame |
| `escena-negocio.png` | a closed kraft cardboard shipping box with its front face flat to the camera, a small plain white paper gift bag at its left, and in front of them a closed plain white envelope lying flat and a small plain glass jar with a pink lid |

**Orden sugerido:** empezar por `escena-cuadernos.png`. Con esa se prueba el montaje en la web antes de hacer las otras tres.

## 7. «Ya lo hice»: hoja semanal y stickers para pegar
Producto: una hoja A4 por semana con las tareas del niño o la niña (dientes, cama, mochila…) y los 7 días. Cada vez que cumple, pega un sticker. La web ya lo arma con dibujos provisorios; estos los reemplazan.

**La web pone todo el texto** (nombre, días, tareas, "¡Lo hice!", premio), porque cambia en cada pedido. Las imágenes van **sin letras, números, tablas ni círculos**.

### 7.1 Un dibujo por tarea
Misma instrucción base de la sección 2, con el dino adjunto. Se imprimen a 1,5 cm: formas simples y pocos detalles. Guardar en `Stikers/dibujos/rutinas/`.

| Archivo | [SUBJECT] |
|---|---|
| `diente.png` | a clean white tooth |
| `cama.png` | a neatly made little bed seen from the front, white pillow and light blue blanket |
| `cajon.png` | a light blue toy box with a ball and a star peeking out |
| `polera.png` | a lilac t-shirt |
| `jabon.png` | a pink soap bar with a few bubbles |
| `plato.png` | a round white plate seen from the front |
| `pata.png` | a chubby pet paw |
| `maceta.png` | a small plant with two leaves in an orange pot |
| `corazon.png` | a pink heart |
| `tele.png` | a small lilac TV turned off, sleeping with closed eyes |
| `zapatilla.png` | a light blue sneaker |
| `basura.png` | a mint green trash can with its lid |
| `vaso.png` | a glass of water |

Las demás tareas usan dibujos del catálogo: `mochila`, `lapiz`, `libro`, `luna`, `sol`, `gota`, `frutilla`, `palta`, `futbol`, `nota`, `calculadora` y `estrella`.

### 7.2 Los stickers para pegar: el personaje celebrando
Son lo más importante: que dé gusto pegarlos. Partir **solo con el dino** en 6 poses. Aprobadas esas, repetirlas con conejo, gato, oso, panda, zorro y unicornio. Guardar en `Stikers/dibujos/logros/`.

Agregar al final de la instrucción base la pose que corresponda:

| Archivo | Pose |
|---|---|
| `dino-bravo.png` | jumping with both arms up, very happy |
| `dino-pulgar.png` | giving a thumbs up and winking one eye |
| `dino-aplauso.png` | clapping its hands |
| `dino-estrella.png` | hugging a big yellow star |
| `dino-baile.png` | dancing on one foot |
| `dino-corona.png` | wearing a small golden crown and holding a trophy, proud |

`dino-corona` es para el sticker grande de "semana completa". Los otros cinco miden 1,8 cm impresos: silueta clara y cara grande. En estos dibujos se permite cambiar los ojos o la boca solo si la pose lo pide.

### 7.3 Adornos de la hoja semanal
Decoración opcional. El centro lo ocupan las tareas, así que solo van dibujos sueltos. Guardar en `Stikers/dibujos/hoja/`.

| Archivo | Qué es |
|---|---|
| `esquina-nubes.png` | a small corner decoration of pastel clouds and stars |
| `esquina-flores.png` | a small corner decoration of pastel flowers and leaves |
| `esquina-espacio.png` | a small corner decoration of a tiny planet, stars and a moon |
| `premio.png` | a cute gift box with a big bow, with the family face |

Las esquinas van sin carita, para que no compitan con el personaje. Fondo transparente o blanco parejo.

### 7.4 Kit para emprendedores
Con la instrucción base, en `Stikers/dibujos/rutinas/`: `copo.png` (a light blue snowflake) y `flechas.png` (two yellow arrows pointing up, without a face). Los demás se reutilizan: `vaso` para "frágil" y `corazon` para "gracias" y "hecho a mano".

**Orden sugerido:** 1) las 6 poses del dino, 2) los 13 dibujos de tareas, 3) `escena-refrigerador.png`, 4) lo demás. Mostrar las 6 poses antes de seguir.
