import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Users as UsersIcon, CalendarDays } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminStore } from "../../store/adminStore";
import { initialEventHalls } from "../../data/eventHalls";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { Input, Textarea, Select } from "../../components/ui/Input";
import SectionHeading from "../../components/ui/SectionHeading";
import { formatCurrency } from "../../utils/format";

function FadeSection({ children, className = "" }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className={className}>
      {children}
    </motion.div>
  );
}

const eventTypes = ["Wedding", "Conference", "Workshop", "Birthday", "Corporate", "Other"];

export default function EventsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedHall, setSelectedHall] = useState("");
  const addEnquiry = useAdminStore((s) => s.addEnquiry);
  const [form, setForm] = useState({ name: "", phone: "", email: "", eventType: "Wedding", eventDate: "", expectedGuests: "", hallId: "", message: "" });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({ ...form, type: "event", status: "new", hallId: Number(form.hallId) || null, expectedGuests: Number(form.expectedGuests) || 0 });
    toast.success("Enquiry submitted! We'll contact you shortly.");
    setModalOpen(false);
    setForm({ name: "", phone: "", email: "", eventType: "Wedding", eventDate: "", expectedGuests: "", hallId: "", message: "" });
  };

  return (
    <div>
      {/* Header */}
      <section className="relative h-48 md:h-56 bg-charcoal flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200&q=80" alt="Events" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative z-10 text-center pt-16">
          <h1 className="font-heading text-3xl md:text-4xl text-white">Host Your Events With Us</h1>
          <div className="w-12 h-0.5 bg-gold mt-3 mx-auto" />
        </div>
      </section>

      {/* Event Halls */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="space-y-10">
          {initialEventHalls.map((hall, i) => (
            <FadeSection key={hall.id}>
              <div className={`grid grid-cols-1 lg:grid-cols-2 gap-6 ${i % 2 !== 0 ? "lg:direction-rtl" : ""}`}>
                <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border">
                  <img src={hall.images[0]} alt={hall.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-center">
                  <h3 className="font-heading text-2xl text-charcoal">{hall.name}</h3>
                  <div className="w-10 h-0.5 bg-gold mt-2" />
                  <p className="text-warm-gray text-sm mt-3 leading-relaxed">{hall.description}</p>
                  <div className="flex flex-wrap gap-4 mt-4 text-sm text-charcoal">
                    <span className="flex items-center gap-1"><UsersIcon size={15} className="text-emerald-deep" /> Up to {hall.capacity} guests</span>
                    <span className="flex items-center gap-1"><CalendarDays size={15} className="text-emerald-deep" /> {hall.seatingStyles.join(", ")}</span>
                  </div>
                  <p className="text-emerald-deep font-bold mt-3">From {formatCurrency(hall.priceFrom)}</p>
                  <div className="mt-4">
                    <Button onClick={() => { setSelectedHall(String(hall.id)); setForm(f => ({ ...f, hallId: String(hall.id) })); setModalOpen(true); }}>
                      Enquire Now
                    </Button>
                  </div>
                </div>
              </div>
            </FadeSection>
          ))}
        </div>
      </section>

      {/* Pricing Packages */}
      <section className="py-12 bg-charcoal">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeading title="Event Packages" subtitle="Flexible packages to suit your event needs." className="!text-white [&_h2]:!text-white [&_p]:!text-white/60" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-6">
            {[
              { name: "Essential", price: "From ₦50,000", features: ["Venue hire", "Basic setup", "Tables & chairs", "Power supply"] },
              { name: "Premium", price: "From ₦150,000", features: ["Venue hire", "Full decoration", "Sound system", "Projector", "Security"] },
              { name: "Grand", price: "From ₦300,000", features: ["Venue hire", "Full decoration", "DJ & Sound", "Catering (100 pax)", "Photography", "Security"] },
            ].map((pkg) => (
              <div key={pkg.name} className="bg-white/10 border border-white/20 rounded-sm p-5 text-white">
                <h4 className="font-heading text-xl">{pkg.name}</h4>
                <p className="text-gold font-bold mt-1">{pkg.price}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-white/70">
                  {pkg.features.map((f) => <li key={f} className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-gold rounded-full" />{f}</li>)}
                </ul>
                <Button variant="outline" size="sm" className="mt-4 !border-white !text-white hover:!bg-white/15" onClick={() => setModalOpen(true)}>
                  Enquire
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Event Enquiry" size="md">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Full Name" name="name" required value={form.name} onChange={handleChange} />
            <Input label="Phone" name="phone" required type="tel" value={form.phone} onChange={handleChange} />
          </div>
          <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Select label="Event Type" name="eventType" value={form.eventType} onChange={handleChange}>
              {eventTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </Select>
            <Input label="Preferred Date" name="eventDate" type="date" value={form.eventDate} onChange={handleChange} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Expected Guests" name="expectedGuests" type="number" min="1" value={form.expectedGuests} onChange={handleChange} />
            <Select label="Preferred Hall" name="hallId" value={form.hallId} onChange={handleChange}>
              <option value="">Any</option>
              {initialEventHalls.map((h) => <option key={h.id} value={h.id}>{h.name}</option>)}
            </Select>
          </div>
          <Textarea label="Message" name="message" placeholder="Tell us about your event..." value={form.message} onChange={handleChange} rows={3} />
          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" className="flex-1">Submit Enquiry</Button>
            <a
              href="https://wa.me/2348000000000?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20an%20event%20at%20Emerald%20Suites."
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-green-600 hover:underline"
            >
              Or Chat on WhatsApp
            </a>
          </div>
        </form>
      </Modal>
    </div>
  );
}
