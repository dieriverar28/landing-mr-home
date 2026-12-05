// ============================================================
// MOLÉCULA: TARJETA DE PROPIEDAD
// Muestra la foto de portada, la operación, los datos, las
// características y los precios.
// 👉 Los datos y las fotos vienen de src/datos/propiedades.js
// 👉 Al hacer clic en la foto se abre el carrusel de la propiedad.
// 👉 Una propiedad puede tener uno o varios precios (arriendo y venta).
// ============================================================

import { Icono } from "../atomos/Icono.jsx";
import { DatoIcono } from "./DatoIcono.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

export function TarjetaPropiedad({ propiedad, onAbrir }) {
  const {
    tipo,
    comuna,
    operacion,
    titulo,
    descripcion,
    precios = [],
    notaPrecio,
    dormitorios,
    banos,
    superficie,
    superficies = [],
    caracteristicas = [],
    portada,
    fotoAlt,
    fotos,
  } = propiedad;

  const mensaje = `Hola ${sitio.nombre}, me interesa el ${tipo.toLowerCase()} en ${comuna} (${operacion.toLowerCase()}). ¿Me puedes contar más?`;
  const enlace = enlaceWhatsApp(sitio.whatsapp, mensaje);

  // Convierte "Arriendo y venta" en una clase segura: "arriendo-y-venta"
  const claseOperacion = operacion
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

  return (
    <article className="tarjeta-propiedad">
      <div className="tarjeta-propiedad__foto">
        <button
          type="button"
          className="tarjeta-propiedad__abrir"
          onClick={onAbrir}
          aria-label={`Ver las ${fotos.length} fotos del ${tipo.toLowerCase()} en ${comuna}`}
        >
          <img
            className="tarjeta-propiedad__imagen"
            src={portada}
            alt={fotoAlt}
            width="1600"
            height="1200"
            decoding="async"
          />

          <span
            className={`etiqueta-operacion etiqueta-operacion--${claseOperacion}`}
          >
            {operacion}
          </span>

          <span className="tarjeta-propiedad__contador-fotos">
            <Icono nombre="camara" tamano={14} />
            {fotos.length} fotos
          </span>

          <span className="tarjeta-propiedad__pista">
            Ver fotos
            <Icono nombre="flecha" tamano={15} />
          </span>
        </button>
      </div>

      <div className="tarjeta-propiedad__cuerpo">
        <p className="tarjeta-propiedad__comuna">
          <Icono nombre="pin" tamano={15} />
          {comuna}
        </p>

        <h3 className="tarjeta-propiedad__titulo">{titulo}</h3>
        <p className="tarjeta-propiedad__descripcion">{descripcion}</p>

        {dormitorios || banos || superficie || superficies.length > 0 ? (
          <ul className="meta-propiedad">
            {dormitorios ? (
              <li>
                <DatoIcono icono="cama" tamano={18}>
                  {dormitorios} dorm.
                </DatoIcono>
              </li>
            ) : null}

            {banos ? (
              <li>
                <DatoIcono icono="bano" tamano={18}>
                  {banos} baño{banos === 1 ? "" : "s"}
                </DatoIcono>
              </li>
            ) : null}

            {superficies.length > 0 ? (
              superficies.map((valor) => (
                <li key={valor}>
                  <DatoIcono icono="regla" tamano={18}>
                    {valor}
                  </DatoIcono>
                </li>
              ))
            ) : superficie ? (
              <li>
                <DatoIcono icono="regla" tamano={18}>
                  {superficie} m²
                </DatoIcono>
              </li>
            ) : null}
          </ul>
        ) : null}

        {caracteristicas.length > 0 ? (
          <ul className="caracteristicas-propiedad">
            {caracteristicas.map((caracteristica) => (
              <li key={caracteristica}>{caracteristica}</li>
            ))}
          </ul>
        ) : null}

        <div className="tarjeta-propiedad__pie">
          <div className="tarjeta-propiedad__precios">
            {precios.map((precio) => (
              <p className="tarjeta-propiedad__precio" key={precio.etiqueta}>
                {precio.etiqueta ? (
                  <span className="tarjeta-propiedad__precio-etiqueta">
                    {precio.etiqueta}
                  </span>
                ) : null}
                {precio.valor}
                {precio.detalle ? (
                  <span className="tarjeta-propiedad__periodo">
                    {" "}
                    {precio.detalle}
                  </span>
                ) : null}
              </p>
            ))}

            {notaPrecio ? (
              <p className="tarjeta-propiedad__nota-precio">{notaPrecio}</p>
            ) : null}
          </div>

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
