import { useState } from "react";
import { Plus, Edit2, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { useAdminStore } from "../../store/adminStore";
import Badge from "../../components/ui/Badge";
import Button from "../../components/ui/Button";
import Modal from "../../components/ui/Modal";
import { Input, Textarea, Select } from "../../components/ui/Input";
import { formatCurrency } from "../../utils/format";

const emptyRoom = { name: "", description: "", price: "", capacity: 2, bedType: "Queen Bed", status: "available", featured: false, images: [""], amenities: [] };
const amenityOptions = ["wifi", "ac", "tv", "bathroom", "towels", "desk", "mini-fridge", "wardrobe", "bathtub", "living-area", "room-service", "safe", "extra-bed"];

export default function RoomsAdminPage() {
  const { rooms, addRoom, updateRoom, deleteRoom } = useAdminStore();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyRoom);

  const openAdd = () => { setEditing(null); setForm(emptyRoom); setModalOpen(true); };
  const openEdit = (room) => { setEditing(room); setForm({ ...room, price: String(room.price), images: room.images || [""] }); setModalOpen(true); };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const toggleAmenity = (a) => {
    setForm((f) => ({
      ...f,
      amenities: f.amenities.includes(a) ? f.amenities.filter((x) => x !== a) : [...f.amenities, a],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const slug = form.name.toLowerCase().replace(/\s+/g, "-");
    const data = { ...form, slug, price: Number(form.price), capacity: Number(form.capacity), type: form.name.toLowerCase().includes("suite") ? "suite" : form.name.toLowerCase().includes("deluxe") ? "deluxe" : form.name.toLowerCase().includes("family") ? "family" : "standard" };
    if (editing) {
      updateRoom(editing.id, data);
      toast.success("Room updated");
    } else {
      addRoom(data);
      toast.success("Room added");
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading text-xl text-charcoal">Rooms</h2>
        <Button size="sm" onClick={openAdd}><Plus size={14} /> Add Room</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white border border-border rounded-sm overflow-hidden">
            <div className="aspect-[16/10] overflow-hidden">
              <img src={room.images?.[0] || "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80"} alt={room.name} className="w-full h-full object-cover" />
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-medium text-charcoal text-sm">{room.name}</h4>
                  <p className="text-emerald-deep font-bold text-sm mt-0.5">{formatCurrency(room.price)}<span className="text-xs text-warm-gray font-normal">/night</span></p>
                </div>
                <Badge status={room.status} />
              </div>
              <div className="flex gap-1 mt-3">
                <select
                  value={room.status}
                  onChange={(e) => { updateRoom(room.id, { status: e.target.value }); toast.success("Status updated"); }}
                  className="flex-1 text-xs border border-border rounded-sm px-2 py-1 cursor-pointer"
                >
                  <option value="available">Available</option>
                  <option value="booked">Booked</option>
                  <option value="maintenance">Maintenance</option>
                </select>
                <button onClick={() => openEdit(room)} className="p-1.5 border border-border rounded-sm hover:bg-gray-50 cursor-pointer"><Edit2 size={13} /></button>
                <button onClick={() => { if (confirm("Delete this room?")) { deleteRoom(room.id); toast.success("Room deleted"); } }} className="p-1.5 border border-border rounded-sm hover:bg-red-50 text-red-500 cursor-pointer"><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? "Edit Room" : "Add Room"} size="lg">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Input label="Room Name" name="name" required value={form.name} onChange={handleChange} />
            <Input label="Price per Night (₦)" name="price" type="number" required value={form.price} onChange={handleChange} />
          </div>
          <Textarea label="Description" name="description" value={form.description} onChange={handleChange} rows={3} />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <Input label="Capacity" name="capacity" type="number" min="1" value={form.capacity} onChange={handleChange} />
            <Select label="Bed Type" name="bedType" value={form.bedType} onChange={handleChange}>
              <option>Queen Bed</option><option>King Bed</option><option>2 Double Beds</option><option>King Bed + Sofa Bed</option>
            </Select>
            <Select label="Status" name="status" value={form.status} onChange={handleChange}>
              <option value="available">Available</option><option value="booked">Booked</option><option value="maintenance">Maintenance</option>
            </Select>
          </div>
          <Input label="Image URL" name="images" value={form.images[0]} onChange={(e) => setForm((f) => ({ ...f, images: [e.target.value] }))} placeholder="https://images.unsplash.com/..." />
          <div>
            <label className="block font-accent text-xs uppercase tracking-wide text-warm-gray mb-2">Amenities</label>
            <div className="flex flex-wrap gap-2">
              {amenityOptions.map((a) => (
                <label key={a} className={`px-2.5 py-1 text-xs rounded-sm border cursor-pointer transition-colors ${form.amenities.includes(a) ? "bg-emerald-deep text-white border-emerald-deep" : "border-border text-warm-gray hover:border-emerald-deep"}`}>
                  <input type="checkbox" className="hidden" checked={form.amenities.includes(a)} onChange={() => toggleAmenity(a)} />
                  {a}
                </label>
              ))}
            </div>
          </div>
          <label className="flex items-center gap-2 text-sm text-charcoal cursor-pointer">
            <input type="checkbox" name="featured" checked={form.featured} onChange={handleChange} className="rounded-sm" />
            Featured room (shown on homepage)
          </label>
          <div className="flex gap-2 pt-2">
            <Button type="submit" className="flex-1">{editing ? "Save Changes" : "Add Room"}</Button>
            <Button type="button" variant="ghost" onClick={() => setModalOpen(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
