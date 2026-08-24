export default function FormField({ label, required, error, children, className = "" }) {
  return (
    <div className={className}>
      {label && (
        <label className="block font-accent text-xs uppercase tracking-wide text-warm-gray mb-1">
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error && <p className="text-red-600 text-xs mt-1">{error}</p>}
    </div>
  );
}
