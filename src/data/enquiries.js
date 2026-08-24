/**
 * Mock enquiry data — mix of event booking requests and contact form submissions.
 */

export const initialEnquiries = [
  {
    id: 1,
    type: "event",
    name: "Chief Babatunde Adesanya",
    phone: "+234 803 111 2222",
    email: "chief.adesanya@gmail.com",
    message:
      "I would like to book the Grand Emerald Hall for my daughter's wedding reception. We expect about 400 guests. Please confirm availability and catering options.",
    eventType: "Wedding Reception",
    eventDate: "2026-10-15",
    expectedGuests: 400,
    hallId: 1,
    status: "new",
    isRead: false,
    createdAt: "2026-08-20",
  },
  {
    id: 2,
    type: "event",
    name: "Dr. Oluwaseun Bakare",
    phone: "+234 705 333 4444",
    email: "dr.bakare@university.edu.ng",
    message:
      "We need the Boardroom Suite for a 2-day academic workshop. Will need projector and Wi-Fi. Can you arrange lunch for participants?",
    eventType: "Workshop",
    eventDate: "2026-09-10",
    expectedGuests: 35,
    hallId: 2,
    status: "contacted",
    isRead: true,
    createdAt: "2026-08-16",
  },
  {
    id: 3,
    type: "contact",
    name: "Fatima Ibrahim",
    phone: "+234 809 555 6666",
    email: "fatima.i@outlook.com",
    message:
      "Hello, I would like to know if you offer airport transfer services from Akure airport. Also, do you have interconnecting rooms for group bookings?",
    eventType: null,
    eventDate: null,
    expectedGuests: null,
    hallId: null,
    status: "new",
    isRead: false,
    createdAt: "2026-08-21",
  },
  {
    id: 4,
    type: "event",
    name: "Yusuf Abdullahi",
    phone: "+234 816 777 8888",
    email: "yusuf.a@company.ng",
    message:
      "Looking to host a corporate end-of-year party at the Garden Terrace. Would like to discuss decoration options and sound system setup.",
    eventType: "Corporate Party",
    eventDate: "2026-12-18",
    expectedGuests: 150,
    hallId: 3,
    status: "new",
    isRead: false,
    createdAt: "2026-08-22",
  },
];
