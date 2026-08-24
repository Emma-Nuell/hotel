# Hotel Website Demo - Client + Admin Frontend

## Project Overview
Build a frontend-only demo of a hotel website for **pitching to hotel owners in Ekiti, Nigeria**. The goal is to showcase a modern, fast, feature-rich platform that allows direct bookings, event hall enquiries, and a powerful admin dashboard to manage the hotel. The demo will be used during in-person visits to hotels, so it must be visually impressive, easy to navigate, and demonstrate clear value (e.g., saving OTA commissions, direct customer engagement).

**Target audience for the pitch:** Hotel owners/managers in Ekiti. They may be non-technical; the demo must be intuitive and convincing.

**Key selling points to highlight:**
- Direct booking without OTA commissions.
- Control over room pricing, availability, and customer data.
- Showcase of event halls and local attractions.
- Mobile-first, low-data usage, WhatsApp integration.
- Professional online presence to compete with bigger hotels.

---

## Tech Stack
- **React** (with Vite for fast dev)
- **Tailwind CSS** (utility-first, custom design system)
- **React Router** for navigation (client side + admin side)
- **Framer Motion** for UI animations (optional but recommended)
- **React Three Fiber + Drei** for a subtle 3D hero element or interactive room preview (optional, but a unique differentiator)
- **State Management:** React Context or Zustand (simple, no backend)
- **Mock Data:** JavaScript objects simulating rooms, bookings, enquiries, etc.
- **Icons:** Lucide React or React Icons
- **Fonts:** Google Fonts (see design direction)

---

## Design Direction

### Avoid Generic AI UI
- **No excessive padding, huge rounded corners, or standard card layout everywhere.**
- Avoid overuse of soft shadows and pastel colors.
- Break out of the typical "SaaS" look; aim for a boutique hotel website feel.

### Color Palette
- **Primary:** Deep emerald green (#0D5C46) – represents nature, calm, and Nigerian landscape.
- **Secondary:** Warm terracotta or burnt orange (#C4552B) – accents for CTAs, buttons.
- **Accent:** Gold / ochre (#D9A441) – for highlights, ratings, premium feel.
- **Neutrals:** Off-white (#F9F6F0), charcoal (#1E1E1E), warm gray (#6B6B6B).
- **Admin Side:** Keep same base but use more neutral white/gray with the emerald for active states, orange for alerts.

### Typography
- **Display/Headings:** "Playfair Display" or "Cormorant Garamond" – elegant, hotel-like.
- **Body:** "Inter" or "Nunito Sans" – clean, readable.
- **Accent (optional):** "Poppins" for small labels/buttons.

### Layout & Components
- **Hero:** Use a full-bleed image with a dark gradient overlay and a bold headline. Include a booking widget overlay (check-in, check-out, guests, search).
- **Rooms:** Use asymmetric grid layouts, large imagery, and minimal borders. Hover effects with subtle zoom.
- **Buttons:** Sharp corners or slightly rounded (4px), mix of solid and outline. Primary CTA in terracotta, secondary in emerald.
- **Cards:** Use clean lines, subtle borders, and small shadow on hover only.
- **Spacing:** Tight but not cramped. Avoid huge whitespace. Use visual interest (gradients, textures, image overlays).
- **Mobile:** Hamburger menu, sticky bottom "Book Now" bar, WhatsApp floating button.

### Unique Design Touches
- **Texture:** Subtle African-inspired pattern in section backgrounds (e.g., faint geometric lines) but not distracting.
- **3D Element:** Use React Three Fiber for a rotating 3D object in the hero (e.g., a stylized building or key) or a interactive room preview (like a 360 view placeholder). Keep it lightweight and optional.
- **Custom animations:** Fade-in on scroll, smooth transitions between pages, a loading spinner that looks like a hotel key or door.

---

## Pages / Views

### Client Side (Public Website)

#### 1. Home Page (`/`)
- **Hero Section:** Full-width image (stock photo of African hotel/landscape) with overlay. Headline: "Experience Comfort in the Heart of Ekiti". Subtext: "Direct booking, no hidden fees." CTA buttons: "Book Now" (scroll to booking widget) and "Explore Rooms".
- **Booking Widget:** A prominent form with check-in date, check-out date, guests, and "Check Availability" button. On submit, navigate to rooms listing with pre-filled query (or simulate loading). Include a toggle for "Pay on Arrival" vs "Pay Online".
- **Welcome / About Snippet:** Short paragraph with hotel's unique selling points (24/7 power, free WiFi, secure parking, event hall). Include a few trust badges or icons.
- **Featured Rooms:** Show 3-4 room cards with image, name, price, and "View Details". Use asymmetric layout.
- **Event Halls Banner:** Large image or split section highlighting the hotel's event spaces. CTA to event page.
- **Facilities & Amenities:** Icons/grid of amenities (generator, CCTV, restaurant, laundry, etc.).
- **Testimonials:** Horizontal carousel or simple grid with 2-3 quotes and star ratings.
- **Location & Map:** Embed Google Map (static iframe) and list distances to landmarks.
- **Footer:** Contact info, social links, quick links, newsletter signup (demo only).

#### 2. Rooms Listing (`/rooms`)
- **Filter Bar:** By room type (Standard, Deluxe, Suite, etc.), price range, and capacity.
- **Room Cards Grid:** Each card shows image, name, max guests, bed type, amenities icons, price per night, and "Book Now" button. Hover effect reveals more details.
- **Room Details Modal or Page (`/rooms/:id`):** Full-screen image gallery, detailed description, amenities list, price breakdown, availability calendar (static), booking form.

#### 3. Event Halls (`/events`)
- **Header:** "Host Your Events With Us" with background image of event hall.
- **Hall Cards:** For each hall (e.g., Main Hall, Conference Room, Outdoor Garden), show capacity, seating styles (theatre, banquet), photos, and "Enquire Now" button.
- **Enquiry Form:** Modal or separate page with fields (name, phone, event type, date, expected guests, message). On submit, show success message (no backend). Include WhatsApp button to chat directly.
- **Pricing/Packages:** Optional table or cards for different event packages.

#### 4. Contact & About (`/contact`)
- **Contact Form:** Name, email, phone, message.
- **Map:** Embedded Google Map.
- **Address, Phone, Email.**
- **Social Links.**
- **About Us:** Brief history, mission, team (optional).

#### 5. Booking Success Page (`/booking-success`)
- **Confirmation Screen:** Shows booking reference number, summary of stay, and option to "Pay Online" or "Pay on Arrival". Include WhatsApp button to confirm.

#### 6. WhatsApp Floating Button
- Fixed bottom-right button that opens `https://wa.me/<hotel-number>` with pre-filled message like "Hello, I'd like to book a room."

#### 7. 404 Page
- Simple, on-brand.

---

## Admin Side

### Authentication (Demo Only)
- Simple login form (any credentials accepted) or a "View Demo Dashboard" button that navigates to `/admin`. The admin side should be accessible from a link in footer or a hidden route.

### Admin Dashboard Layout
- Sidebar (collapsible) with navigation: Dashboard, Bookings, Rooms, Events, Enquiries, Customers, Analytics, Settings.
- Top bar with search, notifications, and user profile (static).

### Dashboard (`/admin`)
- **Stats Cards:** Total bookings (month), revenue (calculated from mock bookings), occupancy rate, pending enquiries.
- **Recent Bookings Table:** Show last 5 bookings with guest name, room, dates, status.
- **Upcoming Events List:** Show event enquiries and their dates.
- **Mini Chart:** Occupancy trend (using simple CSS bars or a lightweight chart library like Recharts).
- **Quick Actions:** Add Room, View All Bookings, etc.

### Bookings Management (`/admin/bookings`)
- **Table View:** List all bookings with columns: Guest, Contact, Room Type, Check-in, Check-out, Total Price, Status (Pending, Confirmed, Checked-in, Cancelled).
- **Filters:** By status, date range, room type.
- **Actions:** Change status, view details (modal), delete (demo only).
- **Detail Modal:** Show all booking info, payment status, special requests.

### Rooms Management (`/admin/rooms`)
- **Grid/List of Rooms:** Show image thumbnail, name, price, availability.
- **Add/Edit Room Form:** Fields for name, description, price, capacity, bed type, amenities (checkboxes), image URL, availability toggle.
- **Room Status:** Toggle between "Available", "Booked", "Maintenance".

### Events Management (`/admin/events`)
- **List of Event Halls:** Similar to rooms but with capacity, price, etc.
- **Event Enquiries:** Separate table for event booking requests with status (New, Contacted, Booked, Lost).
- **Add/Edit Hall:** Form for hall details.

### Enquiries & Messages (`/admin/enquiries`)
- **Inbox:** List of contact form submissions and event enquiries.
- **Mark as Read/Unread.**
- **Reply via WhatsApp/Email (simulated).**

### Customers (`/admin/customers`)
- **Table of Guests:** Name, contact, number of stays, total spent, last stay.
- **Search and filter.**
- **View Customer Profile (modal).**

### Analytics (`/admin/analytics`)
- **Charts:** Revenue over time (mock), booking sources (direct vs OTA), popular room types.
- **Most Booked Rooms.**
- **Export Buttons (non-functional).**

### Settings (`/admin/settings`)
- **Hotel Info:** Name, address, phone, email, logo.
- **Payment Settings:** Toggle Paystack/Flutterwave, Pay on Arrival.
- **Notification Settings:** Email/SMS/WhatsApp toggles.
- **User Management:** Add staff (demo).

### Admin State Management
- Use React Context or Zustand to manage mock data (bookings, rooms, enquiries). Include functions to add/edit/delete rooms, update booking status, etc. All changes are client-side only.

---

## 3D / Interactive Element (React Three Fiber)

### Option 1: Hero 3D Object
- Place a subtle, rotating 3D object (e.g., a stylized hotel building or a key) in the hero background or beside the headline. Use `Float` from Drei for gentle motion.
- Keep it performant: simple geometry, low poly, and muted colors.

### Option 2: Room Preview
- On room detail page, include a 3D model placeholder (e.g., a bed or room layout) that users can rotate with mouse. This can be a simple box with textures or a basic room shape.

**Note:** Ensure 3D element does not slow down the demo; it should be optional and gracefully fallback if WebGL not available.

---

## Sample Data (Mock)

### Rooms
1. **Standard Room** – ₦15,000/night, 2 guests, Queen bed, AC, TV, WiFi.
2. **Deluxe Room** – ₦25,000/night, 2 guests, King bed, AC, TV, WiFi, mini fridge.
3. **Executive Suite** – ₦45,000/night, 4 guests, King bed + sofa, living area, bathtub, premium amenities.
4. **Family Room** – ₦35,000/night, 4 guests, two double beds, extra space, kids friendly.

### Event Halls
1. **Main Hall** – Capacity 500, theatre/banquet setup, price from ₦200,000.
2. **Conference Room** – Capacity 50, boardroom style, price from ₦50,000.
3. **Outdoor Garden** – Capacity 200, open air, price from ₦150,000.

### Bookings (Admin)
- 5-6 sample bookings with various statuses and dates.

### Customers
- 5-6 sample customers with names, phone, email.

### Enquiries
- 3-4 sample enquiries for events and contact form.

---

## File Structure Suggestion
src/
├── components/
│ ├── ui/ # Reusable UI components (Button, Card, Input, etc.)
│ ├── layout/ # Header, Footer, Sidebar, Topbar
│ ├── booking/ # BookingWidget, DatePicker, RoomCard
│ ├── admin/ # Admin-specific components (StatsCard, Table, Form)
│ └── 3d/ # Three.js components
├── pages/
│ ├── public/ # Home, Rooms, RoomDetail, Events, Contact, BookingSuccess
│ └── admin/ # Dashboard, Bookings, Rooms, Events, Enquiries, Customers, Analytics, Settings
├── context/ # Data context (rooms, bookings, etc.)
├── data/ # Mock data files
├── utils/ # Helpers (format currency, date)
├── App.jsx
├── main.jsx
└── index.css # Tailwind directives and custom styles



---

## Instructions for the Agent

1. **Set up the project** with Vite, React, Tailwind, React Router, Framer Motion, and React Three Fiber + Drei.
2. **Implement the design system** as described: color palette, typography, custom button styles, spacing.
3. **Build the public pages** first: Home, Rooms listing, Room detail, Events, Contact, Booking success.
4. **Implement the booking flow**:
   - Home booking widget updates context with dates and guests.
   - Rooms listing can be filtered.
   - Selecting a room opens detail with booking form (date, guests, name, phone).
   - Submitting shows success page with booking summary (mock reference number).
5. **Build the admin side**:
   - Create mock data context with functions to manipulate data.
   - Build sidebar layout and all admin pages as described.
   - Ensure all tables, forms, and modals work client-side.
6. **Add the WhatsApp floating button** on public pages.
7. **Ensure responsiveness**:
   - Mobile: sticky bottom booking bar, collapsible menu.
   - Desktop: full navigation.
8. **Add subtle animations** using Framer Motion (page transitions, fade-in on scroll, hover effects).
9. **Integrate the 3D element** in the hero (simple, performant) using React Three Fiber.
10. **Do not add any backend**; all data is mock and state persists only during session.
11. **Test the demo** thoroughly: all routes work, buttons trigger correct actions, no console errors.

---

## Acceptance Criteria

- The demo is visually polished and does not look like a generic AI-generated UI.
- Navigation between pages is smooth.
- Booking flow works end-to-end (home widget -> rooms -> detail -> success).
- Admin dashboard is feature-rich and interactive: can add/edit rooms, change booking status, view analytics, etc.
- Mobile responsiveness is good.
- The 3D element is present and not detrimental to performance.
- Code is clean and well-commented for future modifications.
- All links and buttons work; no broken images (use placeholder images from Unsplash or similar).
- The demo can be served as a static site (npm run build) for easy deployment to Netlify/Vercel for presentation.