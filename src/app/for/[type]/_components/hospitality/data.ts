/**
 * Shared content for the hospitality & travel pages (/for/hospitality and
 * /for/hospitality/sri-lanka).
 *
 * Only market-neutral content lives here. Business types are in `./types`,
 * and anything that reads differently per market is in `./markets`. The
 * stages, proof and FAQ still come from `@/config/audiences`.
 */
import {
  BarChart3,
  CalendarCheck,
  Images,
  Languages,
  MapPin,
  MessageCircle,
  PenLine,
  Route,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
  type LucideIcon,
} from "lucide-react";

/* ── Features ─────────────────────────────────────────────────────────── */

export const FEATURES: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: Smartphone,
    title: "Built for phones",
    body: "Most travellers plan and book on their phone. Every page is designed for a small screen first.",
  },
  {
    icon: CalendarCheck,
    title: "Booking & enquiries",
    body: "A direct booking engine, or an enquiry form that collects dates, guests and budget in one go.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & live chat",
    body: "One tap to message you, with the page they were on already filled in.",
  },
  {
    icon: Route,
    title: "Tours & packages",
    body: "Day-by-day itineraries, inclusions and price guides that are easy for your team to update.",
  },
  {
    icon: Images,
    title: "Galleries & video",
    body: "Fast-loading photo galleries and video that show what the stay or trip is really like.",
  },
  {
    icon: Languages,
    title: "Languages & currencies",
    body: "Pages for your main source markets, with prices shown in the guest's currency.",
  },
  {
    icon: Star,
    title: "Reviews on your site",
    body: "Your Google, TripAdvisor and Booking.com reviews shown where guests decide.",
  },
  {
    icon: Search,
    title: "Ready for search",
    body: "Page structure, speed and content built to rank for the trips and stays you sell.",
  },
  {
    icon: MapPin,
    title: "Google Maps profile",
    body: "A complete Business Profile, so you show up when travellers search nearby.",
  },
  {
    icon: ShieldCheck,
    title: "Fast & secure",
    body: "Secure hosting, SSL and pages that load quickly, even on a slow hotel Wi-Fi.",
  },
  {
    icon: PenLine,
    title: "Easy to update",
    body: "Change rates, photos and packages yourself, without calling a developer.",
  },
  {
    icon: BarChart3,
    title: "Booking tracking",
    body: "See which ads, pages and channels bring bookings, not just visits.",
  },
];

/* ── Guest journey ────────────────────────────────────────────────────── */

export interface JourneyStep {
  moment: string;
  /** What the traveller is doing. */
  guest: string;
  /** What we put in place for that moment. */
  weDo: string;
  service: { label: string; href: string };
}

export const GUEST_JOURNEY: JourneyStep[] = [
  {
    moment: "Dream",
    guest: "Scrolls Instagram and TikTok, saving places they'd love to visit.",
    weDo: "Content and reels that put your place in their saved folder.",
    service: { label: "Social & content", href: "/services/social-content" },
  },
  {
    moment: "Search",
    // Set per market: see `searchExample` in ./markets.
    guest: "",
    weDo: "SEO and a Maps profile so you appear when they look.",
    service: { label: "SEO", href: "/services/seo" },
  },
  {
    moment: "Compare",
    guest: "Opens five tabs, checks photos, prices and reviews.",
    weDo: "A brand and website that look like the best choice.",
    service: { label: "Brand identity", href: "/services/brand-identity" },
  },
  {
    moment: "Ask",
    guest: "Sends a question on WhatsApp, email or Instagram.",
    weDo: "One inbox and quick replies, so no enquiry goes cold.",
    service: { label: "Follow-up systems", href: "/services/follow-up" },
  },
  {
    moment: "Book",
    guest: "Wants to pay and confirm without friction.",
    weDo: "A clear, fast booking flow on your own site.",
    service: { label: "Web development", href: "/services/web-development" },
  },
  {
    moment: "Return",
    guest: "Goes home, and plans the next trip next year.",
    weDo: "Re-booking messages and ads to past guests at the right time.",
    service: { label: "Meta & Google Ads", href: "/services/meta-google-ads" },
  },
];

/* ── Process ──────────────────────────────────────────────────────────── */

export const PROCESS: { title: string; body: string; youGet: string }[] = [
  {
    title: "Understand your business",
    body: "We learn who your guests are, where they come from and how they book today.",
    youGet: "A short plan with what to fix first",
  },
  {
    title: "Design & content",
    body: "We design the pages around your best photos, rooms, tours and reviews.",
    youGet: "A design you approve before we build",
  },
  {
    title: "Build & connect",
    body: "We build the site and connect booking, WhatsApp, Maps and tracking.",
    youGet: "A fast site you can update yourself",
  },
  {
    title: "Launch & grow",
    body: "We launch, then bring in guests with SEO, ads and follow-up.",
    youGet: "A monthly report in plain numbers",
  },
];
