/**
 * Amenity definitions with Lucide React icon names and display labels.
 * Used across room cards, event hall cards, and the homepage facilities section.
 */

export const amenityMap = {
  // Room amenities
  wifi: { label: "Free WiFi", icon: "Wifi" },
  ac: { label: "Air Conditioning", icon: "Snowflake" },
  tv: { label: "Flat-screen TV", icon: "Tv" },
  bathroom: { label: "Private Bathroom", icon: "ShowerHead" },
  towels: { label: "Fresh Towels", icon: "Shirt" },
  desk: { label: "Work Desk", icon: "Monitor" },
  "mini-fridge": { label: "Mini Fridge", icon: "Refrigerator" },
  wardrobe: { label: "Wardrobe", icon: "DoorOpen" },
  bathtub: { label: "Bathtub", icon: "Bath" },
  "living-area": { label: "Living Area", icon: "Armchair" },
  "room-service": { label: "Room Service", icon: "Bell" },
  safe: { label: "In-room Safe", icon: "Lock" },
  "extra-bed": { label: "Extra Bed Available", icon: "BedDouble" },

  // Event hall amenities
  projector: { label: "Projector", icon: "Projector" },
  "sound-system": { label: "Sound System", icon: "Speaker" },
  whiteboard: { label: "Whiteboard", icon: "PenLine" },
  stage: { label: "Stage", icon: "Presentation" },
  parking: { label: "Parking", icon: "Car" },
  "catering-available": { label: "Catering Available", icon: "UtensilsCrossed" },
  "coffee-service": { label: "Coffee Service", icon: "Coffee" },
  "outdoor-lighting": { label: "Outdoor Lighting", icon: "Lightbulb" },
  "tent-available": { label: "Tent Available", icon: "Warehouse" },
  "power-supply": { label: "Power Supply", icon: "Zap" },
};

/** Hotel-wide facilities shown on the homepage */
export const hotelFacilities = [
  { label: "24/7 Power Supply", icon: "Zap", description: "Uninterrupted power with industrial generator backup" },
  { label: "Free High-Speed WiFi", icon: "Wifi", description: "Stay connected throughout the hotel" },
  { label: "Secure Parking", icon: "ShieldCheck", description: "24-hour monitored parking with CCTV" },
  { label: "On-site Restaurant", icon: "UtensilsCrossed", description: "Nigerian and continental cuisine served daily" },
  { label: "CCTV Security", icon: "Camera", description: "Round-the-clock surveillance for your safety" },
  { label: "Laundry Service", icon: "Shirt", description: "Same-day laundry and dry cleaning" },
  { label: "Event Halls", icon: "CalendarDays", description: "Versatile spaces for any occasion" },
  { label: "Room Service", icon: "Bell", description: "Delivered to your room on request" },
];

/** Testimonials for the homepage */
export const testimonials = [
  {
    id: 1,
    name: "Mrs. Aderonke Fadipe",
    role: "Business Traveler",
    text: "Emerald Suites exceeded my expectations. The rooms are spotless, the staff is incredibly welcoming, and the WiFi actually works! It's my go-to hotel whenever I'm in Ekiti.",
    rating: 5,
  },
  {
    id: 2,
    name: "Pastor Olumide Adekunle",
    role: "Event Host",
    text: "We hosted our church conference at the Grand Emerald Hall and it was a wonderful experience. The sound system was excellent and the catering team went above and beyond.",
    rating: 5,
  },
  {
    id: 3,
    name: "Dr. Chioma Nwankwo",
    role: "Family Guest",
    text: "Brought my family for a weekend getaway. The Family Room was spacious and the children loved the environment. Great value for money compared to other hotels in the area.",
    rating: 4,
  },
];
