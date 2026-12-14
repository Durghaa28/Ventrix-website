function FormField({ label, name, htmlFor, error, required, children }) {
  const inputId = htmlFor || name;
  return (
    <div className="form-field">
      <label htmlFor={inputId}>
        {label}
        {required && <span className="required-mark" aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p className="field-error" id={`${inputId}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
