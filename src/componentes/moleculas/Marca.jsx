// ============================================================
// MOLÉCULA: MARCA (logo de texto)
// Se usa en el encabezado y en el pie de página.
// Si algún día tienes un logo en imagen, reemplaza este componente.
// ============================================================

import { sitio } from "../../datos/sitio.js";

export function Marca({ claro = false, href }) {
  const clases = `marca${claro ? " marca--claro" : ""}`;

  const contenido = (
    <>
      <span className="marca__iniciales">M.R</span>
      <span className="marca__texto">
        <span className="marca__nombre">Properties</span>
        <span className="marca__bajada">{sitio.bajada}</span>
      </span>
    </>
  );

  if (href) {
    return (
      <a className={clases} href={href} aria-label={`${sitio.nombre}, ir al inicio`}>
        {contenido}
      </a>
    );
  }

  return <span className={clases}>{contenido}</span>;
}
