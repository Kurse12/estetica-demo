# Imágenes del sitio

Son **37 archivos**, todos dentro de `public/`. Mientras falten, `<Imagen>`
muestra un marcador con el texto alternativo, así que el sitio se puede revisar
completo sin ninguna cargada.

```bash
npm run imagenes             # lista qué falta y qué pesa de más
npm run imagenes:optimizar   # recorta y comprime a las medidas de abajo
```

Las rutas salen del código: si agregás un servicio en `src/data/servicios.ts`,
su imagen aparece en esa lista sin tocar nada más.

---

## Especificaciones

**No hace falta recortar a mano.** Bajá la foto en el tamaño que venga, dejala
en la carpeta correcta y corré `npm run imagenes:optimizar`: recorta a la
proporción, redimensiona y recomprime. El recorte usa la estrategia `attention`
de sharp, que apunta a la zona de mayor detalle —en retratos, la cara— en vez
del centro geométrico.

Los originales se copian a `_originales/` (fuera de `public/`, ignorado por git)
antes del primer recorte, y cada pasada vuelve a partir de ahí — reprocesar
nunca degrada la imagen, y siempre se puede rehacer.

### Cuando el recorte automático se equivoca

`attention` se guía por el detalle de la imagen, y a veces elige mal: se va a un
fondo texturado, o en un antes/después se queda con la mitad equivocada. Para
esos casos hay una lista de excepciones en `scripts/optimizar-imagenes.js`:

```js
const AJUSTES = {
  'img/servicios/semipermanente.jpg': { posicion: 'right' },
  'img/servicios/lifting-pestanas.jpg': { posicion: 'bottom' },
}
```

`posicion` acepta `top`, `bottom`, `left`, `right`, `center` y las combinaciones
(`'right top'`).

Para imágenes que **no hay que recortar** —los collages antes/después, donde
cortar equivale a borrar la mitad del contenido— se usa `modo` en vez de
`posicion`:

```js
'img/trabajos/facial-01.jpg': { modo: 'contener' },
```

Eso encaja la imagen entera y rellena el sobrante con el color de fondo del
sitio. Los cinco collages ya están declarados; si agregás otro, sumale su línea.

Después, `node scripts/optimizar-imagenes.js --forzar` para que reprocese lo ya
recortado. En el log, las que tienen ajuste fijado aparecen marcadas.

| Grupo | Proporción | Medida final | Peso típico |
| --- | --- | --- | --- |
| `hero.jpg` | 3:4 vertical | 1200 × 1600 | ~90 KB |
| `servicios/` | 1:1 cuadrada | 900 × 900 | ~60 KB |
| `equipo/` | 3:4 vertical | 800 × 1066 | ~55 KB |
| `trabajos/` | 1:1 cuadrada | 900 × 900 | ~60 KB |
| `proceso/` | 3:4 vertical | 900 × 1200 | ~65 KB |
| `og-image.jpg` | 1200 × 630 exacto | 1200 × 630 | < 300 KB |

> **Servicios y proceso son verticales o cuadrados, no horizontales.** Se cambió
> después de ver el material real: la fotografía de estética es casi toda
> vertical, y un marco 4:3 recortaba de más. Si cambiás una proporción acá,
> cambiala también en el `ratio` del componente correspondiente y en
> `OBJETIVOS` de `scripts/optimizar-imagenes.js` — los tres tienen que coincidir.

> El hero lleva `scale-110` para dar recorrido al parallax: se recorta ~10% al
> desplazarse, así que dejá aire arriba y abajo.

---

## Qué va en cada una

### Portada — `public/img/hero.jpg`

La sala de tratamientos vacía y bien iluminada, o una clienta recostada en la
camilla durante un facial. Vertical. Es lo primero que se ve: priorizá luz
natural, tonos cálidos y que se vea limpio y ordenado.

`hair salon interior`, `beauty treatment room`, `spa treatment bed`

### Servicios — `public/img/servicios/` (14)

Primeros planos del tratamiento en curso. Manos de la profesional trabajando,
no retratos posados.

| Archivo | Qué mostrar | Buscar |
| --- | --- | --- |
| `limpieza-profunda.jpg` | Vapor u extracción sobre el rostro | `facial steam treatment` |
| `hidratacion-glow.jpg` | Aplicación de sérum o máscara | `serum application face` |
| `peeling.jpg` | Pincel aplicando ácido | `chemical peel treatment` |
| `drenaje.jpg` | Maniobras suaves en piernas | `lymphatic drainage massage` |
| `descontracturante.jpg` | Masaje de espalda | `back massage therapy` |
| `reductor.jpg` | Aparatología sobre abdomen | `body contouring treatment` |
| `reafirmante.jpg` | Radiofrecuencia corporal | `radiofrequency body treatment` |
| `depilacion-piernas.jpg` | Cera sobre pierna | `leg waxing` |
| `depilacion-cavado.jpg` | Cera, encuadre discreto | `waxing strips spa` |
| `semipermanente.jpg` | Esmaltado en gel | `gel manicure` |
| `pedicura.jpg` | Pies en baño o esmaltado | `pedicure spa` |
| `lifting-pestanas.jpg` | Trabajo sobre pestañas | `eyelash lift treatment` |
| `extensiones.jpg` | Pinza colocando extensión | `eyelash extensions closeup` |
| `cejas.jpg` | Perfilado de cejas | `eyebrow shaping` |

### Equipo — `public/img/equipo/` (5)

Retratos verticales, medio cuerpo, fondo neutro o el propio local desenfocado.
Uniforme o ambo, expresión amable. Buscá coherencia entre las cinco: misma luz
y mismo encuadre, o se nota el collage.

**Que el objeto que sostiene coincida con su especialidad.** Es el error más
fácil de cometer y el más visible: una técnica en aparatología con un pote de
cera contradice lo que dice su ficha.

| Archivo | Rol en `src/data/equipo.ts` | Qué debería sostener |
| --- | --- | --- |
| `valentina.jpg` | Cosmetóloga · Directora | Pinceles de máscara, sérum ✅ |
| `carla.jpg` | Masoterapeuta | Aceite, camilla, guantes ✅ |
| `sofia.jpg` | Técnica en aparatología | Cabezal de equipo, guantes ✅ |
| `julieta.jpg` | Depilación y manos | Cera o pasta de azúcar, esmaltes ✅ |
| `micaela.jpg` | Lash artist | Pinzas, bandeja de extensiones ⬅ **falta** |

`professional beautician portrait`, `esthetician woman portrait`,
`lash technician portrait`, `spa staff portrait`

> Evitá fotos con jeringas o cualquier cosa que sugiera inyectables: el centro
> no ofrece ese servicio y anunciarlo de rebote es un problema, no un detalle
> estético. Se descartó una por este motivo; está en `_originales/descartadas/`.

### Proceso — `public/img/proceso/` (4)

Cuentan la visita en cuatro momentos. Horizontales.

| Archivo | Qué mostrar | Buscar |
| --- | --- | --- |
| `reserva.jpg` | Manos con el celular reservando | `booking appointment phone` |
| `consulta.jpg` | Profesional y clienta conversando | `beauty consultation client` |
| `tratamiento.jpg` | Sesión en curso en cabina | `facial treatment cabin` |
| `seguimiento.jpg` | Entrega de producto o indicaciones | `skincare product recommendation` |

### Trabajos — `public/img/trabajos/` (12)

Resultados, cuadradas. Cada trabajo declara su `formato` en
`src/data/trabajos.ts`, y eso define qué imagen necesita:

| Formato | Archivos | Cómo se ve |
| --- | --- | --- |
| `collage` | 1 | La pieza ya trae antes y después; se rotula «Antes y después» |
| `simple` | 1 | Solo el resultado |
| `comparador` | 2 | Botón para alternar entre `imagen` e `imagenAntes` |

**Los cinco antes/después van como `collage`**: `facial-01`, `facial-02`,
`corporal-01`, `pestanas-02` y `cejas-01`. Son piezas únicas, mucho más fáciles
de conseguir que dos fotos que coincidan en encuadre y luz.

Las siete restantes son `simple`: `facial-03`, `corporal-02`, `pestanas-01`,
`manos-01`, `manos-02`, `pies-01`, `masajes-01`.

`eyebrow before after`, `lash lift before after`, `facial treatment before after`,
`body contouring before after`, `nail art closeup`, `manicure design`,
`pedicure result`, `eyelash extensions result`

> **Buscá collages cuadrados o verticales** (antes arriba, después abajo), que es
> el formato de Instagram. Uno horizontal lado a lado entra igual —el
> optimizador lo encaja entero con relleno en vez de recortarlo— pero se ve
> chico dentro del marco cuadrado.

Si más adelante hay fotos propias de clientas, conviene pasar esos trabajos a
`comparador`: alternar sobre el mismo encuadre comunica mejor que un montaje.
El código ya lo soporta, solo hay que cambiar el `formato` y sumar `imagenAntes`.

### Redes — `public/og-image.jpg`

La que aparece al compartir el link en WhatsApp, Instagram o Facebook. **1200 ×
630 exactos.** Foto del local o del equipo, con el nombre del centro
sobreimpreso en grande — se ve chica, el texto tiene que leerse en miniatura.

### Favicon — `public/favicon.svg`

Ahora está el logo de Vite del scaffold. Reemplazalo por el isotipo del centro
(un monograma sirve). SVG, cuadrado, legible a 16 px.

---

## Dónde buscarlas

**Gratis, uso comercial permitido:**

- [Unsplash](https://unsplash.com) — la mejor calidad, menos variedad en estética.
- [Pexels](https://pexels.com) — mucho contenido de spa y belleza, buen filtro
  por orientación (te sirve para separar verticales de horizontales).
- [Pixabay](https://pixabay.com) — más volumen, calidad despareja.

**Pagas, si querés coherencia visual entre las 42:**

- Adobe Stock, iStock, Freepik Premium. Un pack de la misma sesión resuelve el
  problema de que las fotos no combinen entre sí.

**Generadas con IA** (Midjourney, Flux, Ideogram) — sirven bien para servicios y
ambiente, donde no hace falta que la persona sea real. Cuidado con manos y
detalles finos: en primeros planos de uñas o pestañas todavía fallan bastante.

### Cómo buscar sin perder tiempo

Los bancos indexan casi todo en inglés: buscá en inglés aunque el sitio sea en
español. Filtrá por orientación antes de mirar (vertical para equipo y hero,
horizontal para servicios y proceso) — te ahorra descartar después.

Un truco que funciona: en Unsplash y Pexels, cuando encontrás una foto que te
gusta, entrá al perfil de quien la sacó. Suele tener la sesión completa, y de
ahí salen varias que combinan entre sí.

---

## Tres advertencias que importan

**Las fotos del equipo.** Usar stock de gente desconocida y presentarla como tu
personal es engañoso, y las licencias de Unsplash y Pexels lo prohíben
explícitamente: no se pueden usar de forma que sugiera que la persona
retratada avala un producto o servicio. Para la demo va; para el sitio real
hace falta una sesión con el equipo de verdad. Es media jornada de fotógrafo y
mejora el sitio más que cualquier cosa que pueda hacer yo con código.

**Los antes/después.** Que ahora vayan como collage resuelve el problema
técnico, no el legal: sigue siendo una promesa de resultado. En Argentina la
Ley de Defensa del Consumidor (24.240, art. 4 y 8) hace exigible lo que promete
la publicidad, y un collage de banco muestra el resultado de otra persona, con
otra piel y otro tratamiento. Para la demo va; en el sitio real tienen que ser
clientas del centro, con autorización escrita para publicar las fotos.

**Las licencias.** Unsplash y Pexels permiten uso comercial sin atribución,
pero conviene guardar el link de origen de cada foto en algún lado. Si mañana
hay una consulta sobre derechos, tener la trazabilidad resuelve en dos minutos
algo que sin registro es un dolor de cabeza.

---

## Optimizarlas antes de subirlas

Una foto de banco viene en 4000 px y 3 MB. Subirla así arruina la carga del
sitio. Con [Squoosh](https://squoosh.app) (navegador, sin instalar nada) o con
ImageMagick:

```bash
# Servicios: 4:3, recorte centrado
magick original.jpg -resize 800x600^ -gravity center -extent 800x600 -quality 82 servicio.jpg

# Equipo: 3:4 vertical
magick original.jpg -resize 800x1066^ -gravity center -extent 800x1066 -quality 82 equipo.jpg

# Trabajos: cuadrada
magick original.jpg -resize 900x900^ -gravity center -extent 900x900 -quality 82 trabajo.jpg
```

Después, `npm run imagenes` avisa si alguna quedó arriba de 250 KB.

### Sobre WebP

Pesa 25-35% menos que JPG con la misma calidad y lo soportan todos los
navegadores actuales. Hoy `<Imagen>` renderiza un `<img>` simple, así que podés
guardar `.webp` directamente y actualizar las rutas en `src/data/`. Si más
adelante querés servir varios tamaños según pantalla, hay que agregarle
`srcset` al componente — es un cambio de diez líneas en un solo archivo.
