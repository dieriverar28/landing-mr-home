// ============================================================
// ORGANISMO: PROPIEDADES
// Sección con las tarjetas de propiedades disponibles.
// 👉 Para editar o agregar propiedades: src/datos/propiedades.js
// 👉 Para cambiar las fotos: /public/fotos/
// ============================================================

import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";
import { Icono } from "../atomos/Icono.jsx";
import { TarjetaPropiedad } from "../moleculas/TarjetaPropiedad.jsx";
import { sitio } from "../../datos/sitio.js";
import { propiedades } from "../../datos/propiedades.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

const mensajeWhatsApp = `Hola ${sitio.nombre}, busco una propiedad distinta a las publicadas. ¿Me puedes ayudar?`;

export function Propiedades() {
  return (
    <section
      className="seccion seccion--blanca propiedades"
      id="propiedades"
      aria-labelledby="titulo-propiedades"
    >
      <div className="contenedor">
        <div className="seccion__cabecera">
          <div>
            <EtiquetaSeccion>Portafolio</EtiquetaSeccion>
            <h2 className="titulo-seccion" id="titulo-propiedades">
              Propiedades disponibles en Santiago
            </h2>
          </div>

          <div className="propiedades__intro">
            <p className="texto-intro">
              Una en Independencia para arriendo y una en San Joaquín para venta.
              Si buscas algo distinto, escríbeme y lo revisamos juntos.
            </p>
            <a
              className="enlace-flecha propiedades__enlace"
              href={enlaceWhatsApp(sitio.whatsapp, mensajeWhatsApp)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Buscar otra propiedad
              <Icono nombre="flecha" tamano={16} />
            </a>
          </div>
        </div>

        <div className="rejilla-propiedades">
          {propiedades.map((propiedad) => (
            <TarjetaPropiedad key={propiedad.id} propiedad={propiedad} />
          ))}
        </div>
      </div>
    </section>
  );
}
