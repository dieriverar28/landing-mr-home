# M.R Properties — Sistema de diseño

> Fuente: `mr-propierties.jpg` (sello circular 640×640, muestreado a nivel de píxel).
> Objetivo: landing page de propiedades + servicios de corretaje.
> Implementación real: `src/App.css` (variables en `:root`) y `DESIGN.md` como referencia.

---

## 1. Qué comunica la marca

| Elemento del logo | Lectura | Traducción a la web |
|---|---|---|
| Círculo / sello con doble anillo | Confianza, tradición, "sello de garantía" | Badges circulares, máscaras de imagen en arco, bordes finos |
| Serif de alto contraste (M.R) | Premium, boutique, editorial | Titulares en serif grande, no sans genérica |
| Sans espaciada en mayúsculas (PROPERTIES) | Orden, claridad, institucional | Eyebrows y labels con tracking amplio |
| Script (tagline) | Cercanía, trato personal | Solo 1 acento script por pantalla |
| Verde bosque + crema | Calma, naturaleza, hogar, permanencia | Fondo crema dominante, verde como tinta |
| Iconos de línea fina | Precisión, sin ruido | SVG propios a 1.5 px de stroke |
| Líneas divisorias horizontales | Editorial, menú de revista | Hairlines de 1 px en secciones y fichas |

**Tono:** corredora de autor, no inmobiliaria masiva. Cálido, sobrio, con espacio en blanco.

---

## 2. Paleta

| Token | Hex | Rol | Contraste sobre crema |
|---|---|---|---|
| `--bosque-950` | `#0E1E13` | Tinta principal, titulares, pie de página | 16.2:1  AAA |
| `--bosque-900` | `#12241A` | Superficies oscuras, franja de compromiso | 14.4:1  |
| `--bosque-800` | `#1B3223` | Botón primario, chip de venta | 12.4:1  |
| `--bosque-700` | `#24402B` | Hover de botón | 9.8:1  |
| `--oliva-600` | `#3C5438` | Texto de párrafo | 7.4:1  |
| `--oliva-500` | `#4B6343` | Enlaces, iconos, texto de apoyo | 6.2:1  AA |
| `--salvia-400` | `#6E805A` | Acentos decorativos, iconos | 4.0:1  solo ≥18 px |
| `--salvia-300` | `#93A28A` | Decorativo sobre verde oscuro | 2.5:1 nunca texto pequeño |
| `--salvia-200` | `#C2CBB8` | Enlaces del pie sobre verde | — |
| `--crema-50` | `#FCF9F3` | Fondo de página | — |
| `--crema-100` | `#FAF7F1` | Fondo de sección | — |
| `--crema-200` | `#F3EEE3` | Hover, tarjetas | — |
| `--crema-300` | `#E7E0D0` | Bordes fuertes | — |
| `--blanco` | `#FFFFFF` | Tarjetas elevadas, texto sobre verde | — |

**Regla 70/20/10:** 70 % crema · 20 % verde bosque · 10 % oliva/salvia.
Sin negro puro (`#000`) ni azules. El verde es el único color de la marca.

### CSS real

```css
:root {
  --bosque-950: #0e1e13;
  --bosque-900: #12241a;
  --bosque-800: #1b3223;
  --bosque-700: #24402b;
  --oliva-600: #3c5438;
  --oliva-500: #4b6343;
  --salvia-400: #6e805a;
  --salvia-300: #93a28a;
  --salvia-200: #c2cbb8;
  --crema-50: #fcf9f3;
  --crema-100: #faf7f1;
  --crema-200: #f3eee3;
  --crema-300: #e7e0d0;

  --tinta: var(--bosque-950);
  --texto: var(--oliva-600);
  --tenue: var(--oliva-500);
  --linea: rgba(14, 30, 19, 0.14);
  --linea-fuerte: rgba(14, 30, 19, 0.3);
  --fondo: var(--crema-50);
}
```

---

## 3. Tipografía

| Rol | Fuente | Pesos | Alternativa |
|---|---|---|---|
| Display / titulares | **Playfair Display** | 400, 500, 600 + itálicas | Cormorant Garamond |
| UI / cuerpo / labels | **Jost** | 300, 400, 500 | Montserrat |
| Acento script | **Parisienne** | 400 | Dancing Script |

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Parisienne&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500&display=swap" rel="stylesheet">
```

### Escala (desktop → móvil)

| Estilo | Tamaño | Line-height | Tracking | Uso |
|---|---|---|---|---|
| Display | 76 → 44 px | 1.0 | -0.025em | Hero |
| H2 de sección | 48 → 32 px | 1.06 | -0.015em | Título de sección |
| H3 de tarjeta | 28 → 22 px | 1.15 | 0 | Títulos de tarjeta |
| Body | 17 → 16 px | 1.7 | 0 | Párrafos |
| Eyebrow | 11 px | 1.2 | 0.28em uppercase | Labels sobre hairline |
| Caption | 13 px | 1.4 | 0.02em | Metadatos (m², dorm, baños) |

**Reglas**
- Serif solo en titulares, precios y la firma. Nunca en párrafos.
- La script se usa **máximo una vez por viewport** (lema del hero o firma de "Sobre mí").
- Eyebrows siempre en mayúscula con `0.28em` de tracking, precedidos de una hairline de 28 px.
- Textos pequeños nunca en `--salvia-400` ni `--salvia-300` (contraste insuficiente).

---

## 4. Layout

- Contenedor `max-width: 1240px`, gutter `clamp(20px, 4.2vw, 48px)`.
- Escala de espaciado 8 pt: `8 · 16 · 24 · 32 · 48 · 64 · 96 · 128`.
- Ritmo vertical de sección: `clamp(76px, 8.5vw, 124px)`.
- Propiedades: **2 columnas** en escritorio (hay 2 propiedades) → 1 columna bajo 860 px.
- **Radios:** editoriales, no "bubbly". Botones `2px`, tarjetas `4px`, pills y badges `999px`.
- **Hairlines** de `1px var(--line)` como separadores; son parte de la identidad.
- **Motivo circular:** imágenes en arco `border-radius: 999px 999px 4px 4px`, sellos con doble anillo, avatares redondos.

---

## 5. Componentes

**Botón primario**
`background: var(--bosque-800)` · texto `--crema-50` · alto `52px` · padding `0 28px` · radius `2px` · `letter-spacing: .16em` · hover `--bosque-700` + `translateY(-1px)`.

**Botón secundario**
Transparente, `1px solid var(--linea-fuerte)`, texto `--bosque-900`; hover fondo `--crema-200`.

**Eyebrow**
`— SERVICIOS` en Jost 11px, `0.28em`, color `--oliva-500`.

**Tarjeta de propiedad**
Fondo blanco, hairline, imagen 4:3 con zoom suave en hover, precios en Playfair 22px (uno o varios, con etiqueta pequeña en Jost cuando son dos), meta en caption, características como chips pill con borde, chip de operación (`VENTA` / `ARRIENDO Y VENTA` relleno verde / `ARRIENDO` claro) en mayúsculas.

**Nav**
Transparente sobre el hero; al hacer scroll, fondo `--crema-50` con blur y hairline inferior. Logo a la izquierda, links a la derecha, CTA "Hablemos" al final.

**Sello de confianza**
La imagen real del logo (`public/marca/sello-mr-properties.jpg`) se usa como sello circular en el hero y en "Sobre mí".

---

## 6. Iconografía

- SVG propios de línea fina en `src/componentes/atomos/Icono.jsx`.
- Stroke `1.5px`, tamaño `18–26px`, color `--oliva-500` o `--bosque-800`.
- Iconos de la marca: casa, llave, apretón de manos, pin de mapa, teléfono, correo, WhatsApp.
- WhatsApp se dibuja relleno para que se reconozca de inmediato.

---

## 7. Fotografía

- Luz natural cálida, interiores con madera, plantas y textiles claros.
- Fachadas y detalles arquitectónicos; planos amplios, poca gente.
- Evitar: stock de agentes sonriendo con carpetas, HDR saturado, renders fríos.
- Overlay verde `rgba(14,30,19,.15)` sobre imágenes con texto encima.

> Las propiedades ya tienen sus fotos reales en `public/fotos/<propiedad>/`.
> La portada del hero y la foto de "Sobre mí" siguen siendo placeholders:
> reemplazar `portada.jpg` y `sobre-mi.jpg` manteniendo el nombre.

---

## 7B. Galería de fotos

- Se abre al hacer clic en la foto de una tarjeta de propiedad.
- Fondo verde bosque al 95 % con blur; la foto se muestra completa (`object-fit: contain`).
- Flechas laterales con los colores del botón primario (`--bosque-800` / `--bosque-700`).
- Contador `01 / 10` en Playfair itálica y enlace directo a WhatsApp.
- Teclado: `←` `→` recorren, `Escape` cierra, `Tab` queda dentro del diálogo.
- El foco vuelve a la tarjeta al cerrar y el scroll del fondo se bloquea.

---

## 8. Movimiento

- Duración `220ms` (`--transicion`), `ease-out`; entrada `opacity 0→1` + `translateY(18px)`.
- Hero: una sola secuencia escalonada (eyebrow → título → bajada → botones → datos → imagen).
- Hover de tarjeta: zoom de imagen `1.03` en `700ms`.
- Sin animaciones de aparición al hacer scroll.
- Respetar `prefers-reduced-motion: reduce`.

---

## 9. Do / Don't

|  Sí |  No |
|---|---|
| Crema como fondo dominante | Fondos blancos fríos o grises |
| Serif grande con mucho aire | Sans bold en titulares |
| Hairlines de 1px | Sombras difusas grandes |
| Verde bosque como tinta | Negro puro o azul "tech" |
| Script en un solo acento | Script en botones o párrafos |
| Iconos de línea fina | Iconos rellenos o emoji |
| Fotos cálidas y naturales | Stock corporativo genérico |
