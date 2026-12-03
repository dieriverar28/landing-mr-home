// ============================================================
// PÁGINA: INICIO
// Orden de las secciones de la landing.
// 👉 Para mover, quitar o agregar una sección, edita este archivo.
// ============================================================

import { PlantillaSitio } from "../plantillas/PlantillaSitio.jsx";
import { Portada } from "../componentes/organismos/Portada.jsx";
import { FranjaConfianza } from "../componentes/organismos/FranjaConfianza.jsx";
import { Propiedades } from "../componentes/organismos/Propiedades.jsx";
import { Servicios } from "../componentes/organismos/Servicios.jsx";
import { FranjaCompromiso } from "../componentes/organismos/FranjaCompromiso.jsx";
import { SobreMi } from "../componentes/organismos/SobreMi.jsx";
import { Contacto } from "../componentes/organismos/Contacto.jsx";

export function Inicio() {
  return (
    <PlantillaSitio>
      <Portada />
      <FranjaConfianza />
      <Propiedades />
      <Servicios />
      <FranjaCompromiso />
      <SobreMi />
      <Contacto />
    </PlantillaSitio>
  );
}
