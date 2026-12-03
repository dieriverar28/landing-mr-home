// ============================================================
// MOLÉCULA: CAMPO DE FORMULARIO
// Etiqueta + input, select o textarea.
// tipo: "text" | "tel" | "email" | "select" | "textarea"
// filaCompleta: ocupa las dos columnas del formulario.
// ============================================================

export function CampoFormulario({
  id,
  etiqueta,
  tipo = "text",
  nombre,
  opciones = [],
  requerido = true,
  placeholder,
  filaCompleta = false,
  ...resto
}) {
  const clases = `campo${filaCompleta ? " campo--completo" : ""}`;
  const nombreCampo = nombre ?? id;

  return (
    <div className={clases}>
      <label className="campo__etiqueta" htmlFor={id}>
        {etiqueta}
      </label>

      {tipo === "textarea" ? (
        <textarea
          className="campo__control campo__control--area"
          id={id}
          name={nombreCampo}
          required={requerido}
          placeholder={placeholder}
          {...resto}
        />
      ) : tipo === "select" ? (
        <select
          className="campo__control campo__control--select"
          id={id}
          name={nombreCampo}
          required={requerido}
          defaultValue=""
          {...resto}
        >
          <option value="" disabled>
            Selecciona una opción
          </option>
          {opciones.map((opcion) => (
            <option key={opcion} value={opcion}>
              {opcion}
            </option>
          ))}
        </select>
      ) : (
        <input
          className="campo__control"
          id={id}
          name={nombreCampo}
          type={tipo}
          required={requerido}
          placeholder={placeholder}
          {...resto}
        />
      )}
    </div>
  );
}
