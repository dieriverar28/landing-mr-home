// ============================================================
// MOLÉCULA: DATO CON ICONO
// Icono pequeño + texto. Se usa en las tarjetas de propiedades
// (dormitorios, baños, metros cuadrados).
// ============================================================

import { Icono } from "../atomos/Icono.jsx";

export function DatoIcono({ icono, children, tamano = 18, className = "" }) {
  return (
    <span className={`dato-icono ${className}`.trim()}>
      <Icono nombre={icono} tamano={tamano} />
      <span>{children}</span>
    </span>
  );
}
