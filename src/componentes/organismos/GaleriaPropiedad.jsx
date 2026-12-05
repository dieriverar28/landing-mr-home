// ============================================================
// ORGANISMO: GALERÍA DE FOTOS (CARRUSEL)
// Se abre al hacer clic en la foto de una tarjeta.
// Recorre las fotos con las flechas, el teclado o los botones.
// 👉 Las fotos vienen del campo "fotos" de src/datos/propiedades.js
// ============================================================

import { useEffect, useRef, useState } from "react";
import { Icono } from "../atomos/Icono.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

export function GaleriaPropiedad({ propiedad, onCerrar }) {
  const { titulo, comuna, operacion, tipo, fotos, fotoAlt } = propiedad;
  const [indice, setIndice] = useState(0);

  const total = fotos.length;

  const cerrarRef = useRef(null);
  const anteriorRef = useRef(null);
  const siguienteRef = useRef(null);
  const consultaRef = useRef(null);

  const irA = (posicion) => setIndice((posicion + total) % total);
  const anterior = () => irA(indice - 1);
  const siguiente = () => irA(indice + 1);

  // Bloquea el scroll del fondo mientras la galería está abierta
  useEffect(() => {
    document.body.classList.add("galeria-abierta");
    return () => document.body.classList.remove("galeria-abierta");
  }, []);

  // El foco parte en el botón de cerrar
  useEffect(() => {
    cerrarRef.current?.focus();
  }, []);

  // Teclado: Escape cierra, flechas recorren y Tab queda dentro
  useEffect(() => {
    const alPresionar = (evento) => {
      if (evento.key === "Escape") {
        evento.preventDefault();
        onCerrar();
        return;
      }

      if (evento.key === "ArrowRight") {
        evento.preventDefault();
        setIndice((actual) => (actual + 1) % total);
        return;
      }

      if (evento.key === "ArrowLeft") {
        evento.preventDefault();
        setIndice((actual) => (actual - 1 + total) % total);
        return;
      }

      if (evento.key === "Tab") {
        const enfocables = [
          cerrarRef.current,
          anteriorRef.current,
          siguienteRef.current,
          consultaRef.current,
        ].filter(Boolean);

        if (enfocables.length === 0) return;

        const primero = enfocables[0];
        const ultimo = enfocables[enfocables.length - 1];

        if (evento.shiftKey && document.activeElement === primero) {
          evento.preventDefault();
          ultimo.focus();
        } else if (!evento.shiftKey && document.activeElement === ultimo) {
          evento.preventDefault();
          primero.focus();
        }
      }
    };

    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [onCerrar, total]);

  // Precarga la foto anterior y la siguiente para que el cambio sea rápido
  useEffect(() => {
    [(indice + 1) % total, (indice - 1 + total) % total].forEach((posicion) => {
      const imagen = new Image();
      imagen.src = fotos[posicion];
    });
  }, [indice, fotos, total]);

  const mensaje = `Hola ${sitio.nombre}, vi las fotos del ${tipo.toLowerCase()} en ${comuna} y quiero hacer una consulta.`;

  return (
    <div
      className="galeria"
      role="dialog"
      aria-modal="true"
      aria-label={`Fotos del ${tipo.toLowerCase()} en ${comuna}`}
      onClick={onCerrar}
    >
      <div
        className="galeria__contenido"
        onClick={(evento) => evento.stopPropagation()}
      >
        <header className="galeria__cabecera">
          <div>
            <p className="galeria__comuna">
              {comuna} · {operacion}
            </p>
            <h2 className="galeria__titulo">{titulo}</h2>
          </div>

          <button
            ref={cerrarRef}
            type="button"
            className="galeria__cerrar"
            onClick={onCerrar}
            aria-label="Cerrar galería"
          >
            <Icono nombre="cerrar" tamano={22} />
          </button>
        </header>

        <div className="galeria__visor">
          <button
            ref={anteriorRef}
            type="button"
            className="galeria__flecha galeria__flecha--izquierda"
            onClick={anterior}
            aria-label="Foto anterior"
          >
            <Icono nombre="flecha" tamano={22} />
          </button>

          <img
            key={indice}
            className="galeria__imagen"
            src={fotos[indice]}
            alt={`${fotoAlt}. Foto ${indice + 1} de ${total}`}
            decoding="async"
          />

          <button
            ref={siguienteRef}
            type="button"
            className="galeria__flecha galeria__flecha--derecha"
            onClick={siguiente}
            aria-label="Foto siguiente"
          >
            <Icono nombre="flecha" tamano={22} />
          </button>
        </div>

        <footer className="galeria__pie">
          <p className="galeria__contador" aria-live="polite">
            {String(indice + 1).padStart(2, "0")}
            <span> / {String(total).padStart(2, "0")}</span>
          </p>

          <a
            ref={consultaRef}
            className="galeria__consulta"
            href={enlaceWhatsApp(sitio.whatsapp, mensaje)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar por WhatsApp
            <Icono nombre="flecha" tamano={15} />
          </a>
        </footer>
      </div>
    </div>
  );
}
