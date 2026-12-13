import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/**
 * Crawl policy.
 *
 * The reader and the cross-reference graph exist for people, not for
 * enumeration: /bible holds 1,189 chapters, /verses ~3.4k hubs, and
 * /connections ~1k maps. Every one of them is an ISR page, and a read from the
 * durable cache is billed per 8 KB, so a crawler walk is what actually costs
 * money here (measured: ~1.3 full walks a day, 34% of it one scraper ASN, 21%
 * Meta's crawlers). The families are closed to crawlers outright rather than
 * merely left out of the sitemap, because being linked from the studies is
 * enough for a crawler to find them. Readers are unaffected: robots.txt only
 * governs crawlers, and every page stays reachable by following a link.
 *
 * Link-preview fetchers are the exception. They request a single verse page to
 * draw a share card, which is the only crawler traffic on these families that
 * produces something a reader sees.
 */

/** Paths with no indexable content: search results, the review room,
 *  print views, and the JSON API. */
const NON_CONTENT = ["/api/", "/search", "/memorize", "/offline"];

/** Enumeration-only families. Deep pages, no landing value, billed per read. */
const READER = ["/verses/", "/bible/", "/connections/"];

/** Link previews. These fetch one page to build a card (ShareButton relies on
 *  it); they do not walk the corpus. */
const PREVIEW_BOTS = [
  "facebookexternalhit",
  "Twitterbot",
  "Slackbot",
  "Discordbot",
  "LinkedInBot",
  "WhatsApp",
  "TelegramBot",
];

/** Crawlers that read the whole site on a schedule for their own index.
 *  None of them send readers here, and together they were the bulk of the
 *  page requests, so they are asked not to crawl at all. */
const BULK_CRAWLERS = [
  "PetalBot",
  "Amazonbot",
  "AhrefsBot",
  "SemrushBot",
  "DataForSeoBot",
  "Bytespider",
  "MJ12bot",
  "DotBot",
  // Measured at ~1,550 requests in 25 hours. Not on any published bot list,
  // so it counts as ordinary traffic in the analytics; it is an SEO/AI
  // visibility crawler that sends no readers.
  "QlyzeBot",
  // Meta's AI-training crawler (measured at 1.1k requests in 24h). The
  // firewall denies its category too; this is the cooperative half.
  "meta-externalagent",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [...NON_CONTENT, ...READER, "/questions/*/print"],
      },
      {
        userAgent: PREVIEW_BOTS,
        allow: "/",
      },
      {
        userAgent: BULK_CRAWLERS,
        disallow: "/",
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
