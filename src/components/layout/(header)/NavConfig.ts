import { NODES } from "@/app/growth-map/(GrowthPathMap)/data/nodes";
import { BLOG_PATH } from "@/config/blog";
import { companyHref } from "@/config/company";
import { CURATED_BUNDLES } from "@/app/growth-map/(GrowthPathMap)/data/resolver";
import {
  AUDIENCES,
  AUDIENCE_ORDER,
  STAGES,
  STAGE_ORDER,
  audienceHref,
  stageHref,
} from "@/config/audiences";
import {
  CASE_STUDIES_PATH,
  CASE_STUDY_CATEGORIES,
  CASE_STUDY_CATEGORY_ORDER,
  CASE_STUDY_GROUPS,
  caseStudyCategoryHref,
} from "@/config/caseStudies";

/** Curated combinations promoted in the "How we grow you" menu. */
const FEATURED_BUNDLES = [
  "Look pro online",
  "Fast leads",
  "Found everywhere",
  "Zero to growing",
];

export type NavItem = {
  label: string;
  href: string;
  /** Shown in the mega-menu detail column while this link is hovered. */
  description: string;
  /** Small line under the link, e.g. the sub-types it covers. */
  sub?: string;
};

export type NavSecondary = {
  /** Small mono label above the list. */
  label: string;
  items: NavItem[];
};

export type NavFeatureCard = {
  title: string;
  /** Small line under the title, e.g. the client. */
  caption: string;
  href: string;
  image: { src: string; alt: string };
};

export type NavFeature = {
  /** Small mono label above the cards. */
  label: string;
  viewAll: { label: string; href: string };
  cards: NavFeatureCard[];
};

export type NavMenu = {
  id: string;
  label: string;
  /** Small mono label above the detail column. */
  eyebrow: string;
  title: string;
  description: string;
  items: NavItem[];
  /** A second, smaller list in the detail column (e.g. the stage selector). */
  secondary?: NavSecondary;
  /** Thumbnail cards in the detail column (e.g. featured case studies). */
  featured?: NavFeature;
  /** Render the social links under the detail column. */
  showSocials?: boolean;
};

export const navMenus: NavMenu[] = [
  {
    id: "forwhoom",
    label: "Who we help",
    eyebrow: "Who we help",
    title: "Start from where you are.",
    description:
      "Pick your kind of business to see the plan built for it, or start from where you are today and we'll ask about your business next.",
    items: AUDIENCE_ORDER.map((id) => ({
      label: AUDIENCES[id].label,
      href: audienceHref(id),
      description: AUDIENCES[id].summary,
      sub: AUDIENCES[id].subTypes.join(" · "),
    })),
    secondary: {
      label: "Where are you today?",
      items: STAGE_ORDER.map((id) => ({
        label: STAGES[id].label,
        href: stageHref(id),
        description: STAGES[id].summary,
      })),
    },
  },
  {
    id: "services",
    label: "What we do",
    eyebrow: "What we do",
    title: "Seven dots. One growth path.",
    description:
      "From a clear strategy to repeat customers. Pick one area or combine several; each service feeds the next.",
    items: NODES.map((node) => ({
      label: node.label,
      href: node.route,
      description: node.summary,
    })),
  },
  {
    id: "growth",
    label: "How we grow you",
    eyebrow: "Growth paths",
    title: "Connect the dots that fit your goal.",
    description:
      "Start with a ready-made combination or plan your own path around a single business goal.",
    items: [
      {
        label: "Plan your growth path",
        href: "/growth-map",
        description:
          "Connect the services you need into one growth path built around a single business goal.",
      },
      ...FEATURED_BUNDLES.flatMap((title) => {
        const bundle = CURATED_BUNDLES.find((b) => b.title === title);
        return bundle
          ? [
              {
                label: bundle.title,
                href: bundle.href,
                description: bundle.nodes.map((n) => n.label).join(" + "),
              },
            ]
          : [];
      }),
    ],
  },
  {
    id: "work",
    label: "Case studies",
    eyebrow: "Our work",
    title: "Real work. Measured results.",
    description:
      "See the problem, what we built and the numbers that changed. Browse everything or jump to marketing or development.",
    items: [
      {
        label: "All case studies",
        href: CASE_STUDIES_PATH,
        description:
          "Every project in one place, across marketing and development.",
      },
      ...CASE_STUDY_CATEGORY_ORDER.map((id) => ({
        label: CASE_STUDY_CATEGORIES[id].label,
        href: caseStudyCategoryHref(id),
        description: CASE_STUDY_CATEGORIES[id].summary,
        sub: CASE_STUDY_CATEGORIES[id].groups
          .map((group) => CASE_STUDY_GROUPS[group].label)
          .join(" · "),
      })),
    ],
    featured: {
      label: "Featured case studies",
      viewAll: { label: "View all case studies", href: CASE_STUDIES_PATH },
      // Filled from Sanity by the root layout (see withCaseStudyCards).
      cards: [],
    },
  },
  {
    id: "company",
    label: "About",
    eyebrow: "About Uthrix Digital",
    title: "The people behind the growth.",
    description:
      "Meet the team, see what guides our work, read our notes and find out why businesses choose Uthrix Digital.",
    showSocials: true,
    items: [
      {
        label: "Company profile",
        href: companyHref(),
        description:
          "Who we are, how we work with clients and what we do.",
      },
      {
        label: "Team",
        href: companyHref("team"),
        description:
          "The disciplines and people you'll work with, all in one team.",
      },
      {
        label: "Mission & values",
        href: companyHref("mission"),
        description:
          "Why Uthrix exists and the values behind every project.",
      },
      {
        label: "Why Uthrix Digital",
        href: companyHref("why"),
        description:
          "What you can count on when you work with us, in writing.",
      },
      {
        label: "Blog",
        href: BLOG_PATH,
        description:
          "Practical notes on marketing, websites and software.",
      },
      {
        label: "Careers",
        href: "/careers",
        description: "Open roles and how to apply, or introduce yourself.",
      },
      {
        label: "Partners",
        href: "/partners",
        description:
          "For agencies and IT firms with more client work than developers.",
      },
      {
        label: "Contact",
        href: "/contact",
        description:
          "Tell us about your project and we'll get back to you with next steps.",
      },
    ],
  },
];

export const navCta = {
  label: "Book a free 20-min call",
  shortLabel: "Book a call",
  href: "/book-a-call",
};

/** The menus with the featured case study cards (loaded from Sanity) filled in. */
export function withCaseStudyCards(menus: NavMenu[], cards: NavFeatureCard[]): NavMenu[] {
  if (cards.length === 0) return menus;
  return menus.map((menu) =>
    menu.id === "work" && menu.featured
      ? { ...menu, featured: { ...menu.featured, cards } }
      : menu,
  );
}
