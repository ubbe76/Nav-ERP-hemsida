import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import type { Guide } from "./index";
import { bindWebLocallyStep, caddySteps, navEnvStep, usersStep } from "./shared";

// Checked against docs.netbird.io (get-started/install/linux, setup keys,
// access-control, manage/dns, manage/reverse-proxy and its authentication
// page, ports-and-firewalls) and netbird.io/pricing on 2026-12-04. NetBird's
// own reverse proxy is only mentioned: NetBird-Only Access needs a private
// proxy cluster, which the cloud's shared clusters do not have.
export const NETBIRD: Guide = {
  slug: "netbird",
  group: "Säker åtkomst",
  title: "Nav|ERP bakom NetBird",
  cardTitle: "NetBird",
  summary:
    "NetBird är öppen källkod och kan köras helt på egna servrar. Med Caddy får Nav|ERP er egen adress, t.ex. nav.foretag.se, som bara nås genom NetBird.",
  seoTitle: "Nav|ERP bakom NetBird med egen domän",
  description:
    "Så når ni Nav|ERP bara genom NetBird: Caddy ger https med ert eget domännamn och ett certifikat via DNS, utan någon öppen port mot internet.",
  lead:
    "NetBird bygger ett privat nät av WireGuard-tunnlar mellan serverns och användarnas enheter. Caddy framför Nav|ERP ger https på ert eget domännamn, och namnet pekar på serverns adress i NetBird — utanför nätet leder det ingenstans.",
  checked: "2026-12-04",
  needs: [
    <>
      Nav|ERP installerat enligt <Link href="/kom-igang/">Kom igång</Link>, på en Linux-server.
    </>,
    <>
      Ett NetBird-konto i molnet (gratis för upp till fem användare, se{" "}
      <a href="https://netbird.io/pricing">priserna</a>) eller en egen NetBird-server.
    </>,
    "En domän ni styr DNS för. Exemplen använder Cloudflare; andra leverantörer fungerar med en annan Caddy-modul.",
    "NetBird-appen på varje dator och telefon som ska nå Nav|ERP.",
  ],
  steps: [
    {
      title: "Anslut servern till NetBird",
      text: (
        <>
          Skapa en installationsnyckel under <strong>Setup Keys</strong> i NetBirds konsol, helst för en enda
          användning, och låt den lägga servern i en grupp, t.ex. <strong>Nav-server</strong>. Installera sedan NetBird
          och anslut med nyckeln. <code>netbird status</code> visar serverns adress i NetBird, t.ex.{" "}
          <code>100.77.12.34</code> — den behövs i nästa steg. Kör ni en egen NetBird-server, lägg till{" "}
          <code>--management-url https://er-netbird-server</code>.
        </>
      ),
      // The install script asks for the sudo password, and sudo throws away
      // lines pasted after it (the user 2026-12-11) — the rest in a block of
      // its own, joined with &&.
      code: "curl -fsSL https://pkgs.netbird.io/install.sh | sh",
      more: (
        <>
          <p>Anslut sedan med nyckeln:</p>
          <CodeBlock code="sudo netbird up --setup-key <NYCKELN> && netbird status" />
        </>
      ),
    },
    {
      title: "Peka namnet på serverns NetBird-adress",
      text: (
        <>
          Lägg en A-post, t.ex. <code>nav.foretag.se</code> → <code>100.77.12.34</code>, hos DNS-leverantören. I
          Cloudflare ska posten stå på <strong>DNS only</strong>, inte proxad. Adressen är privat och leder ingenstans
          utanför ert NetBird-nät, så posten avslöjar inget som går att nå.
        </>
      ),
      more: (
        <p>
          Vill ni inte ha posten i publik DNS går det att lägga den i NetBirds egna DNS-zoner (
          <strong>Networking → DNS → Zones</strong>). Det kräver att NetBird sköter namnuppslagningen på användarnas
          enheter, vilket i sin tur kräver en namnserver i NetBirds DNS-inställningar.
        </p>
      ),
    },
    bindWebLocallyStep("NetBird och Caddy"),
    navEnvStep({
      origin: "https://nav.foretag.se",
      trustProxy: "1",
      why: (
        <>
          <code>TRUST_PROXY=1</code> låter Nav|ERP se varje användares NetBird-adress — Caddy skriver den i{" "}
          <code>X-Forwarded-For</code> — så att spärren efter 30 felaktiga inloggningar gäller per enhet.
        </>
      ),
    }),
    ...caddySteps({
      host: "nav.foretag.se",
      bind: "100.77.12.34",
      bindNote: (
        <>
          Byt namnet och adressen mot era. <code>bind</code> gör att Caddy bara lyssnar på serverns NetBird-adress, så
          Nav|ERP inte nås från det lokala nätverket heller.
        </>
      ),
    }),
    {
      title: "Bestäm vem som når servern",
      text: (
        <>
          NetBird släpper som förval fram allt mellan alla enheter (policyn <strong>Default</strong>). Skapa under{" "}
          <strong>Access Control → Policies</strong> en policy från gruppen med användarnas enheter, t.ex.{" "}
          <strong>Nav-användare</strong>, till <strong>Nav-server</strong>: protokoll TCP, port 443, en riktning. Ta
          bort <strong>Default</strong> först när ni lagt till de policyer ni behöver i övrigt — annars stoppas all
          trafik mellan enheterna.
        </>
      ),
      more: (
        <p>
          Användare som loggar in med företagskontot får sina gruppers enheter automatiskt. Använder servern brandväggen
          ufw, släpp igenom NetBird-trafiken med <code>sudo ufw allow in on wt0 to any port 443 proto tcp</code>.
        </p>
      ),
    },
    usersStep({
      client: (
        <>
          Varje användare installerar NetBird (Windows, macOS, iPhone och Android, se{" "}
          <a href="https://docs.netbird.io/get-started/install">NetBirds installationssidor</a>) och loggar in.
        </>
      ),
      address: "https://nav.foretag.se",
    }),
  ],
  sections: [
    {
      id: "kontrollera",
      title: "Kontrollera",
      body: (
        <ul>
          <li>Adressen öppnas med hänglåset i adressfältet från en enhet med NetBird, och inloggningen fungerar.</li>
          <li>
            Med NetBird frånkopplat svarar adressen inte, och <code>http://serverns-ip:3000</code> svarar inte från en
            annan dator i nätverket.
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
            Serverns NetBird-adress följer servern så länge den inte registreras om. Får den en ny adress, ändra både
            A-posten och <code>bind</code> i Caddyfile.
          </li>
          <li>
            Startar Caddy före NetBird efter en omstart av servern finns adressen inte än; Docker startar då om Caddy
            tills den finns (<code>restart: unless-stopped</code>).
          </li>
          <li>
            Svarar namnet inte alls kan routerns skydd mot DNS rebinding stoppa svar som pekar på privata adresser —
            undanta domänen där, eller använd NetBirds egna DNS-zoner.
          </li>
          <li>
            NetBird har också en egen reverse proxy (beta). För att den bara ska nås genom NetBird krävs en egen
            proxy-container med certifikat — mer att sköta än Caddy ovan. Se{" "}
            <a href="https://docs.netbird.io/manage/reverse-proxy">NetBirds reverse proxy</a>.
          </li>
        </ul>
      ),
    },
  ],
  sources: [
    { label: "Installera NetBird på Linux", href: "https://docs.netbird.io/get-started/install/linux" },
    { label: "Setup keys", href: "https://docs.netbird.io/manage/peers/register-machines-using-setup-keys" },
    { label: "Åtkomstpolicyer", href: "https://docs.netbird.io/manage/access-control" },
    { label: "DNS i NetBird", href: "https://docs.netbird.io/manage/dns" },
    { label: "Portar och brandväggar", href: "https://docs.netbird.io/about-netbird/ports-and-firewalls" },
    { label: "Caddy: tls och DNS-moduler", href: "https://caddyserver.com/docs/caddyfile/directives/tls" },
    { label: "caddy-dns/cloudflare", href: "https://github.com/caddy-dns/cloudflare" },
  ],
};
