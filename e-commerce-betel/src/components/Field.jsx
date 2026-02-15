import React from "react";

export default function Field({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  type = "text",
  as = "input",
  placeholder,
  rows,
}) {
  const id = `field-${name}`;
  const errId = `err-${name}`;
  const describedBy = error ? errId : undefined;

  const commonProps = {
    id,
    name,
    value,
    onChange,
    onBlur,
    placeholder,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy,
    className: `input ${error ? "input--error" : ""}`,
  };

  return (
    <label className="field" htmlFor={id}>
      <span className="field__label">{label}</span>

      {as === "textarea" ? (
        <textarea {...commonProps} rows={rows || 4} />
      ) : (
        <input {...commonProps} type={type} />
      )}

      {error ? (
        <span className="field__error" id={errId} role="alert">
          {error}
        </span>
      ) : (
        <span className="field__hint"> </span>
      )}
    </label>
  );
}
