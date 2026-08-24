import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useBookingStore } from "../../store/bookingStore";
import Button from "../ui/Button";
import { today } from "../../utils/format";

export default function BookingWidget() {
  const navigate = useNavigate();
  const { setDates, setGuests } = useBookingStore();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuestsLocal] = useState(1);

  const handleSubmit = (e) => {
    e.preventDefault();
    setDates(checkIn, checkOut);
    setGuests(guests);
    navigate("/rooms");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white/95 backdrop-blur-sm rounded-sm p-4 shadow-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
        <div>
          <label className="block font-accent text-xs uppercase tracking-wide text-warm-gray mb-1">
            Check-in
          </label>
          <input
            type="date"
            required
            min={today()}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm rounded-sm focus:outline-2 focus:outline-emerald-deep"
          />
        </div>
        <div>
          <label className="block font-accent text-xs uppercase tracking-wide text-warm-gray mb-1">
            Check-out
          </label>
          <input
            type="date"
            required
            min={checkIn || today()}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="w-full border border-border px-3 py-2 text-sm rounded-sm focus:outline-2 focus:outline-emerald-deep"
          />
        </div>
        <div>
          <label className="block font-accent text-xs uppercase tracking-wide text-warm-gray mb-1">
            Guests
          </label>
          <select
            value={guests}
            onChange={(e) => setGuestsLocal(Number(e.target.value))}
            className="w-full border border-border px-3 py-2 text-sm rounded-sm focus:outline-2 focus:outline-emerald-deep cursor-pointer"
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <Button type="submit" className="w-full">
            Check Availability
          </Button>
        </div>
      </div>
    </form>
  );
}
