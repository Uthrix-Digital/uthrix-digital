/**
 * The hospitality page in more than one market, from one design.
 *
 *  - global:    /for/hospitality            (UK, US, Australia and beyond)
 *  - sri-lanka: /for/hospitality/sri-lanka  (local wording and examples)
 *
 * Everything that reads differently per market lives here; everything else
 * is shared (`./data`, `./types`, `@/config/audiences`). Markets are defined
 * in `@/config/markets`.
 */
import {
  CalendarCheck,
  MessageCircle,
  Search,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { localize, type ByMarket, type Market } from "@/config/markets";
import { TOURISM_TYPE_DEFS, type TourismType } from "./types";

export type HospitalityMarket = Market;

export interface HospitalityMarketContent {
  /** Full <title>. */
  metaTitle: string;
  metaDescription: string;
  /** Shown after "Who we help ·" in the hero. */
  eyebrow: string;
  intro: string;
  highlights: { icon: LucideIcon; label: string; note: string }[];
  /** Type ids, in the order this market shows them. */
  typeOrder: string[];
  typesBody: string;
  /** The traveller's search in the "Search" step of the guest journey. */
  searchExample: string;
  /** Feature cards whose text differs, keyed by the shared feature title. */
  features: Record<string, { title: string; body: string }>;
  /** The "Build & connect" step of the process. */
  buildStep: string;
  /** The fictional property in the hero illustration. */
  showcase: {
    domain: string;
    location: string;
    currency: string;
    /** Price per night for the three rooms, and the 3-night total. */
    rooms: [string, string, string];
    total: string;
    review: string;
  };
}

const HIGHLIGHT_PHONES = { icon: Smartphone, label: "Built for phones", note: "Where most travellers plan" };
const HIGHLIGHT_BOOKING = { icon: CalendarCheck, label: "Direct booking", note: "Or a clean enquiry flow" };
const HIGHLIGHT_SEARCH = { icon: Search, label: "Found on Google", note: "Search, Maps and reviews" };
const HIGHLIGHT_FAST = { icon: Zap, label: "Fast and secure", note: "Even on slow connections" };

export const HOSPITALITY_MARKETS: ByMarket<HospitalityMarketContent> = {
  global: {
    metaTitle: "Websites & Marketing for Hotels, B&Bs and Holiday Lets | Uthrix Digital",
    metaDescription:
      "Direct-booking websites, SEO, ads and automation for independent hotels, B&Bs, holiday lets and vacation rentals, tour operators and activity providers in the UK, US, Australia and beyond. Pay less commission to booking sites.",
    eyebrow: "Hospitality & travel",
    intro:
      "Independent hotels, B&Bs, holiday lets, vacation rentals, tour operators and every business in between. We build the website, get you found and bring in direct bookings, so you pay less commission to Booking.com, Expedia and Airbnb.",
    highlights: [
      HIGHLIGHT_PHONES,
      HIGHLIGHT_BOOKING,
      { icon: MessageCircle, label: "Instant messaging", note: "WhatsApp, text or live chat" },
      HIGHLIGHT_SEARCH,
      HIGHLIGHT_FAST,
    ],
    typeOrder: [
      "hotels",
      "guest-houses",
      "villas",
      "tour-operators",
      "adventure",
      "wellness",
      "eco-camping",
      "safari",
      "boat-tours",
      "transport",
      "restaurants",
      "travel-agencies",
    ],
    typesBody:
      "A holiday cottage and a city hotel don't need the same website. Pick your business to see what your guests look for, what we build and how we measure it.",
    searchExample: "Googles \"B&B in the Cotswolds\" or \"cabin near Yosemite\" and checks the map.",
    features: {
      "WhatsApp & live chat": {
        title: "Messaging & live chat",
        body: "One tap to message you on WhatsApp, text or live chat, with the page they were on already filled in.",
      },
    },
    buildStep: "We build the site and connect booking, messaging, Maps and tracking.",
    showcase: {
      domain: "yourvilla.com",
      location: "Byron Bay, Australia",
      currency: "EN · AUD",
      rooms: ["$180", "$220", "$260"],
      total: "$540",
      review: "Booked on their site, and the host replied in minutes.",
    },
  },

  "sri-lanka": {
    metaTitle: "Hospitality & Travel in Sri Lanka | Uthrix Digital",
    metaDescription:
      "Tourism websites, ads, SEO and automation for hotels, villas, guest houses, tour operators, safari and activity providers in Sri Lanka who want more direct bookings.",
    eyebrow: "Hospitality & travel · Sri Lanka",
    intro:
      "Hotels, villas, guest houses, tour operators, safari jeeps, surf schools and every business in between. We build the website, get you found and bring in direct bookings, so you pay less commission to booking sites.",
    highlights: [
      HIGHLIGHT_PHONES,
      HIGHLIGHT_BOOKING,
      { icon: MessageCircle, label: "WhatsApp ready", note: "One tap to ask a question" },
      HIGHLIGHT_SEARCH,
      HIGHLIGHT_FAST,
    ],
    typeOrder: [
      "hotels",
      "villas",
      "guest-houses",
      "tour-operators",
      "travel-agencies",
      "safari",
      "adventure",
      "wellness",
      "transport",
      "boat-tours",
      "eco-camping",
      "restaurants",
    ],
    typesBody:
      "A safari jeep and a city hotel don't need the same website. Pick your business to see what your guests look for, what we build and how we measure it.",
    searchExample: "Googles \"villa in Ella\" or \"Yala safari\" and checks the map.",
    features: {},
    buildStep: "We build the site and connect booking, WhatsApp, Maps and tracking.",
    showcase: {
      domain: "yourvilla.lk",
      location: "Mirissa, Sri Lanka",
      currency: "EN · USD",
      rooms: ["$180", "$220", "$260"],
      total: "$540",
      review: "Booked on their site, and the host replied on WhatsApp in minutes.",
    },
  },
};

/** The business types for a market, in its order, with its wording applied. */
export function getTourismTypes(market: HospitalityMarket): TourismType[] {
  return HOSPITALITY_MARKETS[market].typeOrder.map((id) => localize(TOURISM_TYPE_DEFS[id], market));
}

