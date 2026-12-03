// ============================================================
// ORGANISMO: SERVICIOS
// Lista editorial con los cuatro servicios de la corredora.
// 👉 Para cambiar textos o agregar servicios, edita "servicios".
// ============================================================

import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";
import { ServicioFila } from "../moleculas/ServicioFila.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

const servicios = [
  {
    numero: "01",
    icono: "casa",
    titulo: "Venta",
    descripcion:
      "Publico, difundo y filtro interesados para que vendas con orden y sin perder tiempo.",
  },
  {
    numero: "02",
    icono: "llave",
    titulo: "Arriendo",
    descripcion:
      "Busco arrendatarios, coordino visitas y dejo el contrato claro desde el inicio.",
  },
  {
    numero: "03",
    icono: "manos",
    titulo: "Asesoría",
    descripcion:
      "Reviso tu caso, el valor de la propiedad y los pasos legales antes de decidir.",
  },
  {
    numero: "04",
    icono: "pin",
    titulo: "Acompañamiento",
    descripcion:
      "Te acompaño en cada paso: visitas, negociación, documentos y entrega de llaves.",
  },
];

export function Servicios() {
  return (
    <section
      className="seccion seccion--crema servicios"
      id="servicios"
      aria-labelledby="titulo-servicios"
    >
      <div className="contenedor">
        <div className="seccion__cabecera">
          <div>
            <EtiquetaSeccion>Servicios</EtiquetaSeccion>
            <h2 className="titulo-seccion" id="titulo-servicios">
              Todo el proceso, acompañado.
            </h2>
          </div>
          <p className="texto-intro">
            Desde la primera visita hasta la firma, cada etapa tiene un
            responsable: yo. Sin intermediarios ni letra chica.
          </p>
        </div>

        <ul className="lista-servicios">
          {servicios.map((servicio) => (
            <ServicioFila
              key={servicio.numero}
              numero={servicio.numero}
              icono={servicio.icono}
              titulo={servicio.titulo}
              descripcion={servicio.descripcion}
              href={enlaceWhatsApp(
                sitio.whatsapp,
                `Hola ${sitio.nombre}, me interesa el servicio de ${servicio.titulo.toLowerCase()}.`,
              )}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
