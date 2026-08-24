/**
 * Mock room data for the Emerald Suites demo.
 * Images sourced from Unsplash (free to use).
 */

export const initialRooms = [
  {
    id: 1,
    name: "Standard Room",
    slug: "standard-room",
    type: "standard",
    description:
      "A comfortable and well-appointed room perfect for solo travelers or couples. Enjoy air conditioning, a flat-screen TV, and complimentary WiFi in a clean, modern setting with everything you need for a restful stay.",
    shortDescription: "Comfortable essentials for a great night's rest.",
    price: 15000,
    capacity: 2,
    bedType: "Queen Bed",
    amenities: ["wifi", "ac", "tv", "bathroom", "towels", "desk"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
    ],
    featured: true,
    status: "available",
  },
  {
    id: 2,
    name: "Deluxe Room",
    slug: "deluxe-room",
    type: "deluxe",
    description:
      "Step up to premium comfort with our Deluxe Room. Featuring a king-size bed, mini fridge, and enhanced amenities, this room offers extra space and sophistication for discerning guests who appreciate the finer details.",
    shortDescription: "Premium comfort with king bed and mini fridge.",
    price: 25000,
    capacity: 2,
    bedType: "King Bed",
    amenities: ["wifi", "ac", "tv", "bathroom", "towels", "desk", "mini-fridge", "wardrobe"],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    ],
    featured: true,
    status: "available",
  },
  {
    id: 3,
    name: "Executive Suite",
    slug: "executive-suite",
    type: "suite",
    description:
      "Our flagship Executive Suite offers an expansive living area, king-size bed, bathtub, and premium amenities. Ideal for guests who demand the very best — whether for business stays or a special occasion.",
    shortDescription: "Expansive luxury with living area and bathtub.",
    price: 45000,
    capacity: 4,
    bedType: "King Bed + Sofa Bed",
    amenities: [
      "wifi", "ac", "tv", "bathroom", "towels", "desk",
      "mini-fridge", "wardrobe", "bathtub", "living-area", "room-service", "safe",
    ],
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800&q=80",
    ],
    featured: true,
    status: "available",
  },
  {
    id: 4,
    name: "Family Room",
    slug: "family-room",
    type: "family",
    description:
      "Designed with families in mind, this spacious room features two double beds with extra floor space for children to play. Enjoy all the standard amenities plus kid-friendly touches for a worry-free family getaway.",
    shortDescription: "Spacious room with two beds, perfect for families.",
    price: 35000,
    capacity: 4,
    bedType: "2 Double Beds",
    amenities: ["wifi", "ac", "tv", "bathroom", "towels", "desk", "wardrobe", "extra-bed"],
    images: [
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80",
    ],
    featured: false,
    status: "available",
  },
];
