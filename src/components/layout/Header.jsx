import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";

const navLinks = [
  { path: "/", label: "Home" },
  { path: "/rooms", label: "Rooms" },
  { path: "/events", label: "Events" },
  { path: "/contact", label: "Contact" },
];

export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isHome = location.pathname === "/";
  const isTransparent = isHome && !scrolled;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isTransparent
          ? "bg-transparent"
          : "bg-cream/95 backdrop-blur-sm shadow-sm"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className={`font-heading text-xl md:text-2xl transition-colors ${
              isTransparent ? "text-white" : "text-emerald-deep"
            }`}
          >
            Emerald Suites
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === path
                    ? "text-terracotta"
                    : isTransparent
                      ? "text-white/85 hover:text-white"
                      : "text-charcoal hover:text-emerald-deep"
                }`}
              >
                {label}
              </Link>
            ))}
            <Link to="/rooms">
              <Button size="sm">Book Now</Button>
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 cursor-pointer ${
              isTransparent ? "text-white" : "text-charcoal"
            }`}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.25 }}
            className="fixed inset-0 top-16 bg-cream z-40 md:hidden"
          >
            <nav className="flex flex-col p-6 gap-4">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className={`text-lg font-medium py-2 border-b border-border ${
                    location.pathname === path
                      ? "text-terracotta"
                      : "text-charcoal"
                  }`}
                >
                  {label}
                </Link>
              ))}
              <Link to="/rooms" className="mt-2">
                <Button className="w-full">Book Now</Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
