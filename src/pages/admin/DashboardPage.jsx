import { Link } from "react-router-dom";
import {
  CalendarCheck, DollarSign, TrendingUp, MessageSquare,
  Plus, ArrowRight, CalendarDays,
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { useAdminStore } from "../../store/adminStore";
import StatsCard from "../../components/admin/StatsCard";
import DataTable from "../../components/admin/DataTable";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import { formatCurrency, formatDate } from "../../utils/format";

export default function DashboardPage() {
  const { bookings, enquiries, getStats, getMonthlyRevenue } = useAdminStore();
  const stats = getStats();
  const monthlyRevenue = getMonthlyRevenue();

  const recentBookings = bookings.slice(0, 5);
  const upcomingEvents = enquiries
    .filter((e) => e.type === "event" && e.eventDate && new Date(e.eventDate) >= new Date())
    .slice(0, 4);

  const bookingColumns = [
    { key: "guestName", label: "Guest" },
    { key: "roomName", label: "Room" },
    { key: "checkIn", label: "Check-in", render: (r) => formatDate(r.checkIn, "MMM d") },
    { key: "status", label: "Status", render: (r) => <Badge status={r.status} /> },
    { key: "totalPrice", label: "Amount", render: (r) => formatCurrency(r.totalPrice) },
  ];

  return (
    <div className="space-y-5">
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Bookings (This Month)" value={stats.totalBookings} icon={CalendarCheck} trend="+12%" trendUp />
        <StatsCard title="Revenue" value={formatCurrency(stats.revenue)} icon={DollarSign} trend="+8%" trendUp />
        <StatsCard title="Occupancy Rate" value={`${stats.occupancyRate}%`} icon={TrendingUp} />
        <StatsCard title="Pending Enquiries" value={stats.pendingEnquiries} icon={MessageSquare} />
      </div>

      {/* Middle row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Recent bookings */}
        <div className="lg:col-span-2 bg-white border border-border rounded-sm p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-accent text-sm font-medium text-charcoal">Recent Bookings</h3>
            <Link to="/admin/bookings" className="text-xs text-emerald-deep hover:underline">View all</Link>
          </div>
          <DataTable columns={bookingColumns} data={recentBookings} pageSize={5} />
        </div>

        {/* Quick actions */}
        <div className="bg-white border border-border rounded-sm p-4">
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Quick Actions</h3>
          <div className="space-y-2">
            <Link to="/admin/rooms">
              <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                <Plus size={14} /> Add Room
              </Button>
            </Link>
            <Link to="/admin/bookings">
              <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                <CalendarCheck size={14} /> View Bookings
              </Button>
            </Link>
            <Link to="/admin/analytics">
              <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                <ArrowRight size={14} /> View Analytics
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue chart */}
        <div className="bg-white border border-border rounded-sm p-4">
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DE" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#6B6B6B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B6B6B" tickFormatter={(v) => `₦${(v / 1000)}k`} />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Bar dataKey="revenue" fill="#0D5C46" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Upcoming events */}
        <div className="bg-white border border-border rounded-sm p-4">
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Upcoming Events</h3>
          {upcomingEvents.length === 0 ? (
            <p className="text-sm text-warm-gray py-6 text-center">No upcoming events.</p>
          ) : (
            <div className="space-y-3">
              {upcomingEvents.map((e) => (
                <div key={e.id} className="flex items-start gap-3 p-2 border border-border/50 rounded-sm">
                  <CalendarDays size={16} className="text-emerald-deep mt-0.5 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-charcoal truncate">{e.name}</p>
                    <p className="text-xs text-warm-gray">{e.eventType} · {formatDate(e.eventDate)} · {e.expectedGuests} guests</p>
                  </div>
                  <Badge status={e.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
