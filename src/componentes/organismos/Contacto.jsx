// ============================================================
// ORGANISMO: CONTACTO
// Datos directos + formulario que envía el mensaje por WhatsApp.
//  El teléfono, correo y redes se editan en src/datos/sitio.js
//  El formulario no usa servidor: abre WhatsApp con el texto listo.
// ============================================================

import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";
import { Boton } from "../atomos/Boton.jsx";
import { EnlaceContacto } from "../moleculas/EnlaceContacto.jsx";
import { CampoFormulario } from "../moleculas/CampoFormulario.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp, enlaceCorreo } from "../../utilidades/enlaces.js";

const opcionesInteres = [
  "Arrendar una propiedad",
  "Comprar una propiedad",
  "Vender mi propiedad",
  "Asesoría",
];

export function Contacto() {
  function manejarEnvio(evento) {
    evento.preventDefault();

    const datos = new FormData(evento.currentTarget);
    const nombre = datos.get("nombre");
    const telefono = datos.get("telefono");
    const interes = datos.get("interes");
    const mensaje = datos.get("mensaje");

    const texto = [
      `Hola ${sitio.nombre}, soy ${nombre}.`,
      `Me interesa: ${interes}.`,
      mensaje,
      `Mi teléfono: ${telefono}.`,
    ]
      .filter(Boolean)
      .join(" ");

    window.open(
      enlaceWhatsApp(sitio.whatsapp, texto),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <section
      className="seccion seccion--blanca contacto"
      id="contacto"
      aria-labelledby="titulo-contacto"
    >
      <div className="contenedor contacto__contenido">
        <div className="contacto__datos">
          <EtiquetaSeccion>Contacto</EtiquetaSeccion>

          <h2 className="titulo-seccion" id="titulo-contacto">
            Hablemos de tu próxima propiedad.
          </h2>

          <p className="texto-intro">
            Cuéntame qué buscas o qué quieres vender. Te respondo por WhatsApp
            o correo, sin compromiso.
          </p>

          <div className="datos-contacto">
            <EnlaceContacto
              href={enlaceWhatsApp(
                sitio.whatsapp,
                `Hola ${sitio.nombre}, quiero hacer una consulta.`,
              )}
              externo
              icono="whatsapp"
              etiqueta="WhatsApp"
              valor={sitio.telefonoVisible}
            />
            <EnlaceContacto
              href={`tel:${sitio.telefonoEnlace}`}
              icono="telefono"
              etiqueta="Teléfono"
              valor={sitio.telefonoVisible}
            />
            <EnlaceContacto
              href={enlaceCorreo(sitio.correo, "Consulta por una propiedad")}
              icono="correo"
              etiqueta="Correo"
              valor={sitio.correo}
            />
            <EnlaceContacto
              href={sitio.instagram}
              externo
              icono="instagram"
              etiqueta="Instagram"
              valor={`@${sitio.instagramUsuario}`}
            />
            <EnlaceContacto
              href={sitio.facebook}
              externo
              icono="facebook"
              etiqueta="Facebook"
              valor={sitio.nombre}
            />
            <EnlaceContacto
              href="#propiedades"
              icono="pin"
              etiqueta="Zona de trabajo"
              valor={sitio.ciudad}
            />
          </div>
        </div>

        <form className="formulario-contacto" onSubmit={manejarEnvio}>
          <h3 className="formulario-contacto__titulo">Escríbeme</h3>

          <div className="formulario-contacto__campos">
            <CampoFormulario
              id="nombre"
              nombre="nombre"
              etiqueta="Nombre"
              placeholder="Tu nombre"
              autoComplete="name"
            />
            <CampoFormulario
              id="telefono"
              nombre="telefono"
              etiqueta="Teléfono"
              tipo="tel"
              placeholder="+56 9 ..."
              autoComplete="tel"
            />
            <CampoFormulario
              id="interes"
              nombre="interes"
              etiqueta="Me interesa"
              tipo="select"
              opciones={opcionesInteres}
              filaCompleta
            />
            <CampoFormulario
              id="mensaje"
              nombre="mensaje"
              etiqueta="Mensaje"
              tipo="textarea"
              filaCompleta
              placeholder="Cuéntame qué propiedad te interesa o qué necesitas."
            />
          </div>

          <div className="formulario-contacto__acciones">
            <Boton type="submit" icono="whatsapp">
              Enviar por WhatsApp
            </Boton>
          </div>

          <p className="formulario-contacto__nota">
            Al enviar se abrirá WhatsApp con el mensaje listo para que lo
            revises antes de mandarlo.
          </p>
        </form>
      </div>
    </section>
  );
}
