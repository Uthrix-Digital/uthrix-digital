import { defineQuery } from "next-sanity";

/**
 * Published posts whose publish date has arrived, newest first.
 * `publishedAt` is a date ("2026-11-24"), and it sorts before any time on
 * the same day from now(), so a post goes live at 00:00 UTC on its date.
 *
 * Images come with their asset id, crop and hotspot (to build sized URLs)
 * plus the size and a tiny blurred preview (LQIP) from the asset metadata.
 */
export const POSTS_QUERY = defineQuery(`
  *[_type == "post" && defined(slug.current) && publishedAt <= now()]
    | order(publishedAt desc) {
      "slug": slug.current,
      title,
      excerpt,
      topic,
      publishedAt,
      updatedAt,
      "featured": coalesce(featured, false),
      coverImage {
        alt,
        caption,
        crop,
        hotspot,
        "asset": asset->{
          _id,
          "lqip": metadata.lqip,
          "width": metadata.dimensions.width,
          "height": metadata.dimensions.height
        }
      },
      keyTakeaways,
      author->{
        name,
        role,
        url,
        bio,
        image {
          crop,
          hotspot,
          "asset": asset->{ _id }
        }
      },
      body[] {
        ...,
        _type == "image" => {
          alt,
          caption,
          crop,
          hotspot,
          "asset": asset->{
            _id,
            "lqip": metadata.lqip,
            "width": metadata.dimensions.width,
            "height": metadata.dimensions.height
          }
        }
      },
      faq[] { _key, question, answer }
    }
`);

/** An image with what the site needs to size and crop it. */
const IMAGE_PROJECTION = `{
  alt,
  caption,
  crop,
  hotspot,
  "asset": asset->{
    _id,
    "lqip": metadata.lqip,
    "width": metadata.dimensions.width,
    "height": metadata.dimensions.height
  }
}`;

/** Rich text with its inline images expanded. */
const RICH_TEXT_PROJECTION = `[] {
  ...,
  _type == "image" => ${IMAGE_PROJECTION}
}`;

/**
 * Published case studies in display order: by `order` (empty last), then
 * newest first.
 */
export const CASE_STUDIES_QUERY = defineQuery(`
  *[_type == "caseStudy" && defined(slug.current)]
    | order(coalesce(order, 999999) asc, _createdAt desc) {
      "slug": slug.current,
      title,
      client,
      clientLogo ${IMAGE_PROJECTION},
      group,
      industry,
      location,
      year,
      duration,
      services,
      team,
      summary,
      liveUrl,
      "featured": coalesce(featured, false),
      coverImage ${IMAGE_PROJECTION},
      gallery[] ${IMAGE_PROJECTION},
      challenge ${RICH_TEXT_PROJECTION},
      goals,
      process[] { title, description },
      solution ${RICH_TEXT_PROJECTION},
      features[] { title, description, image ${IMAGE_PROJECTION} },
      deliverables,
      technologies,
      results[] { value, metric, context },
      resultsSummary ${RICH_TEXT_PROJECTION},
      testimonial { quote, name, role, photo ${IMAGE_PROJECTION} },
      seoTitle,
      seoDescription,
      seoImage ${IMAGE_PROJECTION}
    }
`);
