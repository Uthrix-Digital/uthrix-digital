import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Info, Lightbulb } from "lucide-react";
import { PortableText, type PortableTextComponents } from "next-sanity";

import type { CaseStudyRichText as RichTextValue } from "@/config/caseStudies";
import type { PostBodyImage, PostCallout } from "@/sanity/lib/posts";

const CALLOUTS = {
  tip: { label: "Tip", Icon: Lightbulb },
  note: { label: "Note", Icon: Info },
  warning: { label: "Warning", Icon: AlertTriangle },
} as const;

const LINK =
  "font-medium text-brand-text underline decoration-brand-text/40 underline-offset-4 transition-colors hover:decoration-brand-text";

/**
 * Case study story text from Sanity (the blog's `blockContent` type):
 * paragraphs, headings, bullet lists, bold, italic, links, images and
 * callouts. The first paragraph reads as a large lead, like the old
 * one-paragraph story; the rest is set for comfortable reading.
 */
const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mt-5 text-[1.125rem] leading-[1.75] text-foreground/80 first:mt-0 first:max-w-3xl first:text-[clamp(1.25rem,2.2vw,1.9rem)] first:font-semibold first:leading-[1.25] first:tracking-[-0.03em] first:text-foreground">
        {children}
      </p>
    ),
    h2: ({ children }) => (
      <h3 className="mt-10 text-[clamp(1.35rem,2vw,1.75rem)] font-semibold leading-[1.2] tracking-[-0.03em] first:mt-0">
        {children}
      </h3>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 grid gap-3">{children}</ul>,
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex gap-3 text-[1.125rem] leading-[1.7] text-foreground/80">
        <span aria-hidden="true" className="mt-[0.7rem] size-2 shrink-0 rounded-full bg-brand-bright" />
        <span>{children}</span>
      </li>
    ),
  },
  marks: {
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "";
      if (href.startsWith("/")) {
        return (
          <Link href={href} className={LINK}>
            {children}
          </Link>
        );
      }
      return (
        <a
          href={href}
          className={LINK}
          {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: PostBodyImage }) => (
      <figure className="my-10">
        <Image
          src={value.src}
          alt={value.alt}
          width={value.width}
          height={value.height}
          sizes="(min-width: 64rem) 55vw, 100vw"
          placeholder={value.lqip ? "blur" : "empty"}
          blurDataURL={value.lqip}
          className="h-auto w-full rounded-card-lg bg-muted"
        />
        {value.caption && (
          <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
            {value.caption}
          </figcaption>
        )}
      </figure>
    ),
    callout: ({ value }: { value: PostCallout }) => {
      const { label, Icon } = CALLOUTS[value.tone];
      return (
        <aside aria-label={label} className="my-8 rounded-card border border-border bg-background p-5 sm:p-6">
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-brand-text">
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </p>
          <p className="mt-2 text-[1.0625rem] leading-relaxed text-foreground/90">{value.text}</p>
        </aside>
      );
    },
  },
};

export function CaseStudyRichText({ value }: { value: RichTextValue }) {
  return <PortableText value={value} components={components} />;
}
