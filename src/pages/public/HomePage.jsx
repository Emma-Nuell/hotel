import { useState, lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Zap, Wifi, ShieldCheck, UtensilsCrossed,
  Camera, Shirt, CalendarDays, Bell,
  Building2, KeyRound, RotateCw
} from "lucide-react";
import BookingWidget from "../../components/booking/BookingWidget";
import RoomCard from "../../components/booking/RoomCard";
import SectionHeading from "../../components/ui/SectionHeading";
import StarRating from "../../components/ui/StarRating";
import Button from "../../components/ui/Button";
import { initialRooms } from "../../data/rooms";
import { hotelFacilities, testimonials } from "../../data/amenities";

const HeroBuildingScene = lazy(() => import("../../components/3d/HeroBuildingScene"));
const HeroKeyScene = lazy(() => import("../../components/3d/HeroKeyScene"));

/* Icon lookup for facilities */
const facilityIconMap = { Zap, Wifi, ShieldCheck, UtensilsCrossed, Camera, Shirt, CalendarDays, Bell };

/* Reusable fade-in section wrapper */
function FadeSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  const featuredRooms = initialRooms.filter((r) => r.featured);
  const [sceneMode, setSceneMode] = useState("building"); // 'building' | 'key'

  return (
    <div>
      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=80"
          alt="Emerald Suites exterior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="hero-gradient absolute inset-0" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto pt-20 pb-40">
          {/* Interactive 3D Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-[-15px]"
          >
            {/* 3D Model Switcher Badge */}
            <div className="inline-flex items-center gap-1 bg-charcoal/75 backdrop-blur-md border border-white/20 rounded-full p-1 mb-1 shadow-lg">
              <button
                type="button"
                onClick={() => setSceneMode("building")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-accent font-medium rounded-full transition-all cursor-pointer ${
                  sceneMode === "building"
                    ? "bg-emerald-deep text-white shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <Building2 size={13} /> 3D Hotel Preview
              </button>
              <button
                type="button"
                onClick={() => setSceneMode("key")}
                className={`flex items-center gap-1.5 px-3 py-1 text-xs font-accent font-medium rounded-full transition-all cursor-pointer ${
                  sceneMode === "key"
                    ? "bg-emerald-deep text-white shadow-sm"
                    : "text-white/70 hover:text-white"
                }`}
              >
                <KeyRound size={13} /> Key Emblem
              </button>
            </div>

            {/* 3D Scene Viewport */}
            <Suspense fallback={<div className="h-44 sm:h-64 flex items-center justify-center text-xs text-white/50">Loading 3D preview...</div>}>
              {sceneMode === "building" ? <HeroBuildingScene /> : <HeroKeyScene />}
            </Suspense>

            {/* Drag hint */}
            <p className="text-[11px] font-accent text-white/60 tracking-wider flex items-center justify-center gap-1.5 mt-[-10px] mb-3">
              <RotateCw size={11} className="animate-spin text-gold" style={{ animationDuration: "6s" }} />
              DRAG TO ROTATE 360°
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-heading text-4xl sm:text-5xl md:text-6xl text-white leading-tight"
          >
            Experience Comfort in the Heart of Ekiti
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-white/80 mt-4 text-base md:text-lg max-w-xl mx-auto"
          >
            Direct booking, no hidden fees. Your home away from home in Ado-Ekiti.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex gap-3 justify-center mt-6"
          >
            <Link to="/rooms">
              <Button size="lg">Book Now</Button>
            </Link>
            <Link to="/rooms">
              <Button variant="outline" size="lg" className="!border-white !text-white hover:!bg-white/15 hover:!text-white">
                Explore Rooms
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Booking widget overlapping bottom */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 z-20 px-4">
          <div className="max-w-4xl mx-auto">
            <BookingWidget />
          </div>
        </div>
      </section>

      {/* ===== WELCOME ===== */}
      <section className="pt-28 pb-14 pattern-bg">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <FadeSection>
            <h2 className="font-heading text-2xl md:text-3xl text-charcoal">
              Welcome to Emerald Suites
            </h2>
            <div className="w-12 h-0.5 bg-gold mt-3 mx-auto" />
            <p className="text-warm-gray mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              Nestled in the serene landscape of Ado-Ekiti, Emerald Suites offers a perfect blend of modern
              comfort and warm Nigerian hospitality. Whether you&apos;re visiting for business, leisure, or a special
              event, we provide an unforgettable experience with world-class amenities.
            </p>
          </FadeSection>

          <FadeSection delay={0.15}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {hotelFacilities.slice(0, 4).map((f) => {
                const Icon = facilityIconMap[f.icon];
                return (
                  <div key={f.label} className="flex flex-col items-center gap-2 py-4">
                    {Icon && <Icon size={28} className="text-emerald-deep" />}
                    <span className="text-sm font-medium text-charcoal">{f.label}</span>
                  </div>
                );
              })}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ===== FEATURED ROOMS ===== */}
      <section className="py-14 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <FadeSection>
            <SectionHeading title="Our Rooms" subtitle="Handpicked spaces designed for your comfort." />
          </FadeSection>

          <FadeSection delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredRooms.map((room, i) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
                />
              ))}
            </div>
          </FadeSection>

          <FadeSection delay={0.15}>
            <div className="text-center mt-8">
              <Link to="/rooms">
                <Button variant="outline">View All Rooms</Button>
              </Link>
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ===== EVENTS BANNER ===== */}
      <section className="bg-charcoal">
        <FadeSection>
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2">
            <div className="aspect-[4/3] lg:aspect-auto">
              <img
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80"
                alt="Event hall"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8 lg:p-12">
              <h2 className="font-heading text-3xl md:text-4xl text-white">
                Host Your Events With Us
              </h2>
              <div className="w-12 h-0.5 bg-gold mt-3" />
              <p className="text-white/70 mt-4 text-sm leading-relaxed">
                From intimate board meetings to grand wedding receptions, our versatile event spaces
                accommodate 50 to 500 guests with professional sound, lighting, and catering options.
              </p>
              <div className="mt-6">
                <Link to="/events">
                  <Button variant="primary" size="lg">
                    Explore Event Spaces
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </FadeSection>
      </section>

      {/* ===== FACILITIES ===== */}
      <section className="py-14 pattern-bg-dense">
        <div className="max-w-6xl mx-auto px-4">
          <FadeSection>
            <SectionHeading title="Amenities & Facilities" subtitle="Everything you need for a comfortable stay." />
          </FadeSection>

          <FadeSection delay={0.1}>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {hotelFacilities.map((f) => {
                const Icon = facilityIconMap[f.icon];
                return (
                  <div
                    key={f.label}
                    className="bg-white border border-border rounded-sm p-4 hover:shadow-sm transition-shadow"
                  >
                    {Icon && <Icon size={22} className="text-emerald-deep mb-2" />}
                    <h4 className="text-sm font-medium text-charcoal">{f.label}</h4>
                    <p className="text-xs text-warm-gray mt-1">{f.description}</p>
                  </div>
                );
              })}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-14 bg-cream">
        <div className="max-w-6xl mx-auto px-4">
          <FadeSection>
            <SectionHeading title="What Our Guests Say" subtitle="Real reviews from real guests." />
          </FadeSection>

          <FadeSection delay={0.1}>
            <div className="flex gap-5 overflow-x-auto no-scrollbar pb-2">
              {testimonials.map((t) => (
                <div
                  key={t.id}
                  className="min-w-[300px] max-w-[340px] bg-white border border-border rounded-sm p-5 shrink-0"
                >
                  <p className="text-sm text-warm-gray leading-relaxed italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-4">
                    <StarRating rating={t.rating} size={14} />
                    <p className="text-sm font-medium text-charcoal mt-1">{t.name}</p>
                    <p className="text-xs text-warm-gray">{t.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeSection>
        </div>
      </section>

      {/* ===== LOCATION ===== */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <FadeSection>
            <SectionHeading title="Find Us" subtitle="Conveniently located in Ado-Ekiti." />
          </FadeSection>

          <FadeSection delay={0.1}>
            <div className="rounded-sm overflow-hidden border border-border">
              <iframe
                src="https://maps.google.com/maps?q=ABUAD+Inn+Ado+Ekiti&output=embed"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Hotel location"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 text-sm text-warm-gray">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-deep rounded-full shrink-0" />
                Ekiti State University — 5 km
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-deep rounded-full shrink-0" />
                Fajuyi Park — 3 km
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-deep rounded-full shrink-0" />
                Akure Airport — 45 km
              </div>
            </div>
          </FadeSection>
        </div>
      </section>
    </div>
  );
}
