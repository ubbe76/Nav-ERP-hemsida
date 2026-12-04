import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import type { Step } from "@/components/StepList";
import { SITE } from "@/lib/site";

// Steps every access guide shares, written once so the guides never disagree
// about Nav|ERP's own settings (README: TRUST_PROXY, WEB_ORIGIN,
// COOKIE_SECURE; docker-compose.yml publishes web on every network).

/** Docker publishes web's port 3000 on every network and goes around ufw — the override keeps it on the server. */
export function bindWebLocallyStep(via: string): Step {
  return {
    title: "Låt bara servern själv nå webben",
    text: (
      <>
        Docker publicerar Nav|ERP:s port 3000 på alla nätverk, och Docker går förbi brandväggen ufw. Lägg därför en
        egen <code>docker-compose.override.yml</code> bredvid <code>docker-compose.yml</code> som binder porten till
        servern själv — då når användarna Nav|ERP bara genom {via}. Compose läser filen automatiskt, och den
        påverkas inte när ni uppdaterar med <code>git pull</code>. <code>!override</code> kräver Docker Compose 2.24
        eller senare (<code>docker compose version</code>).
      </>
    ),
    codeLabel: "Som naverp, i katalogen Nav-ERP",
    code: [
      "cat > docker-compose.override.yml <<'EOF'",
      "services:",
      "  web:",
      "    ports: !override",
      '      - "127.0.0.1:3000:3000"',
      "EOF",
      "docker compose up -d",
    ].join("\n"),
    more: (
      <p>
        Kontrollera med <code>ss -tln | grep 3000</code>: raden ska börja med <code>127.0.0.1:3000</code>, inte{" "}
        <code>0.0.0.0:3000</code>.
      </p>
    ),
  };
}

/** WEB_ORIGIN, TRUST_PROXY and COOKIE_SECURE in Nav-ERP's .env for an https address in front of web. */
export function navEnvStep({ origin, trustProxy, why }: { origin: string; trustProxy: "1" | ""; why: React.ReactNode }): Step {
  return {
    title: "Ställ in Nav|ERP för den nya adressen",
    text: (
      <>
        Öppna <code>.env</code> i katalogen Nav-ERP och sätt <code>WEB_ORIGIN</code> till adressen användarna öppnar —
        exakt, med <code>https://</code> och utan port och snedstreck på slutet. API:et släpper bara igenom ändringar
        som kommer från den adressen. Har ni satt <code>COOKIE_SECURE=false</code> tidigare, ta bort raden: med https
        ska inloggningskakan vara säker. {why}
      </>
    ),
    codeLabel: ".env (utdrag)",
    code: [`WEB_ORIGIN=${origin}`, `TRUST_PROXY=${trustProxy}`, "COOKIE_SECURE="].join("\n"),
    more: (
      <>
        <p>Starta om, så läser API:et och webben in de nya värdena:</p>
        <CodeBlock code="docker compose up -d" />
        <p>
          Alla inställningar förklaras i <a href={`${SITE.repoUrl}#readme`}>README:n</a>.
        </p>
      </>
    ),
  };
}

/** Caddy with a DNS module: the certificate comes over DNS-01, so the name needs no open port and no public address. */
export function caddySteps({
  host,
  bind,
  bindNote,
}: {
  host: string;
  /** Address Caddy listens on (the VPN address), or none = every network on the server. */
  bind?: string;
  bindNote: React.ReactNode;
}): Step[] {
  const caddyfile = [
    `${host} {`,
    ...(bind ? [`\tbind ${bind}`] : []),
    "\ttls {",
    "\t\tdns cloudflare {env.CF_API_TOKEN}",
    "\t\tresolvers 1.1.1.1",
    "\t}",
    "\treverse_proxy 127.0.0.1:3000",
    "}",
  ].join("\n");
  return [
    {
      title: "Skapa en API-nyckel hos DNS-leverantören",
      text: (
        <>
          Certifikatet hämtas från Let&apos;s Encrypt med DNS-kontroll: Caddy lägger själv en tillfällig TXT-post på
          domänen och tar bort den igen. Därför behövs varken en öppen port eller en publik adress till servern. Exemplet
          använder Cloudflare — skapa en API-token med rättigheterna <strong>Zone → Zone → Read</strong> och{" "}
          <strong>Zone → DNS → Edit</strong> för domänen. Andra DNS-leverantörer har egna moduler under{" "}
          <a href="https://github.com/caddy-dns">caddy-dns</a>; byt då <code>cloudflare</code> nedan mot leverantörens
          modul.
        </>
      ),
    },
    {
      title: "Bygg Caddy med DNS-modulen",
      text: (
        <>
          Caddy är den omvända proxyn som tar emot https och skickar vidare till Nav|ERP. Standardversionen saknar
          DNS-modulerna, så den byggs med modulen inbakad. Lägg filerna i en egen katalog, t.ex.{" "}
          <code>~/caddy</code>. <code>network_mode: host</code> gör att Caddy når Nav|ERP på{" "}
          <code>127.0.0.1:3000</code> och att serverns brandvägg gäller för Caddy som för vilket program som helst.
        </>
      ),
      codeLabel: "~/caddy/Dockerfile",
      code: [
        "FROM caddy:2-builder AS builder",
        "RUN xcaddy build --with github.com/caddy-dns/cloudflare",
        "",
        "FROM caddy:2",
        "COPY --from=builder /usr/bin/caddy /usr/bin/caddy",
      ].join("\n"),
      more: (
        <>
          <CodeBlock
            label="~/caddy/docker-compose.yml"
            code={[
                "services:",
                "  caddy:",
                "    build: .",
                "    restart: unless-stopped",
                "    network_mode: host",
                "    environment:",
                "      CF_API_TOKEN: ${CF_API_TOKEN}",
                "    volumes:",
                "      - ./Caddyfile:/etc/caddy/Caddyfile:ro",
                "      - caddy_data:/data",
                "      - caddy_config:/config",
                "",
                "volumes:",
                "  caddy_data:",
                "  caddy_config:",
              ].join("\n")}
          />
          <p>
            Lägg token i <code>~/caddy/.env</code> som <code>CF_API_TOKEN=…</code> och gör filen läsbar bara för er
            själva med <code>chmod 600 .env</code>. Volymen <code>caddy_data</code> håller certifikatet — Caddy förnyar
            det själv i god tid.
          </p>
        </>
      ),
    },
    {
      title: "Skriv Caddyfile och starta",
      text: (
        <>
          {bindNote} <code>resolvers 1.1.1.1</code> gör att Caddy kontrollerar TXT-posten mot en publik DNS-server, så
          att VPN:ets egen DNS inte står i vägen.
        </>
      ),
      codeLabel: "~/caddy/Caddyfile",
      code: caddyfile,
      more: (
        <>
          <CodeBlock code={["cd ~/caddy", "docker compose up -d --build", "docker compose logs -f caddy"].join("\n")} />
          <p>
            Vänta tills loggen säger <code>certificate obtained successfully</code> — det tar oftast under en minut.
          </p>
        </>
      ),
    },
  ];
}

/** The users' last step: the app, the address and Nav|ERP installed as a program. */
export function usersStep({ client, address }: { client: React.ReactNode; address: string }): Step {
  return {
    title: "Ge användarna åtkomst",
    text: (
      <>
        {client} Sedan öppnar de <code>{address}</code> i webbläsaren och loggar in i Nav|ERP som vanligt. Över https går
        Nav|ERP också att installera som ett program på datorn och telefonen — se{" "}
        <Link href="/hjalp/komma-igang/#installera-som-app">Installera som app</Link> i manualen.
      </>
    ),
  };
}
