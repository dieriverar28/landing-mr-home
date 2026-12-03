// ============================================================
// PROPIEDADES
// Cada objeto de esta lista es una tarjeta de la sección
// "Propiedades". Para agregar una propiedad, copia un objeto
// completo y cámbiale los datos.
//
// ⚠️ IMPORTANTE: los dormitorios, baños y metros cuadrados son
// valores de ejemplo. Reemplázalos por los datos reales.
// El precio está como "Consultar valor" para no inventar cifras.
//
// 📷 FOTO: reemplaza el archivo en /public/fotos/ manteniendo el
// mismo nombre, o cambia la ruta del campo "foto".
// ============================================================

export const propiedades = [
  {
    id: "departamento-independencia",
    operacion: "Arriendo", // 👉 "Arriendo" o "Venta"
    tipo: "Departamento",
    comuna: "Independencia",
    titulo: "Departamento en Independencia",
    descripcion:
      "Arriendo en Independencia. Coordinemos una visita y revisamos juntos los detalles de la propiedad.",
    precio: "Consultar valor", // 👉 Ejemplo: "$480.000" o "UF 4.800"
    periodo: "mes", // 👉 "mes" para arriendo, "" para venta
    dormitorios: 2,
    banos: 1,
    superficie: 48, // metros cuadrados
    foto: "/fotos/departamento-independencia.jpg",
    fotoAlt:
      "Departamento en arriendo en Independencia, Santiago de Chile",
  },
  {
    id: "casa-san-joaquin",
    operacion: "Venta",
    tipo: "Casa",
    comuna: "San Joaquín",
    titulo: "Casa en San Joaquín",
    descripcion:
      "Venta en San Joaquín. Escríbeme para conocer la propiedad y coordinar una visita.",
    precio: "Consultar valor",
    periodo: "",
    dormitorios: 3,
    banos: 2,
    superficie: 92,
    foto: "/fotos/casa-san-joaquin.jpg",
    fotoAlt: "Casa en venta en San Joaquín, Santiago de Chile",
  },
];
