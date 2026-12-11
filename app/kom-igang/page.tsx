import { FlaskConical } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";
import { CtaBand } from "@/components/CtaBand";
import { DemoBox } from "@/components/DemoBox";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { type Step, StepList } from "@/components/StepList";
import { HARDWARE } from "@/content/hardware";
import { SITE } from "@/lib/site";
import { breadcrumbs } from "@/lib/structured-data";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kom igång: installera med ett kommando",
  description:
    "Installera Nav|ERP på en egen Ubuntu- eller Debian-server, en Mac, Proxmox VE eller en Synology NAS med ett kommando, eller steg för steg med Docker: uppmätta serverkrav, import av register, uppdatering, backup och en demo att prova först.",
};

// Installationsskriptet (scripts/installera.sh i Nav-ERP, från version
// 0.8.42): the first way in — the user 2026-12-09, someone new to Linux and
// Docker should not be scared off. The full manual installation stays below
// as Installera steg för steg.
const INSTALL_COMMAND = `curl -fsSL ${SITE.rawUrl}/main/scripts/installera.sh | sudo bash`;
// The sudo line in a block of its own: sudo throws away lines pasted after
// it when it asks for the password (the user 2026-12-11), and less would
// take them as keystrokes.
const READ_FIRST = `curl -fsSL -o installera.sh ${SITE.rawUrl}/main/scripts/installera.sh\nless installera.sh`;
// The Mac's own script (scripts/installera-mac.sh, from version 0.8.43, the
// user's test on a real Mac 2026-12-10): Docker Desktop, no sudo.
const MAC_COMMAND = `curl -fsSL ${SITE.rawUrl}/main/scripts/installera-mac.sh | bash`;
// Proxmox VE (scripts/installera-proxmox.sh, 2026-12-10): a container on the
// host, installera.sh inside it.
const PROXMOX_COMMAND = `curl -fsSL ${SITE.rawUrl}/main/scripts/installera-proxmox.sh | bash`;
// Synology NAS (scripts/installera-synology.sh, 2026-12-10): over SSH with
// sudo, Container Manager's Docker.
const SYNOLOGY_COMMAND = `curl -fsSL ${SITE.rawUrl}/main/scripts/installera-synology.sh | sudo bash`;

const STEPS: Step[] = [
  {
    title: "Installera Docker och skapa ett servicekonto",
    text: (
      <>
        På en ny Ubuntu- eller Debian-server installerar det första kommandot Docker (hoppa över det om Docker redan
        finns). Nav|ERP körs av ett eget konto, här <code>naverp</code> — inte root och inte ert personliga konto. Det
        äger koden, <code>.env</code> och säkerhetskopiorna. Lägg bara det kontot i gruppen <code>docker</code>:
        medlemskap där är i praktiken root-behörighet på servern.
      </>
    ),
    // One command per block, or joined with &&: sudo throws away lines pasted
    // after it when it asks for the password (the user 2026-12-11).
    code: "curl -fsSL https://get.docker.com | sh",
    more: (
      <>
        <p>Skapa sedan kontot:</p>
        <CodeBlock code={'sudo adduser --disabled-password --gecos "Nav|ERP" naverp && sudo usermod -aG docker naverp'} />
      </>
    ),
  },
  {
    title: "Hämta och konfigurera",
    text: (
      <>
        Logga in som <code>naverp</code>, hämta koden och skapa <code>.env</code> från mallen med kommandona nedan —{" "}
        <code>chmod 600</code> gör att bara kontot kan läsa filen. Fyll sedan i tre obligatoriska
        värden i <code>.env</code> — så länge de är tomma vägrar Docker Compose starta:{" "}
        <code>POSTGRES_PASSWORD</code>, databasens lösenord (<code>openssl rand -hex 24</code>),{" "}
        <code>JWT_SECRET</code>, som signerar inloggningarna (<code>openssl rand -hex 32</code>), och{" "}
        <code>SECRETS_KEY</code>, som krypterar API-nycklar och lösenord som sparas i Nav (
        <code>openssl rand -hex 32</code>) — spara en kopia av den utanför servern. Sätt också{" "}
        <code>WEB_ORIGIN</code> till adressen användarna når webben på, t.ex. <code>http://er-server:3000</code>.
        Lämna NEXT_PUBLIC_API_URL tom — webben skickar själv vidare anropen till API:et. Kör ni utan HTTPS i ett
        internt nätverk, sätt även <code>COOKIE_SECURE=false</code>, annars går det inte att logga in.
      </>
    ),
    code: "sudo -iu naverp",
    more: (
      <>
        <p>Kör sedan, som naverp:</p>
        <CodeBlock code={`git clone ${SITE.cloneUrl}\ncd Nav-ERP\ncp .env.example .env\nchmod 600 .env`} />
      </>
    ),
  },
  {
    title: "Starta",
    text: "Första gången byggs alla images — räkna med omkring tio minuter. Databasen skapas och migreras automatiskt när API:et startar.",
    code: "docker compose up -d --build",
  },
  {
    title: "Skapa första användaren",
    text: (
      <>
        Gör det direkt efter starten. Hämta engångskoden som API:et skriver i sin logg med kommandot nedan, gå till{" "}
        <code>http://er-server:3000/register</code> och fyll i den i fältet Engångskod. Koden gör att bara den som
        kommer åt servern kan skapa kontot, och en ny kod skrivs vid varje omstart. Det första kontot blir
        administratör, och sidan stänger sig själv så fort en användare finns. Fler användare skapar
        administratören inifrån systemet.
      </>
    ),
    code: "docker compose logs api | grep Engångskod",
  },
  {
    title: "Öppna bara webben",
    text: (
      <>
        Användarna behöver bara port 3000 — eller hellre en omvänd proxy med HTTPS framför den. Databasen och API:et
        lyssnar redan bara på servern själv. Ändra inte det i <code>docker-compose.yml</code>: Docker går förbi
        brandväggen ufw, så en port som publiceras på alla nätverk blir nåbar från internet även om brandväggen
        säger stängt. Ska Nav|ERP nås hemifrån, gör det genom en VPN — <Link href="/guider/">Guider</Link> visar hur
        med Tailscale, NetBird och Twingate.
      </>
    ),
  },
];

export default function GetStartedPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: SITE.name, path: "/" }, { name: "Kom igång" }])} />
      <PageHero
        eyebrow="Kom igång"
        title="Från tom server till inloggad"
        lead="Nav|ERP körs i Docker: databas, API och webb i tre containrar. På en Ubuntu- eller Debian-server, en Mac, Proxmox VE eller en Synology NAS installeras allt med ett kommando — det räcker att kunna klistra in det i en terminal."
      />

      <div className="container">
        <div className={styles.notice} role="note" aria-label="Ännu inte redo för produktion">
          <FlaskConical size={22} aria-hidden className={styles.noticeIcon} />
          <p>
            <strong>Ännu inte redo för produktion.</strong> Nav|ERP är under aktiv utveckling. Prova och utvärdera
            gärna, men använd det ännu inte som ert enda affärssystem eller för er skarpa bokföring. Funktioner kan
            ändras mellan versioner, och det finns säkert fel vi inte har hittat än. Hittar ni ett,{" "}
            <a href={SITE.newIssueUrl}>berätta gärna</a>.
          </p>
        </div>

        <div className={styles.demo}>
          <DemoBox />
        </div>

        <section className={styles.needs}>
          <h2 className={styles.h2}>Det här behöver ni</h2>
          <ul className={styles.list}>
            <li>
              En Linux-server — en maskin i ert eget nätverk eller en VPS, med x86 eller 64-bitars ARM. Med
              installationsskriptet ska den köra Ubuntu eller Debian; Docker, Node.js och PostgreSQL behövs inte i
              förväg. Andra Linux-system: <a href="#steg-for-steg">Installera steg för steg</a>. En Mac går också, se{" "}
              <a href="#mac">På Mac</a>, liksom en LXC på Proxmox VE, se <a href="#proxmox">På Proxmox VE</a>, och
              en Synology NAS, se <a href="#synology">På Synology NAS</a>. Vill ni prova på en Windows-dator, se{" "}
              <a href="#windows">På Windows</a> nedan.
            </li>
            <li>Ett konto på servern som får använda <code>sudo</code>.</li>
            <li>
              Någon som kan öppna en terminal på servern och klistra in ett kommando. Resten av företaget behöver bara
              en webbläsare.
            </li>
          </ul>
          <h3 id="krav" className={styles.h3}>
            Serverns storlek
          </h3>
          <p>{HARDWARE.summary}</p>
          <ul className={styles.list}>
            {HARDWARE.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          <p>
            Vad servern och driften kostar över fem år kan ni räkna på under{" "}
            <Link href="/gratis-affarssystem/">Vad det kostar</Link>.
          </p>
        </section>

        <section id="installera" className={`${styles.needs} ${styles.install}`} aria-labelledby="installera-rubrik">
          <h2 id="installera-rubrik" className={styles.h2}>
            Installera med ett kommando
          </h2>
          <p>Logga in på servern och klistra in:</p>
          <CodeBlock code={INSTALL_COMMAND} />
          <p>
            Skriptet frågar bara vilken adress användarna ska öppna Nav|ERP på — förvalet är serverns adress i ert
            nätverk — och gör sedan resten:
          </p>
          <ul className={styles.list}>
            <li>kontrollerar att servern räcker till och installerar Docker om det behövs,</li>
            <li>
              skapar servicekontot <code>naverp</code> och inställningsfilen med nya slumpade lösenord och nycklar,
            </li>
            <li>hämtar det färdigbyggda programmet och startar Nav|ERP — första starten tar några minuter,</li>
            <li>lägger upp en säkerhetskopia av databasen varje natt.</li>
          </ul>
          <p>
            När det är klart visar skriptet adressen och en <strong>engångskod</strong>. Öppna adressen, skapa det
            första kontot med koden — det blir administratör — och följ Kom igång inne i Nav|ERP. Skriptet visar
            också en <strong>krypteringsnyckel</strong>: spara den i en lösenordshanterare, utanför servern. En
            återställning på en ny server behöver den.
          </p>
          <p>
            Nav|ERP installeras för ert lokala nätverk, och skriptet öppnar ingenting mot internet. Ska det nås
            hemifrån, gör det genom en VPN — <Link href="/guider/">Guider</Link> visar hur med Tailscale, NetBird och
            Twingate. Vill ni läsa skriptet innan det körs, ladda ner det och läs det (<code>q</code> avslutar):
          </p>
          <CodeBlock code={READ_FIRST} />
          <p>och kör det sedan:</p>
          <CodeBlock code="sudo bash installera.sh" />
          <h3 id="nav" className={styles.h3}>
            Kommandot nav
          </h3>
          <p>Efter installationen sköts Nav|ERP på servern med kommandot nav:</p>
          <ul className={styles.list}>
            <li>
              <code>sudo nav status</code> — version, adress, läget och senaste säkerhetskopian
            </li>
            <li>
              <code>sudo nav uppdatera</code> — ny version, med en säkerhetskopia först
            </li>
            <li>
              <code>sudo nav säkerhetskopia</code> — en säkerhetskopia nu
            </li>
            <li>
              <code>sudo nav loggar</code> — loggarna, om något krånglar
            </li>
            <li>
              <code>sudo nav exempeldata</code> — ett påhittat företag att prova med, och{" "}
              <code>sudo nav börja-om</code> när ni vill börja på riktigt
            </li>
            <li>
              <code>sudo nav hjälp</code> — alla kommandon
            </li>
          </ul>
        </section>

        <section id="mac" className={`${styles.needs} ${styles.install}`} aria-labelledby="mac-rubrik">
          <h2 id="mac-rubrik" className={styles.h2}>
            På Mac
          </h2>
          <p>
            På en Mac med Apple-processor eller Intel installeras Nav|ERP med ett kommando i Terminal. Kör det som det
            konto Nav|ERP ska höra till, utan <code>sudo</code>:
          </p>
          <CodeBlock code={MAC_COMMAND} />
          <ul className={styles.list}>
            <li>
              Nav|ERP körs i Docker Desktop. Saknas det erbjuder skriptet att hämta och installera det — svarar ni ja
              godkänner ni Dockers villkor, och Macen frågar efter kontots lösenord. Docker Desktop är gratis för
              företag med färre än 250 anställda och under 10 miljoner USD i omsättning.
            </li>
            <li>
              Sedan gör skriptet samma sak som på en server: inställningarna, det färdigbyggda programmet, en
              säkerhetskopia varje natt och kommandot nav — på en Mac utan sudo, till exempel{" "}
              <code>nav status</code> och <code>nav uppdatera</code>.
            </li>
            <li>
              Docker Desktop och Nav|ERP startar när ni loggar in på Macen, och skriptet erbjuder att hålla Macen
              vaken på ström. Ska Macen klara sig själv efter en omstart behövs automatisk inloggning.
            </li>
            <li>
              Frågar Macen om Docker får ta emot anslutningar, svara Tillåt — annars når de andra datorerna inte
              Nav|ERP.
            </li>
          </ul>
          <p>
            Mer i manualen under{" "}
            <Link href="/hjalp/drift-utveckling/#installera-pa-en-mac">Installera på en Mac</Link>.
          </p>
        </section>

        <section id="proxmox" className={`${styles.needs} ${styles.install}`} aria-labelledby="proxmox-rubrik">
          <h2 id="proxmox-rubrik" className={styles.h2}>
            På Proxmox VE
          </h2>
          <p>
            Har ni en server med Proxmox VE (version 8 eller senare) installeras Nav|ERP i en egen LXC. Kör
            kommandot i serverns skal i Proxmox webbgränssnitt (servern under Datacenter, sedan Shell):
          </p>
          <CodeBlock code={PROXMOX_COMMAND} />
          <ul className={styles.list}>
            <li>
              Skriptet frågar om LXC:n ska ha en fast adress (annars får den en från routern), visar
              inställningarna och skapar LXC:n efter ett ja: Debian utan privilegier, 2 kärnor, 2 GB minne och 20
              GB disk, som startar med servern.
            </li>
            <li>
              Sedan installerar det Nav|ERP i LXC:n med samma skript som på en server och visar adressen,
              engångskoden och krypteringsnyckeln.
            </li>
            <li>
              Kommandot nav körs i LXC:n, utan sudo: öppna LXC:ns Console i Proxmox, eller skriv{" "}
              <code>pct enter</code> och LXC:ns nummer i serverns skal.
            </li>
            <li>
              Får LXC:n sin adress från routern, reservera den där så att den inte byts. Säkerhetskopiera också
              hela LXC:n med Proxmox egen backup till en annan disk.
            </li>
          </ul>
          <p>
            Mer i manualen under{" "}
            <Link href="/hjalp/drift-utveckling/#installera-pa-proxmox-ve">Installera på Proxmox VE</Link>.
          </p>
        </section>

        <section id="synology" className={`${styles.needs} ${styles.install}`} aria-labelledby="synology-rubrik">
          <h2 id="synology-rubrik" className={styles.h2}>
            På Synology NAS
          </h2>
          <p>
            På en Synology med DSM 7.2 eller senare, Container Manager och minst 2 GB minne installeras Nav|ERP med
            ett kommando över SSH. Installera Container Manager i Package Center och öppna det en gång, slå på SSH
            under Control Panel → Terminal &amp; SNMP, logga in som administratör och kör:
          </p>
          <CodeBlock code={SYNOLOGY_COMMAND} />
          <ul className={styles.list}>
            <li>
              Skriptet frågar efter adressen användarna ska öppna Nav|ERP på, installerar i den delade mappen{" "}
              <code>docker</code> och visar till sist adressen, engångskoden och krypteringsnyckeln.
            </li>
            <li>
              Säkerhetskopian varje natt läggs in som en schemalagd uppgift i DSM:s Task Scheduler — skriptet visar
              hur. Lägg också till mappen med säkerhetskopiorna i Hyper Backup till en extern disk eller molntjänst.
            </li>
            <li>
              Kommandot nav körs med sudo över SSH, till exempel <code>sudo nav status</code>. Nav|ERP startar av sig
              självt när NAS:en startar.
            </li>
          </ul>
          <p>
            Mer i manualen under{" "}
            <Link href="/hjalp/drift-utveckling/#installera-pa-synology-nas">Installera på Synology NAS</Link>.
          </p>
        </section>

        <section id="steg-for-steg" className={styles.manual} aria-labelledby="steg-for-steg-rubrik">
          <h2 id="steg-for-steg-rubrik" className={styles.h2}>
            Installera steg för steg
          </h2>
          <p>
            Samma installation för hand — för andra Linux-system än Ubuntu och Debian, eller om ni vill se och styra
            varje steg. Här byggs programmet på servern, och det kräver mer minne än skriptet (se{" "}
            <a href="#krav">Serverns storlek</a>).
          </p>
          <StepList steps={STEPS} label="Installationssteg" className={styles.steps} />
        </section>

        <section id="windows" className={`${styles.needs} ${styles.windows}`} aria-labelledby="windows-rubrik">
          <h2 id="windows-rubrik" className={styles.h2}>
            På Windows
          </h2>
          <p>
            Nav|ERP går också att köra på en Windows-dator med Docker Desktop och WSL 2 — samma containrar som på en
            Linux-server. Det är ännu inte testat i projektet, så se det som ett sätt att prova och utvärdera.
          </p>
          <ul className={styles.list}>
            <li>
              Installera <a href="https://docs.docker.com/desktop/setup/install/windows-install/">Docker Desktop</a>{" "}
              med WSL 2 och en Linux-distribution i WSL, t.ex. Ubuntu (<code>wsl --install</code>).
            </li>
            <li>
              Hämta koden <strong>inne i WSL</strong>, t.ex. till <code>~/Nav-ERP</code> i Ubuntu-terminalen — inte
              under <code>C:\</code>. Följ sedan <a href="#steg-for-steg">Installera steg för steg</a> i den
              terminalen.
            </li>
            <li>
              Skripten för backup och återställning körs i WSL-terminalen. Hur nattlig backup schemaläggs står i{" "}
              <Link href="/hjalp/drift-utveckling/#windows">manualen</Link>.
            </li>
            <li>
              Docker Desktop är gratis för företag med färre än 250 anställda och under 10 miljoner USD i omsättning.
            </li>
          </ul>
        </section>

        <section className={styles.after}>
          <div>
            <h2 className={styles.h2}>Läs in era register</h2>
            <p>
              Artiklar, struktur, operationer, kunder, leverantörer, priser och resurser kan läsas in från CSV eller Excel, så ni
              slipper knappa in allt för hand. Till varje import finns en Excelmall med förklaringar av kolumnerna.
            </p>
            <ul className={styles.links}>
              <li><Link href="/hjalp/artiklar/#importera-artiklar">Importera artiklar</Link></li>
              <li><Link href="/hjalp/forsaljning/#importera-kunder">Importera kunder</Link></li>
              <li><Link href="/hjalp/inkop/#importera-leverantorer">Importera leverantörer</Link></li>
              <li><Link href="/hjalp/importmallar/">Importmallar (Excel)</Link></li>
            </ul>
          </div>
          <div>
            <h2 className={styles.h2}>Uppdatera</h2>
            <p>
              Installerat med skriptet: <code>sudo nav uppdatera</code> tar en säkerhetskopia, hämtar den nya
              versionen och startar om. Databasen migreras automatiskt när API:et startar. Läs först vad som kräver
              åtgärd under <Link href="/versioner/">Versioner</Link>.
            </p>
            <CodeBlock code="sudo nav uppdatera" />
            <p>
              Installerat steg för steg: nya versioner hämtas med git. Installerade ni före version 0.1.0-alpha? Lägg
              då först till <code>POSTGRES_PASSWORD=erp_dev_password</code> i <code>.env</code> — en befintlig databas
              behåller sitt lösenord — och läs README:ns avsnitt om att uppdatera.
            </p>
            <CodeBlock code={"git pull\ndocker compose build --pull\ndocker compose up -d"} />
          </div>
          <div>
            <h2 className={styles.h2}>Säkerhetskopiering</h2>
            <p>
              En administratör kan när som helst ladda ner en komplett databasdump under System → Säkerhetskopiering.
              Installationsskriptet lägger upp en nattlig säkerhetskopia på servern. Bokföringslagen kräver dessutom
              en kopia på en annan plats — det, och återställning, beskrivs i manualen.
            </p>
            <ul className={styles.links}>
              <li><Link href="/hjalp/drift-utveckling/#backup">Backup och återställning</Link></li>
            </ul>
          </div>
        </section>

        <section id="avinstallera" className={`${styles.needs} ${styles.uninstall}`} aria-labelledby="avinstallera-rubrik">
          <h2 id="avinstallera-rubrik" className={styles.h2}>
            Avinstallera
          </h2>
          <p>
            När Nav|ERP avinstalleras raderas databasen. Bokföringslagen kräver att räkenskapsinformationen sparas i
            sju år, så ladda först ner en sista säkerhetskopia under System → Säkerhetskopiering och en SIE-fil för
            varje räkenskapsår under Ekonomi → SIE-filer. Spara dem utanför servern tillsammans med
            krypteringsnyckeln.
          </p>
          <ul className={styles.list}>
            <li>
              <strong>Server:</strong> <code>sudo docker compose down --volumes --rmi all</code> i{" "}
              <code>/home/naverp/Nav-ERP</code> tar bort containrarna, databasen och programmet. Ta sedan bort den
              nattliga säkerhetskopian, kommandot nav och kontot naverp.
            </li>
            <li>
              <strong>Mac:</strong> samma kommando, utan sudo, i <code>~/Nav-ERP</code>. Ta sedan bort mappen,
              kommandot nav och de två jobben som startar Docker Desktop och tar säkerhetskopian.
            </li>
            <li>
              <strong>Proxmox VE:</strong> ta bort LXC:n — allt finns i den.
            </li>
            <li>
              <strong>Synology NAS:</strong> ta bort säkerhetskopians uppgift i Task Scheduler och kör samma kommando
              i <code>docker/nav-erp</code>. Ta sedan bort mappen och kommandot nav.
            </li>
          </ul>
          <p>
            Alla kommandon står i manualen under{" "}
            <Link href="/hjalp/drift-utveckling/#avinstallera-nav">Avinstallera Nav</Link>.
          </p>
        </section>
      </div>

      <CtaBand
        title="All teknisk dokumentation"
        text="README:n i källkoden beskriver allt i detalj: miljövariabler, flytt till en ny server, tester och begränsningar."
      >
        <div className="btnRow">
          <a href={`${SITE.repoUrl}#readme`} className="btn btnPrimary">
            README på GitHub
          </a>
          <Link href="/hjalp/" className="btn btnSecondary">
            Användarmanualen
          </Link>
        </div>
      </CtaBand>
    </>
  );
}
