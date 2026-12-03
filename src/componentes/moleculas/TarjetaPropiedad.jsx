// ============================================================
// MOLÉCULA: TARJETA DE PROPIEDAD
// Muestra la foto, la operación, los datos y el precio.
// 👉 Los datos vienen de src/datos/propiedades.js
// 👉 La foto se cambia en /public/fotos/
// ============================================================

import { Icono } from "../atomos/Icono.jsx";
import { DatoIcono } from "./DatoIcono.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

export function TarjetaPropiedad({ propiedad }) {
  const {
    tipo,
    comuna,
    operacion,
    titulo,
    descripcion,
    precio,
    periodo,
    dormitorios,
    banos,
    superficie,
    foto,
    fotoAlt,
  } = propiedad;

  const mensaje = `Hola ${sitio.nombre}, me interesa el ${tipo.toLowerCase()} en ${comuna} (${operacion.toLowerCase()}). ¿Me puedes contar más?`;
  const enlace = enlaceWhatsApp(sitio.whatsapp, mensaje);

  return (
    <article className="tarjeta-propiedad">
      <div className="tarjeta-propiedad__foto">
        <img
          className="tarjeta-propiedad__imagen"
          src={foto}
          alt={fotoAlt}
          width="1600"
          height="1200"
          decoding="async"
        />
        <span
          className={`etiqueta-operacion etiqueta-operacion--${operacion.toLowerCase()}`}
        >
          {operacion}
        </span>
      </div>

      <div className="tarjeta-propiedad__cuerpo">
        <p className="tarjeta-propiedad__comuna">
          <Icono nombre="pin" tamano={15} />
          {comuna}
        </p>

        <h3 className="tarjeta-propiedad__titulo">{titulo}</h3>
        <p className="tarjeta-propiedad__descripcion">{descripcion}</p>

        <ul className="meta-propiedad">
          <li>
            <DatoIcono icono="cama" tamano={18}>
              {dormitorios} dorm.
            </DatoIcono>
          </li>
          <li>
            <DatoIcono icono="bano" tamano={18}>
              {banos} baño{banos === 1 ? "" : "s"}
            </DatoIcono>
          </li>
          <li>
            <DatoIcono icono="regla" tamano={18}>
              {superficie} m²
            </DatoIcono>
          </li>
        </ul>

        <div className="tarjeta-propiedad__pie">
          <p className="tarjeta-propiedad__precio">
            {precio}
            {periodo ? (
              <span className="tarjeta-propiedad__periodo"> / {periodo}</span>
            ) : null}
          </p>

          <a
            className="enlace-flecha tarjeta-propiedad__enlace"
            href={enlace}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Consultar por ${titulo}`}
          >
            Consultar propiedad
            <Icono nombre="flecha" tamano={16} />
          </a>
        </div>
      </div>
    </article>
  );
}
