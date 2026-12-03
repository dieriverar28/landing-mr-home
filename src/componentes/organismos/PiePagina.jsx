// ============================================================
// ORGANISMO: PIE DE PÁGINA
// Logo, navegación, servicios, contacto y línea legal.
// 👉 Los datos de contacto vienen de src/datos/sitio.js
// ============================================================

import { Marca } from "../moleculas/Marca.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp, enlaceCorreo } from "../../utilidades/enlaces.js";

const enlacesNavegacion = [
  { etiqueta: "Inicio", destino: "#inicio" },
  { etiqueta: "Propiedades", destino: "#propiedades" },
  { etiqueta: "Servicios", destino: "#servicios" },
  { etiqueta: "Sobre mí", destino: "#sobre-mi" },
  { etiqueta: "Contacto", destino: "#contacto" },
];

const enlacesServicios = [
  "Venta",
  "Arriendo",
  "Asesoría",
  "Acompañamiento",
];

export function PiePagina() {
  return (
    <footer className="pie-pagina">
      <div className="contenedor">
        <div className="pie-pagina__contenido">
          <div className="pie-pagina__marca">
            <Marca claro />
            <p className="pie-pagina__descripcion">
              Corredora de propiedades en Santiago de Chile. Venta, arriendo y
              asesoría con acompañamiento real.
            </p>
          </div>

          <div>
            <p className="pie-pagina__titulo">Navegación</p>
            <ul className="pie-pagina__lista">
              {enlacesNavegacion.map((enlace) => (
                <li key={enlace.destino}>
                  <a className="pie-pagina__enlace" href={enlace.destino}>
                    {enlace.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="pie-pagina__titulo">Servicios</p>
            <ul className="pie-pagina__lista">
              {enlacesServicios.map((servicio) => (
                <li key={servicio}>
                  <a className="pie-pagina__enlace" href="#servicios">
                    {servicio}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="pie-pagina__titulo">Contacto</p>
            <ul className="pie-pagina__lista">
              <li>
                <a
                  className="pie-pagina__enlace"
                  href={enlaceWhatsApp(
                    sitio.whatsapp,
                    `Hola ${sitio.nombre}, quiero hacer una consulta.`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  className="pie-pagina__enlace"
                  href={`tel:${sitio.telefonoEnlace}`}
                >
                  {sitio.telefonoVisible}
                </a>
              </li>
              <li>
                <a
                  className="pie-pagina__enlace"
                  href={enlaceCorreo(sitio.correo, "Consulta por una propiedad")}
                >
                  {sitio.correo}
                </a>
              </li>
              <li className="pie-pagina__ciudad">{sitio.ciudad}</li>
            </ul>
          </div>
        </div>

        <div className="pie-pagina__legal">
          <p>
            © {sitio.anio} {sitio.nombre}. Todos los derechos reservados.
          </p>
          <p>{sitio.ciudad}</p>
        </div>
      </div>
    </footer>
  );
}
