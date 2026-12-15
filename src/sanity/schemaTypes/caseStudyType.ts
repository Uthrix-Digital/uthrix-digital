import {CaseIcon} from '@sanity/icons/Case'
import {ChartUpwardIcon} from '@sanity/icons/ChartUpward'
import {CommentIcon} from '@sanity/icons/Comment'
import {ImageIcon} from '@sanity/icons/Image'
import {OlistIcon} from '@sanity/icons/Olist'
import {SparklesIcon} from '@sanity/icons/Sparkles'
import {defineArrayMember, defineField, defineType} from 'sanity'

import {
  CASE_STUDY_CATEGORIES,
  CASE_STUDY_CATEGORY_ORDER,
  CASE_STUDY_GROUPS,
} from '../../config/caseStudies'

/** Group choices in filter order, labelled with their category. */
const GROUP_OPTIONS = CASE_STUDY_CATEGORY_ORDER.flatMap((categoryId) =>
  CASE_STUDY_CATEGORIES[categoryId].groups.map((groupId) => ({
    title: `${CASE_STUDY_CATEGORIES[categoryId].label} › ${CASE_STUDY_GROUPS[groupId].label}`,
    value: groupId,
  })),
)

const altField = defineField({
  name: 'alt',
  title: 'Alternative text',
  type: 'string',
  description: 'Describe the image for people who cannot see it.',
  validation: (rule) => rule.required(),
})

/** Short tag-style list of strings (services, technologies, …). */
const tags = (name: string, title: string, group: string, description: string) =>
  defineField({
    name,
    title,
    type: 'array',
    group,
    description,
    of: [defineArrayMember({type: 'string'})],
    options: {layout: 'tags'},
  })

/**
 * A case study at /case-studies/<slug>. Read by src/sanity/lib/caseStudies.ts,
 * which maps it to the `CaseStudy` type in src/config/caseStudies.ts.
 *
 * Only what a card needs is required; every other section is hidden on the
 * site while it is empty.
 */
export const caseStudyType = defineType({
  name: 'caseStudy',
  title: 'Case study',
  type: 'document',
  icon: CaseIcon,
  groups: [
    {name: 'overview', title: 'Overview', default: true},
    {name: 'media', title: 'Media'},
    {name: 'story', title: 'Story'},
    {name: 'results', title: 'Results'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    // ── Overview ──────────────────────────────────────────────────────
    defineField({
      name: 'title',
      type: 'string',
      group: 'overview',
      description: 'The headline, e.g. "Building an online toy store for Sri Lankan parents".',
      validation: (rule) => [
        rule.required(),
        rule.max(90).warning('Long titles get cut off on cards.'),
      ],
    }),
    defineField({
      name: 'slug',
      type: 'slug',
      group: 'overview',
      description: 'The web address: /case-studies/<slug>. Do not change it after publishing.',
      options: {source: 'title', maxLength: 96},
      validation: (rule) =>
        rule.required().custom((slug) => {
          if (!slug?.current) return true
          return (
            /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.current) ||
            'Use lowercase letters, numbers and single hyphens only.'
          )
        }),
    }),
    defineField({
      name: 'client',
      title: 'Client name',
      type: 'string',
      group: 'overview',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'clientLogo',
      type: 'image',
      group: 'overview',
      description: 'Optional. Transparent PNG or SVG works best.',
      fields: [altField],
    }),
    defineField({
      name: 'group',
      title: 'Service',
      type: 'string',
      group: 'overview',
      description: 'Where it sits in the case studies filter and menu.',
      options: {list: GROUP_OPTIONS},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'industry',
      type: 'string',
      group: 'overview',
      description: 'e.g. "E-commerce", "Healthcare", "Hospitality".',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Location / market',
      type: 'string',
      group: 'overview',
      description: 'Optional, e.g. "Sri Lanka".',
    }),
    defineField({
      name: 'year',
      type: 'number',
      group: 'overview',
      description: 'Optional. The year the project launched.',
      validation: (rule) => rule.integer().min(2000).max(2100),
    }),
    defineField({
      name: 'duration',
      type: 'string',
      group: 'overview',
      description: 'Optional, e.g. "10 weeks".',
    }),
    tags('services', 'Services provided', 'overview', 'Optional, e.g. "UX/UI design", "Web development", "SEO".'),
    tags('team', 'Team', 'overview', 'Optional. The roles involved, e.g. "Project manager", "2 developers".'),
    defineField({
      name: 'summary',
      type: 'text',
      rows: 3,
      group: 'overview',
      description: 'One or two sentences. Shown on cards, in the menu and in search results.',
      validation: (rule) => [
        rule.required(),
        rule.max(220).warning('Keep it under about 200 characters.'),
      ],
    }),
    defineField({
      name: 'liveUrl',
      title: 'Live project URL',
      type: 'url',
      group: 'overview',
      description: 'Optional. Adds a "Visit the live project" button.',
    }),
    defineField({
      name: 'featured',
      type: 'boolean',
      group: 'overview',
      description: 'Show in the navbar menu and on the home page.',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Display order',
      type: 'number',
      group: 'overview',
      description: 'Lower numbers come first. Leave empty to list it after the numbered ones, newest first.',
    }),

    // ── Media ─────────────────────────────────────────────────────────
    defineField({
      name: 'coverImage',
      type: 'image',
      group: 'media',
      description:
        'Shown on cards, at the top of the page and when shared. Landscape, at least 2000 px wide. Set the hotspot on the important part.',
      options: {hotspot: true},
      fields: [altField],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'gallery',
      type: 'array',
      group: 'media',
      description: 'Optional screenshots shown after the story. Mix desktop and mobile views.',
      of: [
        defineArrayMember({
          type: 'image',
          icon: ImageIcon,
          options: {hotspot: true},
          fields: [
            altField,
            defineField({name: 'caption', type: 'string', description: 'Optional.'}),
          ],
        }),
      ],
      options: {layout: 'grid'},
    }),

    // ── Story ─────────────────────────────────────────────────────────
    defineField({
      name: 'challenge',
      title: 'The challenge',
      type: 'blockContent',
      group: 'story',
      description: 'Where the client started and what was in the way.',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'goals',
      type: 'array',
      group: 'story',
      description: 'Optional. 2 to 5 short goals the project set out to reach.',
      of: [defineArrayMember({type: 'string'})],
    }),
    defineField({
      name: 'process',
      title: 'Our approach',
      type: 'array',
      group: 'story',
      description: 'Optional. The steps we took, in order (e.g. Discovery, Design, Build, Launch).',
      of: [
        defineArrayMember({
          name: 'processStep',
          type: 'object',
          icon: OlistIcon,
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', type: 'text', rows: 3}),
          ],
          preview: {select: {title: 'title', subtitle: 'description'}},
        }),
      ],
    }),
    defineField({
      name: 'solution',
      title: 'Our solution',
      type: 'blockContent',
      group: 'story',
      description: 'What we did about it. Add headings, lists and images as needed.',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: 'features',
      title: 'Key features',
      type: 'array',
      group: 'story',
      description: 'Optional. The standout things we built, each with an optional screenshot.',
      of: [
        defineArrayMember({
          name: 'feature',
          type: 'object',
          icon: SparklesIcon,
          fields: [
            defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
            defineField({name: 'description', type: 'text', rows: 2}),
            defineField({
              name: 'image',
              type: 'image',
              options: {hotspot: true},
              fields: [altField],
            }),
          ],
          preview: {select: {title: 'title', subtitle: 'description', media: 'image'}},
        }),
      ],
    }),
    defineField({
      name: 'deliverables',
      title: 'What we delivered',
      type: 'array',
      group: 'story',
      description: 'Optional. One short item each.',
      of: [defineArrayMember({type: 'string'})],
    }),
    tags('technologies', 'Tools & technologies', 'story', 'Optional, e.g. "Next.js", "Tailwind CSS".'),

    // ── Results ───────────────────────────────────────────────────────
    defineField({
      name: 'results',
      title: 'Headline results',
      type: 'array',
      group: 'results',
      description: '1 to 4 numbers. The first one leads on cards.',
      of: [
        defineArrayMember({
          name: 'result',
          type: 'object',
          icon: ChartUpwardIcon,
          fields: [
            defineField({
              name: 'value',
              type: 'string',
              description: 'The number itself, e.g. "+385%" or "Top 3". Keep it short.',
              validation: (rule) => [rule.required(), rule.max(12).warning('Short values read best.')],
            }),
            defineField({
              name: 'metric',
              type: 'string',
              description: 'What it measures, e.g. "Online orders".',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'context',
              type: 'string',
              description: 'Optional, e.g. "in the first 3 months".',
            }),
          ],
          preview: {
            select: {value: 'value', metric: 'metric', context: 'context'},
            prepare: ({value, metric, context}) => ({title: `${value ?? ''} ${metric ?? ''}`, subtitle: context}),
          },
        }),
      ],
      validation: (rule) => [rule.required().min(1), rule.max(4)],
    }),
    defineField({
      name: 'resultsSummary',
      title: 'Results write-up',
      type: 'blockContent',
      group: 'results',
      description: 'Optional. The story behind the numbers.',
    }),
    defineField({
      name: 'testimonial',
      type: 'object',
      group: 'results',
      icon: CommentIcon,
      description: 'Optional. Only with the client’s permission.',
      options: {collapsible: true, collapsed: false},
      fields: [
        defineField({name: 'quote', type: 'text', rows: 4}),
        defineField({name: 'name', type: 'string'}),
        defineField({name: 'role', type: 'string', description: 'e.g. "Founder, kokokids".'}),
        defineField({
          name: 'photo',
          type: 'image',
          options: {hotspot: true},
          fields: [altField],
        }),
      ],
      validation: (rule) =>
        rule.custom((value: {quote?: string; name?: string} | undefined) => {
          if (!value?.quote) return true
          return value.name ? true : 'Add the name of the person quoted.'
        }),
    }),

    // ── SEO ───────────────────────────────────────────────────────────
    defineField({
      name: 'seoTitle',
      title: 'SEO title',
      type: 'string',
      group: 'seo',
      description: 'Optional. Defaults to the title.',
      validation: (rule) => rule.max(70).warning('Search engines cut titles at about 60-70 characters.'),
    }),
    defineField({
      name: 'seoDescription',
      title: 'SEO description',
      type: 'text',
      rows: 3,
      group: 'seo',
      description: 'Optional. Defaults to the summary.',
      validation: (rule) => rule.max(200).warning('Search engines show about 155-200 characters.'),
    }),
    defineField({
      name: 'seoImage',
      title: 'Share image',
      type: 'image',
      group: 'seo',
      description: 'Optional. Defaults to the cover image. 1200×630 works best.',
      fields: [altField],
    }),
  ],
  orderings: [
    {
      title: 'Display order',
      name: 'displayOrder',
      by: [
        {field: 'order', direction: 'asc'},
        {field: '_createdAt', direction: 'desc'},
      ],
    },
  ],
  preview: {
    select: {title: 'title', client: 'client', group: 'group', featured: 'featured', media: 'coverImage'},
    prepare({title, client, group, featured, media}) {
      const label = CASE_STUDY_GROUPS[group as keyof typeof CASE_STUDY_GROUPS]?.label
      return {
        title,
        media,
        subtitle: [featured ? 'Featured' : null, client, label].filter(Boolean).join(' · '),
      }
    },
  },
})
