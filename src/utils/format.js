import { format, parseISO, differenceInDays } from "date-fns";

/**
 * Format amount as Nigerian Naira — e.g. ₦15,000
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(amount)
    .replace("NGN", "₦");
}

/**
 * Format a date string (YYYY-MM-DD) into a readable format.
 * @param {string} dateStr - ISO date string or "YYYY-MM-DD"
 * @param {string} pattern - date-fns format pattern
 */
export function formatDate(dateStr, pattern = "MMM d, yyyy") {
  if (!dateStr) return "";
  try {
    const date = dateStr.includes("T") ? parseISO(dateStr) : parseISO(dateStr);
    return format(date, pattern);
  } catch {
    return dateStr;
  }
}

/**
 * Calculate number of nights between check-in and check-out.
 */
export function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 0;
  return differenceInDays(parseISO(checkOut), parseISO(checkIn));
}

/**
 * Generate a mock booking reference — e.g. "ES-K7G2-XR1"
 */
export function generateBookingRef() {
  const ts = Date.now().toString(36).toUpperCase().slice(-4);
  const rand = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `ES-${ts}-${rand}`;
}

/**
 * Return Tailwind classes for a status badge.
 */
export function getStatusColor(status) {
  const map = {
    confirmed: "bg-emerald-faint text-emerald-deep border border-emerald-deep/20",
    pending: "bg-amber-50 text-amber-700 border border-amber-300/40",
    "checked-in": "bg-blue-50 text-blue-700 border border-blue-300/40",
    cancelled: "bg-red-50 text-red-700 border border-red-300/40",
    new: "bg-emerald-faint text-emerald-deep border border-emerald-deep/20",
    contacted: "bg-blue-50 text-blue-700 border border-blue-300/40",
    booked: "bg-emerald-faint text-emerald-deep border border-emerald-deep/20",
    lost: "bg-red-50 text-red-700 border border-red-300/40",
    read: "bg-gray-100 text-warm-gray border border-gray-200",
    replied: "bg-emerald-faint text-emerald-deep border border-emerald-deep/20",
    paid: "bg-emerald-faint text-emerald-deep border border-emerald-deep/20",
    refunded: "bg-amber-50 text-amber-700 border border-amber-300/40",
    available: "bg-emerald-faint text-emerald-deep border border-emerald-deep/20",
    maintenance: "bg-amber-50 text-amber-700 border border-amber-300/40",
  };
  return map[status] || "bg-gray-100 text-warm-gray border border-gray-200";
}

/**
 * Truncate text to a max length, appending "..." if needed.
 */
export function truncate(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text || "";
  return text.substring(0, maxLength) + "…";
}

/**
 * Get today's date as YYYY-MM-DD string.
 */
export function today() {
  return new Date().toISOString().split("T")[0];
}
