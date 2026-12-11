import Link from "next/link";
import type { Guide } from "./index";
import { bindWebLocallyStep, navEnvStep, usersStep } from "./shared";

// Checked against tailscale.com/kb (install-linux 1031, enabling-https 1153,
// tailscale-serve 1242, serve 1312, grants 1324, tags 1068) and the pricing
// page on 2026-12-04. That Serve sets X-Forwarded-For to the client's tailnet
// address is read from Tailscale's source (ipn/ipnlocal/serve.go), not the docs.
// Headscale (the user's wish 2026-12-04): its docs' feature list and CHANGELOG
// on 2026-12-04 — latest release 0.29.8; certificates for tailscale serve come
// in the unreleased 0.30 (#3554). Re-check when 0.30 is out.
export const TAILSCALE: Guide = {
  slug: "tailscale",
  group: "Säker åtkomst",
  title: "Nav|ERP bakom Tailscale",
  cardTitle: "Tailscale",
  summary:
    "Enklast att komma igång med: Tailscale ordnar både tunneln och certifikatet, och Nav|ERP får en https-adress som bara era egna enheter når.",
  seoTitle: "Nav|ERP bakom Tailscale med https",
  description:
    "Så når ni Nav|ERP bara genom Tailscale: tailscale serve ger https med ett riktigt certifikat, och servern behöver ingen öppen port mot internet.",
  lead:
    "Tailscale knyter ihop serverns och användarnas enheter i ett privat nät. Med tailscale serve får Nav|ERP en https-adress med ett riktigt certifikat — utan öppen port, utan egen domän och utan omvänd proxy.",
  checked: "2026-12-04",
  needs: [
    <>
      Nav|ERP installerat enligt <Link href="/kom-igang/">Kom igång</Link>, på en Linux-server.
    </>,
    <>
      Ett Tailscale-konto. Gratisplanen Personal är enligt Tailscale bara till för privat bruk — ett företag behöver
      planen Standard (se <a href="https://tailscale.com/pricing">priserna</a>).
    </>,
    "Tailscale-appen på varje dator och telefon som ska nå Nav|ERP.",
  ],
  steps: [
    {
      title: "Installera Tailscale på servern",
      text: (
        <>
          Kommandot installerar Tailscale, och <code>tailscale up</code> skriver ut en länk där ni loggar in och lägger
          till servern i ert nät. Döp sedan om servern under <strong>Machines</strong> i adminkonsolen till något
          kort, t.ex. <code>nav</code> — namnet blir en del av adressen.
        </>
      ),
      // One line: sudo throws away lines pasted after it when it asks for the
      // password (the user 2026-12-11).
      code: "curl -fsSL https://tailscale.com/install.sh | sh && sudo tailscale up",
    },
    {
      title: "Slå på https i adminkonsolen",
      text: (
        <>
          Under <strong>DNS</strong>: kontrollera att <strong>MagicDNS</strong> är på (förvalt i nya nät) och välj{" "}
          <strong>Enable HTTPS</strong> under <strong>HTTPS Certificates</strong>. Servern får då adressen{" "}
          <code>https://nav.&lt;ert-nät&gt;.ts.net</code> — nätets namn står på samma sida. Certifikatet kommer från
          Let&apos;s Encrypt och förnyas automatiskt.
        </>
      ),
      more: (
        <p>
          Alla certifikat skrivs in i de offentliga Certificate Transparency-loggarna, och där syns maskinens namn.
          Ge därför inte servern ett namn som avslöjar något ni vill hålla för er själva.
        </p>
      ),
    },
    bindWebLocallyStep("Tailscale"),
    navEnvStep({
      origin: "https://nav.<ert-nät>.ts.net",
      trustProxy: "1",
      why: (
        <>
          <code>TRUST_PROXY=1</code> låter Nav|ERP se varje användares egen adress i nätet — tailscale serve skickar den
          vidare — så att spärren efter 30 felaktiga inloggningar gäller per enhet.
        </>
      ),
    }),
    {
      title: "Starta tailscale serve",
      text: (
        <>
          Serve tar emot https på port 443 i ert Tailscale-nät och skickar vidare till Nav|ERP. Med <code>--bg</code>{" "}
          ligger det kvar i bakgrunden, även efter en omstart av servern. Första gången kan det ta en stund innan
          certifikatet är hämtat.
        </>
      ),
      code: "sudo tailscale serve --bg --https=443 http://127.0.0.1:3000 && tailscale serve status",
    },
    {
      title: "Bestäm vem som når servern",
      text: (
        <>
          Ett nytt Tailscale-nät släpper fram allt till alla. Märk servern med en tagg under <strong>Machines</strong> →{" "}
          <strong>Edit tags</strong> och ge bara en grupp tillgång till port 443 i <strong>Access controls</strong>.
          Exemplet nedan är hela policyn — lägg till regler för det ni använder Tailscale till i övrigt.
        </>
      ),
      codeLabel: "Access controls (utdrag)",
      code: [
        "{",
        '  "groups": { "group:nav": ["anna@foretag.se", "erik@foretag.se"] },',
        '  "tagOwners": { "tag:nav-server": ["autogroup:admin"] },',
        '  "grants": [',
        '    { "src": ["group:nav"], "dst": ["tag:nav-server"], "ip": ["tcp:443"] }',
        "  ]",
        "}",
      ].join("\n"),
      more: (
        <p>
          En taggad server har ingen nyckel som går ut, så den loggas inte ut av sig själv. Policyn gäller också för
          tailscale serve.
        </p>
      ),
    },
    usersStep({
      client: (
        <>
          Varje användare installerar Tailscale från <a href="https://tailscale.com/download">tailscale.com/download</a>{" "}
          (eller App Store och Google Play) och loggar in med ett konto i ert nät.
        </>
      ),
      address: "https://nav.<ert-nät>.ts.net",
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
            Från en enhet utan Tailscale går adressen inte att nå, och <code>http://serverns-ip:3000</code> svarar inte
            från en annan dator i nätverket.
          </li>
          <li>
            <code>tailscale serve status</code> visar adressen och <code>http://127.0.0.1:3000</code>.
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
            Kör aldrig <code>tailscale funnel</code> på port 443 — Funnel publicerar tjänsten mot hela internet, och det
            senaste kommandot för porten avgör.
          </li>
          <li>
            Adressen slutar alltid på <code>.ts.net</code>; tailscale serve kan inte använda en egen domän. Vill ni ha{" "}
            <code>erp.foretag.se</code>, gör som i guiderna för <Link href="/guider/netbird/">NetBird</Link> och{" "}
            <Link href="/guider/twingate/">Twingate</Link> med Caddy framför Nav|ERP.
          </li>
          <li>
            Stäng av med <code>sudo tailscale serve --https=443 off</code>. Att slå av https för nätet senare bryter
            adressen för alla.
          </li>
          <li>
            Hämta inte certifikat om och om igen i onödan — Let&apos;s Encrypt kan då spärra nya i upp till 34
            timmar.
          </li>
        </ul>
      ),
    },
    {
      id: "headscale",
      title: "Med Headscale i stället för Tailscales tjänst",
      body: (
        <>
          <p>
            <a href="https://headscale.net/stable/">Headscale</a> är en fristående kontrollserver med öppen källkod
            (BSD-3-Clause) som Tailscales appar kan ansluta till. Med den styr ni nätet från en egen server — utan
            Tailscale-konto och utan avgift per användare — och resten av guiden gäller nästan som den står. Det här
            skiljer:
          </p>
          <ul>
            <li>
              Headscale måste nås av alla enheter, även hemifrån och från telefonen, så den behöver en publik
              https-adress, t.ex. på en liten VPS. Nav|ERP behöver fortfarande inte vara öppet mot internet.
            </li>
            <li>
              Enheterna loggar in mot er server i stället för Tailscales: på servern med{" "}
              <code>sudo tailscale up --login-server https://headscale.foretag.se</code>. Hur det görs i apparna för
              Windows, macOS, iPhone och Android står i{" "}
              <a href="https://tailscale.com/kb/1507/custom-control-server">Tailscales beskrivning av en egen
              kontrollserver</a>.
            </li>
            <li>
              Headscale har ingen egen webbkonsol; det sköts med kommandot <code>headscale</code>. Taggar och
              åtkomstregler — även grants som i steget om vem som når servern — står i Headscales{" "}
              <a href="https://headscale.net/stable/ref/policy/">policyfil</a>.
            </li>
            <li>
              Certifikaten för <code>tailscale serve</code> kommer i Headscale 0.30, som inte är släppt än (senaste
              versionen är 0.29.8 från november 2026), och kräver då att Headscales <code>dns.base_domain</code> är en
              publik domän ni styr. Tills dess: låt Caddy ge certifikatet med ert eget namn, som i{" "}
              <Link href="/guider/netbird/">guiden för NetBird</Link> — med namnet pekat på serverns adress i nätet (
              <code>tailscale ip -4</code>), Caddy bunden till den och <code>TRUST_PROXY=1</code>.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "i-docker",
      title: "Utan Tailscale på servern",
      body: (
        <p>
          Tailscale kan också köras som en egen container (avbilden <code>tailscale/tailscale</code> med en
          serve-konfiguration i <code>TS_SERVE_CONFIG</code>). Då måste Nav|ERP:s webbcontainer dela nätverk med
          Tailscale-containern, vilket ändrar Nav|ERP:s compose-uppsättning och gör felsökningen krångligare.
          Installationen direkt på servern ovan är därför att föredra. Se{" "}
          <a href="https://tailscale.com/docs/features/containers/docker/docker-params">Tailscale i Docker</a>.
        </p>
      ),
    },
  ],
  sources: [
    { label: "Installera Tailscale på Linux", href: "https://tailscale.com/kb/1031/install-linux" },
    { label: "Slå på https-certifikat", href: "https://tailscale.com/kb/1153/enabling-https" },
    { label: "tailscale serve", href: "https://tailscale.com/kb/1242/tailscale-serve" },
    { label: "Grants (åtkomstregler)", href: "https://tailscale.com/kb/1324/grants" },
    { label: "Taggar", href: "https://tailscale.com/kb/1068/tags" },
    { label: "Headscale", href: "https://headscale.net/stable/" },
    { label: "Egen kontrollserver i Tailscales appar", href: "https://tailscale.com/kb/1507/custom-control-server" },
  ],
};
