import { useState, useMemo } from "react";
import { useBookingStore } from "../../store/bookingStore";
import { useAdminStore } from "../../store/adminStore";
import RoomCard from "../../components/booking/RoomCard";
import SectionHeading from "../../components/ui/SectionHeading";
import { formatDate } from "../../utils/format";

const typeFilters = ["All", "Standard", "Deluxe", "Suite", "Family"];

export default function RoomsPage() {
  const { checkIn, checkOut, guests } = useBookingStore();
  const rooms = useAdminStore((s) => s.rooms);
  const [activeType, setActiveType] = useState("All");

  const filtered = useMemo(() => {
    let result = rooms.filter((r) => r.status !== "maintenance");
    if (activeType !== "All") {
      result = result.filter(
        (r) => r.type === activeType.toLowerCase()
      );
    }
    if (guests > 1) {
      result = result.filter((r) => r.capacity >= guests);
    }
    return result;
  }, [rooms, activeType, guests]);

  return (
    <div>
      {/* Banner */}
      <section className="relative h-48 md:h-56 bg-charcoal flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80"
          alt="Hotel rooms"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="relative z-10 text-center pt-16">
          <h1 className="font-heading text-3xl md:text-4xl text-white">Our Rooms & Suites</h1>
          <div className="w-12 h-0.5 bg-gold mt-3 mx-auto" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        {/* Active search reminder */}
        {checkIn && checkOut && (
          <div className="mb-5 p-3 bg-emerald-faint border border-emerald-deep/20 rounded-sm text-sm text-emerald-deep">
            Showing rooms for {formatDate(checkIn)} – {formatDate(checkOut)}, {guests} guest{guests > 1 ? "s" : ""}
          </div>
        )}

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 mb-6">
          {typeFilters.map((t) => (
            <button
              key={t}
              onClick={() => setActiveType(t)}
              className={`px-4 py-1.5 text-sm rounded-sm font-accent transition-colors cursor-pointer ${
                activeType === t
                  ? "bg-emerald-deep text-white"
                  : "bg-white border border-border text-warm-gray hover:border-emerald-deep hover:text-emerald-deep"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((room) => (
              <RoomCard key={room.id} room={room} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 text-warm-gray">
            <p className="text-lg">No rooms match your criteria.</p>
            <button
              onClick={() => setActiveType("All")}
              className="text-emerald-deep text-sm mt-2 underline cursor-pointer"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
