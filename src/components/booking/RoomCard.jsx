import { Link } from "react-router-dom";
import { Users, Wifi, Snowflake, Tv, ShowerHead } from "lucide-react";
import { formatCurrency } from "../../utils/format";

const amenityIcons = {
  wifi: Wifi,
  ac: Snowflake,
  tv: Tv,
  bathroom: ShowerHead,
};

export default function RoomCard({ room, className = "" }) {
  return (
    <Link
      to={`/rooms/${room.slug}`}
      className={`group block border border-border rounded-sm overflow-hidden bg-white hover:shadow-md transition-shadow ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={room.images[0]}
          alt={room.name}
          className="w-full h-full object-cover img-zoom"
          loading="lazy"
        />
        <div className="card-gradient absolute inset-0" />
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="font-heading text-lg text-white">{room.name}</h3>
          <p className="text-white/90 text-sm font-accent font-medium">
            {formatCurrency(room.price)}
            <span className="text-white/60 text-xs font-normal"> /night</span>
          </p>
        </div>
      </div>

      {/* Details */}
      <div className="p-3">
        <p className="text-xs text-warm-gray mb-2">{room.shortDescription}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-warm-gray">
            <span className="flex items-center gap-1 text-xs">
              <Users size={13} />
              {room.capacity}
            </span>
            <span className="text-xs">{room.bedType}</span>
          </div>
          <div className="flex gap-1.5">
            {room.amenities.slice(0, 4).map((key) => {
              const Icon = amenityIcons[key];
              return Icon ? (
                <Icon key={key} size={13} className="text-emerald-deep/60" />
              ) : null;
            })}
          </div>
        </div>
      </div>
    </Link>
  );
}
