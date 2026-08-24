/**
 * Mock event hall data for Emerald Suites.
 */

export const initialEventHalls = [
  {
    id: 1,
    name: "Grand Emerald Hall",
    slug: "grand-emerald-hall",
    description:
      "Our premier event space accommodates up to 500 guests in theatre-style seating or 300 for a banquet. Complete with professional sound and lighting systems, this hall is perfect for weddings, conferences, and large celebrations.",
    capacity: 500,
    seatingStyles: ["Theatre", "Banquet", "Classroom"],
    priceFrom: 200000,
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&q=80",
    ],
    amenities: ["projector", "sound-system", "ac", "stage", "parking", "catering-available"],
  },
  {
    id: 2,
    name: "Boardroom Suite",
    slug: "boardroom-suite",
    description:
      "An intimate, professionally equipped conference room ideal for business meetings, workshops, and small corporate events. Seats up to 50 guests with boardroom or classroom configurations.",
    capacity: 50,
    seatingStyles: ["Boardroom", "Classroom", "U-Shape"],
    priceFrom: 50000,
    images: [
      "https://images.unsplash.com/photo-1431540015159-0f4071e1fc2f?w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    ],
    amenities: ["projector", "whiteboard", "ac", "wifi", "coffee-service"],
  },
  {
    id: 3,
    name: "Garden Terrace",
    slug: "garden-terrace",
    description:
      "A beautiful open-air venue surrounded by lush greenery, perfect for outdoor ceremonies, cocktail receptions, and garden parties. Accommodates up to 200 guests with flexible layout options.",
    capacity: 200,
    seatingStyles: ["Theatre", "Cocktail", "Banquet"],
    priceFrom: 150000,
    images: [
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800&q=80",
      "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=800&q=80",
    ],
    amenities: ["outdoor-lighting", "tent-available", "parking", "catering-available", "power-supply"],
  },
];
