/**
 * The tourism business types shown in "Which one are you?".
 *
 * Each type is written once, in plain global English (UK, US, Australia).
 * `lk` holds only the fields that read differently for Sri Lanka, so the
 * Sri Lanka page (/for/hospitality/sri-lanka) keeps its local wording without
 * a second copy of the list. Which types a market shows, and in what order,
 * is set in `./markets`.
 *
 * Type ids are shared by every market, so `?type=safari#types` links work on
 * each page.
 */
import {
  BedDouble,
  Binoculars,
  CarFront,
  Compass,
  Flower2,
  Hotel,
  House,
  Mountain,
  Plane,
  Ship,
  Tent,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import type { Localized } from "@/config/markets";

export interface TourismType {
  id: string;
  label: string;
  icon: LucideIcon;
  /** Card photo (Unsplash, Unsplash License), 640×400. */
  image: string;
  /** Small line under the label, e.g. examples or places. */
  examples: string;
  /** What this business wants most, in one line. */
  goal: string;
  /** What a guest must see before they trust you and book. */
  guestsNeed: string[];
  /** What we build for this type. */
  weBuild: string[];
  /** The numbers we report on. */
  measure: string[];
}

export const TOURISM_TYPE_DEFS: Record<string, Localized<TourismType>> = {
  hotels: {
    id: "hotels",
    image: "/assets/Images/hospitality/types/hotels.jpg",
    icon: Hotel,
    label: "Independent & boutique hotels",
    examples: "Boutique hotels, country inns, small resorts",
    goal: "Fill more rooms directly and pay less commission on each one.",
    guestsNeed: [
      "Each room type with real photos, size and what's included",
      "Live availability and a best rate for booking direct",
      "Location, facilities and recent guest reviews in one place",
    ],
    weBuild: [
      "A direct booking engine, or a clean link to the booking engine and channel manager you already use",
      "Room, offer and package pages that sell the stay",
      "Prices in the guest's own currency",
      "Google Hotel listing and Business Profile set up properly",
    ],
    measure: ["Direct booking share", "Cost per booking"],
    lk: {
      label: "Hotels & resorts",
      examples: "City hotels, beach resorts, boutique hotels",
      guestsNeed: [
        "Each room type with real photos, size and what's included",
        "Live availability and a rate they can trust",
        "Location, facilities and recent guest reviews in one place",
      ],
      weBuild: [
        "A direct booking engine, or a clean link to the one you already use",
        "Room, offer and package pages that sell the stay",
        "Prices in the guest's own currency",
        "Google Hotel listing and Business Profile set up properly",
      ],
    },
  },
  "guest-houses": {
    id: "guest-houses",
    image: "/assets/Images/hospitality/types/guest-houses.jpg",
    icon: BedDouble,
    label: "B&Bs & guest houses",
    examples: "Bed & breakfasts, guest houses, inns, hostels",
    goal: "Get found on Google Maps and take bookings without the back-and-forth.",
    guestsNeed: [
      "Clean, honest photos of the rooms and the breakfast",
      "How to get there, parking and what is nearby",
      "A quick way to check dates and book",
    ],
    weBuild: [
      "A simple, affordable website that works well on phones",
      "Google Business Profile so you show up on Maps",
      "An availability calendar with direct booking or a quick enquiry",
      "A review routine that grows your Google rating",
    ],
    measure: ["Google profile views", "Direct bookings"],
    lk: {
      label: "Guest houses & homestays",
      examples: "Family-run guest houses, homestays, hostels",
      goal: "Get found on Google Maps and take bookings without the paperwork.",
      guestsNeed: [
        "Clean, honest photos of the rooms",
        "How to get there and what is nearby",
        "A quick way to ask about dates",
      ],
      weBuild: [
        "A simple, affordable website that works well on phones",
        "Google Business Profile so you show up on Maps",
        "A WhatsApp booking button with your dates and rates",
        "A review routine that grows your Google rating",
      ],
      measure: ["Google profile views", "WhatsApp enquiries"],
    },
  },
  villas: {
    id: "villas",
    image: "/assets/Images/hospitality/types/villas.jpg",
    icon: House,
    label: "Holiday lets & vacation rentals",
    examples: "Cottages, cabins, apartments, villas",
    goal: "Win repeat guests directly instead of paying Airbnb and Vrbo fees on every stay.",
    guestsNeed: [
      "A feel for the place: light, views, space and privacy",
      "Exactly what's included: beds, parking, pets, hot tub, check-in",
      "Proof that others loved staying there",
    ],
    weBuild: [
      "An image-led website with a full gallery and video",
      "An availability calendar synced with Airbnb and Vrbo, with secure payment",
      "Your Airbnb, Vrbo and Google reviews shown on your own site",
      "Ads and emails that bring past guests back to book direct",
    ],
    measure: ["Direct bookings", "Platform fees saved"],
    lk: {
      label: "Villas & boutique stays",
      examples: "Private villas, bungalows, holiday homes",
      goal: "Look as special online as the place is in person, and book the whole villa direct.",
      guestsNeed: [
        "A feel for the place: light, views, space and privacy",
        "Exactly what's included: staff, meals, pool, transfers",
        "Proof that others loved staying there",
      ],
      weBuild: [
        "An image-led website with a full gallery and video",
        "An availability calendar with a booking or enquiry form",
        "Your Airbnb and Booking.com reviews shown on your own site",
        "Ads aimed at couples, families and groups who book villas",
      ],
      measure: ["Direct enquiries", "Nights booked direct"],
    },
  },
  "tour-operators": {
    id: "tour-operators",
    image: "/assets/Images/hospitality/types/tour-operators.jpg",
    icon: Compass,
    label: "Tour operators",
    examples: "Guided tours, multi-day trips, custom itineraries",
    goal: "Win the trust of travellers who plan months ahead and have never met you.",
    guestsNeed: [
      "Day-by-day itineraries with a clear price guide",
      "Licences, insurance and accreditation, plus real guides and vehicles",
      "Reviews from travellers like them",
    ],
    weBuild: [
      "Tour package pages that rank for what travellers search",
      "A custom-tour request form that collects dates, group size and budget",
      "Quote and itinerary templates that cut hours to minutes",
      "Multilingual pages for your main source markets",
    ],
    measure: ["Tour enquiries", "Enquiry-to-booking rate"],
    lk: {
      label: "Tour operators & DMCs",
      examples: "Round tours, custom itineraries, inbound DMCs",
      guestsNeed: [
        "Day-by-day itineraries with a clear price guide",
        "SLTDA registration, real guides, real vehicles",
        "Reviews from travellers from their own country",
      ],
    },
  },
  "travel-agencies": {
    id: "travel-agencies",
    image: "/assets/Images/hospitality/types/travel-agencies.jpg",
    icon: Plane,
    label: "Travel agencies",
    examples: "Holiday packages, group travel, specialist trips",
    goal: "Turn package browsing into qualified enquiries your team can close.",
    guestsNeed: [
      "Packages they can filter by destination, budget and dates",
      "What's included, without calling to ask",
      "A real person to talk to before they pay",
    ],
    weBuild: [
      "A package catalogue that your team can update easily",
      "Enquiry forms for holidays, groups and tailor-made trips",
      "Seasonal campaigns on Meta and Google",
      "A lead inbox so no enquiry is forgotten",
    ],
    measure: ["Qualified enquiries", "Cost per lead"],
    lk: {
      examples: "Outbound holidays, ticketing, visa services",
      guestsNeed: [
        "Packages they can filter by country, budget and dates",
        "What's included, without calling to ask",
        "A real person to talk to before they pay",
      ],
      weBuild: [
        "A package catalogue that your team can update easily",
        "Enquiry forms for flights, visas and holidays",
        "Seasonal campaigns on Meta and Google",
        "A lead inbox so no enquiry is forgotten",
      ],
    },
  },
  safari: {
    id: "safari",
    image: "/assets/Images/hospitality/types/safari.jpg",
    icon: Binoculars,
    label: "Wildlife & nature tours",
    examples: "Wildlife safaris, birding, national park tours",
    goal: "Be the tour travellers book before they arrive, not the one they find at the gate.",
    guestsNeed: [
      "Which park, which season and what they might see",
      "Meeting points, timings and what to bring",
      "Reviews and photos from recent trips",
    ],
    weBuild: [
      "Park and season guide pages that rank on Google",
      "Time-slot booking for morning, evening and full-day trips",
      "Automatic confirmations and reminders with meeting details",
      "TripAdvisor and Google reviews pulled onto your site",
    ],
    measure: ["Advance bookings", "Review count"],
    lk: {
      label: "Safari & wildlife tours",
      examples: "Jeep safaris, birding, national park tours",
      goal: "Be the safari travellers book before they arrive, not the one they find at the gate.",
      guestsNeed: [
        "Which park, which season and what they might see",
        "Pick-up points, timings and jeep details",
        "Reviews and photos from recent trips",
      ],
      weBuild: [
        "Park and season guide pages that rank on Google",
        "Time-slot booking for morning, evening and full-day trips",
        "WhatsApp confirmation with pick-up details",
        "TripAdvisor and Google reviews pulled onto your site",
      ],
    },
  },
  adventure: {
    id: "adventure",
    image: "/assets/Images/hospitality/types/adventure.jpg",
    icon: Mountain,
    label: "Activities & experiences",
    examples: "Surfing, diving, kayaking, hiking, food tours",
    goal: "Fill every slot, every day, with bookings made before guests reach town.",
    guestsNeed: [
      "Video of the activity: it sells better than words",
      "Safety, equipment and who can join",
      "Simple slot booking for their group",
    ],
    weBuild: [
      "Activity pages with video and clear safety information",
      "Slot booking with group sizes, deposits and gift vouchers",
      "Short-form content for Instagram and TikTok",
      "Partner pages for hotels that send you guests",
    ],
    measure: ["Slots filled", "Online booking share"],
    lk: {
      label: "Adventure & activities",
      examples: "Rafting, diving, surfing, hiking, ziplining",
      weBuild: [
        "Activity pages with video and clear safety information",
        "Slot booking with group sizes and deposits",
        "Short-form content for Instagram and TikTok",
        "Partner pages for hotels that send you guests",
      ],
    },
  },
  wellness: {
    id: "wellness",
    image: "/assets/Images/hospitality/types/wellness.jpg",
    icon: Flower2,
    label: "Wellness retreats",
    examples: "Yoga retreats, spa breaks, wellness programmes",
    goal: "Explain longer, higher-value stays clearly enough that people commit.",
    guestsNeed: [
      "What a day in the programme looks like",
      "Who the teachers and therapists are",
      "Clear prices for each retreat and length of stay",
    ],
    weBuild: [
      "Programme pages with daily schedules and pricing",
      "A consultation request so guests can ask before they book",
      "Helpful articles that rank for wellness searches",
      "Email follow-up for guests still deciding",
    ],
    measure: ["Programme enquiries", "Average stay value"],
    lk: {
      label: "Wellness & Ayurveda retreats",
      examples: "Ayurveda resorts, yoga retreats, spa programmes",
      guestsNeed: [
        "What a day in the programme looks like",
        "Who the doctors and teachers are",
        "Clear prices for 7, 14 and 21-night stays",
      ],
    },
  },
  transport: {
    id: "transport",
    image: "/assets/Images/hospitality/types/transport-sedan.jpg",
    icon: CarFront,
    label: "Transfers & chauffeur",
    examples: "Airport transfers, chauffeur tours, private drivers",
    goal: "Get booked for transfers and tours before travellers land.",
    guestsNeed: [
      "The vehicle, the driver and what the price includes",
      "Airport pick-up confirmed in advance",
      "Someone who replies quickly",
    ],
    weBuild: [
      "Fleet and driver pages with real photos",
      "A route quote form for transfers and day tours",
      "Online booking with automatic confirmation",
      "Google Ads for airport transfer searches",
    ],
    measure: ["Transfer bookings", "Reply time"],
    lk: {
      label: "Transport & chauffeur",
      examples: "Airport transfers, chauffeur-guides, car hire",
      goal: "Get booked for transfers and round tours before travellers land.",
      weBuild: [
        "Fleet and driver pages with real photos",
        "A route quote form for transfers and round tours",
        "WhatsApp booking with automatic confirmation",
        "Google Ads for airport transfer searches",
      ],
    },
  },
  "boat-tours": {
    id: "boat-tours",
    image: "/assets/Images/hospitality/types/boat-tours.jpg",
    icon: Ship,
    label: "Boat & water tours",
    examples: "Whale watching, boat trips, sailing charters",
    goal: "Fill the boat on every sailing during the season.",
    guestsNeed: [
      "Season dates and the chance of sightings",
      "What the boat is like, and safety on board",
      "A booking they can make the night before",
    ],
    weBuild: [
      "Season and sailing pages with live availability",
      "Mobile booking that takes deposits",
      "Partner links for hotels and holiday lets nearby",
      "Seasonal ads timed to when travellers plan",
    ],
    measure: ["Seats booked", "Repeat partner referrals"],
    lk: {
      label: "Boat & whale-watching tours",
      examples: "Whale watching, lagoon safaris, boat trips",
      weBuild: [
        "Season and sailing pages with live availability",
        "Mobile booking that takes deposits",
        "Partner links for hotels and guest houses nearby",
        "Seasonal ads timed to when travellers plan",
      ],
    },
  },
  "eco-camping": {
    id: "eco-camping",
    image: "/assets/Images/hospitality/types/eco-camping.jpg",
    icon: Tent,
    label: "Glamping & eco stays",
    examples: "Glamping, shepherd's huts, tree houses, nature lodges",
    goal: "Reach travellers looking for something different, and stand out from hotels.",
    guestsNeed: [
      "What the experience is really like, day and night",
      "How to get there and what to bring",
      "What makes the stay sustainable",
    ],
    weBuild: [
      "A story-led site that sells the experience",
      "Booking with packages: stay, meals and activities",
      "Content for Instagram, where these trips are found",
      "SEO for searches like glamping and nature stays",
    ],
    measure: ["Direct bookings", "Instagram enquiries"],
    lk: {
      label: "Eco lodges & camping",
      examples: "Glamping, tree houses, nature lodges",
    },
  },
  restaurants: {
    id: "restaurants",
    image: "/assets/Images/hospitality/types/restaurants.jpg",
    icon: UtensilsCrossed,
    label: "Restaurants & cafés",
    examples: "Seaside cafés, rooftop bars, destination restaurants",
    goal: "Be the place visitors find on Maps when they search for dinner nearby.",
    guestsNeed: [
      "The menu, with prices",
      "Photos of the food and the space",
      "Opening hours, location and a way to reserve",
    ],
    weBuild: [
      "A fast menu website that works well on phones",
      "Google Maps profile, photos and review replies",
      "Online table reservations",
      "Event and offer posts for the busy season",
    ],
    measure: ["Map direction requests", "Reservations"],
    lk: {
      examples: "Beach cafés, rooftop bars, tourist-town restaurants",
      weBuild: [
        "A fast menu website that works well on phones",
        "Google Maps profile, photos and review replies",
        "Table reservations by form or WhatsApp",
        "Event and offer posts for the busy season",
      ],
    },
  },
};
