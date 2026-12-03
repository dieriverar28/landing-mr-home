// ============================================================
// ORGANISMO: FRANJA DE COMPROMISO
// Banda verde con el lema de la marca en tipografía manuscrita.
// Es el "momento" tipográfico de la página.
// ============================================================

import { EtiquetaSeccion } from "../atomos/EtiquetaSeccion.jsx";

export function FranjaCompromiso() {
  return (
    <section className="franja-compromiso" aria-label="Nuestro compromiso">
      <div className="contenedor">
        <EtiquetaSeccion className="franja-compromiso__etiqueta">
          M.R Properties · Santiago
        </EtiquetaSeccion>

        <p className="franja-compromiso__texto">
          Tu próximo hogar, mi compromiso.
        </p>

        <p className="franja-compromiso__nota">
          Venta · Arriendo · Asesoría
        </p>
      </div>
    </section>
  );
}
