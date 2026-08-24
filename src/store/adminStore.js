import { create } from "zustand";
import { initialRooms } from "../data/rooms";
import { initialBookings } from "../data/bookings";
import { initialCustomers } from "../data/customers";
import { initialEnquiries } from "../data/enquiries";
import { initialEventHalls } from "../data/eventHalls";

/**
 * Admin dashboard state — all mock data with full CRUD.
 * Changes persist only for the current browser session.
 */
export const useAdminStore = create((set, get) => ({
  // ===================== Data =====================
  rooms: initialRooms,
  bookings: initialBookings,
  customers: initialCustomers,
  enquiries: initialEnquiries,
  eventHalls: initialEventHalls,

  // ===================== Room CRUD =====================
  addRoom: (room) =>
    set((s) => ({
      rooms: [...s.rooms, { ...room, id: Date.now(), status: room.status || "available" }],
    })),

  updateRoom: (id, data) =>
    set((s) => ({
      rooms: s.rooms.map((r) => (r.id === id ? { ...r, ...data } : r)),
    })),

  deleteRoom: (id) =>
    set((s) => ({ rooms: s.rooms.filter((r) => r.id !== id) })),

  // ===================== Booking Management =====================
  addBooking: (booking) =>
    set((s) => ({
      bookings: [{ ...booking, id: Date.now() }, ...s.bookings],
    })),

  updateBookingStatus: (id, status) =>
    set((s) => ({
      bookings: s.bookings.map((b) => (b.id === id ? { ...b, status } : b)),
    })),

  deleteBooking: (id) =>
    set((s) => ({ bookings: s.bookings.filter((b) => b.id !== id) })),

  // ===================== Enquiry Management =====================
  addEnquiry: (enquiry) =>
    set((s) => ({
      enquiries: [
        { ...enquiry, id: Date.now(), isRead: false, createdAt: new Date().toISOString().split("T")[0] },
        ...s.enquiries,
      ],
    })),

  markEnquiryRead: (id) =>
    set((s) => ({
      enquiries: s.enquiries.map((e) => (e.id === id ? { ...e, isRead: true } : e)),
    })),

  updateEnquiryStatus: (id, status) =>
    set((s) => ({
      enquiries: s.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    })),

  // ===================== Event Halls =====================
  addEventHall: (hall) =>
    set((s) => ({
      eventHalls: [...s.eventHalls, { ...hall, id: Date.now() }],
    })),

  updateEventHall: (id, data) =>
    set((s) => ({
      eventHalls: s.eventHalls.map((h) => (h.id === id ? { ...h, ...data } : h)),
    })),

  deleteEventHall: (id) =>
    set((s) => ({ eventHalls: s.eventHalls.filter((h) => h.id !== id) })),

  // ===================== Computed Stats =====================
  getStats: () => {
    const { bookings, enquiries, rooms } = get();
    const now = new Date();
    const thisMonth = bookings.filter((b) => {
      const d = new Date(b.createdAt);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    });

    const activeBookings = bookings.filter(
      (b) => b.status === "confirmed" || b.status === "checked-in"
    );

    return {
      totalBookings: thisMonth.length,
      revenue: thisMonth.reduce(
        (sum, b) => sum + (b.status !== "cancelled" ? b.totalPrice : 0),
        0
      ),
      occupancyRate: Math.round((activeBookings.length / Math.max(rooms.length, 1)) * 100),
      pendingEnquiries: enquiries.filter((e) => !e.isRead).length,
    };
  },

  /** Monthly revenue data for the analytics chart (mock) */
  getMonthlyRevenue: () => [
    { month: "Jan", revenue: 420000 },
    { month: "Feb", revenue: 380000 },
    { month: "Mar", revenue: 510000 },
    { month: "Apr", revenue: 460000 },
    { month: "May", revenue: 550000 },
    { month: "Jun", revenue: 490000 },
    { month: "Jul", revenue: 620000 },
    { month: "Aug", revenue: 580000 },
  ],

  /** Booking source breakdown for analytics (mock) */
  getBookingSources: () => [
    { name: "Direct Website", value: 45 },
    { name: "WhatsApp", value: 30 },
    { name: "Walk-in", value: 15 },
    { name: "Phone Call", value: 10 },
  ],

  /** Room type popularity for analytics (mock) */
  getRoomPopularity: () => [
    { type: "Standard", bookings: 38 },
    { type: "Deluxe", bookings: 27 },
    { type: "Executive Suite", bookings: 15 },
    { type: "Family", bookings: 20 },
  ],
}));
