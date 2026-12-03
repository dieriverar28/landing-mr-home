// ============================================================
// PLANTILLA: ESTRUCTURA DEL SITIO
// Envuelve todas las páginas con el encabezado, el pie y el
// botón flotante de WhatsApp. El contenido va en "children".
// ============================================================

import { Encabezado } from "../componentes/organismos/Encabezado.jsx";
import { PiePagina } from "../componentes/organismos/PiePagina.jsx";
import { WhatsAppFlotante } from "../componentes/organismos/WhatsAppFlotante.jsx";

export function PlantillaSitio({ children }) {
  return (
    <>
      <a className="saltar-contenido" href="#contenido">
        Saltar al contenido
      </a>

      <Encabezado />

      <main id="contenido">{children}</main>

      <PiePagina />
      <WhatsAppFlotante />
    </>
  );
}
