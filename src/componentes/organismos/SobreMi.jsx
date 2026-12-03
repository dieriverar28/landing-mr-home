// ============================================================
// ORGANISMO: SOBRE MÍ
// Foto de la corredora, sello de la marca y presentación.
// 👉 La foto es /public/fotos/sobre-mi.jpg
// ============================================================

import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";

const principios = [
  "Trato directo",
  "Información clara",
  "Acompañamiento real",
];

export function SobreMi() {
  return (
    <section
      className="seccion sobre-mi"
      id="sobre-mi"
      aria-labelledby="titulo-sobre-mi"
    >
      <div className="contenedor sobre-mi__contenido">
        <div className="sobre-mi__visual">
          <div className="sobre-mi__foto">
            <img
              src="/fotos/sobre-mi.jpg"
              alt="Retrato de la corredora de propiedades de M.R Properties"
              width="1200"
              height="1500"
              loading="lazy"
            />
          </div>

          <img
            className="sobre-mi__sello"
            src="/marca/sello-mr-properties.jpg"
            alt="Sello de M.R Properties"
            width="140"
            height="140"
            loading="lazy"
          />
        </div>

        <div className="sobre-mi__texto">
          <EtiquetaSeccion>Sobre mí</EtiquetaSeccion>

          <h2 className="titulo-seccion" id="titulo-sobre-mi">
            Detrás de cada propiedad, una persona.
          </h2>

          <div className="sobre-mi__parrafos">
            <p>
              M.R Properties nace para hacer el proceso más simple: menos
              intermediarios, más conversación directa y decisiones informadas.
            </p>
            <p>
              Trabajo en Santiago acompañando a quienes arriendan, compran o
              venden, con la misma dedicación en cada etapa.
            </p>
          </div>

          <p className="sobre-mi__firma">M.R Properties</p>

          <ul className="sobre-mi__principios">
            {principios.map((principio) => (
              <li key={principio}>{principio}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
