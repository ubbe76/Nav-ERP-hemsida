import Link from "next/link";
import type { Guide } from "./index";
import { bindWebLocallyStep, caddySteps, navEnvStep, usersStep } from "./shared";

// Checked against twingate.com/docs (remote-networks, docker, resources,
// resource-aliases, connector-best-practices, faq, clients) and the pricing
// page on 2026-12-04. Traffic through a Connector "will appear to originate
// from the Connector host" (docs/faq), so every user shares one address:
// TRUST_PROXY stays empty.
export const TWINGATE: Guide = {
  slug: "twingate",
  group: "Säker åtkomst",
  title: "Nav|ERP bakom Twingate",
  cardTitle: "Twingate",
  summary:
    "Twingate ger åtkomst per resurs i stället för till hela nätet. Nav|ERP läggs upp som en resurs med ert eget namn, och Caddy ger https-certifikatet.",
  seoTitle: "Nav|ERP bakom Twingate med egen domän",
  description:
    "Så når ni Nav|ERP bara genom Twingate: en Connector i ert nätverk, Nav|ERP som resurs med alias och Caddy för https, utan öppna portar mot internet.",
  lead:
    "Twingate släpper fram användarna till enskilda resurser i stället för till hela nätet. En Connector i ert nätverk skickar trafiken vidare, och Nav|ERP nås på ert eget namn — ett namn som bara finns för den som är inloggad i Twingate.",
  checked: "2026-12-04",
  needs: [
    <>
      Nav|ERP installerat enligt <Link href="/kom-igang/">Kom igång</Link>, på en Linux-server.
    </>,
    <>
      Ett Twingate-konto. Planen Starter är gratis för upp till fem användare (se{" "}
      <a href="https://www.twingate.com/pricing">priserna</a>).
    </>,
    "En domän ni styr DNS för, för certifikatet. Exemplen använder Cloudflare; andra leverantörer fungerar med en annan Caddy-modul.",
    "Twingate-appen på varje dator och telefon som ska nå Nav|ERP.",
  ],
  steps: [
    {
      title: "Skapa ett Remote Network och en Connector",
      text: (
        <>
          I Twingates adminkonsol: lägg till ett <strong>Remote Network</strong> för nätverket där servern står, och
          välj <strong>Deploy Connector</strong> → <strong>Docker</strong>. Konsolen tar fram nycklarna och ett färdigt{" "}
          <code>docker run</code>-kommando — kopiera det därifrån och kör det på servern eller en annan Linux-dator i
          samma nätverk. Det ser ut ungefär så här:
        </>
      ),
      code: [
        "docker run -d \\",
        '  --sysctl net.ipv4.ping_group_range="0 2147483647" \\',
        '  --env TWINGATE_NETWORK="ert-konto" \\',
        '  --env TWINGATE_ACCESS_TOKEN="…" \\',
        '  --env TWINGATE_REFRESH_TOKEN="…" \\',
        '  --env TWINGATE_LABEL_HOSTNAME="$(hostname)" \\',
        '  --name "twingate-connector" \\',
        "  --restart=unless-stopped \\",
        "  --pull=always \\",
        "  twingate/connector:1",
      ].join("\n"),
      more: (
        <p>
          Connectorn behöver bara trafik ut mot internet, ingen öppen port in. Twingate rekommenderar två Connectors per
          Remote Network, helst på olika maskiner, så att åtkomsten finns kvar när en av dem startas om.
        </p>
      ),
    },
    bindWebLocallyStep("Twingate och Caddy"),
    navEnvStep({
      origin: "https://erp.foretag.se",
      trustProxy: "",
      why: (
        <>
          Lämna <code>TRUST_PROXY</code> tom: genom Twingate kommer alla användare från Connectorns adress, och med
          spärren per adress påslagen skulle 30 felaktiga inloggningar från vem som helst stänga ute alla. Spärren per
          konto — 10 försök — gäller ändå.
        </>
      ),
    }),
    ...caddySteps({
      host: "erp.foretag.se",
      bindNote: (
        <>
          Byt namnet mot ert. Caddy lyssnar på serverns adress i det lokala nätverket; så länge routern inte släpper in
          port 443 utifrån når bara Connectorn och ert lokala nätverk den. Namnet behöver ingen A-post — certifikatet
          hämtas via TXT-posten och Twingate pekar ut servern.
        </>
      ),
    }),
    {
      title: "Lägg upp Nav|ERP som resurs",
      text: (
        <>
          Under <strong>Resources</strong>: lägg till en resurs i ert Remote Network med serverns lokala adress, t.ex.{" "}
          <code>192.168.1.10</code>, och aliaset <code>erp.foretag.se</code>. Begränsa portarna till TCP 443 och
          blockera UDP och ICMP. Ge sedan en grupp, t.ex. <strong>Nav-användare</strong>, tillgång till resursen —
          utan grupp når ingen den.
        </>
      ),
      more: (
        <p>
          Aliaset fungerar som en A-post som bara finns i Twingate, och webbläsaren skickar namnet vidare så att Caddy
          känner igen certifikatet. Använd inte <code>.local</code> eller ett namn utan punkt som alias.
        </p>
      ),
    },
    usersStep({
      client: (
        <>
          Varje användare installerar Twingate från <a href="https://get.twingate.com">get.twingate.com</a> och loggar in
          i ert konto.
        </>
      ),
      address: "https://erp.foretag.se",
    }),
  ],
  sections: [
    {
      id: "kontrollera",
      title: "Kontrollera",
      body: (
        <ul>
          <li>Adressen öppnas med hänglåset i adressfältet, och inloggningen fungerar.</li>
          <li>
            Med Twingate inloggat ger <code>nslookup erp.foretag.se</code> en adress som börjar på <code>100.</code> —
            Twingates egen — och utloggat finns namnet inte.
          </li>
          <li>
            <code>http://serverns-ip:3000</code> svarar inte från en annan dator i nätverket.
          </li>
        </ul>
      ),
    },
    {
      id: "bra-att-veta",
      title: "Bra att veta",
      body: (
        <ul>
          <li>
            Webbläsarens <strong>säker DNS</strong> (DNS över HTTPS) går förbi Twingate, och då hittas inte namnet. Stäng
            av den i webbläsarens inställningar om adressen inte öppnas.
          </li>
          <li>Ta bort eventuella rader för namnet i datorns hosts-fil — de går före Twingate.</li>
          <li>
            Twingate använder adresserna <code>100.96.0.0/12</code> på användarnas enheter. Använder ett hemnätverk eller
            en mobiloperatör samma adresser kan det krocka.
          </li>
          <li>
            Twingate skapar inga certifikat för vanliga resurser — https är hela vägen mellan webbläsaren och Caddy, och
            Twingate kan inte läsa trafiken.
          </li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Remote Networks", href: "https://www.twingate.com/docs/remote-networks" },
    { label: "Connector i Docker", href: "https://www.twingate.com/docs/docker" },
    { label: "Connectors: rekommendationer", href: "https://www.twingate.com/docs/connector-best-practices" },
    { label: "Resurser", href: "https://www.twingate.com/docs/resources" },
    { label: "Alias för resurser", href: "https://www.twingate.com/docs/resource-aliases" },
    { label: "Klienterna", href: "https://www.twingate.com/docs/clients" },
    { label: "Caddy: tls och DNS-moduler", href: "https://caddyserver.com/docs/caddyfile/directives/tls" },
  ],
};
