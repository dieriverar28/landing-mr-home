// ============================================================
// ÁTOMO: BOTÓN
// Un solo botón para toda la página.
// variante: "primario" | "secundario" | "claro"
// Si recibe "href" se renderiza como enlace; si no, como <button>.
// ============================================================

import { Icono } from "./Icono.jsx";

export function Boton({
  children,
  href,
  variante = "primario",
  compacto = false,
  icono,
  type = "button",
  className = "",
  ...resto
}) {
  const clases = [
    "boton",
    `boton--${variante}`,
    compacto ? "boton--compacto" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const contenido = (
    <>
      {icono ? <Icono nombre={icono} tamano={18} /> : null}
      {children}
    </>
  );

  if (href) {
    return (
      <a className={clases} href={href} {...resto}>
        {contenido}
      </a>
    );
  }

  return (
    <button className={clases} type={type} {...resto}>
      {contenido}
    </button>
  );
}
