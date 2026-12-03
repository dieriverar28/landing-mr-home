# M.R Properties — Landing

Landing page de **M.R Properties**, corredora de propiedades en Santiago de Chile.
Construida con **React + Vite** y organizada con **arquitectura atómica**.

- Departamento en **Independencia** (arriendo).
- Casa en **San Joaquín** (venta).

---

## Cómo correr el proyecto

```bash
npm install
npm run dev      # desarrollo
npm run build    # build de producción
npm run preview  # previsualizar el build
npm run lint     # revisar el código
```

---

## Estructura atómica

```text
src/
├── componentes/
│   ├── atomos/          Piezas mínimas
│   │   ├── Boton.jsx
│   │   ├── Icono.jsx
│   │   └── EtiquetaSeccion.jsx
│   ├── moleculas/       Combinaciones de átomos
│   │   ├── Marca.jsx
│   │   ├── DatoIcono.jsx
│   │   ├── TarjetaPropiedad.jsx
│   │   ├── ServicioFila.jsx
│   │   ├── CampoFormulario.jsx
│   │   └── EnlaceContacto.jsx
│   └── organismos/      Secciones completas de la página
│       ├── Encabezado.jsx
│       ├── Portada.jsx
│       ├── FranjaConfianza.jsx
│       ├── Propiedades.jsx
│       ├── Servicios.jsx
│       ├── FranjaCompromiso.jsx
│       ├── SobreMi.jsx
│       ├── Contacto.jsx
│       ├── PiePagina.jsx
│       └── WhatsAppFlotante.jsx
├── plantillas/
│   └── PlantillaSitio.jsx   Encabezado + contenido + pie + WhatsApp
├── paginas/
│   └── Inicio.jsx           Orden de las secciones
├── datos/
│   ├── sitio.js             Teléfono, correo, WhatsApp, ciudad
│   └── propiedades.js       Las dos propiedades
├── utilidades/
│   └── enlaces.js           Helpers de WhatsApp y correo
├── App.jsx                  Renderiza la página Inicio
├── App.css                  TODOS los estilos de la landing
└── main.jsx                 Punto de entrada de React
```

> **Todos los estilos están en `src/App.css`**, ordenados por sección con comentarios.
> No hay archivos CSS sueltos por componente.

---

## Dónde editar cada cosa

### 1. Fotos de las propiedades

Están en `public/fotos/`:

| Archivo | Dónde se usa | Tamaño sugerido |
|---|---|---|
| `portada.jpg` | Foto grande del hero | 1200 × 1500 (vertical) |
| `departamento-independencia.jpg` | Tarjeta del departamento | 1600 × 1200 (horizontal) |
| `casa-san-joaquin.jpg` | Tarjeta de la casa | 1600 × 1200 (horizontal) |
| `sobre-mi.jpg` | Foto de la sección "Sobre mí" | 1200 × 1500 (vertical) |

**La forma más simple:** reemplaza cada archivo por tu foto **manteniendo el mismo nombre**.
Si prefieres otros nombres, cambia la ruta en:

- `src/datos/propiedades.js` → campo `foto` de cada propiedad.
- `src/componentes/organismos/Portada.jsx` → `src="/fotos/portada.jpg"`.
- `src/componentes/organismos/SobreMi.jsx` → `src="/fotos/sobre-mi.jpg"`.

El sello circular está en `public/marca/sello-mr-properties.jpg`.
Si tienes una versión PNG con fondo transparente, reemplázala manteniendo el nombre.

### 2. Propiedades (textos, precios, datos)

Archivo: **`src/datos/propiedades.js`**

Cada propiedad es un objeto. Para agregar una tercera, copia un objeto completo y cámbialo:

```js
{
  id: "casa-nunoa",
  operacion: "Venta",        // "Arriendo" o "Venta"
  tipo: "Casa",
  comuna: "Ñuñoa",
  titulo: "Casa en Ñuñoa",
  descripcion: "Texto breve para la tarjeta.",
  precio: "$ 000.000",       // o "Consultar valor"
  periodo: "",               // "mes" para arriendo, "" para venta
  dormitorios: 3,
  banos: 2,
  superficie: 90,
  foto: "/fotos/casa-nunoa.jpg",
  fotoAlt: "Casa en venta en Ñuñoa",
}
```

> ⚠️ **Datos de ejemplo:** los dormitorios, baños y metros cuadrados son valores
> referenciales. Reemplázalos por los reales antes de publicar.
> El precio está como **"Consultar valor"** para no inventar cifras.

### 3. Teléfono, correo y WhatsApp

Archivo: **`src/datos/sitio.js`**

```js
telefonoVisible: "+56 9 3513 1053",
telefonoEnlace: "+56935131053",
whatsapp: "56935131053",   // sin + ni espacios
correo: "contactom.rproperties@gmail.com",
instagram: "",             // usuario sin "@"; vacío = no se muestra
```

El formulario **no usa servidor**: arma el mensaje y abre WhatsApp con el texto listo
para que la persona lo revise y lo envíe.

### 4. Colores y tipografías

Archivo: **`src/App.css`**, bloque `:root` al inicio.

La paleta y las reglas de diseño están documentadas en **`DESIGN.md`**.

### 5. Textos y orden de las secciones

- Cada sección vive en su archivo dentro de `src/componentes/organismos/`.
- El orden de la página se cambia en **`src/paginas/Inicio.jsx`**.
- Los enlaces del menú están en `Encabezado.jsx` y `PiePagina.jsx`.

---

## Accesibilidad y detalles

- Enlace "Saltar al contenido" para teclado.
- Foco visible en todos los controles.
- Etiquetas visibles en el formulario.
- Imágenes con texto alternativo.
- Animaciones desactivadas si el sistema pide movimiento reducido.
- Sin scroll horizontal de 320 px en adelante.

---

## Pendientes antes de publicar

1. Reemplazar las 4 fotos placeholder de `public/fotos/`.
2. Revisar dormitorios, baños y metros cuadrados en `src/datos/propiedades.js`.
3. Confirmar precios (hoy dicen "Consultar valor").
4. Agregar Instagram si corresponde (`src/datos/sitio.js`).
5. Reemplazar el sello si tienes una versión en alta resolución.
