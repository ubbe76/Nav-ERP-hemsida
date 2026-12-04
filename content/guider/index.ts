import type { ReactNode } from "react";
import type { Step } from "@/components/StepList";
import { NETBIRD } from "./netbird";
import { TAILSCALE } from "./tailscale";
import { TWINGATE } from "./twingate";

// Guider (/guider/): step-by-step guides for running Nav|ERP. Each guide names
// the date it was checked against the other product's own documentation —
// their consoles and commands change, so a guide is re-checked when one of
// its sources changes. No ERP is named (site rule); a VPN product is not one.
export interface GuideSection {
  id: string;
  title: string;
  body: ReactNode;
}

export interface Guide {
  slug: string;
  group: GuideGroup;
  /** The page's h1. */
  title: string;
  /** The card on /guider/. */
  cardTitle: string;
  summary: string;
  /** <title> (the layout appends " · Nav|ERP"; 65 characters in all). */
  seoTitle: string;
  /** Meta description, 110–160 characters. */
  description: string;
  lead: string;
  /** YYYY-MM-DD: checked against the product's documentation. */
  checked: string;
  needs: ReactNode[];
  steps: Step[];
  sections: GuideSection[];
  sources: Array<{ label: string; href: string }>;
}

export const GUIDE_GROUPS = ["Säker åtkomst"] as const;
export type GuideGroup = (typeof GUIDE_GROUPS)[number];

export const GUIDES: Guide[] = [TAILSCALE, NETBIRD, TWINGATE];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
