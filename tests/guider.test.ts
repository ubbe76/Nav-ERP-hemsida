import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { GUIDES, GUIDE_GROUPS, getGuide } from "@/content/guider";

// Guider (/guider/): every guide is complete, dated and points at the other
// product's own documentation, so it can be re-checked when that changes.
describe("guiderna", () => {
  it("har unika slugs, en egen fil och en grupp som finns", () => {
    const slugs = GUIDES.map((g) => g.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const g of GUIDES) {
      expect(g.slug, g.slug).toMatch(/^[a-z0-9-]+$/);
      expect(existsSync(`content/guider/${g.slug}.tsx`), g.slug).toBe(true);
      expect(GUIDE_GROUPS).toContain(g.group);
      expect(getGuide(g.slug)).toBe(g);
    }
    expect(getGuide("finns-inte")).toBeUndefined();
  });

  it("säger när de kontrollerades och mot vilka källor", () => {
    for (const g of GUIDES) {
      expect(g.checked, g.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(g.sources.length, g.slug).toBeGreaterThan(0);
      for (const s of g.sources) expect(s.href, `${g.slug}: ${s.label}`).toMatch(/^https:\/\//);
    }
  });

  it("har det en läsare behöver: förutsättningar, steg och en kontroll", () => {
    for (const g of GUIDES) {
      expect(g.needs.length, g.slug).toBeGreaterThan(0);
      expect(g.steps.length, g.slug).toBeGreaterThanOrEqual(3);
      expect(new Set(g.steps.map((s) => s.title)).size, `${g.slug}: steg med samma rubrik`).toBe(g.steps.length);
      expect(g.sections.map((s) => s.id), g.slug).toContain("kontrollera");
      expect(g.summary.length, g.slug).toBeLessThanOrEqual(180);
    }
  });
});
