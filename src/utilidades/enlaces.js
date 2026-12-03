// ============================================================
// ENLACES DE CONTACTO
// Funciones pequeñas que arman los enlaces de WhatsApp y correo.
// ============================================================

/** Devuelve un enlace de WhatsApp con el mensaje ya escrito. */
export function enlaceWhatsApp(numero, mensaje) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}

/** Devuelve un enlace mailto con asunto opcional. */
export function enlaceCorreo(correo, asunto = "") {
  const consulta = asunto ? `?subject=${encodeURIComponent(asunto)}` : "";
  return `mailto:${correo}${consulta}`;
}
