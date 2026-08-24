import { create } from "zustand";
import { generateBookingRef } from "../utils/format";

/**
 * Public-facing booking flow state.
 * Tracks the user's search criteria, selected room, and completed booking.
 */
export const useBookingStore = create((set, get) => ({
  // Search / filter state
  checkIn: "",
  checkOut: "",
  guests: 1,

  // Currently selected room for booking
  selectedRoom: null,

  // Completed booking (shown on success page)
  bookingDetails: null,

  // --- Actions ---

  setDates: (checkIn, checkOut) => set({ checkIn, checkOut }),
  setGuests: (guests) => set({ guests: Number(guests) || 1 }),
  setSelectedRoom: (room) => set({ selectedRoom: room }),

  /**
   * Submit a booking with guest info.
   * Calculates total price from room rate × nights and generates a reference.
   */
  submitBooking: (guestInfo) => {
    const { selectedRoom, checkIn, checkOut, guests } = get();
    if (!selectedRoom || !checkIn || !checkOut) return null;

    const nights = Math.max(
      1,
      Math.ceil(
        (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24)
      )
    );

    const booking = {
      ...guestInfo,
      roomId: selectedRoom.id,
      roomName: selectedRoom.name,
      roomPrice: selectedRoom.price,
      checkIn,
      checkOut,
      guests,
      nights,
      totalPrice: selectedRoom.price * nights,
      status: "pending",
      paymentStatus: "pending",
      bookingRef: generateBookingRef(),
      createdAt: new Date().toISOString().split("T")[0],
    };

    set({ bookingDetails: booking });
    return booking;
  },

  /** Reset the entire booking flow (e.g. after navigating away from success page). */
  resetBooking: () =>
    set({
      checkIn: "",
      checkOut: "",
      guests: 1,
      selectedRoom: null,
      bookingDetails: null,
    }),
}));
