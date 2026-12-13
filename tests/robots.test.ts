import { describe, expect, it } from "vitest";
import robots from "@/app/robots";

type Rule = {
  userAgent: string | string[];
  allow?: string | string[];
  disallow?: string | string[];
};

const rules = robots().rules as Rule[];

function groupFor(agent: string): Rule {
  const rule = rules.find((r) =>
    Array.isArray(r.userAgent) ? r.userAgent.includes(agent) : r.userAgent === agent
  );
  if (!rule) throw new Error(`no robots group for ${agent}`);
  return rule;
}

function list(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

// The reader and graph families are the site's ISR reads, billed per 8 KB.
// Leaving them crawlable is what put the project at 75% of the free tier, so
// dropping a disallow here is a cost regression, not a cosmetic edit.
describe("robots.txt", () => {
  it("closes the enumeration-only families to every crawler", () => {
    const all = groupFor("*");
    expect(list(all.disallow)).toEqual(
      expect.arrayContaining(["/verses/", "/bible/", "/connections/"])
    );
  });

  it("keeps the landing pages crawlable", () => {
    const disallow = list(groupFor("*").disallow);
    for (const path of ["/questions", "/trails/", "/"]) {
      expect(disallow).not.toContain(path);
    }
  });

  it("still lets link-preview fetchers read a page for the share card", () => {
    for (const agent of ["facebookexternalhit", "Twitterbot", "Slackbot"]) {
      const group = groupFor(agent);
      expect(list(group.allow)).toContain("/");
      expect(list(group.disallow)).toEqual([]);
    }
  });

  it("keeps Meta's AI crawler out of the whole site", () => {
    expect(list(groupFor("meta-externalagent").disallow)).toContain("/");
  });
});
