import { useState } from "react";
import { Edit2, Users as UsersIcon } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminStore } from "../../store/adminStore";
import DataTable from "../../components/admin/DataTable";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { Input, Textarea, Select } from "../../components/ui/Input";
import { formatCurrency, formatDate } from "../../utils/format";

const eventStatuses = ["new", "contacted", "booked", "lost"];

export default function EventsAdminPage() {
  const { eventHalls, enquiries, updateEventHall, updateEnquiryStatus } = useAdminStore();
  const [editHall, setEditHall] = useState(null);
  const [viewEnquiry, setViewEnquiry] = useState(null);
  const [hallForm, setHallForm] = useState({});

  const eventEnquiries = enquiries.filter((e) => e.type === "event");

  const openEditHall = (hall) => {
    setEditHall(hall);
    setHallForm({ ...hall, priceFrom: String(hall.priceFrom), capacity: String(hall.capacity) });
  };

  const saveHall = (e) => {
    e.preventDefault();
    updateEventHall(editHall.id, { ...hallForm, priceFrom: Number(hallForm.priceFrom), capacity: Number(hallForm.capacity) });
    toast.success("Hall updated");
    setEditHall(null);
  };

  const enquiryColumns = [
    { key: "name", label: "Name" },
    { key: "eventType", label: "Event Type" },
    { key: "eventDate", label: "Date", render: (r) => formatDate(r.eventDate, "MMM d, yyyy") },
    { key: "expectedGuests", label: "Guests" },
    { key: "status", label: "Status", render: (r) => <Badge status={r.status} /> },
    {
      key: "actions", label: "",
      render: (r) => (
        <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
          <select value={r.status} onChange={(e) => { updateEnquiryStatus(r.id, e.target.value); toast.success("Status updated"); }} className="text-xs border border-border rounded-sm px-1 py-0.5 cursor-pointer">
            {eventStatuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Event Halls */}
      <div>
        <h2 className="font-heading text-xl text-charcoal mb-4">Event Halls</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {eventHalls.map((hall) => (
            <div key={hall.id} className="bg-white border border-border rounded-sm overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={hall.images[0]} alt={hall.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-3">
                <h4 className="font-medium text-charcoal text-sm">{hall.name}</h4>
                <div className="flex items-center gap-2 mt-1 text-xs text-warm-gray">
                  <UsersIcon size={12} /> Up to {hall.capacity}
                </div>
                <p className="text-emerald-deep font-bold text-sm mt-1">From {formatCurrency(hall.priceFrom)}</p>
                <button onClick={() => openEditHall(hall)} className="mt-2 flex items-center gap-1 text-xs text-emerald-deep hover:underline cursor-pointer">
                  <Edit2 size={12} /> Edit
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event Enquiries */}
      <div>
        <h3 className="font-heading text-lg text-charcoal mb-3">Event Enquiries</h3>
        <div className="bg-white border border-border rounded-sm">
          <DataTable columns={enquiryColumns} data={eventEnquiries} onRowClick={setViewEnquiry} emptyMessage="No event enquiries yet." />
        </div>
      </div>

      {/* Edit Hall Modal */}
      <Modal isOpen={!!editHall} onClose={() => setEditHall(null)} title="Edit Event Hall" size="md">
        {editHall && (
          <form onSubmit={saveHall} className="space-y-3">
            <Input label="Hall Name" value={hallForm.name || ""} onChange={(e) => setHallForm((f) => ({ ...f, name: e.target.value }))} />
            <Textarea label="Description" value={hallForm.description || ""} onChange={(e) => setHallForm((f) => ({ ...f, description: e.target.value }))} rows={3} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Capacity" type="number" value={hallForm.capacity || ""} onChange={(e) => setHallForm((f) => ({ ...f, capacity: e.target.value }))} />
              <Input label="Price From (₦)" type="number" value={hallForm.priceFrom || ""} onChange={(e) => setHallForm((f) => ({ ...f, priceFrom: e.target.value }))} />
            </div>
            <Button type="submit" className="w-full">Save Changes</Button>
          </form>
        )}
      </Modal>

      {/* View Enquiry Modal */}
      <Modal isOpen={!!viewEnquiry} onClose={() => setViewEnquiry(null)} title="Event Enquiry Details" size="md">
        {viewEnquiry && (
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-xs text-warm-gray">Name</span><p className="font-medium">{viewEnquiry.name}</p></div>
              <div><span className="text-xs text-warm-gray">Phone</span><p>{viewEnquiry.phone}</p></div>
              <div><span className="text-xs text-warm-gray">Event Type</span><p>{viewEnquiry.eventType}</p></div>
              <div><span className="text-xs text-warm-gray">Date</span><p>{formatDate(viewEnquiry.eventDate)}</p></div>
              <div><span className="text-xs text-warm-gray">Guests</span><p>{viewEnquiry.expectedGuests}</p></div>
              <div><span className="text-xs text-warm-gray">Status</span><Badge status={viewEnquiry.status} /></div>
            </div>
            <div className="pt-2 border-t border-border"><span className="text-xs text-warm-gray">Message</span><p className="mt-1">{viewEnquiry.message}</p></div>
          </div>
        )}
      </Modal>
    </div>
  );
}
