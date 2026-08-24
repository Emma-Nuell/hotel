import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarCheck,
  BedDouble,
  PartyPopper,
  MessageSquare,
  Users,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { path: "/admin", icon: LayoutDashboard, label: "Dashboard", end: true },
  { path: "/admin/bookings", icon: CalendarCheck, label: "Bookings" },
  { path: "/admin/rooms", icon: BedDouble, label: "Rooms" },
  { path: "/admin/events", icon: PartyPopper, label: "Events" },
  { path: "/admin/enquiries", icon: MessageSquare, label: "Enquiries" },
  { path: "/admin/customers", icon: Users, label: "Customers" },
  { path: "/admin/analytics", icon: BarChart3, label: "Analytics" },
  { path: "/admin/settings", icon: Settings, label: "Settings" },
];

export default function AdminSidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`bg-emerald-deep text-white/80 flex flex-col h-screen sticky top-0 transition-all duration-300 ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      {/* Logo */}
      <div className="h-14 flex items-center px-4 border-b border-white/10">
        <span className="font-heading text-white text-lg whitespace-nowrap overflow-hidden">
          {collapsed ? "ES" : "Emerald Suites"}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ path, icon: Icon, label, end }) => (
          <NavLink
            key={path}
            to={path}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
                isActive
                  ? "bg-white/15 text-white border-l-2 border-gold"
                  : "hover:bg-white/10 border-l-2 border-transparent"
              }`
            }
          >
            <Icon size={18} className="shrink-0" />
            {!collapsed && <span className="whitespace-nowrap">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="h-10 flex items-center justify-center border-t border-white/10 hover:bg-white/10 transition-colors cursor-pointer"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  );
}
