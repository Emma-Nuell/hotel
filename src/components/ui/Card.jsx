export default function Card({
  children,
  className = "",
  hover = true,
  ...rest
}) {
  return (
    <div
      className={`
        bg-white border border-border rounded-sm overflow-hidden
        ${hover ? "hover:shadow-md transition-shadow duration-300" : ""}
        ${className}
      `}
      {...rest}
    >
      {children}
    </div>
  );
}
