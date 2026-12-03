// ============================================================
// ORGANISMO: PORTADA (hero)
// Primera pantalla: título, bajada, botones y foto principal.
// 👉 La foto principal es /public/fotos/portada.jpg
// 👉 El sello es /public/marca/sello-mr-properties.jpg
// ============================================================

import { Boton } from "../atomos/Boton.jsx";
import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";
import { sitio } from "../../datos/sitio.js";
import { propiedades } from "../../datos/propiedades.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

const mensajeWhatsApp = `Hola ${sitio.nombre}, vi su página y quiero consultar por una propiedad.`;

export function Portada() {
  const cantidad = String(propiedades.length).padStart(2, "0");
  const comunas = [...new Set(propiedades.map((propiedad) => propiedad.comuna))].join(
    " · ",
  );

  return (
    <section className="portada" id="inicio" aria-labelledby="titulo-portada">
      <div className="contenedor portada__contenido">
        <div className="portada__texto">
          <EtiquetaSeccion className="portada__etiqueta">
            Corredora de propiedades
            <span className="portada__etiqueta-ciudad">
              {" "}· {sitio.ciudadCorta}
            </span>
          </EtiquetaSeccion>

          <h1 className="portada__titulo" id="titulo-portada">
            Tu próximo hogar,
            <span className="portada__titulo-acento">mi compromiso.</span>
          </h1>

          <p className="portada__bajada">
            Te acompaño a arrendar, comprar o vender una propiedad en Santiago,
            con información clara, visitas coordinadas y acompañamiento hasta la
            entrega de llaves.
          </p>

          <div className="portada__acciones">
            <Boton href="#propiedades">Ver propiedades</Boton>
            <Boton
              href={enlaceWhatsApp(sitio.whatsapp, mensajeWhatsApp)}
              variante="secundario"
              icono="whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              Hablar por WhatsApp
            </Boton>
          </div>

          <div className="portada__datos">
            <p className="portada__dato">
              <span className="portada__dato-numero">{cantidad}</span>
              <span>propiedades disponibles</span>
            </p>
            <p className="portada__dato">{comunas}</p>
          </div>
        </div>

        <div className="portada__visual">
          <div className="portada__anillo" aria-hidden="true" />

          <figure className="portada__marco">
            <img
              className="portada__imagen"
              src="/fotos/portada.jpg"
              alt="Interior luminoso de una propiedad en Santiago de Chile"
              width="1200"
              height="1500"
              fetchPriority="high"
              decoding="async"
            />
          </figure>

          <img
            className="portada__sello"
            src="/marca/sello-mr-properties.jpg"
            alt="Sello de M.R Properties"
            width="136"
            height="136"
          />
        </div>
      </div>
    </section>
  );
}
