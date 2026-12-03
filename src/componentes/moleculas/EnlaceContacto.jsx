// ============================================================
// MOLÉCULA: ENLACE DE CONTACTO
// Icono en círculo + etiqueta + valor. Se usa en la sección
// "Contacto" (WhatsApp, teléfono, correo y zona de trabajo).
// ============================================================

import { Icono } from "../atomos/Icono.jsx";

export function EnlaceContacto({
  href,
  icono,
  etiqueta,
  valor,
  externo = false,
}) {
  const atributosExternos = externo
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <a className="dato-contacto" href={href} {...atributosExternos}>
      <span className="dato-contacto__icono">
        <Icono nombre={icono} tamano={20} />
      </span>

      <span className="dato-contacto__texto">
        <span className="dato-contacto__etiqueta">{etiqueta}</span>
        <span className="dato-contacto__valor">{valor}</span>
      </span>

      <Icono nombre="flecha" tamano={16} className="dato-contacto__flecha" />
    </a>
  );
}
