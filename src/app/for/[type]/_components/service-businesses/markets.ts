/**
 * Page-level copy for the service businesses pages, per market:
 *
 *  - global:    /for/service-businesses            (UK, US, Australia and beyond)
 *  - sri-lanka: /for/service-businesses/sri-lanka  (local wording and prices)
 *
 * List content (types, client models, the story, features) lives in
 * `./data`, with `lk` overrides for Sri Lanka.
 */
import { AUDIENCES } from "@/config/audiences";
import type { ByMarket } from "@/config/markets";

export interface ServicesMarketContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** Words cycled in the hero's "Built for …" line. */
  ticker: string[];
  /** What service owners hear every day, shown as a moving wall. */
  questions: string[];
  /** The enquiry that opens "One enquiry, two endings". */
  story: { channel: string; who: string };
  /** The fictional clinic in the hero illustration. */
  showcase: {
    domain: string;
    area: string;
    registered: string;
    /** "From" prices with currency, in SERVICES order. */
    prices: [string, string, string];
    patient: string;
    dentist: string;
  };
}

const SHARED_QUESTIONS = [
  "How much?",
  "Are you open today?",
  "Any slots after 5?",
  "Is the doctor in?",
  "Can you send your rates?",
] as const;

export const SERVICES_MARKETS: ByMarket<ServicesMarketContent> = {
  global: {
    metaTitle: "Websites, Booking & Lead Systems for Service Businesses | Uthrix Digital",
    metaDescription: AUDIENCES["service-businesses"].metaDescription,
    eyebrow: "Service businesses",
    ticker: [
      "clinics",
      "salons",
      "tutors",
      "lawyers",
      "real estate agents",
      "photographers",
      "plumbers & electricians",
      "consultants",
      "gyms",
      "immigration advisers",
      "dental practices",
      "wedding planners",
    ],
    questions: [
      ...SHARED_QUESTIONS,
      "Do you do home visits?",
      "Sorry, can't make it 😅",
      "What's the fee for a consultation?",
      "Can I see your past work?",
      "Do you do weekends?",
      "How long does it take?",
      "Is there parking?",
      "Do you have evening classes?",
      "Can you give a quote?",
      "Still free on the 14th?",
      "Who will actually do the job?",
    ],
    story: { channel: "New message", who: "Sarah, 29" },
    showcase: {
      domain: "yourclinic.com",
      area: "Brisbane",
      registered: "Registered dentists",
      prices: ["$95", "$450", "$60"],
      patient: "Sarah M.",
      dentist: "Dr. Lee",
    },
  },

  "sri-lanka": {
    metaTitle: "Service Businesses in Sri Lanka | Uthrix Digital",
    metaDescription:
      "Websites, Google Ads, local SEO, online booking, reminders and follow-up for service businesses in Sri Lanka: clinics, salons, tutors, lawyers, consultants, real estate, trades, photographers and more.",
    eyebrow: "Service businesses · Sri Lanka",
    ticker: [
      "clinics",
      "salons",
      "tuition classes",
      "lawyers",
      "real estate agents",
      "photographers",
      "plumbers & electricians",
      "consultants",
      "gyms",
      "visa agents",
      "dental surgeries",
      "wedding planners",
    ],
    questions: [
      ...SHARED_QUESTIONS,
      "Do you come home?",
      "Sorry, can't make it 😅",
      "What's the fee for a consultation?",
      "Can I see your past work?",
      "Do you do weekends?",
      "How long does it take?",
      "Is there parking?",
      "Do you have an English medium class?",
      "Can you give a quote?",
      "Still free on the 14th?",
      "Who will actually do the job?",
    ],
    story: { channel: "New WhatsApp message", who: "Nadeesha, 29" },
    showcase: {
      domain: "yourclinic.lk",
      area: "Nugegoda",
      registered: "SLMC-registered dentists",
      prices: ["Rs. 3,500", "Rs. 18,000", "Rs. 2,500"],
      patient: "Nadeesha F.",
      dentist: "Dr. Perera",
    },
  },
};
