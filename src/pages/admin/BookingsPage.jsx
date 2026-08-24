import { useState } from "react";
import { Eye, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminStore } from "../../store/adminStore";
import DataTable from "../../components/admin/DataTable";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { formatCurrency, formatDate } from "../../utils/format";

const statuses = ["All", "pending", "confirmed", "checked-in", "cancelled"];

export default function BookingsPage() {
  const { bookings, updateBookingStatus, deleteBooking } = useAdminStore();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = filter === "All" ? bookings : bookings.filter((b) => b.status === filter);

  const columns = [
    { key: "guestName", label: "Guest" },
    { key: "guestPhone", label: "Contact", render: (r) => <span className="text-xs">{r.guestPhone}</span> },
    { key: "roomName", label: "Room" },
    { key: "checkIn", label: "Check-in", render: (r) => formatDate(r.checkIn, "MMM d") },
    { key: "checkOut", label: "Check-out", render: (r) => formatDate(r.checkOut, "MMM d") },
    { key: "totalPrice", label: "Amount", render: (r) => formatCurrency(r.totalPrice) },
    { key: "status", label: "Status", render: (r) => <Badge status={r.status} /> },
    {
      key: "actions",
      label: "",
      render: (r) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <select
            value={r.status}
            onChange={(e) => { updateBookingStatus(r.id, e.target.value); toast.success("Status updated"); }}
            className="text-xs border border-border rounded-sm px-1 py-0.5 cursor-pointer"
          >
            {statuses.filter((s) => s !== "All").map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <button onClick={() => setSelected(r)} className="p-1 text-warm-gray hover:text-emerald-deep cursor-pointer"><Eye size={14} /></button>
          <button
            onClick={() => { if (confirm("Delete this booking?")) { deleteBooking(r.id); toast.success("Booking deleted"); } }}
            className="p-1 text-warm-gray hover:text-red-500 cursor-pointer"
          >
            <Trash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-xl text-charcoal">Bookings</h2>
        <div className="flex gap-1">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-3 py-1 text-xs rounded-sm font-accent capitalize cursor-pointer transition-colors ${
                filter === s ? "bg-emerald-deep text-white" : "bg-white border border-border text-warm-gray hover:border-emerald-deep"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white border border-border rounded-sm">
        <DataTable columns={columns} data={filtered} onRowClick={setSelected} />
      </div>

      {/* Detail modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Booking Details" size="md">
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-xs text-warm-gray">Guest</span><p className="font-medium">{selected.guestName}</p></div>
              <div><span className="text-xs text-warm-gray">Ref</span><p className="font-mono font-medium">{selected.bookingRef}</p></div>
              <div><span className="text-xs text-warm-gray">Email</span><p>{selected.guestEmail}</p></div>
              <div><span className="text-xs text-warm-gray">Phone</span><p>{selected.guestPhone}</p></div>
              <div><span className="text-xs text-warm-gray">Room</span><p>{selected.roomName}</p></div>
              <div><span className="text-xs text-warm-gray">Total</span><p className="font-bold text-emerald-deep">{formatCurrency(selected.totalPrice)}</p></div>
              <div><span className="text-xs text-warm-gray">Check-in</span><p>{formatDate(selected.checkIn)}</p></div>
              <div><span className="text-xs text-warm-gray">Check-out</span><p>{formatDate(selected.checkOut)}</p></div>
              <div><span className="text-xs text-warm-gray">Payment</span><p className="capitalize">{selected.paymentMethod?.replace("-", " ")}</p></div>
              <div><span className="text-xs text-warm-gray">Payment Status</span><Badge status={selected.paymentStatus} /></div>
            </div>
            {selected.specialRequests && (
              <div className="pt-2 border-t border-border">
                <span className="text-xs text-warm-gray">Special Requests</span>
                <p className="mt-1">{selected.specialRequests}</p>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
