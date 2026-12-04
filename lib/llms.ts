// /llms.txt (llmstxt.org): a Markdown map of the site for language models,
// built from the same lists as the sitemap so it never goes stale.
import { FEATURE_AREAS } from "@/content/areas";
import { MANUAL_META } from "@/content/manual-meta";
import { GUIDES } from "@/content/guider";
import { RELEASES } from "@/content/releases";
import { MANUAL_CHAPTERS } from "./manual";
import { SITE, absoluteUrl } from "./site";

const link = (title: string, path: string, note: string) => `- [${title}](${absoluteUrl(path)}): ${note}`;

export function llmsTxt(): string {
  return [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} är ett affärssystem (ERP) med öppen källkod för mindre och medelstora tillverkande företag i ` +
      "Sverige. Det samlar artiklar, lager, inköp, försäljning, tillverkning, tid, kalkyl och bokföring i ett system, " +
      "är gratis under GPL-3.0 och körs på företagets egen server med Docker och PostgreSQL.",
    "",
    `${SITE.name} byggs av Urban Källefors och är i ett tidigt skede: senaste version är ${RELEASES[0]!.version}, ` +
      "som går att prova men ännu inte är redo för skarp drift. Sajten och manualen är på svenska.",
    "",
    `Demo: ${SITE.demo.url}, ett påhittat företag. Logga in med ${SITE.demo.user} och lösenordet ` +
      `${SITE.demo.password}; kontot kan bara läsa.`,
    "",
    "## Sidor",
    "",
    link("Startsidan", "/", "vad Nav|ERP är, vad det kostar och hur kalkylen byggs upp"),
    link("Kom igång", "/kom-igang/", "installation med Docker, import av register, uppdatering och backup"),
    link("Affärssystem för tillverkning", "/affarssystem-for-tillverkning/", "checklista för att välja affärssystem, med Nav|ERP:s svar per punkt"),
    link("Gratis affärssystem", "/gratis-affarssystem/", "vad det kostar att köra Nav|ERP i fem år, och serverkraven"),
    link("Påslagskalkyl (påläggskalkyl)", "/verktyg/paslagskalkyl/", "räkna självkostnad och pris med MO-, TO-, LO- och Affo-påslag"),
    link("Vanliga frågor", "/fragor/", "hur färdigt systemet är, data och backup, flytt från ett gammalt system, säkerhet"),
    link("Öppen källkod", "/oppen-kallkod/", "vad GPL-3.0 betyder för ett företag"),
    link("Om Nav|ERP", "/om/", "vem som bygger systemet och hur man når projektet"),
    link("Versioner", "/versioner/", "nyheter och ändringar i varje version"),
    link("Färdplan", "/farplan/", "de öppna förslagen på GitHub, sorterade efter prioritet"),
    "",
    "## Funktioner",
    "",
    ...FEATURE_AREAS.map((a) => link(a.title, `/funktioner/${a.slug}/`, a.description)),
    "",
    "## Guider",
    "",
    link("Guider", "/guider/", "guider steg för steg för driften runt Nav|ERP"),
    ...GUIDES.map((g) => link(g.title, `/guider/${g.slug}/`, g.description)),
    "",
    "## Manual",
    "",
    ...MANUAL_CHAPTERS.map((c) =>
      link(c.title, `/hjalp/${c.slug}/`, MANUAL_META[c.slug]?.description ?? c.description),
    ),
    "",
    "## Valfritt",
    "",
    `- [Källkoden på GitHub](${SITE.repoUrl}): koden, ärenden och diskussioner`,
    "",
  ].join("\n");
}
