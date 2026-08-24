import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CheckCircle } from "lucide-react";
import { useBookingStore } from "../../store/bookingStore";
import Button from "../../components/ui/Button";
import { formatCurrency, formatDate } from "../../utils/format";

export default function BookingSuccessPage() {
  const navigate = useNavigate();
  const { bookingDetails, resetBooking } = useBookingStore();

  useEffect(() => {
    if (!bookingDetails) navigate("/rooms", { replace: true });
  }, [bookingDetails, navigate]);

  if (!bookingDetails) return null;

  const b = bookingDetails;

  const waMessage = encodeURIComponent(
    `Hello, I just booked at Emerald Suites.\n\nRef: ${b.bookingRef}\nRoom: ${b.roomName}\nCheck-in: ${b.checkIn}\nCheck-out: ${b.checkOut}\nGuests: ${b.guests}\n\nPlease confirm my reservation. Thank you!`
  );

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-16 bg-cream">
      <div className="max-w-lg w-full text-center">
        <CheckCircle size={56} className="text-emerald-deep mx-auto" />
        <h1 className="font-heading text-3xl text-charcoal mt-4">Booking Confirmed!</h1>
        <p className="text-warm-gray mt-2 text-sm">Your reservation has been received.</p>

        {/* Booking ref */}
        <div className="mt-5 py-3 px-4 bg-emerald-faint border border-emerald-deep/20 rounded-sm inline-block">
          <p className="text-xs text-emerald-deep font-accent uppercase tracking-wide">Booking Reference</p>
          <p className="text-xl font-bold text-emerald-deep font-mono mt-0.5">{b.bookingRef}</p>
        </div>

        {/* Summary card */}
        <div className="mt-6 bg-white border border-border rounded-sm p-5 text-left text-sm">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="text-xs text-warm-gray uppercase font-accent">Room</span>
              <p className="font-medium text-charcoal">{b.roomName}</p>
            </div>
            <div>
              <span className="text-xs text-warm-gray uppercase font-accent">Guests</span>
              <p className="font-medium text-charcoal">{b.guests}</p>
            </div>
            <div>
              <span className="text-xs text-warm-gray uppercase font-accent">Check-in</span>
              <p className="font-medium text-charcoal">{formatDate(b.checkIn)}</p>
            </div>
            <div>
              <span className="text-xs text-warm-gray uppercase font-accent">Check-out</span>
              <p className="font-medium text-charcoal">{formatDate(b.checkOut)}</p>
            </div>
            <div>
              <span className="text-xs text-warm-gray uppercase font-accent">Nights</span>
              <p className="font-medium text-charcoal">{b.nights}</p>
            </div>
            <div>
              <span className="text-xs text-warm-gray uppercase font-accent">Total</span>
              <p className="font-bold text-emerald-deep text-base">{formatCurrency(b.totalPrice)}</p>
            </div>
          </div>
          <hr className="my-3 border-border" />
          <div className="flex justify-between text-xs">
            <span className="text-warm-gray">Payment Method</span>
            <span className="font-medium text-charcoal capitalize">{b.paymentMethod.replace("-", " ")}</span>
          </div>
          <div className="flex justify-between text-xs mt-1">
            <span className="text-warm-gray">Status</span>
            <span className="font-medium text-amber-600 capitalize">{b.paymentStatus}</span>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={`https://wa.me/2348000000000?text=${waMessage}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="secondary" className="!bg-green-600 hover:!bg-green-700 w-full sm:w-auto">
              Confirm via WhatsApp
            </Button>
          </a>
          <Link to="/" onClick={resetBooking}>
            <Button variant="outline" className="w-full sm:w-auto">Back to Home</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
