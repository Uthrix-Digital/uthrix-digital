import { SRI_LANKA_SEGMENT, localize, localizeAll, type Localized, type Market } from "@/config/markets";

/**
 * "Who we help" content: three business types × three stages.
 *
 * Business type sets the vocabulary (bookings, orders or enquiries).
 * Stage sets the offer (set up, fix, or scale). Every page, menu, form option
 * and WhatsApp message on the site reads from here, so the structure lives in
 * one place.
 *
 * Copy is written for the global page. Where Sri Lanka reads differently
 * (/for/<type>/sri-lanka), the item carries an `lk` override; read it with
 * `getAudience(id, market)`.
 */

export type StageId = "starting" | "stuck" | "growing";
export type AudienceId = "hospitality" | "product-sellers" | "service-businesses";

export interface StageDef {
  id: StageId;
  label: string;
  /** One line for menus and selectors. */
  summary: string;
  /** What the stage looks like, across business types. */
  description: string;
  /** The offer in one line. */
  offer: string;
  /** Pain points that apply to every business type at this stage. */
  commonPains: string[];
}

export const STAGES: Record<StageId, StageDef> = {
  starting: {
    id: "starting",
    label: "Starting out",
    summary: "No website, or a presence you're embarrassed by.",
    description:
      "You have a business (or are about to), but customers can't find you or can't tell if you're credible. The job here is to set up a proper foundation.",
    offer: "Set up",
    commonPains: [
      "\"I don't have a website yet.\"",
      "\"What we have online looks old or unfinished.\"",
      "\"New customers can't tell if we're legitimate.\"",
    ],
  },
  stuck: {
    id: "stuck",
    label: "Running but stuck",
    summary: "You're online, but enquiries or sales aren't coming.",
    description:
      "You have a site and a social page, and maybe you've tried ads. Money goes out, but not enough comes back, and it's unclear what is working. The job here is to fix the leaks and find what sells.",
    offer: "Fix",
    commonPains: [
      "\"We spend on ads and posts, but results are thin.\"",
      "\"People visit, but don't enquire or buy.\"",
      "\"I can't tell which part of our marketing works.\"",
    ],
  },
  growing: {
    id: "growing",
    label: "Growing, needs systems",
    summary: "Busy, but leads get lost and the work is manual.",
    description:
      "Demand is there, but enquiries slip through, follow-up is manual and the team spends its days on repetitive work. The job here is to build the systems that let you scale without hiring for every task. This is where our software skills give an edge most agencies don't have.",
    offer: "Scale",
    commonPains: [
      "\"Enquiries come from everywhere and some get missed.\"",
      "\"We do the same manual tasks every day.\"",
      "\"Past customers never come back.\"",
    ],
  },
};

export const STAGE_ORDER: StageId[] = ["starting", "stuck", "growing"];

export interface StagePlan {
  /** What the owner is thinking, in their words. */
  pains: string[];
  /** What Uthrix does about it. */
  whatWeDo: string[];
  /** The numbers they will see improve. */
  measure: string[];
  /** Growth-path selection (bitmask from the growth-path map): 1 strategy,
   *  2 brand, 4 website, 8 social, 16 ads, 32 SEO, 64 follow-up. */
  pathMask: number;
  /** Starting-point package; adjust per client. */
  pack: "Website + Starter Boost" | "Growth Accelerator" | "Performance Pro + automation";
}

export interface AudienceDef {
  id: AudienceId;
  /** Full label for headings. */
  label: string;
  /** Short label for pills and breadcrumbs. */
  shortLabel: string;
  /** "Who this is" sub-types, listed small in menus and as chips on the page. */
  subTypes: string[];
  /** Menu description. */
  summary: string;
  /** The result this audience cares about, used in headings ("direct bookings"). */
  goal: string;
  /** Global meta description. Each market's own is in the page's markets file. */
  metaDescription: string;
  headline: string;
  intro: string;
  stages: Record<StageId, Localized<StagePlan>>;
  /** Extra pains for a sub-group that has its own concerns. */
  extra?: Localized<{ title: string; body: string; points: string[] }>;
  /** What we show as proof for this type. Real case studies go here as they are won. */
  proof: { title: string; points: string[] };
  faqs: Localized<{ question: string; answer: string }>[];
}

export const AUDIENCES: Record<AudienceId, AudienceDef> = {
  hospitality: {
    id: "hospitality",
    label: "Hospitality & travel",
    shortLabel: "Hospitality",
    subTypes: ["Independent hotels", "B&Bs", "Holiday lets", "Tour operators"],
    summary:
      "More direct bookings and enquiries, and less commission paid to booking sites.",
    goal: "direct bookings",
    metaDescription:
      "Direct-booking websites, SEO, ads and automation for independent hotels, B&Bs, holiday lets and vacation rentals, tour operators and activity providers in the UK, US, Australia and beyond.",
    headline: "More direct bookings. Less commission.",
    intro:
      "Guests find you on Booking.com or Airbnb, and you pay for every one of them. We help independent hotels, B&Bs, holiday lets and tour operators get found directly, turn visits into enquiries, and keep guests coming back without paying the middleman each time.",
    stages: {
      starting: {
        pains: [
          "\"Guests only find us on Booking.com.\"",
          "\"Our photos and site look old.\"",
          "\"We don't show up on Google Maps.\"",
        ],
        whatWeDo: [
          "Brand identity that matches the stay you offer",
          "A website with direct booking or enquiry, built for phones",
          "Google Business Profile set up so you appear on Maps and in search",
        ],
        measure: ["Direct enquiries", "Google profile views"],
        pathMask: 2 | 4 | 32,
        pack: "Website + Starter Boost",
      },
      stuck: {
        pains: [
          "\"We pay heavy commission to OTAs on every booking.\"",
          "\"Off-season is empty.\"",
          "\"People visit the site but don't book.\"",
        ],
        whatWeDo: [
          "Meta and Google Ads aimed at guests who are ready to book",
          "SEO so you rank for the stays and trips you sell",
          "A faster site and a clearer booking flow, so visits turn into bookings",
        ],
        measure: [
          "Direct bookings",
          "Cost per booking",
          "Share of OTA vs direct",
        ],
        pathMask: 4 | 16 | 32,
        pack: "Growth Accelerator",
      },
      growing: {
        pains: [
          "\"Enquiries come from WhatsApp, email and Instagram, and some get missed.\"",
          "\"Quoting itineraries takes hours.\"",
          "\"Past guests never come back.\"",
        ],
        whatWeDo: [
          "One enquiry inbox that collects every channel",
          "Quote and itinerary templates that cut hours to minutes",
          "Re-booking messages to past guests at the right time",
        ],
        measure: ["Reply time", "Enquiry-to-booking rate", "Repeat guests"],
        pathMask: 4 | 64,
        pack: "Performance Pro + automation",
      },
    },
    extra: {
      title: "For tour operators",
      body: "Tour operators have a few extra pains. Foreign travellers plan months ahead and need reasons to trust a company they've never met. Many operators also depend on foreign agents and want more direct clients.",
      points: [
        "Trust signals up front: reviews, licences and accreditation, real photos of your guides and vehicles",
        "Itinerary pages that rank for what travellers search before they book",
        "A direct enquiry path that reduces dependence on foreign agents",
      ],
      lk: {
        points: [
          "Trust signals up front: reviews, SLTDA registration, real photos of your guides and vehicles",
          "Itinerary pages that rank for what travellers search before they book",
          "A direct enquiry path that reduces dependence on foreign agents",
        ],
      },
    },
    proof: {
      title: "What you'll see from us",
      points: [
        "A monthly report that shows direct bookings, cost per booking and your OTA vs direct share in plain numbers",
        "Before-and-after pages of your booking flow, so you can see what changed and why",
        "Honest advice on what to fix first, even when that isn't the biggest project",
      ],
    },
    faqs: [
      {
        question: "Will this replace Booking.com or other OTAs?",
        answer:
          "No, and we wouldn't advise it. OTAs bring guests you wouldn't otherwise reach. The goal is to grow your direct share so each month you pay less commission, while keeping OTAs as one channel among several.",
      },
      {
        question: "Can you work with the booking system we already use?",
        answer:
          "Usually, yes. We look at what you have first. If it works, we build around it. If it's the thing holding you back, we'll say so and suggest an alternative.",
      },
      {
        question: "We're a small guest house. Is this too big for us?",
        answer:
          "Not at all. Small places often see the quickest gains, because a proper Google profile, a clean site and one enquiry path can change a lot. We scale the work to your size.",
      },
      {
        question: "I run tours or activities, not accommodation. Is this for me?",
        answer:
          "Yes. Tour operators, safari jeeps, surf schools, boat tours, transport providers and restaurants in tourist areas all need the same thing: to be found before travellers arrive, and to be trusted enough to book. We shape the site around how your guests book.",
      },
      {
        question: "Can the site take payments or deposits online?",
        answer:
          "Yes. We can connect online payments and deposits through a provider that suits your business, or keep it to an enquiry and confirmation by WhatsApp or email if that fits better.",
      },
      {
        question: "Can my website be in other languages?",
        answer:
          "Yes. We can add pages for your main source markets, such as German, French or Chinese, and show prices in the guest's currency. We usually start with the one or two markets that bring you the most guests.",
      },
      {
        question: "Will I be able to update prices and photos myself?",
        answer:
          "Yes. We build the site so you can change rates, photos, packages and seasonal offers yourself, and we show you how before launch.",
      },
    ],
  },

  "product-sellers": {
    id: "product-sellers",
    label: "Product sellers",
    shortLabel: "Product sellers",
    subTypes: [
      "Online stores",
      "Facebook, Instagram & TikTok sellers",
      "Shops & showrooms",
      "Marketplace sellers",
      "Wholesalers & distributors",
      "Brands & manufacturers",
    ],
    summary:
      "More orders from the people you already reach, and fewer lost in the chat.",
    goal: "orders",
    metaDescription:
      "Online stores, product content, Meta and Google Ads and order systems for ecommerce brands, Instagram and TikTok sellers, marketplace sellers, shops and showrooms in the UK, US, Australia and beyond.",
    headline: "More orders. Fewer \"price?\" comments.",
    intro:
      "You sell something people want, but orders get lost between comments, inboxes and spreadsheets. We help online stores, social sellers, shops and showrooms turn attention into orders, and orders into customers who come back.",
    stages: {
      starting: {
        pains: [
          "\"I only sell through my Facebook page.\"",
          "\"People comment 'price?' and disappear.\"",
          "\"My page looks like everyone else's.\"",
        ],
        whatWeDo: [
          "Brand identity that makes your products look worth the price",
          "Content that shows the product, the price and how to order",
          "A simple catalogue or store, so people can buy without asking",
        ],
        measure: ["Messages and orders per week"],
        pathMask: 2 | 4 | 8,
        pack: "Website + Starter Boost",
      },
      stuck: {
        pains: [
          "\"I boost posts but sales don't follow.\"",
          "\"Too many orders get returned, refunded or abandoned at checkout.\"",
          "\"I don't know which ads actually sell.\"",
        ],
        whatWeDo: [
          "Meta Ads with proper tracking, so you see which ads produce orders",
          "Product content built to sell, not just to look nice",
          "Landing pages that confirm the order and cut returns",
        ],
        measure: ["Orders", "Cost per order", "Return rate"],
        pathMask: 4 | 8 | 16,
        pack: "Growth Accelerator",
        lk: {
          pains: [
            "\"I boost posts but sales don't follow.\"",
            "\"Cash-on-delivery orders get returned or cancelled.\"",
            "\"I don't know which ads actually sell.\"",
          ],
        },
      },
      growing: {
        pains: [
          "\"Orders are spread across Messenger, WhatsApp and Instagram.\"",
          "\"I track everything in Excel.\"",
          "\"Customers buy once and never return.\"",
        ],
        whatWeDo: [
          "Order capture and a tracking dashboard, replacing the spreadsheet",
          "Automated follow-up, from order confirmation to delivery updates",
          "Repeat-buyer offers sent to the people most likely to reorder",
        ],
        measure: ["Orders handled per day", "Repeat purchase rate"],
        pathMask: 16 | 64,
        pack: "Performance Pro + automation",
      },
    },
    extra: {
      title: "For shops and showrooms",
      body: "If you have a physical showroom, the goal is not just online orders. It's people walking through the door and picking up the phone.",
      points: [
        "Google Maps and local search so people nearby find you first",
        "Showroom visit and call tracking, so you know what brings people in",
        "Product pages and photos that make people want to see the piece in person (especially for furniture)",
      ],
    },
    proof: {
      title: "What you'll see from us",
      points: [
        "Orders and cost per order tracked ad by ad, so you stop guessing which post sold",
        "Return and cancellation rates reported next to sales, because an order that comes back isn't a sale",
        "A plain monthly summary of what to keep doing, what to stop and what to try next",
      ],
    },
    faqs: [
      {
        question: "I only sell on Facebook. Do I really need a website?",
        answer:
          "Not necessarily on day one. A simple catalogue that shows products, prices and how to order often does more than a full store, and it's yours, not Facebook's. We start with what fits your stage.",
      },
      {
        question: "Can you help cut returns and refunds?",
        answer:
          "Yes. Most returns trace back to unclear product pages, wrong sizes and weak follow-up. We tighten the product pages, add clear size and delivery information, and send order and tracking updates, which usually brings returns down.",
        lk: {
          question: "Can you help with cash-on-delivery returns?",
          answer:
            "Yes. Most returns trace back to unclear offers, missing confirmation and weak follow-up. We tighten the offer page and add an order confirmation step, which usually brings returns down.",
        },
      },
      {
        question: "I sell on Amazon, Etsy or another marketplace. Can you still help?",
        answer:
          "Yes. We don't ask you to leave the marketplace. We build your own store and customer list alongside it, so repeat buyers can order from you directly, without paying a fee every time.",
        lk: { question: "I sell on Daraz or another marketplace. Can you still help?" },
      },
      {
        question: "I already have a Shopify or WooCommerce store. Do I need a new one?",
        answer:
          "Usually not. We start by fixing what's there: speed, product pages, checkout and tracking. We only suggest a rebuild if the current store is holding sales back, and we'll show you why.",
      },
      {
        question: "Can you take product photos and videos?",
        answer:
          "Yes. We plan and produce product photos, reels and short videos built to sell, and we can also guide you to shoot good content yourself on a phone between shoots.",
      },
      {
        question: "Do you work with small sellers, or only big brands?",
        answer:
          "Both. Many of the sellers we help start with a Facebook page and a phone. We match the plan to your stage and budget, starting with the fix that brings the most orders back.",
      },
      {
        question: "How soon will I see more orders?",
        answer:
          "Quick wins like auto-replies, an order link and abandoned-cart messages often show within the first few weeks. Ads, content and SEO build over two to three months. You get a monthly report so you can see exactly what's changing.",
        lk: {
          answer:
            "Quick wins like auto-replies, an order link and COD confirmation often show within the first few weeks. Ads, content and SEO build over two to three months. You get a monthly report so you can see exactly what's changing.",
        },
      },
      {
        question: "Will I need to change how I take orders?",
        answer:
          "Only if it helps. We connect the channels you already use first, so customers can keep messaging you while the order lands in one place.",
      },
    ],
  },

  "service-businesses": {
    id: "service-businesses",
    label: "Service businesses",
    shortLabel: "Service businesses",
    subTypes: [
      "Clinics & health",
      "Salons & wellness",
      "Education",
      "Professional services",
      "Real estate & trades",
      "Events & creative",
    ],
    summary:
      "More qualified enquiries, and a system that follows up on every one.",
    goal: "qualified enquiries",
    metaDescription:
      "Websites, Google Ads, local SEO, online booking, reminders and follow-up for service businesses in the UK, US, Australia and beyond: clinics, salons, tutors, lawyers, consultants, real estate, trades, photographers and more.",
    headline: "More qualified enquiries. Fewer no-shows.",
    intro:
      "Your work speaks for itself, but customers can't see it before they call. We help real estate agents, clinics, salons, education providers and consultants look credible, attract the right enquiries, and follow up before they go cold.",
    stages: {
      starting: {
        pains: [
          "\"Customers can't check if we're legit.\"",
          "\"I can't show my work properly.\"",
          "\"We get business only by word of mouth.\"",
        ],
        whatWeDo: [
          "Business strategy so you know who you're talking to and what you offer",
          "Brand identity that looks as professional as your work",
          "A website with work samples, reviews and a clear way to get in touch",
        ],
        measure: ["Enquiries", "Google profile calls"],
        pathMask: 1 | 2 | 4,
        pack: "Website + Starter Boost",
      },
      stuck: {
        pains: [
          "\"Facebook leads are low quality.\"",
          "\"People ask the price and vanish.\"",
          "\"Competitors rank above us on Google.\"",
        ],
        whatWeDo: [
          "Google Ads and local SEO, so people searching for you find you first",
          "A clearer offer and pricing page that filters out the wrong enquiries",
          "A lead qualification form, so you spend time on the right people",
        ],
        measure: ["Qualified leads", "Cost per lead"],
        pathMask: 4 | 16 | 32,
        pack: "Growth Accelerator",
      },
      growing: {
        pains: [
          "\"We forget to follow up.\"",
          "\"We answer the same questions all day.\"",
          "\"Appointment no-shows hurt.\"",
        ],
        whatWeDo: [
          "Follow-up and automation, so every enquiry gets a reply",
          "A booking and reminder system that cuts no-shows",
          "A simple CRM that shows where every lead stands",
        ],
        measure: ["Lead-to-client rate", "No-show rate", "Time saved"],
        pathMask: 4 | 64,
        pack: "Performance Pro + automation",
      },
    },
    proof: {
      title: "What you'll see from us",
      points: [
        "Lead quality reported with lead volume, so a cheap lead that never converts isn't counted as a win",
        "No-show and follow-up rates before and after the booking and reminder system",
        "A short monthly note on what's working and what we'd change next",
      ],
    },
    faqs: [
      {
        question: "I'm a one-person consultant. Is this for me?",
        answer:
          "Yes. A solo professional benefits a lot from credibility online and a system that follows up when you're busy with clients. We keep it light and proportionate.",
      },
      {
        question: "Can you handle sensitive client details, like in a clinic?",
        answer:
          "We design systems to collect only what you need and keep it in tools you control. We'll talk through what's appropriate for your field before we build anything.",
      },
      {
        question: "How is this different from just boosting posts?",
        answer:
          "Boosting buys reach. Service businesses need the right person to find you, trust you and get a reply quickly. We build that whole path, and we report on enquiries that turn into clients, not likes.",
      },
      {
        question: "My business isn't on your list. Can you still help?",
        answer:
          "Almost certainly. If clients book your time, your skills or a visit, the same building blocks apply: being found, being trusted, replying fast and following up. Tell us what you do and we'll map it out with you.",
      },
      {
        question: "Do I have to change how I take bookings today?",
        answer:
          "No. We start from how you work now, whether that's a phone, a diary or WhatsApp, and connect to it. Online booking and reminders are added only where they save you time or cut no-shows.",
      },
      {
        question: "I don't have good photos or reviews yet. Is that a problem?",
        answer:
          "It's where many businesses start. We plan simple content you can capture during a normal working day, and set up a review request after every happy client, so proof builds up month by month.",
      },
    ],
  },
};

export const AUDIENCE_ORDER: AudienceId[] = [
  "hospitality",
  "product-sellers",
  "service-businesses",
];

/** Select options shared by the enquiry form and the booking form. */
export const BUSINESS_TYPE_OPTIONS = [
  ...AUDIENCE_ORDER.map((id) => ({ value: id, label: AUDIENCES[id].label })),
  { value: "other", label: "Something else" },
];

export const STAGE_OPTIONS = STAGE_ORDER.map((id) => ({
  value: id,
  label: STAGES[id].label,
}));

export function isAudienceId(value: string): value is AudienceId {
  return value in AUDIENCES;
}

export function isStageId(value: string | null | undefined): value is StageId {
  return !!value && value in STAGES;
}

export function audienceHref(id: AudienceId, stage?: StageId, market: Market = "global"): string {
  const path = market === "sri-lanka" ? `/for/${id}/${SRI_LANKA_SEGMENT}` : `/for/${id}`;
  return stage ? `${path}?stage=${stage}#stage` : path;
}

/** hreflang alternates for a type's pages: regional versions, not duplicates. */
export function audienceLanguages(id: AudienceId): Record<string, string> {
  return {
    "en-LK": audienceHref(id, undefined, "sri-lanka"),
    "x-default": audienceHref(id),
  };
}

/** A business type as it reads in `market`, with its `lk` wording applied. */
export function getAudience(id: AudienceId, market: Market = "global") {
  const audience = AUDIENCES[id];
  return {
    ...audience,
    stages: Object.fromEntries(
      STAGE_ORDER.map((stageId) => [stageId, localize(audience.stages[stageId], market)]),
    ) as Record<StageId, StagePlan>,
    extra: audience.extra && localize(audience.extra, market),
    faqs: localizeAll(audience.faqs, market),
  };
}

export function stageHref(id: StageId): string {
  return `/for/stage/${id}`;
}
