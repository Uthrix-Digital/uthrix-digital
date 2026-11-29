/**
 * The markets each "Who we help" page is written for.
 *
 *  - global:    /for/<type>            (UK, US, Australia and beyond)
 *  - sri-lanka: /for/<type>/sri-lanka  (local wording, prices and examples)
 *
 * Content is written once, in global English. Anything that reads
 * differently in Sri Lanka goes in an `lk` override on the same item, so
 * there is one list to maintain, not two. `localize` picks the right one.
 */

export type Market = "global" | "sri-lanka";

/** URL segment of the Sri Lanka version of a page. */
export const SRI_LANKA_SEGMENT = "sri-lanka";

/** An item whose Sri Lanka wording differs in some fields. */
export type Localized<T> = T & { lk?: Partial<T> };

/** The item as it reads in `market`: the `lk` fields win in Sri Lanka. */
export function localize<T extends object>(item: Localized<T>, market: Market): T {
  const { lk, ...base } = item;
  return (market === "sri-lanka" && lk ? { ...base, ...lk } : base) as T;
}

export function localizeAll<T extends object>(items: Localized<T>[], market: Market): T[] {
  return items.map((item) => localize(item, market));
}

/** Per-market copy that isn't attached to a list item. */
export type ByMarket<T> = Record<Market, T>;
