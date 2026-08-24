import { useState } from "react";
import { Search } from "lucide-react";
import { useAdminStore } from "../../store/adminStore";
import DataTable from "../../components/admin/DataTable";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { formatCurrency, formatDate } from "../../utils/format";

export default function CustomersPage() {
  const customers = useAdminStore((s) => s.customers);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);

  const filtered = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { key: "name", label: "Name", render: (r) => <span className="font-medium">{r.name}</span> },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "totalStays", label: "Stays" },
    { key: "totalSpent", label: "Total Spent", render: (r) => formatCurrency(r.totalSpent) },
    { key: "lastStay", label: "Last Stay", render: (r) => formatDate(r.lastStay, "MMM d, yyyy") },
  ];

  return (
    <div>
      <h2 className="font-heading text-xl text-charcoal mb-4">Customers</h2>

      {/* Search */}
      <div className="relative mb-4 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-warm-gray" />
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-9 pr-3 py-2 text-sm border border-border rounded-sm focus:outline-2 focus:outline-emerald-deep"
        />
      </div>

      <div className="bg-white border border-border rounded-sm">
        <DataTable columns={columns} data={filtered} onRowClick={setSelected} />
      </div>

      {/* Customer Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Customer Profile" size="sm">
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="text-center pb-3 border-b border-border">
              <div className="w-14 h-14 rounded-full bg-emerald-deep text-white flex items-center justify-center text-lg font-heading mx-auto">
                {selected.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <p className="font-medium text-charcoal mt-2">{selected.name}</p>
              <p className="text-xs text-warm-gray">{selected.email}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-xs text-warm-gray">Phone</span><p>{selected.phone}</p></div>
              <div><span className="text-xs text-warm-gray">Total Stays</span><p>{selected.totalStays}</p></div>
              <div><span className="text-xs text-warm-gray">Total Spent</span><p className="font-bold text-emerald-deep">{formatCurrency(selected.totalSpent)}</p></div>
              <div><span className="text-xs text-warm-gray">Last Stay</span><p>{formatDate(selected.lastStay)}</p></div>
            </div>
            <a
              href={`https://wa.me/${selected.phone?.replace(/\s|\+/g, "")}?text=${encodeURIComponent(`Hello ${selected.name}, we hope you enjoyed your stay at Emerald Suites!`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm" className="w-full mt-2 !bg-green-600 hover:!bg-green-700">
                Send WhatsApp
              </Button>
            </a>
          </div>
        )}
      </Modal>
    </div>
  );
}
