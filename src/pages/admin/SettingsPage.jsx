import { useState } from "react";
import toast from "react-hot-toast";
import Button from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function SettingsPage() {
  const [hotelInfo, setHotelInfo] = useState({
    name: "Emerald Suites",
    address: "ABUAD Inn Area, Ado-Ekiti, Ekiti State",
    phone: "+234 800 000 0000",
    email: "info@emeraldsuites.com",
    logo: "",
  });

  const [payment, setPayment] = useState({ paystack: true, flutterwave: false, payOnArrival: true });
  const [notifications, setNotifications] = useState({ email: true, sms: false, whatsapp: true });

  const save = () => toast.success("Settings saved successfully");

  const Toggle = ({ checked, onChange, label }) => (
    <label className="flex items-center justify-between py-2 cursor-pointer">
      <span className="text-sm text-charcoal">{label}</span>
      <div className={`w-10 h-5 rounded-full transition-colors relative ${checked ? "bg-emerald-deep" : "bg-light-gray"}`} onClick={onChange}>
        <div className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5" : "translate-x-0.5"}`} />
      </div>
    </label>
  );

  return (
    <div className="max-w-2xl space-y-6">
      <h2 className="font-heading text-xl text-charcoal">Settings</h2>

      {/* Hotel Info */}
      <div className="bg-white border border-border rounded-sm p-5">
        <h3 className="font-accent text-xs uppercase tracking-wide text-warm-gray mb-3">Hotel Information</h3>
        <div className="space-y-3">
          <Input label="Hotel Name" value={hotelInfo.name} onChange={(e) => setHotelInfo((s) => ({ ...s, name: e.target.value }))} />
          <Input label="Address" value={hotelInfo.address} onChange={(e) => setHotelInfo((s) => ({ ...s, address: e.target.value }))} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Phone" value={hotelInfo.phone} onChange={(e) => setHotelInfo((s) => ({ ...s, phone: e.target.value }))} />
            <Input label="Email" value={hotelInfo.email} onChange={(e) => setHotelInfo((s) => ({ ...s, email: e.target.value }))} />
          </div>
          <Input label="Logo URL" value={hotelInfo.logo} onChange={(e) => setHotelInfo((s) => ({ ...s, logo: e.target.value }))} placeholder="https://..." />
        </div>
        <Button size="sm" className="mt-3" onClick={save}>Save Hotel Info</Button>
      </div>

      {/* Payment */}
      <div className="bg-white border border-border rounded-sm p-5">
        <h3 className="font-accent text-xs uppercase tracking-wide text-warm-gray mb-3">Payment Settings</h3>
        <div className="divide-y divide-border/50">
          <Toggle label="Paystack" checked={payment.paystack} onChange={() => setPayment((s) => ({ ...s, paystack: !s.paystack }))} />
          <Toggle label="Flutterwave" checked={payment.flutterwave} onChange={() => setPayment((s) => ({ ...s, flutterwave: !s.flutterwave }))} />
          <Toggle label="Pay on Arrival" checked={payment.payOnArrival} onChange={() => setPayment((s) => ({ ...s, payOnArrival: !s.payOnArrival }))} />
        </div>
        <Button size="sm" className="mt-3" onClick={save}>Save Payment Settings</Button>
      </div>

      {/* Notifications */}
      <div className="bg-white border border-border rounded-sm p-5">
        <h3 className="font-accent text-xs uppercase tracking-wide text-warm-gray mb-3">Notification Settings</h3>
        <div className="divide-y divide-border/50">
          <Toggle label="Email Notifications" checked={notifications.email} onChange={() => setNotifications((s) => ({ ...s, email: !s.email }))} />
          <Toggle label="SMS Notifications" checked={notifications.sms} onChange={() => setNotifications((s) => ({ ...s, sms: !s.sms }))} />
          <Toggle label="WhatsApp Notifications" checked={notifications.whatsapp} onChange={() => setNotifications((s) => ({ ...s, whatsapp: !s.whatsapp }))} />
        </div>
        <Button size="sm" className="mt-3" onClick={save}>Save Notification Settings</Button>
      </div>

      {/* Staff */}
      <div className="bg-white border border-border rounded-sm p-5">
        <h3 className="font-accent text-xs uppercase tracking-wide text-warm-gray mb-3">Staff Management</h3>
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border text-xs text-warm-gray"><th className="text-left py-1">Name</th><th className="text-left py-1">Role</th><th className="text-left py-1">Email</th></tr></thead>
          <tbody>
            <tr className="border-b border-border/50"><td className="py-2">Admin User</td><td>Administrator</td><td>admin@emeraldsuites.com</td></tr>
            <tr className="border-b border-border/50"><td className="py-2">Front Desk</td><td>Receptionist</td><td>frontdesk@emeraldsuites.com</td></tr>
          </tbody>
        </table>
        <Button size="sm" variant="outline" className="mt-3" onClick={() => toast("Feature available in full version.", { icon: "🔒" })}>
          Add Staff
        </Button>
      </div>
    </div>
  );
}
