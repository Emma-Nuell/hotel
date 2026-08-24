import { useState } from "react";
import toast from "react-hot-toast";
import { useAdminStore } from "../../store/adminStore";
import Badge from "../../components/ui/Badge";
import Modal from "../../components/ui/Modal";
import Button from "../../components/ui/Button";
import { formatDate, truncate } from "../../utils/format";

const tabs = ["All", "Unread", "Events", "Contact"];

export default function EnquiriesPage() {
  const { enquiries, markEnquiryRead, updateEnquiryStatus } = useAdminStore();
  const [activeTab, setActiveTab] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = enquiries.filter((e) => {
    if (activeTab === "Unread") return !e.isRead;
    if (activeTab === "Events") return e.type === "event";
    if (activeTab === "Contact") return e.type === "contact";
    return true;
  });

  const openEnquiry = (e) => {
    setSelected(e);
    if (!e.isRead) markEnquiryRead(e.id);
  };

  return (
    <div>
      <h2 className="font-heading text-xl text-charcoal mb-4">Enquiries</h2>

      {/* Tabs */}
      <div className="flex gap-1 mb-4">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-3 py-1 text-xs rounded-sm font-accent cursor-pointer transition-colors ${
              activeTab === t ? "bg-emerald-deep text-white" : "bg-white border border-border text-warm-gray hover:border-emerald-deep"
            }`}
          >
            {t}
            {t === "Unread" && (
              <span className="ml-1 px-1.5 py-0.5 bg-terracotta text-white rounded-full text-[10px]">
                {enquiries.filter((e) => !e.isRead).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Inbox list */}
      <div className="bg-white border border-border rounded-sm divide-y divide-border/50">
        {filtered.length === 0 ? (
          <p className="text-center py-8 text-warm-gray text-sm">No enquiries found.</p>
        ) : (
          filtered.map((e) => (
            <button
              key={e.id}
              onClick={() => openEnquiry(e)}
              className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors cursor-pointer ${
                !e.isRead ? "bg-emerald-faint/30" : ""
              }`}
            >
              {/* Unread dot */}
              <span className={`w-2 h-2 rounded-full shrink-0 ${!e.isRead ? "bg-emerald-deep" : "bg-transparent"}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${!e.isRead ? "font-medium text-charcoal" : "text-charcoal"}`}>
                    {e.name}
                  </span>
                  <Badge status={e.type === "event" ? "confirmed" : "read"}>
                    {e.type}
                  </Badge>
                </div>
                <p className="text-xs text-warm-gray mt-0.5 truncate">{truncate(e.message, 80)}</p>
              </div>
              <span className="text-xs text-warm-gray shrink-0">{formatDate(e.createdAt, "MMM d")}</span>
            </button>
          ))
        )}
      </div>

      {/* Detail Modal */}
      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Enquiry Details" size="md">
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-3">
              <div><span className="text-xs text-warm-gray">Name</span><p className="font-medium">{selected.name}</p></div>
              <div><span className="text-xs text-warm-gray">Type</span><Badge status={selected.type === "event" ? "confirmed" : "read"}>{selected.type}</Badge></div>
              <div><span className="text-xs text-warm-gray">Phone</span><p>{selected.phone}</p></div>
              <div><span className="text-xs text-warm-gray">Email</span><p>{selected.email}</p></div>
              {selected.eventType && <div><span className="text-xs text-warm-gray">Event Type</span><p>{selected.eventType}</p></div>}
              {selected.eventDate && <div><span className="text-xs text-warm-gray">Date</span><p>{formatDate(selected.eventDate)}</p></div>}
              {selected.expectedGuests && <div><span className="text-xs text-warm-gray">Guests</span><p>{selected.expectedGuests}</p></div>}
              <div><span className="text-xs text-warm-gray">Status</span><Badge status={selected.status} /></div>
            </div>
            <div className="pt-2 border-t border-border">
              <span className="text-xs text-warm-gray">Message</span>
              <p className="mt-1 leading-relaxed">{selected.message}</p>
            </div>
            <div className="flex gap-2 pt-2">
              <a
                href={`https://wa.me/${selected.phone?.replace(/\s|\+/g, "")}?text=${encodeURIComponent(`Hello ${selected.name}, regarding your enquiry at Emerald Suites...`)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="sm" className="!bg-green-600 hover:!bg-green-700">Reply via WhatsApp</Button>
              </a>
              <Button size="sm" variant="outline" onClick={() => { toast.success("Email reply sent (demo)"); }}>
                Reply via Email
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
