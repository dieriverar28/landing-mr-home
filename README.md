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
│       ├── GaleriaPropiedad.jsx   Carrusel de fotos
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

Cada propiedad tiene su propia carpeta dentro de `public/fotos/`:

| Carpeta / archivo | Contenido | Dónde se usa |
|---|---|---|
| `public/fotos/departamento-independencia/` | `01.jpg` … `10.jpg` | Tarjeta y carrusel del departamento |
| `public/fotos/casa-san-joaquin/` | `01.jpg` … `10.jpg` | Tarjeta y carrusel de la casa |
| `public/fotos/portada.jpg` | Foto grande | Portada (hero) |
| `public/fotos/sobre-mi.jpg` | Retrato | Sección "Sobre mí" |

**Para cambiar las fotos:** reemplaza los archivos manteniendo los nombres
(`01.jpg` … `10.jpg`). Si agregas o quitas fotos, actualiza el arreglo `fotos`
en `src/datos/propiedades.js`.

Cada propiedad tiene dos campos de imagen:

- `portada`: la foto que se ve en la tarjeta.
- `fotos`: todas las imágenes del carrusel, en el orden en que se recorren.

Al hacer clic en la foto de una tarjeta se abre el carrusel. Se puede recorrer
con las flechas, con el teclado (`←` `→`) y se cierra con `Escape` o la ✕.

El sello circular está en `public/marca/sello-mr-properties.jpg`.
Si tienes una versión PNG con fondo transparente, reemplázala manteniendo el nombre.

### 2. Propiedades (textos, precios, datos)

Archivo: **`src/datos/propiedades.js`**

Cada propiedad es un objeto. Para agregar una tercera, copia un objeto completo y cámbialo:

```js
{
  id: "casa-nunoa",
  operacion: "Venta",        // "Arriendo", "Venta" o "Arriendo y venta"
  tipo: "Casa",
  comuna: "Ñuñoa",
  titulo: "Casa en Ñuñoa",
  descripcion: "Texto breve para la tarjeta.",
  precios: [
    // Una sola entrada si es solo venta; dos si es arriendo y venta.
    { etiqueta: "Venta", valor: "UF 4.800", detalle: "" },
  ],
  notaPrecio: "Gastos comunes $45.000 · 1 mes de garantía", // opcional
  dormitorios: 3,
  banos: 2,
  superficie: 90,            // si no hay dato, borra esta línea
  // Si hay dos superficies (casa y terreno), usa en su lugar:
  // superficies: ["Casa 52 m²", "Terreno 97 m²"],
  caracteristicas: [         // etiquetas bajo los datos; puede quedar []
    "Cocina integrada",
    "Estacionamiento incluido",
  ],
  portada: "fotos/casa-nunoa/01.jpg",
  fotoAlt: "Casa en venta en Ñuñoa",
  fotos: [
    "fotos/casa-nunoa/01.jpg",
    "fotos/casa-nunoa/02.jpg",
  ],
}
```

> ⚠️ **Datos de la casa en San Joaquín:** dormitorios, baños y metros cuadrados
> siguen siendo referenciales. Reemplázalos por los reales antes de publicar.
> Los datos y precios del departamento de Independencia ya están confirmados.

### 3. Teléfono, correo, WhatsApp y redes

Archivo: **`src/datos/sitio.js`**

```js
telefonoVisible: "+56 9 3513 1053",
telefonoEnlace: "+56935131053",
whatsapp: "56935131053",   // sin + ni espacios
correo: "contactom.rproperties@gmail.com",
instagram: "https://www.instagram.com/miss.properties/",
instagramUsuario: "miss.properties",
facebook: "https://www.facebook.com/profile.php?id=61595740748117&locale=es_LA",
```

El Instagram se usa en la sección **Contacto** y en el botón **"Ver más"** que
aparece bajo las tarjetas de propiedades. El Facebook aparece en **Contacto**.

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

1. Revisar los recortes de las fotos de tarjeta (se puede cambiar `portada`).
2. Revisar dormitorios, baños y metros cuadrados de la casa en `src/datos/propiedades.js`.
3. Confirmar el precio de la casa en San Joaquín (sigue en "Consultar valor").
4. Reemplazar el sello si tienes una versión en alta resolución.
5. Reemplazar las fotos de `portada.jpg` y `sobre-mi.jpg` (siguen siendo placeholder).
