import { FEATURE_AREAS } from "@/content/areas";
import { GUIDES } from "@/content/guider";
import { MANUAL_CHAPTERS } from "@/lib/manual";

/** Every page of the site — feeds the sitemap and the e2e page sweep. */
export function allRoutes(): string[] {
  return [
    "/",
    "/funktioner/",
    "/affarssystem-for-tillverkning/",
    ...FEATURE_AREAS.map((a) => `/funktioner/${a.slug}/`),
    "/kom-igang/",
    "/guider/",
    ...GUIDES.map((g) => `/guider/${g.slug}/`),
    "/gratis-affarssystem/",
    "/fragor/",
    "/verktyg/paslagskalkyl/",
    "/oppen-kallkod/",
    "/om/",
    "/versioner/",
    "/farplan/",
    "/hjalp/",
    ...MANUAL_CHAPTERS.map((c) => `/hjalp/${c.slug}/`),
  ];
}
