// ============================================================
// MOLÉCULA: FILA DE SERVICIO
// Cada línea de la sección "Servicios".
// Toda la fila es un enlace a WhatsApp con el servicio elegido.
// ============================================================

import { Icono } from "../atomos/Icono.jsx";

export function ServicioFila({ numero, icono, titulo, descripcion, href }) {
  return (
    <li className="lista-servicios__item">
      <a
        className="servicio"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Consultar por el servicio de ${titulo}`}
      >
        <span className="servicio__numero">{numero}</span>

        <span className="servicio__titulo-grupo">
          <Icono nombre={icono} tamano={26} className="servicio__icono" />
          <h3 className="servicio__titulo">{titulo}</h3>
        </span>

        <span className="servicio__descripcion">{descripcion}</span>

        <Icono nombre="flecha" tamano={20} className="servicio__flecha" />
      </a>
    </li>
  );
}
