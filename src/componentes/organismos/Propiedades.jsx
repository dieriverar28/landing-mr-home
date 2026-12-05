// ============================================================
// ORGANISMO: PROPIEDADES
// Sección con las tarjetas de propiedades disponibles.
// 👉 Para editar o agregar propiedades: src/datos/propiedades.js
// 👉 Al hacer clic en la foto de una tarjeta se abre el carrusel.
// ============================================================

import { useRef, useState } from "react";
import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";
import { Icono } from "../atomos/Icono.jsx";
import { Boton } from "../atomos/Boton.jsx";
import { TarjetaPropiedad } from "../moleculas/TarjetaPropiedad.jsx";
import { GaleriaPropiedad } from "./GaleriaPropiedad.jsx";
import { sitio } from "../../datos/sitio.js";
import { propiedades } from "../../datos/propiedades.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

const mensajeWhatsApp = `Hola ${sitio.nombre}, busco una propiedad distinta a las publicadas. ¿Me puedes ayudar?`;

export function Propiedades() {
  const [propiedadAbierta, setPropiedadAbierta] = useState(null);
  const focoPrevio = useRef(null);

  function abrirGaleria(propiedad) {
    focoPrevio.current = document.activeElement;
    setPropiedadAbierta(propiedad);
  }

  function cerrarGaleria() {
    setPropiedadAbierta(null);
    requestAnimationFrame(() => focoPrevio.current?.focus());
  }

  return (
    <>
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
                Una en Independencia para arriendo o venta y una en San Joaquín
                para venta. Si buscas algo distinto, escríbeme y lo revisamos
                juntos.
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
              <TarjetaPropiedad
                key={propiedad.id}
                propiedad={propiedad}
                onAbrir={() => abrirGaleria(propiedad)}
              />
            ))}
          </div>

          <div className="propiedades__acciones">
            <p className="propiedades__acciones-texto">
              Más propiedades en Instagram
            </p>
            <Boton
              href={sitio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              icono="instagram"
            >
              Ver más
            </Boton>
          </div>
        </div>
      </section>

      {propiedadAbierta ? (
        <GaleriaPropiedad
          propiedad={propiedadAbierta}
          onCerrar={cerrarGaleria}
        />
      ) : null}
    </>
  );
}
