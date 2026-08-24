import { forwardRef } from "react";

const variants = {
  primary:
    "bg-terracotta text-white hover:bg-terracotta-dark active:bg-terracotta-dark",
  secondary:
    "bg-emerald-deep text-white hover:bg-emerald-light active:bg-emerald-light",
  outline:
    "border-2 border-emerald-deep text-emerald-deep hover:bg-emerald-deep hover:text-white",
  ghost: "text-emerald-deep hover:bg-emerald-faint",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2 text-sm",
  lg: "px-7 py-3 text-base",
};

const Button = forwardRef(function Button(
  {
    variant = "primary",
    size = "md",
    children,
    className = "",
    loading = false,
    disabled = false,
    ...rest
  },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center gap-2
        font-accent font-medium rounded-sm
        transition-colors duration-200
        disabled:opacity-50 disabled:pointer-events-none
        cursor-pointer
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...rest}
    >
      {loading && (
        <svg
          className="animate-spin h-4 w-4"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
});

export default Button;
