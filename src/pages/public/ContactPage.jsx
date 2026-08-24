import { useState } from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminStore } from "../../store/adminStore";
import Button from "../../components/ui/Button";
import { Input, Textarea } from "../../components/ui/Input";
import SectionHeading from "../../components/ui/SectionHeading";

export default function ContactPage() {
  const addEnquiry = useAdminStore((s) => s.addEnquiry);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    addEnquiry({ ...form, type: "contact", status: "new" });
    toast.success("Message sent! We'll get back to you soon.");
    setForm({ name: "", email: "", phone: "", message: "" });
  };

  return (
    <div>
      {/* Banner */}
      <section className="relative h-48 md:h-56 bg-charcoal flex items-center justify-center">
        <img src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80" alt="Contact" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="relative z-10 text-center pt-16">
          <h1 className="font-heading text-3xl md:text-4xl text-white">Contact Us</h1>
          <div className="w-12 h-0.5 bg-gold mt-3 mx-auto" />
        </div>
      </section>

      {/* Contact + Map */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Form */}
          <div>
            <h2 className="font-heading text-2xl text-charcoal mb-1">Get in Touch</h2>
            <div className="w-10 h-0.5 bg-gold mb-4" />
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input label="Full Name" name="name" required value={form.name} onChange={handleChange} />
              <Input label="Email" name="email" type="email" required value={form.email} onChange={handleChange} />
              <Input label="Phone" name="phone" type="tel" value={form.phone} onChange={handleChange} />
              <Textarea label="Message" name="message" required placeholder="How can we help you?" value={form.message} onChange={handleChange} />
              <Button type="submit" className="w-full">Send Message</Button>
            </form>
          </div>

          {/* Map + Info */}
          <div>
            <div className="rounded-sm overflow-hidden border border-border mb-6">
              <iframe
                src="https://maps.google.com/maps?q=ABUAD+Inn+Ado+Ekiti&output=embed"
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title="Hotel location"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-emerald-deep mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Address</p>
                  <p className="text-sm text-warm-gray">ABUAD Inn Area, Ado-Ekiti, Ekiti State, Nigeria</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-emerald-deep mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Phone</p>
                  <p className="text-sm text-warm-gray">+234 800 000 0000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="text-emerald-deep mt-0.5 shrink-0" />
                <div>
                  <p className="text-sm font-medium text-charcoal">Email</p>
                  <p className="text-sm text-warm-gray">info@emeraldsuites.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-12 pattern-bg">
        <div className="max-w-5xl mx-auto px-4">
          <SectionHeading title="About Emerald Suites" subtitle="A story of hospitality and excellence." />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6 items-center">
            <div>
              <p className="text-sm text-warm-gray leading-relaxed">
                Founded with a vision to bring world-class hospitality to the heart of Ekiti,
                Emerald Suites has become a preferred destination for travelers seeking comfort,
                convenience, and genuine Nigerian warmth.
              </p>
              <p className="text-sm text-warm-gray leading-relaxed mt-3">
                Our team is dedicated to ensuring every guest feels at home — from the moment
                you arrive to the time you check out. With modern amenities, 24/7 power supply,
                and a commitment to excellence, we strive to exceed expectations every day.
              </p>
              <p className="text-sm text-warm-gray leading-relaxed mt-3">
                Whether you&apos;re visiting for business, a family getaway, or hosting a memorable
                event, Emerald Suites is here to make your stay unforgettable.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-sm overflow-hidden border border-border">
              <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=600&q=80" alt="Hotel" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
