// ============================================================
// ORGANISMO: BOTÓN FLOTANTE DE WHATSAPP
// Aparece fijo en la esquina inferior derecha, pero solo cuando
// la persona ya pasó la portada y todavía no llegó a "Contacto".
// Así no tapa los botones del hero ni duplica el formulario.
// ============================================================

import { useEffect, useState } from "react";
import { Icono } from "../atomos/Icono.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

export function WhatsAppFlotante() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const portada = document.querySelector("#inicio");
    const contacto = document.querySelector("#contacto");
    let contactoALaVista = false;
    let limite = 0;

    const medir = () => {
      limite = portada ? portada.offsetHeight - 120 : 480;
    };

    const actualizar = () => {
      setVisible(window.scrollY > limite && !contactoALaVista);
    };

    const observador = new IntersectionObserver(
      ([entrada]) => {
        contactoALaVista = entrada.isIntersecting;
        actualizar();
      },
      { threshold: 0.12 },
    );

    if (contacto) observador.observe(contacto);

    medir();
    actualizar();
    window.addEventListener("scroll", actualizar, { passive: true });
    window.addEventListener("resize", medir);

    return () => {
      observador.disconnect();
      window.removeEventListener("scroll", actualizar);
      window.removeEventListener("resize", medir);
    };
  }, []);

  return (
    <a
      className={`whatsapp-flotante${
        visible ? "" : " whatsapp-flotante--oculto"
      }`}
      href={enlaceWhatsApp(
        sitio.whatsapp,
        `Hola ${sitio.nombre}, vi su página y quiero hacer una consulta.`,
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <Icono nombre="whatsapp" tamano={26} />
    </a>
  );
}
