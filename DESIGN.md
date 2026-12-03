# M.R Properties — Sistema de diseño

> Fuente: `mr-propierties.jpg` (sello circular 640×640, muestreado a nivel de píxel).
> Objetivo: landing page de propiedades + servicios de corretaje.

---

## 1. Qué comunica la marca

| Elemento del logo | Lectura | Traducción a la web |
|---|---|---|
| Círculo / sello con doble anillo | Confianza, tradición, "sello de garantía" | Badges circulares, máscaras de imagen en arco, bordes finos |
| Serif de alto contraste (M.R) | Premium, boutique, editorial | Titulares en serif grande, no sans genérica |
| Sans espaciada en mayúsculas (PROPERTIES) | Orden, claridad, institutional | Eyebrows y labels con tracking amplio |
| Script (tagline) | Cercanía, trato personal | Solo 1 acento script por pantalla |
| Verde bosque + crema | Calma, naturaleza, hogar, permanencia | Fondo crema dominante, verde como tinta |
| Iconos de línea fina | Precisión, sin ruido | Lucide/Phosphor a 1.5px de stroke |
| Líneas divisorias horizontales | Editorial, menú de revista | Hairlines de 1px en secciones y fichas |

**Tono:** corredora de autor, no inmobiliaria masiva. Cálido, sobrio, con espacio en blanco.

---

## 2. Paleta

| Token | Hex | Rol | Contraste sobre crema |
|---|---|---|---|
| `--forest-950` | `#0E1E13` | Tinta principal, titulares, logo | 16.2:1 ✅ AAA |
| `--forest-900` | `#12241A` | Superficies oscuras | 14.4:1 ✅ |
| `--forest-800` | `#1B3223` | Botón primario, footer | 12.4:1 ✅ |
| `--forest-700` | `#24402B` | Hover de botón | 9.8:1 ✅ |
| `--olive-600` | `#3C5438` | Texto secundario fuerte | 7.4:1 ✅ |
| `--olive-500` | `#4B6343` | Enlaces, iconos, texto de apoyo | 6.2:1 ✅ AA |
| `--sage-400` | `#6E805A` | Acentos, bordes, estados | 4.0:1 ⚠️ solo ≥18px |
| `--sage-300` | `#93A28A` | Decorativo, iconos grandes | 2.5:1 ❌ nunca texto |
| `--sage-200` | `#C2CBB8` | Divisores sobre verde oscuro | — |
| `--cream-50` | `#FCF9F3` | Fondo de página | — |
| `--cream-100` | `#FAF7F1` | Fondo de sección | — |
| `--cream-200` | `#F3EEE3` | Tarjetas, inputs | — |
| `--cream-300` | `#E7E0D0` | Bordes fuertes, hover | — |
| `--white` | `#FFFFFF` | Tarjetas elevadas, texto sobre verde | — |

**Regla 70/20/10:** 70 % crema · 20 % verde bosque · 10 % oliva/sage.
Sin negro puro (`#000`) ni azules. El verde es el único color de la marca.

### CSS

```css
:root {
  --forest-950: #0E1E13;
  --forest-900: #12241A;
  --forest-800: #1B3223;
  --forest-700: #24402B;
  --olive-600:  #3C5438;
  --olive-500:  #4B6343;
  --sage-400:   #6E805A;
  --sage-300:   #93A28A;
  --sage-200:   #C2CBB8;
  --cream-50:   #FCF9F3;
  --cream-100:  #FAF7F1;
  --cream-200:  #F3EEE3;
  --cream-300:  #E7E0D0;

  --bg: var(--cream-50);
  --surface: var(--white);
  --ink: var(--forest-950);
  --muted: var(--olive-500);
  --line: rgba(14, 30, 19, 0.12);
  --line-strong: rgba(14, 30, 19, 0.24);
}
```

---

## 3. Tipografía

| Rol | Fuente | Pesos | Alternativa |
|---|---|---|---|
| Display / titulares | **Playfair Display** | 400, 500, 600 | Cormorant Garamond |
| UI / cuerpo / labels | **Jost** | 300, 400, 500 | Montserrat |
| Acento script | **Parisienne** | 400 | Dancing Script |

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Jost:wght@300;400;500&family=Parisienne&family=Playfair+Display:wght@400;500;600&display=swap" rel="stylesheet">
```

### Escala (desktop → móvil)

| Estilo | Tamaño | Line-height | Tracking | Uso |
|---|---|---|---|---|
| Display | 72 → 40 px | 1.05 | -0.02em | Hero |
| H1 | 56 → 34 px | 1.1 | -0.02em | Título de sección |
| H2 | 40 → 28 px | 1.15 | -0.01em | Subtítulos |
| H3 | 24 → 20 px | 1.3 | 0 | Títulos de tarjeta |
| Body | 17 → 16 px | 1.65 | 0 | Párrafos |
| Eyebrow | 11 px | 1.2 | 0.28em uppercase | Labels sobre hairline |
| Caption | 13 px | 1.4 | 0.04em | Metadatos (m², dorm, baños) |

**Reglas**
- Serif solo en titulares y precios. Nunca en párrafos.
- La script se usa **máximo una vez por viewport** (tagline del hero o firma).
- Eyebrows siempre en mayúscula con `0.28em` de tracking, precedidos de una hairline de 24 px.

---

## 4. Layout

- Contenedor `max-width: 1200px`, gutter `24px` móvil / `48px` desktop.
- Escala de espaciado 8 pt: `8 · 16 · 24 · 32 · 48 · 64 · 96 · 128`.
- Ritmo vertical de sección: `96px` móvil / `128–140px` desktop.
- Grid de 12 columnas; propiedades en 3 col (desktop) → 2 (tablet) → 1 (móvil).
- **Radios:** editoriales, no "bubbly". Botones `2px`, tarjetas `4px`, pills y badges `999px`.
- **Hairlines** de `1px var(--line)` como separadores; son parte de la identidad.
- **Motivo circular:** imágenes en arco `border-radius: 999px 999px 4px 4px`, sellos con doble anillo, avatares redondos.

---

## 5. Componentes

**Botón primario**
`background: var(--forest-800)` · texto `--cream-50` · alto `48px` · padding `0 28px` · radius `2px` · `letter-spacing: .06em` · hover `--forest-700` + `translateY(-1px)`.

**Botón secundario**
Transparente, `1px solid var(--forest-800)`, texto `--forest-800`; hover fondo `--cream-200`.

**Eyebrow**
`— PROPIEDADES DESTACADAS` en Jost 11px, `0.28em`, color `--olive-500`.

**Tarjeta de propiedad**
Fondo blanco, hairline, imagen 4:3 con zoom suave en hover, precio en Playfair 24px, meta en caption, chip de estado (`VENTA` / `ARRIENDO`) en mayúsculas con borde.

**Nav**
Transparente sobre el hero; al hacer scroll, fondo `--cream-50` con hairline inferior. Logo a la izquierda, links al centro, CTA "Hablemos" a la derecha.

**Sello de confianza**
Círculo con doble anillo y texto en curva: "ASESORÍA · VENTA · ARRIENDO".

---

## 6. Iconografía

- Set: **Lucide** o **Phosphor**.
- Stroke `1.5px`, tamaño `24px`, color `--olive-500` o `--forest-800`.
- Iconos de la marca: casa, llave, apretón de manos, pin de mapa, teléfono, correo.

---

## 7. Fotografía

- Luz natural cálida, interiores con madera, plantas y textiles claros.
- Fachadas y detalles arquitectónicos; planos amplios, poca gente.
- Evitar: stock de agentes sonriendo con carpetas, HDR saturado, renders fríos.
- Overlay verde `rgba(14,30,19,.15)` sobre imágenes con texto encima.

---

## 8. Movimiento

- Duración `200–300ms`, `ease-out`; entrada `opacity 0→1` + `translateY(8px)`.
- Hero: una sola secuencia escalonada (eyebrow → título → CTA → imagen).
- Hover de tarjeta: zoom de imagen `1.03` en `400ms`.
- Respetar `prefers-reduced-motion: reduce`.

---

## 9. Do / Don't

| ✅ Sí | ❌ No |
|---|---|
| Crema como fondo dominante | Fondos blancos fríos o grises |
| Serif grande con mucho aire | Sans bold en titulares |
| Hairlines de 1px | Sombras difusas grandes |
| Verde bosque como tinta | Negro puro o azul "tech" |
| Script en un solo acento | Script en botones o párrafos |
| Iconos de línea fina | Iconos rellenos o emoji |
| Fotos cálidas y naturales | Stock corporativo genérico |
