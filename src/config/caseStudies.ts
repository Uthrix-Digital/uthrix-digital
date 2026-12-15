/**
 * Case studies: the categories and groups that organise them, the types the
 * pages render and the URL helpers. Client-safe.
 *
 * ── Adding a case study ────────────────────────────────────────────────────
 * Case studies are written in Sanity Studio (Case studies → New) and read by
 * src/sanity/lib/caseStudies.ts. Publishing one updates the listing page,
 * its detail page, the home teaser, the navbar menu, the sitemap and
 * llms.txt through the revalidate webhook. No code change or deploy needed.
 *
 * ── Categories and groups ──────────────────────────────────────────────────
 * Work is organised in two levels: a category (Marketing, Development) and
 * the groups inside it (e.g. "Search & Local Presence"). A case study only
 * names its `group`; the category follows from that.
 *
 * To add a group: add its id to `CaseStudyGroupId`, describe it in
 * `CASE_STUDY_GROUPS` and list it under its category in
 * `CASE_STUDY_CATEGORIES`, then redeploy the Studio so the "Service"
 * dropdown shows it. To add a category, do the same one level up and place
 * it in `CASE_STUDY_CATEGORY_ORDER`.
 */

import type { PostBodyItem } from "@/sanity/lib/posts";

export type CaseStudyCategoryId = "marketing" | "development";

export type CaseStudyGroupId =
  // Marketing
  | "brand-launch"
  | "social-paid-ads"
  | "search-local"
  // Development
  | "web"
  | "mobile"
  | "software";

export interface CaseStudyCategory {
  id: CaseStudyCategoryId;
  label: string;
  /** One line for menus and the filter. */
  summary: string;
  /** The groups inside this category, in display order. */
  groups: CaseStudyGroupId[];
}

export interface CaseStudyGroup {
  id: CaseStudyGroupId;
  category: CaseStudyCategoryId;
  label: string;
  /** One line for menus and the filter. */
  summary: string;
}

export interface CaseStudyImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  /** Tiny blurred preview, shown while the image loads. */
  lqip?: string;
  caption?: string;
  /** CSS object-position from the editor's hotspot, e.g. "40% 30%". */
  position?: string;
}

export interface CaseStudyResult {
  /** The number itself, e.g. "+385%" or "Top 3". Keep it short. */
  value: string;
  /** What the number measures, e.g. "Qualified leads". */
  metric: string;
  /** When or over what period, e.g. "in the first 3 months". */
  context?: string;
}

export interface CaseStudyTestimonial {
  quote: string;
  name: string;
  role?: string;
  photo?: string;
}

export interface CaseStudyStep {
  title: string;
  description?: string;
}

export interface CaseStudyFeature {
  title: string;
  description?: string;
  image?: CaseStudyImage;
}

/** Rich text from Sanity: paragraphs, headings, lists, links and images. */
export type CaseStudyRichText = PostBodyItem[];

/** What a card, menu entry or "next case study" link needs. */
export interface CaseStudyCardData {
  /** URL segment. Lowercase, hyphenated, unique. */
  slug: string;
  title: string;
  client: string;
  /** Where it sits in the filter. The category is derived from the group. */
  group: CaseStudyGroupId;
  industry: string;
  /** One or two sentences for cards, menus and search engines. */
  summary: string;
  cover: CaseStudyImage;
  /** One to four headline numbers. The first one leads on cards. */
  results: CaseStudyResult[];
  /** Show in the navbar and on the home page. */
  featured: boolean;
}

export interface CaseStudy extends CaseStudyCardData {
  clientLogo?: CaseStudyImage;
  location?: string;
  year?: number;
  duration?: string;
  services: string[];
  team: string[];
  /** Public link to the finished work. */
  liveUrl?: string;
  challenge: CaseStudyRichText;
  goals: string[];
  process: CaseStudyStep[];
  solution: CaseStudyRichText;
  features: CaseStudyFeature[];
  /** What we actually built or ran, one short item each. */
  deliverables: string[];
  technologies: string[];
  resultsSummary: CaseStudyRichText;
  testimonial?: CaseStudyTestimonial;
  /** Extra screenshots shown under the story. */
  gallery: CaseStudyImage[];
  seo: {
    title: string;
    description: string;
    /** 1200×630 share image. */
    image: string;
  };
}

export const CASE_STUDY_CATEGORIES: Record<CaseStudyCategoryId, CaseStudyCategory> = {
  marketing: {
    id: "marketing",
    label: "Marketing",
    summary: "Brands, campaigns and search visibility measured in leads and revenue.",
    groups: ["brand-launch", "social-paid-ads", "search-local"],
  },
  development: {
    id: "development",
    label: "Development",
    summary: "Websites, mobile apps and custom software built around a business goal.",
    groups: ["web", "mobile", "software"],
  },
};

export const CASE_STUDY_CATEGORY_ORDER: CaseStudyCategoryId[] = [
  "marketing",
  "development",
];

export const CASE_STUDY_GROUPS: Record<CaseStudyGroupId, CaseStudyGroup> = {
  "brand-launch": {
    id: "brand-launch",
    category: "marketing",
    label: "Brand & Launch",
    summary: "New brands and products introduced to the market with a plan.",
  },
  "social-paid-ads": {
    id: "social-paid-ads",
    category: "marketing",
    label: "Social & Paid Ads",
    summary: "Social content and paid campaigns that bring in qualified leads.",
  },
  "search-local": {
    id: "search-local",
    category: "marketing",
    label: "Search & Local Presence",
    summary: "SEO and local listings that get a business found nearby.",
  },
  web: {
    id: "web",
    category: "development",
    label: "Web",
    summary: "Websites and portals rebuilt to load fast and convert.",
  },
  mobile: {
    id: "mobile",
    category: "development",
    label: "Mobile",
    summary: "iOS and Android apps people open every day.",
  },
  software: {
    id: "software",
    category: "development",
    label: "Software (Web & Desktop Apps)",
    summary: "Custom platforms that replace disconnected tools and paperwork.",
  },
};

/* ── Helpers ──────────────────────────────────────────────────────────────── */

export const CASE_STUDIES_PATH = "/case-studies";

export const caseStudyHref = (slug: string) => `${CASE_STUDIES_PATH}/${slug}`;

export const caseStudyCategoryHref = (id: CaseStudyCategoryId) =>
  `${CASE_STUDIES_PATH}?category=${id}`;

export const caseStudyGroupHref = (id: CaseStudyGroupId) =>
  `${CASE_STUDIES_PATH}?group=${id}`;

export const isCaseStudyCategoryId = (
  value: string | null | undefined,
): value is CaseStudyCategoryId =>
  !!value && Object.hasOwn(CASE_STUDY_CATEGORIES, value);

export const isCaseStudyGroupId = (
  value: string | null | undefined,
): value is CaseStudyGroupId =>
  !!value && Object.hasOwn(CASE_STUDY_GROUPS, value);

/** The group a study belongs to and the category that group sits in. */
export function getCaseStudyTaxonomy(study: Pick<CaseStudy, "group">) {
  const group = CASE_STUDY_GROUPS[study.group];
  return { group, category: CASE_STUDY_CATEGORIES[group.category] };
}

/** Only the card fields, to keep client payloads small. */
export const toCaseStudyCard = ({
  slug,
  title,
  client,
  group,
  industry,
  summary,
  cover,
  results,
  featured,
}: CaseStudyCardData): CaseStudyCardData => ({
  slug,
  title,
  client,
  group,
  industry,
  summary,
  cover,
  results,
  featured,
});
