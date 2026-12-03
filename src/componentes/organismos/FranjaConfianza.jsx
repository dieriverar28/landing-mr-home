// ============================================================
// ORGANISMO: FRANJA DE CONFIANZA
// Banda delgada bajo la portada con los cuatro pilares del logo:
// Venta · Arriendo · Asesoría · Acompañamiento.
// ============================================================

import { Icono } from "../atomos/Icono.jsx";

const items = [
  { icono: "casa", texto: "Venta" },
  { icono: "llave", texto: "Arriendo" },
  { icono: "manos", texto: "Asesoría" },
  { icono: "pin", texto: "Acompañamiento" },
];

export function FranjaConfianza() {
  return (
    <section className="franja-confianza" aria-label="Lo que hacemos">
      <div className="contenedor">
        <ul className="franja-confianza__lista">
          {items.map((item) => (
            <li className="franja-confianza__item" key={item.texto}>
              <Icono nombre={item.icono} tamano={18} />
              {item.texto}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
