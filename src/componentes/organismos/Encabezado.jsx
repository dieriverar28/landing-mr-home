// ============================================================
// ORGANISMO: ENCABEZADO (barra de navegación fija)
// Contiene el logo, los enlaces del menú y el botón de contacto.
// 👉 Para cambiar los enlaces, edita la lista "enlaces".
// 👉 El menú móvil aparece bajo los 960px de ancho.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { Marca } from "../moleculas/Marca.jsx";
import { Boton } from "../atomos/Boton.jsx";
import { Icono } from "../atomos/Icono.jsx";
import { sitio } from "../../datos/sitio.js";
import { enlaceWhatsApp } from "../../utilidades/enlaces.js";

const enlaces = [
  { etiqueta: "Propiedades", destino: "#propiedades" },
  { etiqueta: "Servicios", destino: "#servicios" },
  { etiqueta: "Sobre mí", destino: "#sobre-mi" },
  { etiqueta: "Contacto", destino: "#contacto" },
];

const mensajeWhatsApp = `Hola ${sitio.nombre}, vi su página y me gustaría hacer una consulta.`;

export function Encabezado() {
  const [desplazado, setDesplazado] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const botonMenuRef = useRef(null);
  const primerEnlaceRef = useRef(null);

  // Agrega fondo al encabezado cuando la página baja
  useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > 16);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  // Bloquea el scroll del fondo cuando el menú móvil está abierto
  useEffect(() => {
    document.body.classList.toggle("menu-abierto", menuAbierto);
    return () => document.body.classList.remove("menu-abierto");
  }, [menuAbierto]);

  // Cierra el menú con la tecla Escape
  useEffect(() => {
    if (!menuAbierto) return;
    const alPresionar = (evento) => {
      if (evento.key === "Escape") {
        setMenuAbierto(false);
        botonMenuRef.current?.focus();
      }
    };
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [menuAbierto]);

  // Al abrir el menú, lleva el foco al primer enlace.
  // Se espera un frame para que el panel ya sea visible.
  useEffect(() => {
    if (!menuAbierto) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => primerEnlaceRef.current?.focus());
    });
    return () => cancelAnimationFrame(frame);
  }, [menuAbierto]);

  const cerrarMenu = () => {
    setMenuAbierto(false);
    botonMenuRef.current?.focus();
  };

  return (
    <>
      <header
        className={`encabezado${desplazado ? " encabezado--desplazado" : ""}`}
      >
        <div className="contenedor encabezado__contenido">
          <Marca href="#inicio" />

          <nav className="navegacion" aria-label="Navegación principal">
            {enlaces.map((enlace) => (
              <a
                className="navegacion__enlace"
                href={enlace.destino}
                key={enlace.destino}
              >
                {enlace.etiqueta}
              </a>
            ))}
          </nav>

          <div className="encabezado__acciones">
            <Boton href="#contacto" compacto>
              Hablemos
            </Boton>
          </div>

          <button
            className="boton-menu"
            type="button"
            ref={botonMenuRef}
            aria-expanded={menuAbierto}
            aria-controls="menu-movil"
            onClick={() => setMenuAbierto((abierto) => !abierto)}
          >
            <Icono nombre={menuAbierto ? "cerrar" : "menu"} tamano={24} />
            <span className="solo-lectores">
              {menuAbierto ? "Cerrar menú" : "Abrir menú"}
            </span>
          </button>
        </div>
      </header>

      {/* Menú desplegable para celular */}
      <div
        className={`menu-movil${menuAbierto ? " menu-movil--abierto" : ""}`}
        id="menu-movil"
        aria-hidden={!menuAbierto}
      >
        <nav className="menu-movil__lista" aria-label="Navegación móvil">
          {enlaces.map((enlace, indice) => (
            <a
              className="menu-movil__enlace"
              href={enlace.destino}
              key={enlace.destino}
              ref={indice === 0 ? primerEnlaceRef : undefined}
              onClick={cerrarMenu}
            >
              {enlace.etiqueta}
              <span className="menu-movil__numero">0{indice + 1}</span>
            </a>
          ))}
        </nav>

        <div className="menu-movil__pie">
          <Boton
            href={enlaceWhatsApp(sitio.whatsapp, mensajeWhatsApp)}
            icono="whatsapp"
            target="_blank"
            rel="noopener noreferrer"
            onClick={cerrarMenu}
          >
            Escribir por WhatsApp
          </Boton>

          <a className="menu-movil__dato" href={`tel:${sitio.telefonoEnlace}`}>
            <Icono nombre="telefono" tamano={16} />
            {sitio.telefonoVisible}
          </a>
          <a className="menu-movil__dato" href={`mailto:${sitio.correo}`}>
            <Icono nombre="correo" tamano={16} />
            {sitio.correo}
          </a>
        </div>
      </div>
    </>
  );
}
