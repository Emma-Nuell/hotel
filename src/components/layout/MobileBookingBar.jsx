import { Link } from "react-router-dom";

export default function MobileBookingBar() {
  return (
    <div className="fixed bottom-0 left-0 w-full z-30 bg-white border-t border-border py-3 px-4 flex items-center justify-between md:hidden">
      <div>
        <span className="text-xs text-warm-gray">From</span>
        <p className="text-sm font-bold text-charcoal">₦15,000<span className="text-xs font-normal text-warm-gray">/night</span></p>
      </div>
      <Link
        to="/rooms"
        className="px-5 py-2 text-sm bg-terracotta hover:bg-terracotta-dark text-white font-accent font-medium rounded-sm transition-colors"
      >
        Book Now
      </Link>
    </div>
  );
}
