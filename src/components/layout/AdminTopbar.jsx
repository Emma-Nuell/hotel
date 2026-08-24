import { useLocation } from "react-router-dom";
import { Bell } from "lucide-react";

const pageNames = {
  "/admin": "Dashboard",
  "/admin/bookings": "Bookings",
  "/admin/rooms": "Rooms",
  "/admin/events": "Events",
  "/admin/enquiries": "Enquiries",
  "/admin/customers": "Customers",
  "/admin/analytics": "Analytics",
  "/admin/settings": "Settings",
};

export default function AdminTopbar() {
  const location = useLocation();
  const pageName = pageNames[location.pathname] || "Dashboard";

  return (
    <div className="h-14 bg-white border-b border-border px-6 flex items-center justify-between shrink-0">
      <h1 className="font-heading text-lg text-charcoal">{pageName}</h1>

      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button className="relative p-2 text-warm-gray hover:text-charcoal transition-colors cursor-pointer">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-terracotta rounded-full" />
        </button>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-emerald-deep text-white flex items-center justify-center text-xs font-accent font-medium">
            AD
          </div>
          <span className="text-sm text-charcoal hidden sm:block">Admin</span>
        </div>
      </div>
    </div>
  );
}
