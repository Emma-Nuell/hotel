import { Link } from "react-router-dom";
import { MapPin, Phone, Mail } from "lucide-react";
import toast from "react-hot-toast";

export default function Footer() {
  const handleSubscribe = (e) => {
    e.preventDefault();
    toast.success("Thank you for subscribing!");
    e.target.reset();
  };

  return (
    <footer className="bg-charcoal text-white/80">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl text-white mb-2">
              Emerald Suites
            </h3>
            <p className="text-sm leading-relaxed text-white/60">
              Your home away from home in the heart of Ekiti. Experience
              comfort, hospitality, and elegance.
            </p>
            <div className="flex gap-3 mt-4">
              {["Facebook", "Instagram", "Twitter"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="w-8 h-8 rounded-sm bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs text-white/70 hover:text-white transition-colors"
                  aria-label={s}
                >
                  {s[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-accent text-xs uppercase tracking-wider text-white/50 mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {[
                { to: "/", label: "Home" },
                { to: "/rooms", label: "Rooms" },
                { to: "/events", label: "Events" },
                { to: "/contact", label: "Contact" },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-sm text-white/60 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-accent text-xs uppercase tracking-wider text-white/50 mb-3">
              Contact Us
            </h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2 text-white/60">
                <MapPin size={14} className="mt-0.5 shrink-0" />
                ABUAD Inn Area, Ado-Ekiti, Ekiti State
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Phone size={14} className="shrink-0" />
                +234 800 000 0000
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Mail size={14} className="shrink-0" />
                info@emeraldsuites.com
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-accent text-xs uppercase tracking-wider text-white/50 mb-3">
              Newsletter
            </h4>
            <p className="text-sm text-white/60 mb-3">
              Get special offers and updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                placeholder="Your email"
                className="flex-1 px-3 py-2 text-sm bg-white/10 border border-white/20 rounded-sm text-white placeholder:text-white/40 focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="px-3 py-2 text-sm bg-terracotta hover:bg-terracotta-dark text-white rounded-sm font-accent transition-colors cursor-pointer"
              >
                Go
              </button>
            </form>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/40">
          <p>&copy; 2026 Emerald Suites. All rights reserved.</p>
          <Link
            to="/admin/login"
            className="hover:text-white/60 transition-colors"
          >
            Staff Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
