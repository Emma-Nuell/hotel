import { Download } from "lucide-react";
import toast from "react-hot-toast";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { useAdminStore } from "../../store/adminStore";
import Card from "../../components/ui/Card";
import Button from "../../components/ui/Button";
import { formatCurrency } from "../../utils/format";

const COLORS = ["#0D5C46", "#C4552B", "#D9A441", "#6B6B6B"];

export default function AnalyticsPage() {
  const { getMonthlyRevenue, getBookingSources, getRoomPopularity } = useAdminStore();
  const monthlyRevenue = getMonthlyRevenue();
  const bookingSources = getBookingSources();
  const roomPopularity = getRoomPopularity();

  const handleExport = () => toast("Export feature available in the full version.", { icon: "📊" });

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-xl text-charcoal">Analytics</h2>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={handleExport}>
            <Download size={13} /> Export PDF
          </Button>
          <Button size="sm" variant="outline" onClick={handleExport}>
            <Download size={13} /> Export CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Revenue */}
        <Card className="p-4" hover={false}>
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Revenue Over Time</h3>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DE" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="#6B6B6B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B6B6B" tickFormatter={(v) => `₦${(v / 1000)}k`} />
              <Tooltip formatter={(v) => formatCurrency(v)} />
              <Line type="monotone" dataKey="revenue" stroke="#0D5C46" strokeWidth={2} dot={{ r: 4, fill: "#0D5C46" }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Booking sources */}
        <Card className="p-4" hover={false}>
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Booking Sources</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={bookingSources} cx="50%" cy="50%" outerRadius={90} dataKey="value" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                {bookingSources.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* Room popularity */}
        <Card className="p-4" hover={false}>
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Popular Room Types</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={roomPopularity}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E8E4DE" />
              <XAxis dataKey="type" tick={{ fontSize: 11 }} stroke="#6B6B6B" />
              <YAxis tick={{ fontSize: 11 }} stroke="#6B6B6B" />
              <Tooltip />
              <Bar dataKey="bookings" fill="#C4552B" radius={[2, 2, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Summary cards */}
        <Card className="p-4" hover={false}>
          <h3 className="font-accent text-sm font-medium text-charcoal mb-3">Performance Summary</h3>
          <div className="space-y-3">
            {roomPopularity.sort((a, b) => b.bookings - a.bookings).map((r, i) => (
              <div key={r.type} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-sm flex items-center justify-center text-xs font-bold" style={{ backgroundColor: COLORS[i % COLORS.length] + "20", color: COLORS[i % COLORS.length] }}>
                  {i + 1}
                </span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-charcoal">{r.type}</p>
                  <div className="w-full bg-light-gray rounded-full h-1.5 mt-1">
                    <div className="h-1.5 rounded-full" style={{ width: `${(r.bookings / 40) * 100}%`, backgroundColor: COLORS[i % COLORS.length] }} />
                  </div>
                </div>
                <span className="text-sm text-warm-gray">{r.bookings} bookings</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
