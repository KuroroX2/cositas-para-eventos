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

Referencias obligatorias, **adjuntar las dos en todos los pedidos:**
- `Stikers/Thiago/assets/dino_grande_color.png`: el nivel de detalle y terminación que buscamos.
- `Stikers/referencia/personajes-actuales.png`: los personajes que ya están en la web. A los dueños les gusta ese estilo. Hay que conservar quién es cada uno y sus colores, con más detalle y volumen.

## 2. Instrucción base (copiar siempre, cambiar solo lo que va entre corchetes)
> Using the attached dinosaur as the exact style reference, draw [SUBJECT] as a new original character of the same family. Same line weight, same eyes, same mouth, same blush, same flat pastel coloring and same level of detail as the reference. Cute kawaii chibi, thick uniform black outline with rounded ends, big glossy black oval eyes set wide apart with one large and one small white highlight, tiny open smile with pink tongue, pink oval blush cheeks, chubby rounded shape. Front view, full figure, centered, plain solid white background. No text, no scenery, no floor shadow, no 3D, no gradients.

## 3. Orden de trabajo
1. **Mascotas (sección 8). Es lo primero.** Partir por la ficha del dino y mostrarla antes de seguir.
2. **`escena-cuadernos.png` (sección 6),** para probar el montaje en la web.
3. **Dibujos de tareas (sección 7.1).**
4. **El resto del catálogo (sección 4),** por láminas de una misma categoría.
5. **Las demás escenas (sección 6) y los adornos (sección 7.3).**

Al terminar cada grupo, poner todo junto y comparar ojos, grosor de línea y tamaño de cara. Rehacer lo que desentone.

**Se puede pedir varios dibujos en una sola imagen**, siguiendo las reglas de lámina de la sección 8.3. Claude los recorta y les quita el fondo.

## 4. Catálogo (el nombre del archivo es el que usa la web)
- **Animalitos, unicornio y fantasma:** son las mascotas, van en la sección 8
- **Fantasía:** estrella, luna, arcoiris, robot
- **Naturaleza:** flor, hongo, sol, nube, cactus, gota
- **Colegio:** libro, lapiz, calculadora, matraz, mundo, paleta, nota, mochila
- **Comida:** frutilla, palta, helado, sandia, dona, huevo
- **Deportes:** futbol, basquet, tenis, medalla
- **Transportes:** auto, bus, cohete, barco

## 5. Entrega
- PNG con fondo transparente; si no se puede, blanco parejo. Lado largo de 1500 px o más.
- Un dibujo por archivo en `Stikers/dibujos/`, como `palta.png`; o una lámina con varios en `Stikers/laminas/`, como `comida.png`.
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

### 7.2 Los stickers para pegar
Son las mascotas celebrando: poses 1 a 7 de la sección 8. No hay que pedirlas aparte.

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

## 8. Nuestras mascotas: 10 personajes con 20 poses
Queremos personajes propios, que la gente reconozca y elija por cariño. Cada uno tiene nombre, carácter y sus poses. Sirven para cuadernos, lápices, sellos, «Ya lo hice» y lo que venga.

**Tienen que ser originales.** No copiar ni acercarse a Sanrio, Pokémon, Disney, Peppa Pig u otros. Si uno se parece a un personaje conocido, cambiarlo.

### 8.1 Los personajes
Los nombres son una propuesta; los dueños los pueden cambiar.

| Archivo | Nombre | [CHARACTER] | Detalle que lo hace único | Carácter |
|---|---|---|---|---|
| `dino` | Dino | a chubby mint green baby dinosaur with orange back spikes | las púas naranjas | valiente y curioso |
| `conejo` | Copito | a white bunny with long upright ears, pink inside | un lazo celeste en una oreja | tierno y ordenado |
| `gato` | Miso | an orange tabby kitten | la punta de la cola blanca | dormilón y travieso |
| `oso` | Canelo | a caramel brown bear cub | una bufanda roja corta | generoso, siempre abraza |
| `panda` | Bambú | a black and white panda cub | una hojita verde en la cabeza | tranquilo y buen amigo |
| `zorro` | Tizón | an orange fox with a big fluffy tail | un pañuelo azul al cuello | rápido y deportista |
| `pollito` | Maní | a round yellow chick | un mechón parado | hablador y alegre |
| `chanchito` | Rosco | a round pink piglet | un delantal celeste | cocinero y goloso |
| `unicornio` | Lila | a white unicorn with a pastel lilac and pink mane | el cuerno dorado | soñadora y artista |
| `fantasma` | Suspiro | a small round white ghost | un moño rosado | tímido y gracioso |

### 8.2 Primero la ficha de cada personaje
Una imagen por personaje, adjuntando las dos referencias de la sección 1. Con la ficha aprobada, todas las poses salen iguales.

> Using the attached images as the exact style and character reference, create a character reference sheet of [CHARACTER], wearing or showing [UNIQUE DETAIL]. Show the same character three times in one row: front view, three-quarter view and back view. Keep the exact same colors, proportions, face and outline in all three. More polished and detailed than the reference: soft single-tone cel shading and small charming details, still flat pastel sticker art. Cute kawaii chibi, big head, thick uniform black outline with rounded ends. Plain solid white background, no text, no labels, no scenery, no shadow on the floor.

Guardar como `Stikers/mascotas/ficha-dino.png`, y así con los demás.

### 8.3 Después las 20 poses en una sola imagen
Una imagen por personaje, adjuntando **su ficha aprobada**. Son 10 imágenes y 200 dibujos.

> Using the attached character reference sheet, draw the exact same character in 20 different poses, arranged in a clean grid of 5 columns and 4 rows. Same face, same colors, same proportions, same outline thickness and same size in every pose. Each pose is a complete full body drawing centered in its own cell, with wide empty white space around it. Nothing touches or overlaps another cell and nothing is cut off by the edge. Every outline is fully closed. Plain solid white background. No grid lines, no numbers, no text, no letters, no scenery, no floor shadow. Highest resolution available, 5:4 horizontal format.
> Row 1: waving hello; jumping with both arms up; giving a thumbs up and winking; clapping; hugging a big yellow star.
> Row 2: dancing on one foot; wearing a small golden crown and holding a trophy; blowing a kiss with a small pink heart; holding a wrapped gift; sleeping under a small blanket.
> Row 3: reading a book; writing with a big pencil; holding a calculator; holding a science flask; painting with a palette and brush.
> Row 4: playing a small guitar; kicking a soccer ball; walking with a school backpack; brushing its teeth; eating a slice of watermelon.

Guardar como `Stikers/mascotas/poses-dino.png`, y así con los demás.

**El orden importa:** la web usa la posición para saber qué es cada una.

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **Fila 1** | saluda | salta | pulgar | aplaude | estrella |
| **Fila 2** | baila | corona | besito | regalo | duerme |
| **Fila 3** | lee | escribe | calcula | ciencias | pinta |
| **Fila 4** | música | fútbol | mochila | dientes | come |

### 8.4 Pose acostada, para lápices
Una sola imagen con los 10 personajes, en 2 columnas y 5 filas, con las mismas reglas de lámina. Las etiquetas de lápiz son angostas y necesitan un dibujo ancho.

> [Attach the 10 approved sheets, or as many as allowed.] Draw each character once, lying on its tummy with front paws forward, wide horizontal pose, about 1.4 times wider than tall.

Guardar como `Stikers/mascotas/acostados.png`, en el orden de la tabla 8.1.

### 8.5 Revisar antes de entregar
- Hay 20 poses, ninguna repetida, en el orden pedido.
- Es el mismo personaje en todas: cara, colores y su detalle único.
- Manos, orejas y colas completas, sin partes de más.
- Nada se toca ni se corta. Sin letras ni números, tampoco en el libro o la calculadora.
- La imagen mide 4000 px o más de ancho, para que cada pose quede cerca de 800 px. Así imprime nítida hasta 5 cm.

**Si algo falla,** pedir 2 imágenes de 10 poses (`poses-dino-1.png` y `poses-dino-2.png`, 5 columnas y 2 filas) o rehacer solo la pose mala como `dino-lee.png`. No agrandar una imagen chica para llegar a la medida.

**Partir solo con el dino:** ficha, visto bueno, poses, visto bueno. Recién ahí hacer los otros nueve.
