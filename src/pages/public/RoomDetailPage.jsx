import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Users, Wifi, Snowflake, Tv, ShowerHead, Monitor, Lock,
  BedDouble, Bath, Armchair, Bell, Shirt, DoorOpen, ChevronLeft,
} from "lucide-react";
import { useBookingStore } from "../../store/bookingStore";
import { useAdminStore } from "../../store/adminStore";
import { initialRooms } from "../../data/rooms";
import { amenityMap } from "../../data/amenities";
import Button from "../../components/ui/Button";
import { Input, Textarea, Select } from "../../components/ui/Input";
import { formatCurrency, today } from "../../utils/format";

const iconMap = {
  Wifi, Snowflake, Tv, ShowerHead, Monitor, Lock,
  BedDouble, Bath, Armchair, Bell, Shirt, DoorOpen,
};

export default function RoomDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const room = initialRooms.find((r) => r.slug === slug);
  const { checkIn, checkOut, guests, setDates, setGuests, setSelectedRoom, submitBooking } = useBookingStore();
  const addBooking = useAdminStore((s) => s.addBooking);

  const [mainImage, setMainImage] = useState(0);
  const [form, setForm] = useState({
    guestName: "",
    guestPhone: "",
    guestEmail: "",
    paymentMethod: "pay-on-arrival",
    specialRequests: "",
    checkIn: checkIn || "",
    checkOut: checkOut || "",
    guests: guests || 1,
  });
  const [loading, setLoading] = useState(false);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <p className="text-6xl font-heading text-emerald-deep/20">404</p>
          <p className="text-warm-gray mt-2">Room not found.</p>
          <Link to="/rooms" className="text-emerald-deep text-sm underline mt-4 inline-block">
            Back to Rooms
          </Link>
        </div>
      </div>
    );
  }

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setDates(form.checkIn, form.checkOut);
    setGuests(Number(form.guests));
    setSelectedRoom(room);

    setTimeout(() => {
      const booking = submitBooking({
        guestName: form.guestName,
        guestPhone: form.guestPhone,
        guestEmail: form.guestEmail,
        paymentMethod: form.paymentMethod,
        specialRequests: form.specialRequests,
      });
      if (booking) addBooking(booking);
      setLoading(false);
      navigate("/booking-success");
    }, 800);
  };

  return (
    <div className="pt-20 pb-16">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back link */}
        <Link to="/rooms" className="inline-flex items-center gap-1 text-sm text-emerald-deep hover:underline mb-4">
          <ChevronLeft size={16} /> Back to Rooms
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left: Images + Details */}
          <div className="lg:col-span-3">
            {/* Main image */}
            <div className="aspect-[16/10] rounded-sm overflow-hidden border border-border">
              <img
                src={room.images[mainImage]}
                alt={room.name}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Thumbnails */}
            <div className="flex gap-2 mt-2">
              {room.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setMainImage(i)}
                  className={`w-20 h-14 rounded-sm overflow-hidden border-2 transition-colors cursor-pointer ${
                    mainImage === i ? "border-emerald-deep" : "border-border"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Room info */}
            <div className="mt-6">
              <h1 className="font-heading text-3xl text-charcoal">{room.name}</h1>
              <p className="text-warm-gray mt-2 text-sm leading-relaxed">{room.description}</p>

              <div className="flex items-center gap-4 mt-4 text-sm text-warm-gray">
                <span className="flex items-center gap-1">
                  <Users size={15} /> Up to {room.capacity} guests
                </span>
                <span className="flex items-center gap-1">
                  <BedDouble size={15} /> {room.bedType}
                </span>
              </div>

              {/* Amenities */}
              <div className="mt-5">
                <h3 className="font-accent text-xs uppercase tracking-wide text-warm-gray mb-3">
                  Amenities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {room.amenities.map((key) => {
                    const info = amenityMap[key];
                    if (!info) return null;
                    const Icon = iconMap[info.icon];
                    return (
                      <div key={key} className="flex items-center gap-2 text-sm text-charcoal">
                        {Icon ? <Icon size={15} className="text-emerald-deep" /> : <span className="w-4" />}
                        {info.label}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Price + Booking form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-border rounded-sm p-5 sticky top-20">
              <div className="flex items-baseline gap-2 mb-5">
                <span className="text-2xl font-bold text-charcoal">
                  {formatCurrency(room.price)}
                </span>
                <span className="text-sm text-warm-gray">/night</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  label="Check-in"
                  type="date"
                  name="checkIn"
                  required
                  min={today()}
                  value={form.checkIn}
                  onChange={handleChange}
                />
                <Input
                  label="Check-out"
                  type="date"
                  name="checkOut"
                  required
                  min={form.checkIn || today()}
                  value={form.checkOut}
                  onChange={handleChange}
                />
                <Select
                  label="Guests"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                >
                  {Array.from({ length: room.capacity }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      {i + 1} {i === 0 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </Select>

                <hr className="border-border" />

                <Input
                  label="Full Name"
                  name="guestName"
                  required
                  placeholder="John Doe"
                  value={form.guestName}
                  onChange={handleChange}
                />
                <Input
                  label="Phone"
                  name="guestPhone"
                  required
                  type="tel"
                  placeholder="+234 800 000 0000"
                  value={form.guestPhone}
                  onChange={handleChange}
                />
                <Input
                  label="Email"
                  name="guestEmail"
                  type="email"
                  placeholder="you@example.com"
                  value={form.guestEmail}
                  onChange={handleChange}
                />
                <Select
                  label="Payment Method"
                  name="paymentMethod"
                  value={form.paymentMethod}
                  onChange={handleChange}
                >
                  <option value="pay-on-arrival">Pay on Arrival</option>
                  <option value="online">Pay Online</option>
                </Select>
                <Textarea
                  label="Special Requests"
                  name="specialRequests"
                  placeholder="Any special requirements..."
                  value={form.specialRequests}
                  onChange={handleChange}
                  rows={3}
                />

                <Button type="submit" className="w-full" size="lg" loading={loading}>
                  Book This Room
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
