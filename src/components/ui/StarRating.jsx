import { Star } from "lucide-react";

export default function StarRating({ rating = 5, size = 16 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={size}
          className={
            i < rating
              ? "text-gold fill-gold"
              : "text-light-gray"
          }
        />
      ))}
    </div>
  );
}
