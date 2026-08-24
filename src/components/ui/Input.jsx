import { forwardRef } from "react";

const baseClass =
  "w-full border border-border bg-white px-3 py-2 text-sm font-sans rounded-sm transition-colors focus:outline-2 focus:outline-emerald-deep focus:outline-offset-1 placeholder:text-warm-gray/50";

function Label({ label, htmlFor }) {
  if (!label) return null;
  return (
    <label
      htmlFor={htmlFor}
      className="block font-accent text-xs uppercase tracking-wide text-warm-gray mb-1"
    >
      {label}
    </label>
  );
}

function ErrorMsg({ error }) {
  if (!error) return null;
  return <p className="text-red-600 text-xs mt-1">{error}</p>;
}

export const Input = forwardRef(function Input(
  { label, error, className = "", id, ...rest },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={className}>
      <Label label={label} htmlFor={inputId} />
      <input ref={ref} id={inputId} className={baseClass} {...rest} />
      <ErrorMsg error={error} />
    </div>
  );
});

export const Textarea = forwardRef(function Textarea(
  { label, error, className = "", id, rows = 4, ...rest },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={className}>
      <Label label={label} htmlFor={inputId} />
      <textarea
        ref={ref}
        id={inputId}
        rows={rows}
        className={`${baseClass} resize-none`}
        {...rest}
      />
      <ErrorMsg error={error} />
    </div>
  );
});

export const Select = forwardRef(function Select(
  { label, error, className = "", id, children, ...rest },
  ref
) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={className}>
      <Label label={label} htmlFor={inputId} />
      <select
        ref={ref}
        id={inputId}
        className={`${baseClass} cursor-pointer`}
        {...rest}
      >
        {children}
      </select>
      <ErrorMsg error={error} />
    </div>
  );
});
