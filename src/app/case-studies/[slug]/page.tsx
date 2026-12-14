import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/(ServicePage)/Reveal";
import {
  CASE_STUDIES_PATH,
  caseStudyCategoryHref,
  caseStudyGroupHref,
  caseStudyHref,
  getCaseStudyTaxonomy,
  toCaseStudyCard,
} from "@/config/caseStudies";
import { getCaseStudies, getCaseStudy, getNextCaseStudy } from "@/sanity/lib/caseStudies";
import { JsonLd } from "@/components/shared/JsonLd";
import { pageOpenGraph } from "@/lib/metadata";
import { breadcrumbSchema, caseStudySchema } from "@/lib/schema";
import { CaseStudyNext } from "./_components/CaseStudyNext";
import { CaseStudyResults } from "./_components/CaseStudyResults";
import { CaseStudyRichText } from "./_components/CaseStudyRichText";

// Every slug is prerendered below, so reading `params` never blocks for long.
export const instant = false;

interface CaseStudyRouteProps {
  params: Promise<{ slug: string }>;
}

const SECTION =
  "mx-auto w-full max-w-[100rem] px-[clamp(1.25rem,5vw,5rem)] py-[clamp(3.5rem,8vw,8rem)]";
const SECTION_TITLE =
  "font-archivo-black text-[clamp(2.25rem,5.5vw,5rem)] uppercase leading-[0.88] tracking-[-0.07em]";
const STORY_GRID = "grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16";
const STORY_TEXT =
  "max-w-3xl text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold leading-[1.25] tracking-[-0.03em]";
const EYEBROW = "nav-panel-label";

/** Never a real slug: it resolves to the 404 page. */
const PLACEHOLDER_SLUG = "coming-soon";

export async function generateStaticParams() {
  // Cache Components rejects an empty list, so prerender one placeholder
  // until the first case study is published. Studies published later are
  // rendered on their first visit and cached.
  const studies = await getCaseStudies();
  return studies.length > 0
    ? studies.map(({ slug }) => ({ slug }))
    : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({
  params,
}: CaseStudyRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};

  return {
    title: `${study.seo.title} | Case Study | Uthrix Digital`,
    description: study.seo.description,
    alternates: { canonical: caseStudyHref(study.slug) },
    openGraph: pageOpenGraph({
      type: "article",
      title: study.seo.title,
      description: study.seo.description,
      url: caseStudyHref(study.slug),
      images: [{ url: study.seo.image, width: 1200, height: 630, alt: study.cover.alt }],
    }),
  };
}

export default async function CaseStudyRoute({ params }: CaseStudyRouteProps) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) notFound();

  const { category, group } = getCaseStudyTaxonomy(study);
  const next = await getNextCaseStudy(study.slug);

  const facts = [
    { label: "Client", value: study.client },
    { label: "Industry", value: study.industry },
    { label: "Discipline", value: category.label },
    { label: "Service", value: group.label },
    study.location && { label: "Market", value: study.location },
    study.year && { label: "Launched", value: String(study.year) },
    study.duration && { label: "Timeline", value: study.duration },
    study.team.length > 0 && { label: "Team", value: study.team.join(", ") },
  ].filter((fact): fact is { label: string; value: string } => Boolean(fact));

  // Story sections are numbered in the order they appear, skipping empty ones.
  const sections = [
    "challenge",
    study.process.length > 0 && "approach",
    "solution",
    study.features.length > 0 && "features",
    study.resultsSummary.length > 0 && "results",
  ].filter(Boolean) as string[];
  const number = (id: string) => String(sections.indexOf(id) + 1).padStart(2, "0");

  return (
    <article className="bg-background text-foreground">
      <JsonLd
        data={caseStudySchema({
          title: study.title,
          description: study.summary,
          path: caseStudyHref(study.slug),
          image: study.seo.image,
          client: study.client,
          industry: study.industry,
          results: study.results,
          technologies: study.technologies,
        })}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Case studies", path: CASE_STUDIES_PATH },
          { name: study.title, path: caseStudyHref(study.slug) },
        ])}
      />
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <header className="mx-auto w-full max-w-[100rem] px-[clamp(1.25rem,5vw,5rem)] pb-[clamp(2.5rem,5vw,4rem)] pt-32 lg:pt-40">
        <Reveal immediate>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <Link
              href={CASE_STUDIES_PATH}
              className="inline-flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <ArrowLeft aria-hidden="true" className="size-3.5" />
              Case studies
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href={caseStudyCategoryHref(category.id)}
              className="transition-colors hover:text-foreground"
            >
              {category.label}
            </Link>
            <span aria-hidden="true">·</span>
            <Link
              href={caseStudyGroupHref(group.id)}
              className="text-brand-text underline-offset-4 hover:underline"
            >
              {group.label}
            </Link>
          </p>
          {study.clientLogo && (
            <Image
              src={study.clientLogo.src}
              alt={study.clientLogo.alt}
              width={study.clientLogo.width ?? 240}
              height={study.clientLogo.height ?? 80}
              className="mt-8 h-10 w-auto object-contain object-left sm:h-12"
            />
          )}
          <h1 className="font-archivo-black mt-6 max-w-[18ch] text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-[0.88] tracking-[-0.07em]">
            {study.title}
          </h1>
        </Reveal>

        <div className="mt-[clamp(2rem,5vw,4rem)] grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:items-end lg:gap-16">
          <Reveal immediate delay={0.1}>
            <p className={STORY_TEXT}>{study.summary}</p>
            {study.services.length > 0 && (
              <ul aria-label="Services provided" className="mt-8 flex flex-wrap gap-2">
                {study.services.map((service) => (
                  <li
                    key={service}
                    className="rounded-full border border-foreground/20 px-4 py-1.5 text-sm font-semibold"
                  >
                    {service}
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <Reveal immediate delay={0.2}>
            <dl className="grid grid-cols-2 gap-x-6 border-t border-border">
              {facts.map((fact) => (
                <div key={fact.label} className="pt-5">
                  <dt className={EYEBROW}>{fact.label}</dt>
                  <dd className="mt-2 text-base font-semibold leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
            {study.liveUrl && (
              <a
                href={study.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-base font-semibold text-background transition-colors hover:bg-brand hover:text-brand-foreground"
              >
                Visit the live project
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            )}
          </Reveal>
        </div>
      </header>

      {/* ── Cover ────────────────────────────────────────────────────── */}
      <div className="mx-auto w-full max-w-[100rem] px-[clamp(1.25rem,5vw,5rem)] pb-[clamp(3rem,6vw,6rem)]">
        <Reveal immediate delay={0.25}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-card-lg bg-surface-raised sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src={study.cover.src}
              alt={study.cover.alt}
              fill
              priority
              sizes="(min-width: 100rem) 1440px, 92vw"
              placeholder={study.cover.lqip ? "blur" : "empty"}
              blurDataURL={study.cover.lqip}
              style={{ objectPosition: study.cover.position }}
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>

      <CaseStudyResults results={study.results} />

      {/* ── Challenge ────────────────────────────────────────────────── */}
      <section aria-labelledby="case-study-challenge">
        <div className={`${SECTION} ${STORY_GRID}`}>
          <Reveal>
            <p className={EYEBROW}>{number("challenge")} · Where they started</p>
            <h2 id="case-study-challenge" className={`${SECTION_TITLE} mt-4`}>
              The challenge
            </h2>
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <CaseStudyRichText value={study.challenge} />
            </Reveal>
            {study.goals.length > 0 && (
              <>
                <p className={`${EYEBROW} mt-12`}>The goals</p>
                <ul className="mt-5 grid gap-3">
                  {study.goals.map((goal, i) => (
                    <li key={goal}>
                      <Reveal
                        delay={i * 0.05}
                        className="flex gap-4 border-t border-border pt-4 text-lg font-semibold leading-snug tracking-[-0.02em]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-2.5 shrink-0 rounded-full bg-brand-bright"
                        />
                        {goal}
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Approach (optional) ──────────────────────────────────────── */}
      {study.process.length > 0 && (
        <section aria-labelledby="case-study-approach" className="border-t border-border">
          <div className={SECTION}>
            <Reveal>
              <p className={EYEBROW}>{number("approach")} · How we worked</p>
              <h2 id="case-study-approach" className={`${SECTION_TITLE} mt-4`}>
                Our approach
              </h2>
            </Reveal>
            <ol className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-4 sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
              {study.process.map((step, i) => (
                <li key={step.title}>
                  <Reveal
                    delay={i * 0.06}
                    className="flex h-full flex-col gap-4 rounded-card-lg border border-border p-6"
                  >
                    <span className="font-mono text-xs text-brand-text">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    {step.description && (
                      <p className="text-base leading-relaxed text-foreground/70">
                        {step.description}
                      </p>
                    )}
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {/* ── Solution ─────────────────────────────────────────────────── */}
      <section
        aria-labelledby="case-study-solution"
        className="border-t border-border bg-surface-raised"
      >
        <div className={`${SECTION} ${STORY_GRID}`}>
          <Reveal>
            <p className={EYEBROW}>{number("solution")} · What we did</p>
            <h2 id="case-study-solution" className={`${SECTION_TITLE} mt-4`}>
              Our solution
            </h2>
          </Reveal>
          <div>
            <Reveal delay={0.08}>
              <CaseStudyRichText value={study.solution} />
            </Reveal>

            {study.deliverables.length > 0 && (
              <>
                <p className={`${EYEBROW} mt-12`}>What we delivered</p>
                <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                  {study.deliverables.map((item, i) => (
                    <li key={item}>
                      <Reveal
                        delay={i * 0.05}
                        className="flex h-full gap-4 rounded-card-lg border border-border bg-background p-5 sm:p-6"
                      >
                        <span className="font-mono text-xs leading-7 text-brand-text">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="text-lg font-semibold leading-snug tracking-[-0.02em]">
                          {item}
                        </span>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </>
            )}

            {study.technologies.length > 0 && (
              <>
                <p className={`${EYEBROW} mt-12`}>Tools &amp; technologies</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {study.technologies.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-foreground/20 bg-background px-4 py-1.5 text-sm font-semibold"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ── Key features (optional) ──────────────────────────────────── */}
      {study.features.length > 0 && (
        <section aria-labelledby="case-study-features" className="border-t border-border">
          <div className={SECTION}>
            <Reveal>
              <p className={EYEBROW}>{number("features")} · What stands out</p>
              <h2 id="case-study-features" className={`${SECTION_TITLE} mt-4`}>
                Key features
              </h2>
            </Reveal>
            <ul className="mt-[clamp(2rem,4vw,3.5rem)] grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {study.features.map((feature, i) => (
                <li key={feature.title}>
                  <Reveal
                    delay={(i % 3) * 0.06}
                    className="flex h-full flex-col overflow-hidden rounded-card-lg border border-border bg-background"
                  >
                    {feature.image && (
                      <div className="relative aspect-[16/10] bg-surface-raised">
                        <Image
                          src={feature.image.src}
                          alt={feature.image.alt}
                          fill
                          sizes="(min-width: 75rem) 30vw, (min-width: 48rem) 50vw, 100vw"
                          placeholder={feature.image.lqip ? "blur" : "empty"}
                          blurDataURL={feature.image.lqip}
                          style={{ objectPosition: feature.image.position }}
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="flex flex-1 flex-col gap-3 p-6">
                      <h3 className="text-xl font-semibold leading-snug tracking-[-0.02em]">
                        {feature.title}
                      </h3>
                      {feature.description && (
                        <p className="text-base leading-relaxed text-foreground/70">
                          {feature.description}
                        </p>
                      )}
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ── Gallery (optional) ───────────────────────────────────────── */}
      {study.gallery.length > 0 && (
        <section aria-label="Project gallery" className="border-t border-border">
          <ul className={`${SECTION} grid gap-4 md:grid-cols-2`}>
            {study.gallery.map((image, i) => (
              <li
                key={image.src}
                className={
                  // A lone last image spans the full row.
                  i === study.gallery.length - 1 && i % 2 === 0 ? "md:col-span-2" : ""
                }
              >
                <Reveal delay={(i % 2) * 0.06}>
                  <figure>
                    <div className="relative aspect-[16/10] overflow-hidden rounded-card-lg bg-surface-raised">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(min-width: 48rem) 50vw, 100vw"
                        placeholder={image.lqip ? "blur" : "empty"}
                        blurDataURL={image.lqip}
                        style={{ objectPosition: image.position }}
                        className="object-cover"
                      />
                    </div>
                    {image.caption && (
                      <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {image.caption}
                      </figcaption>
                    )}
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ── Results write-up (optional) ──────────────────────────────── */}
      {study.resultsSummary.length > 0 && (
        <section
          aria-labelledby="case-study-outcome"
          className="border-t border-border bg-surface-raised"
        >
          <div className={`${SECTION} ${STORY_GRID}`}>
            <Reveal>
              <p className={EYEBROW}>{number("results")} · What changed</p>
              <h2 id="case-study-outcome" className={`${SECTION_TITLE} mt-4`}>
                The results
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <CaseStudyRichText value={study.resultsSummary} />
            </Reveal>
          </div>
        </section>
      )}

      {/* ── Testimonial (optional) ───────────────────────────────────── */}
      {study.testimonial && (
        <section aria-label="Client testimonial" className="border-t border-border">
          <Reveal className={SECTION}>
            <figure className="max-w-5xl">
              <span
                aria-hidden="true"
                className="block size-3 rounded-full bg-brand-bright"
              />
              <blockquote className="mt-8 text-[clamp(1.5rem,3.4vw,3rem)] font-semibold leading-[1.15] tracking-[-0.035em]">
                “{study.testimonial.quote}”
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {study.testimonial.photo && (
                  <Image
                    src={study.testimonial.photo}
                    alt=""
                    width={48}
                    height={48}
                    className="size-12 rounded-full object-cover"
                  />
                )}
                <span>
                  <span className="text-foreground">{study.testimonial.name}</span>
                  {study.testimonial.role && ` · ${study.testimonial.role}`}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </section>
      )}

      {next && <CaseStudyNext study={toCaseStudyCard(next)} />}
    </article>
  );
}
