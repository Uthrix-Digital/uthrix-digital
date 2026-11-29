import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight } from "lucide-react";
import {
  getDestinationHref,
  resolveGoal,
} from "@/app/growth-map/(GrowthPathMap)/data/resolver";
import { Reveal } from "@/components/shared/(ServicePage)/Reveal";
import { ServiceFaq } from "@/components/shared/(ServicePage)/ServiceFaq";
import { InquiryForm } from "@/components/shared/InquiryForm";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  AUDIENCES,
  AUDIENCE_ORDER,
  STAGES,
  STAGE_ORDER,
  audienceHref,
  getAudience,
  type AudienceId,
} from "@/config/audiences";
import type { Market } from "@/config/markets";
import { siteConfig } from "@/config/siteConfig";
import { faqSchema } from "@/lib/schema";
import { StageExplorer, type StageView } from "./StageExplorer";
import {
  BTN_PRIMARY,
  BTN_SECONDARY,
  EYEBROW,
  SECTION,
  SECTION_TITLE,
} from "./styles";

function buildStageViews(id: AudienceId, market: Market): StageView[] {
  const audience = getAudience(id, market);

  return STAGE_ORDER.map((stageId) => {
    const stage = STAGES[stageId];
    const plan = audience.stages[stageId];
    const resolved = resolveGoal(plan.pathMask);

    const message = `Hi! I run a ${audience.label.toLowerCase()} business and I'm at the "${stage.label}" stage. I'd like to talk about ${resolved?.hubTitle ?? "a growth path"}.`;

    return {
      id: stageId,
      label: stage.label,
      summary: stage.summary,
      offer: stage.offer,
      pains: plan.pains,
      whatWeDo: plan.whatWeDo,
      measure: plan.measure,
      pack: plan.pack,
      pathTitle: resolved?.hubTitle ?? "Your growth path",
      pathHref: getDestinationHref(plan.pathMask) ?? "/growth-map",
      pathServices: resolved?.selectedNodes.map((n) => n.label) ?? [],
      whatsappHref: `${siteConfig.whatsappLink}?text=${encodeURIComponent(message)}`,
    };
  });
}

/* ── Sections (exported so a business type can build a custom page) ───── */

export function AudienceHero({ id }: { id: AudienceId }) {
  const audience = AUDIENCES[id];

  return (
    <section aria-labelledby="audience-title">
      <div className="mx-auto w-full max-w-[100rem] px-[clamp(1.25rem,5vw,5rem)] pb-[clamp(3rem,7vw,6rem)] pt-32 lg:pt-40">
        <Reveal immediate>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
            <span>Who we help</span>
            <span aria-hidden="true">·</span>
            <span className="text-brand-text">{audience.label}</span>
          </p>
          <h1
            id="audience-title"
            className="font-archivo-black mt-6 max-w-[16ch] text-[clamp(3rem,9vw,8.5rem)] uppercase leading-[0.86] tracking-[-0.075em]"
          >
            {audience.headline}
          </h1>
        </Reveal>

        <div className="mt-[clamp(2.5rem,6vw,5rem)] grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:gap-16">
          <Reveal immediate delay={0.1}>
            <p className="max-w-2xl text-[clamp(1.25rem,2.2vw,1.9rem)] font-semibold leading-[1.2] tracking-[-0.03em]">
              {audience.intro}
            </p>
          </Reveal>
          <Reveal immediate delay={0.2} className="flex flex-col gap-8">
            <div>
              <p className={EYEBROW}>This page is for</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {audience.subTypes.map((sub) => (
                  <li
                    key={sub}
                    className="rounded-full border border-foreground/20 px-4 py-1.5 text-sm font-semibold"
                  >
                    {sub}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="#stage" className={BTN_PRIMARY}>
                Find where you are
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link href="/book-a-call" className={BTN_SECONDARY}>
                Book a free 20-min call
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function AudienceStageSection({
  id,
  intro = "The right next step depends on where you are. Choose the one that sounds most like your business today. You can switch any time.",
  market = "global",
}: {
  id: AudienceId;
  intro?: string;
  market?: Market;
}) {
  const audience = AUDIENCES[id];
  const stages = buildStageViews(id, market);

  return (
    <section
      id="stage"
      aria-labelledby="audience-stage"
      className="scroll-mt-20 border-t border-border bg-surface-raised"
    >
      <div className={SECTION}>
        <Reveal className="mb-[clamp(2.5rem,6vw,5rem)] grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <p className={EYEBROW}>Where are you today?</p>
            <h2 id="audience-stage" className={`${SECTION_TITLE} mt-4 max-w-[14ch]`}>
              Pick your stage
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-foreground/75 sm:text-lg">
            {intro}
          </p>
        </Reveal>

        <Suspense
          fallback={
            <div
              className="min-h-96 w-full animate-pulse rounded-card-lg bg-foreground/5"
              aria-label="Loading stages"
            />
          }
        >
          <StageExplorer audienceLabel={audience.label} stages={stages} />
        </Suspense>
      </div>
    </section>
  );
}

/** Sub-group extra (tour operators, showrooms). Renders nothing if unset. */
export function AudienceExtraSection({ id, market = "global" }: { id: AudienceId; market?: Market }) {
  const extra = getAudience(id, market).extra;
  if (!extra) return null;

  return (
    <section aria-labelledby="audience-extra" className="border-t border-border">
      <div
        className={`${SECTION} grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}
      >
        <Reveal>
          <p className={EYEBROW}>A closer look</p>
          <h2 id="audience-extra" className={`${SECTION_TITLE} mt-4 max-w-[12ch]`}>
            {extra.title}
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/75 sm:text-lg">
            {extra.body}
          </p>
        </Reveal>
        <ul className="grid gap-4">
          {extra.points.map((point, i) => (
            <li key={point}>
              <Reveal
                delay={i * 0.05}
                className="flex gap-5 rounded-card-lg border border-border p-6 sm:p-8"
              >
                <span className="font-mono text-xs text-brand-text">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-lg font-semibold leading-snug tracking-[-0.02em] sm:text-xl">
                  {point}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AudienceProofSection({ id }: { id: AudienceId }) {
  const proof = AUDIENCES[id].proof;

  return (
    <section aria-labelledby="audience-proof" className="bg-foreground text-background">
      <div
        className={`${SECTION} grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16`}
      >
        <Reveal>
          <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-background/60">
            Proof
          </p>
          <h2 id="audience-proof" className={`${SECTION_TITLE} mt-4 max-w-[12ch]`}>
            {proof.title}
          </h2>
        </Reveal>
        <ul className="grid gap-0">
          {proof.points.map((point, i) => (
            <li key={point} className="border-b border-background/15 last:border-b-0">
              <Reveal delay={i * 0.05} className="flex items-start gap-5 py-5 sm:py-6">
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2.5 shrink-0 rounded-full bg-brand-bright"
                />
                <p className="text-[clamp(1.1rem,1.8vw,1.5rem)] font-semibold leading-snug tracking-[-0.03em]">
                  {point}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AudienceFaqSection({ id, market = "global" }: { id: AudienceId; market?: Market }) {
  const { faqs } = getAudience(id, market);

  return (
    <section aria-labelledby="audience-faq">
      <JsonLd data={faqSchema(faqs)} />
      <div
        className={`${SECTION} grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16`}
      >
        <Reveal>
          <p className={EYEBROW}>FAQ</p>
          <h2 id="audience-faq" className={`${SECTION_TITLE} mt-4 max-w-[10ch]`}>
            Good questions
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <ServiceFaq faqs={faqs} />
        </Reveal>
      </div>
    </section>
  );
}

export function AudienceEnquireSection({ id, market = "global" }: { id: AudienceId; market?: Market }) {
  const audience = AUDIENCES[id];
  const otherTypes = AUDIENCE_ORDER.filter((type) => type !== id);

  return (
    <section
      id="enquire"
      aria-labelledby="audience-enquire"
      className="scroll-mt-20 border-t border-border bg-surface-raised"
    >
      <div
        className={`${SECTION} grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(26rem,34rem)] lg:items-start lg:gap-16`}
      >
        <Reveal>
          <p className={EYEBROW}>Start a conversation</p>
          <h2 id="audience-enquire" className={`${SECTION_TITLE} mt-4 max-w-[12ch]`}>
            Tell us where you are
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-foreground/75 sm:text-lg">
            Share your stage and what you&apos;re after. We&apos;ll reply with
            your exact problem named and a clear first step, not a generic
            brochure.
          </p>
          <p className="mt-8 text-sm text-muted-foreground">
            Not a {audience.label.toLowerCase()} business? Try{" "}
            {otherTypes.map((type, i) => (
              <span key={type}>
                {i > 0 && " or "}
                <Link
                  href={audienceHref(type, undefined, market)}
                  className="font-semibold text-foreground underline underline-offset-4 hover:text-brand-text"
                >
                  {AUDIENCES[type].label}
                </Link>
              </span>
            ))}
            . Agency or IT firm?{" "}
            <Link
              href="/partners"
              className="font-semibold text-foreground underline underline-offset-4 hover:text-brand-text"
            >
              Partner with us
            </Link>
            .
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <InquiryForm defaultValues={{ businessType: id }} />
        </Reveal>
      </div>
    </section>
  );
}

/** One page per business type: story, stage selector, proof and lead form. */
export function AudiencePage({ id }: { id: AudienceId }) {
  return (
    <div className="bg-background text-foreground">
      <AudienceHero id={id} />
      <AudienceStageSection id={id} />
      <AudienceExtraSection id={id} />
      <AudienceProofSection id={id} />
      <AudienceFaqSection id={id} />
      <AudienceEnquireSection id={id} />
    </div>
  );
}
