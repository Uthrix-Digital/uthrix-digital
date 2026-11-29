/**
 * Page-level copy for the product sellers pages, per market:
 *
 *  - global:    /for/product-sellers            (UK, US, Australia and beyond)
 *  - sri-lanka: /for/product-sellers/sri-lanka  (COD, Daraz, rupee prices)
 *
 * List content (categories, channels, the day, features) lives in `./data`,
 * with `lk` overrides for Sri Lanka.
 */
import {
  BarChart3,
  LayoutDashboard,
  MessageCircle,
  PackageCheck,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { AUDIENCES } from "@/config/audiences";
import type { ByMarket } from "@/config/markets";

export interface SellersMarketContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  intro: string;
  highlights: { icon: LucideIcon; label: string; note: string }[];
  /** The comments every seller knows, shown as a moving wall. */
  comments: string[];
  /** The fictional store in the hero illustration. */
  showcase: {
    domain: string;
    /** Product prices with currency, in PRODUCTS order. */
    prices: [string, string, string];
    trust: [string, string, string];
    commenter: string;
    chatReply: string;
    orderBadge: string;
    orderLine: string;
  };
}

const HIGHLIGHT_STORE = { icon: ShoppingBag, label: "Store or catalogue", note: "Buy without asking \"price?\"" };
const HIGHLIGHT_ADS = { icon: BarChart3, label: "Ads that track sales", note: "Know which post sold" };
const HIGHLIGHT_INBOX = { icon: LayoutDashboard, label: "One order inbox", note: "No more spreadsheets" };

export const SELLERS_MARKETS: ByMarket<SellersMarketContent> = {
  global: {
    metaTitle: "Online Stores, Ads & Order Systems for Product Sellers | Uthrix Digital",
    metaDescription: AUDIENCES["product-sellers"].metaDescription,
    eyebrow: "Product sellers",
    intro:
      "Clothes, cakes, cosmetics, sofas, phone cases or spare parts. Sold on Instagram, TikTok, your own store, Amazon, Etsy or over the counter. We build the store, the content and the ads, then connect it all to one order system, so fewer orders get lost and more customers come back.",
    highlights: [
      HIGHLIGHT_STORE,
      { icon: MessageCircle, label: "Instant DM replies", note: "Comments and DMs, 24/7" },
      { icon: PackageCheck, label: "Delivery updates", note: "Fewer \"where's my order?\"" },
      HIGHLIGHT_ADS,
      HIGHLIGHT_INBOX,
    ],
    comments: [
      "price?",
      "DM'd you",
      "How much? 😍",
      "Free shipping?",
      "Size chart?",
      "Do you ship to Canada?",
      "Still available?",
      "Other colours?",
      "Any discount code?",
      "How do I order?",
      "Is this original?",
      "Wholesale price?",
      "Can I get it by Friday?",
      "Sent you a message",
      "Is there a warranty?",
      "Where is your shop?",
    ],
    showcase: {
      domain: "yourstore.com",
      prices: ["$89", "$120", "$349"],
      trust: ["Free shipping over $75", "2–3 day delivery", "Easy returns"],
      commenter: "emma.r",
      chatReply: "M is in stock 🎉 $89, free shipping.",
      orderBadge: "Payment confirmed",
      orderLine: "2 items · $209 · Austin, TX",
    },
  },

  "sri-lanka": {
    metaTitle: "Product Sellers in Sri Lanka | Uthrix Digital",
    metaDescription:
      "Brand, content, Meta Ads and order systems for online stores, Facebook and Instagram sellers, shops and showrooms in Sri Lanka.",
    eyebrow: "Product sellers · Sri Lanka",
    intro:
      "Clothes, cakes, cosmetics, sofas, phone cases or spare parts. Sold on Facebook, Instagram, TikTok, your own store, Daraz or over the counter. We build the store, the content and the ads, then connect it all to one order system, so fewer orders get lost and more customers come back.",
    highlights: [
      HIGHLIGHT_STORE,
      { icon: MessageCircle, label: "WhatsApp & DM orders", note: "Replies in seconds, 24/7" },
      { icon: PackageCheck, label: "COD confirmation", note: "Fewer returned parcels" },
      HIGHLIGHT_ADS,
      HIGHLIGHT_INBOX,
    ],
    comments: [
      "price?",
      "pm",
      "Inbox plz 🙏",
      "COD available?",
      "Size chart?",
      "Delivery to Jaffna?",
      "Still available?",
      "Other colours?",
      "Last price?",
      "How to order?",
      "Is this original?",
      "Wholesale price?",
      "Can I get it by Friday?",
      "Sent you a message",
      "Is there a warranty?",
      "Where is your shop?",
    ],
    showcase: {
      domain: "yourstore.lk",
      prices: ["Rs. 4,450", "Rs. 6,200", "Rs. 18,900"],
      trust: ["Cash on delivery islandwide", "2–3 day delivery", "Easy exchange"],
      commenter: "nethmi.s",
      chatReply: "M is in stock 🎉 Rs. 4,450, COD available.",
      orderBadge: "COD confirmed",
      orderLine: "2 items · Rs. 8,900 · Kandy",
    },
  },
};
