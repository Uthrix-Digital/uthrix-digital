import { cacheLife, cacheTag } from "next/cache";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { z } from "zod";

import type { NavFeatureCard } from "@/components/layout/(header)/NavConfig";
import {
  caseStudyHref,
  isCaseStudyGroupId,
  type CaseStudy,
  type CaseStudyCardData,
  type CaseStudyGroupId,
  type CaseStudyImage,
  type CaseStudyRichText,
} from "@/config/caseStudies";
import { client } from "@/sanity/lib/client";
import {
  bodyItemSchema,
  imageUrl,
  optional,
  rawImageSchema,
  type PostBodyItem,
  type RawImage,
} from "@/sanity/lib/posts";
import { CASE_STUDIES_QUERY } from "@/sanity/lib/queries";

/*
 * Server-only: reads case studies from Sanity. Import it from Server
 * Components, the sitemap and llms.ts, never from a Client Component.
 * Types and URL helpers live in src/config/caseStudies.ts.
 */

/** Cache tag for every case study read. The Sanity webhook clears it. */
export const CASE_STUDIES_CACHE_TAG = "case-studies";

// ── Images ──────────────────────────────────────────────────────────────

const hotspotSchema = z.object({ x: z.number(), y: z.number() });

function toImage(
  image: RawImage | undefined,
  width: number,
  fallbackAlt: string,
): CaseStudyImage | undefined {
  if (!image?.asset) return undefined;
  const { asset } = image;
  const w = Math.min(asset.width ?? width, width);
  const ratio = asset.width && asset.height ? asset.height / asset.width : 9 / 16;
  const hotspot = hotspotSchema.safeParse(image.hotspot);
  return {
    src: imageUrl(image, w),
    alt: image.alt ?? fallbackAlt,
    width: w,
    height: Math.round(w * ratio),
    lqip: asset.lqip,
    caption: image.caption,
    position: hotspot.success
      ? `${Math.round(hotspot.data.x * 100)}% ${Math.round(hotspot.data.y * 100)}%`
      : undefined,
  };
}

const richText = optional(z.array(bodyItemSchema)).transform(
  (items): CaseStudyRichText =>
    (items ?? []).filter((item): item is PostBodyItem => item !== null),
);

const strings = optional(z.array(z.string().min(1))).transform((items) => items ?? []);

const groupSchema = z.custom<CaseStudyGroupId>((value) => isCaseStudyGroupId(value as string), {
  message: "Unknown group",
});

// ── Case study ──────────────────────────────────────────────────────────

const caseStudySchema = z
  .object({
    slug: z.string().min(1),
    title: z.string().min(1),
    client: z.string().min(1),
    clientLogo: optional(rawImageSchema),
    group: groupSchema,
    industry: z.string().min(1),
    location: optional(z.string()),
    year: optional(z.number().int()),
    duration: optional(z.string()),
    services: strings,
    team: strings,
    summary: z.string().min(1),
    liveUrl: optional(z.string().url()),
    featured: z.boolean().catch(false),
    coverImage: rawImageSchema,
    gallery: optional(z.array(rawImageSchema)),
    challenge: richText,
    goals: strings,
    process: optional(
      z.array(z.object({ title: z.string().min(1), description: optional(z.string()) })),
    ),
    solution: richText,
    features: optional(
      z.array(
        z.object({
          title: z.string().min(1),
          description: optional(z.string()),
          image: optional(rawImageSchema),
        }),
      ),
    ),
    deliverables: strings,
    technologies: strings,
    results: z
      .array(
        z.object({
          value: z.string().min(1),
          metric: z.string().min(1),
          context: optional(z.string()),
        }),
      )
      .min(1),
    resultsSummary: richText,
    testimonial: optional(
      z.object({
        quote: optional(z.string()),
        name: optional(z.string()),
        role: optional(z.string()),
        photo: optional(rawImageSchema),
      }),
    ),
    seoTitle: optional(z.string()),
    seoDescription: optional(z.string()),
    seoImage: optional(rawImageSchema),
  })
  .transform((raw): CaseStudy | null => {
    const cover = toImage(raw.coverImage, 2400, raw.title);
    if (!cover) return null;
    const share = raw.seoImage?.asset ? raw.seoImage : raw.coverImage;
    const { testimonial } = raw;

    return {
      slug: raw.slug,
      title: raw.title,
      client: raw.client,
      clientLogo: toImage(raw.clientLogo, 480, raw.client),
      group: raw.group,
      industry: raw.industry,
      location: raw.location,
      year: raw.year,
      duration: raw.duration,
      services: raw.services,
      team: raw.team,
      summary: raw.summary,
      liveUrl: raw.liveUrl,
      featured: raw.featured,
      cover,
      gallery: (raw.gallery ?? []).flatMap((image) => {
        const parsed = toImage(image, 2000, raw.title);
        return parsed ? [parsed] : [];
      }),
      challenge: raw.challenge,
      goals: raw.goals,
      process: raw.process ?? [],
      solution: raw.solution,
      features: (raw.features ?? []).map((feature) => ({
        title: feature.title,
        description: feature.description,
        image: toImage(feature.image, 1600, feature.title),
      })),
      deliverables: raw.deliverables,
      technologies: raw.technologies,
      results: raw.results,
      resultsSummary: raw.resultsSummary,
      testimonial:
        testimonial?.quote && testimonial.name
          ? {
              quote: testimonial.quote,
              name: testimonial.name,
              role: testimonial.role,
              photo: testimonial.photo?.asset
                ? imageUrl(testimonial.photo, 160, 160)
                : undefined,
            }
          : undefined,
      seo: {
        title: raw.seoTitle ?? raw.title,
        description: raw.seoDescription ?? raw.summary,
        image: imageUrl(share, 1200, 630),
      },
    };
  });

/**
 * Every published case study, in display order.
 *
 * Cached until the Sanity webhook clears the "case-studies" tag (see
 * src/app/api/revalidate/route.ts), and at most for a day.
 *
 * A case study that doesn't match the schema is skipped and logged
 * instead of breaking the whole page. If Sanity can't be reached during a
 * build, the build carries on with no case studies (see the catch below).
 */
async function fetchCaseStudies(): Promise<CaseStudy[]> {
  "use cache";
  cacheTag(CASE_STUDIES_CACHE_TAG);

  let raw: unknown;
  try {
    raw = await client.fetch(CASE_STUDIES_QUERY, {}, { perspective: "published" });
  } catch (error) {
    // At runtime, rethrow: Next.js keeps serving the last good (stale) case
    // studies and retries later, which beats replacing them with nothing.
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;

    // During a build, a Sanity outage must not fail the whole deploy. Ship
    // without case studies and a short cache, so they fill in about a minute
    // after Sanity is back, without another deploy.
    cacheLife({ stale: 60, revalidate: 60, expire: 300 });
    console.error(
      "[sanity] Could not load case studies during the build; deploying without them. " +
        "They will appear once Sanity is reachable again.",
      error,
    );
    return [];
  }
  cacheLife("days");

  return z
    .array(z.unknown())
    .parse(raw)
    .flatMap((item) => {
      const parsed = caseStudySchema.safeParse(item);
      if (parsed.success && parsed.data) return [parsed.data];
      const slug = (item as { slug?: unknown } | null)?.slug;
      const reason = parsed.success
        ? "coverImage: missing image"
        : parsed.error.issues
            .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
            .join("; ");
      console.error(`Skipping Sanity case study "${String(slug)}": ${reason}`);
      return [];
    });
}

/** Case studies in display order. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  return fetchCaseStudies();
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  return (await getCaseStudies()).find((study) => study.slug === slug);
}

/** Featured studies first, topped up with the rest if there are too few. */
export async function getFeaturedCaseStudies(limit = 3): Promise<CaseStudyCardData[]> {
  const studies = await getCaseStudies();
  return [
    ...studies.filter((study) => study.featured),
    ...studies.filter((study) => !study.featured),
  ].slice(0, limit);
}

/** The study after this one in list order, wrapping at the end. */
export async function getNextCaseStudy(slug: string): Promise<CaseStudy | undefined> {
  const studies = await getCaseStudies();
  const index = studies.findIndex((study) => study.slug === slug);
  if (index === -1 || studies.length < 2) return undefined;
  return studies[(index + 1) % studies.length];
}

/**
 * Cards for the "Featured case studies" column of the navbar menu. The
 * header is on every page, so if Sanity fails here the menu simply shows
 * no cards rather than taking the page down.
 */
export async function getCaseStudyNavCards(limit = 3): Promise<NavFeatureCard[]> {
  try {
    return (await getFeaturedCaseStudies(limit)).map((study) => ({
      title: study.title,
      caption: study.client,
      href: caseStudyHref(study.slug),
      image: { src: study.cover.src, alt: study.cover.alt },
    }));
  } catch (error) {
    console.error("[sanity] Could not load case studies for the navbar.", error);
    return [];
  }
}
