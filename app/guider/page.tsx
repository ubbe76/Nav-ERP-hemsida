import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { GUIDES, GUIDE_GROUPS } from "@/content/guider";
import { SITE } from "@/lib/site";
import { breadcrumbs } from "@/lib/structured-data";
import styles from "./guider.module.css";

export const metadata: Metadata = {
  title: "Guider: driftsätt Nav|ERP steg för steg",
  description:
    "Guider för Nav|ERP steg för steg: så når ni systemet säkert genom Tailscale, NetBird eller Twingate med https, utan att öppna servern mot internet.",
};

// The three access guides side by side, so the reader can pick one. Prices
// and plans as on the products' pricing pages on 2026-12-04 (see each guide).
const COMPARISON: Array<{ label: string; tailscale: string; netbird: string; twingate: string }> = [
  {
    label: "Adressen",
    tailscale: "nav.<ert-nät>.ts.net",
    netbird: "Ert eget namn, t.ex. nav.foretag.se",
    twingate: "Ert eget namn, t.ex. erp.foretag.se",
  },
  {
    label: "Certifikatet",
    tailscale: "Ingår (tailscale serve)",
    netbird: "Caddy med DNS-kontroll",
    twingate: "Caddy med DNS-kontroll",
  },
  {
    label: "Kan köras på egen server",
    tailscale: "Ja, med Headscale (öppen källkod)",
    netbird: "Ja, öppen källkod",
    twingate: "Nej",
  },
  {
    label: "Gratis för ett företag",
    tailscale: "Nej — Personal är för privat bruk (med Headscale: ja)",
    netbird: "Upp till 5 användare",
    twingate: "Upp till 5 användare",
  },
  {
    label: "TRUST_PROXY i .env",
    tailscale: "1",
    netbird: "1",
    twingate: "Tom",
  },
];

export default function GuidesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: SITE.name, path: "/" }, { name: "Guider" }])} />
      <PageHero
        eyebrow="Guider"
        title="Guider"
        lead="Steg för steg för det som ligger runt Nav|ERP — hur ni når det säkert i dag, och fler guider efter hand. Installationen står under Kom igång."
      />
      <div className="container">
        {GUIDE_GROUPS.map((group, i) => (
          <section key={group} className={styles.group} aria-labelledby={`grupp-${i}`}>
            <h2 id={`grupp-${i}`} className={styles.groupTitle}>
              {group}
            </h2>
            {group === "Säker åtkomst" && (
              <div className={styles.intro}>
                <p>
                  Nav|ERP behöver inte vara öppet mot internet för att användarna ska nå det hemifrån eller från
                  telefonen. Med en VPN når bara era egna, inloggade enheter servern, och ingen port behöver öppnas i
                  routern. Alla tre guiderna ger https med ett riktigt certifikat — det krävs för att Nav|ERP ska gå att
                  installera som program — och binder Nav|ERP:s webb till servern själv, så att den inte går att nå
                  förbi tunneln.
                </p>
                <p>
                  Har ni ingen VPN sedan tidigare är <Link href="/guider/tailscale/">Tailscale</Link> snabbast att komma
                  igång med. <Link href="/guider/netbird/">NetBird</Link> — eller Tailscales appar med{" "}
                  <Link href="/guider/tailscale/#headscale">Headscale</Link> — passar den som vill köra allt själv, och{" "}
                  <Link href="/guider/twingate/">Twingate</Link> den som redan använder det.
                </p>
              </div>
            )}
            <ul className={styles.grid}>
              {GUIDES.filter((g) => g.group === group).map((g) => (
                <li key={g.slug}>
                  <Link href={`/guider/${g.slug}/`} className={styles.card}>
                    <span className={styles.cardTitle}>{g.cardTitle}</span>
                    <span className={styles.cardText}>{g.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
            {group === "Säker åtkomst" && (
              <>
                <div className={styles.tableWrap}>
                  <table className={styles.table} aria-label="Tailscale, NetBird och Twingate jämförda">
                    <thead>
                      <tr>
                        <td />
                        <th scope="col">Tailscale</th>
                        <th scope="col">NetBird</th>
                        <th scope="col">Twingate</th>
                      </tr>
                    </thead>
                    <tbody>
                      {COMPARISON.map((row) => (
                        <tr key={row.label}>
                          <th scope="row">{row.label}</th>
                          <td>{row.tailscale}</td>
                          <td>{row.netbird}</td>
                          <td>{row.twingate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className={styles.tableNote}>Planer och priser enligt tjänsternas prissidor 4 december 2026.</p>
              </>
            )}
          </section>
        ))}
      </div>
      <CtaBand
        title="Inte installerat än?"
        text="Kom igång visar installationen från en tom server till första inloggningen. Guiderna utgår från en sådan installation."
      >
        <div className="btnRow">
          <Link href="/kom-igang/" className="btn btnPrimary">
            Kom igång
          </Link>
          <Link href="/hjalp/" className="btn btnSecondary">
            Användarmanualen
          </Link>
        </div>
      </CtaBand>
    </>
  );
}
