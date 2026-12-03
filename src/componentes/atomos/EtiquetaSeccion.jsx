// ============================================================
// ÁTOMO: ETIQUETA DE SECCIÓN
// Texto pequeño en mayúsculas con una línea a la izquierda.
// Se usa arriba de cada título de sección.
// ============================================================

export function EtiquetaSeccion({ children, className = "" }) {
  return (
    <p className={`etiqueta-seccion ${className}`.trim()}>{children}</p>
  );
}
