export default function SectionHeading({
  title,
  subtitle,
  centered = true,
  className = "",
}) {
  return (
    <div className={`mb-8 ${centered ? "text-center" : ""} ${className}`}>
      <h2 className="font-heading text-3xl md:text-4xl text-charcoal">
        {title}
      </h2>
      <div
        className={`w-12 h-0.5 bg-gold mt-3 ${centered ? "mx-auto" : ""}`}
      />
      {subtitle && (
        <p
          className={`text-warm-gray mt-3 max-w-2xl text-sm md:text-base ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
