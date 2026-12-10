// Release notes, newest first. One entry per tagged version of Nav|ERP.
// `breaking` lists what needs action when updating, or changes numbers an
// installation already shows — it is rendered first and highlighted.
export interface Release {
  version: string;
  date: string; // YYYY-MM-DD
  summary: string;
  breaking: string[];
  added: string[];
  changed: string[];
}

export const RELEASES: Release[] = [
  {
    version: "0.8.45",
    date: "2026-12-10",
    summary:
      "Nav kan nu installeras med ett kommando också på Proxmox VE, i en egen LXC, och på en Synology NAS med Container Manager. Kommandot nav kan byta adressen Nav öppnas på, och det körs utan sudo där sudo saknas.",
    breaking: ["Inga migrationer. Ingen ändring krävs i `.env`."],
    added: [
      "Installationsskriptet för Proxmox VE (version 8 eller senare): `curl -fsSL https://raw.githubusercontent.com/ubbe76/Nav-ERP/main/scripts/installera-proxmox.sh | bash` i Proxmox-serverns skal (servern under Datacenter, sedan Shell). Det skapar en Debian-LXC utan privilegier med det Docker behöver (nesting och keyctl), 2 kärnor, 2 GB minne och 20 GB disk, som startar när servern startar, och kör installationsskriptet för servrar i den. LXC:n får sin adress från routern, eller en fast adress med `--ip`; fler val står i manualen. I LXC:n körs `nav` utan sudo, från LXC:ns Console i Proxmox eller med `pct exec <id> -- nav status` från serverns skal.",
      "Installationsskriptet för Synology NAS med DSM 7.2 eller senare och Container Manager: `curl -fsSL https://raw.githubusercontent.com/ubbe76/Nav-ERP/main/scripts/installera-synology.sh | sudo bash`, över SSH som en administratör. Nav installeras i den delade mappen `docker/nav-erp`, och säkerhetskopiorna hamnar i `docker/nav-erp-backups`, så att de kan tas med i en Hyper Backup-uppgift. Den nattliga säkerhetskopian läggs in i DSM:s Task Scheduler en gång, och skriptet visar stegen. `sudo nav status`, `sudo nav uppdatera` och de andra kommandona fungerar som på en server, och `nav` startar Container Manager om det är stoppat. Skriptet är nytt — stöter du på något, skriv gärna en felrapport på GitHub.",
      "`nav adress <ny adress>` byter adressen Nav öppnas på (`WEB_ORIGIN` i `.env`) och startar om Nav, till exempel när serverns adress från routern har bytts. Utan adress visar kommandot den som gäller, som förut.",
      "Det valfria `NAV_BACKUP_DIR` i `.env` väljer var `nav` och den nattliga säkerhetskopian lägger databasens kopior. Utan det är det som förut `backups/nav-erp` i kontots hemkatalog.",
    ],
    changed: [
      "Installationsskriptet för servrar och kommandot `nav` visar kommandona utan `sudo` där sudo saknas och man redan är root, som i Debians LXC och på en minimal Debian.",
      "README:n och Kom igång har kommandona för Proxmox VE och Synology, och manualen beskriver båda (Drift och utveckling: Installera på Proxmox VE och Installera på Synology NAS).",
    ],
  },
  {
    version: "0.8.44",
    date: "2026-12-10",
    summary:
      "Exempeldata skapas nu med ett kommando på servern, sudo nav exempeldata, i stället för på en sida i Nav. Det nya kommandot nav börja-om tömmer databasen när man har provat färdigt och vill börja på riktigt. nav uppdatera tar dessutom bort förra versionens program, så att de inte fyller disken.",
    breaking: [
      "Inga migrationer.",
      "Sidan System → Exempeldata är borttagen, och API:ts `GET /demo-data` och `POST /demo-data` med den (de svarar nu 404). Exempeldata skapas med `sudo nav exempeldata` (på en Mac `nav exempeldata`) eller, för den som installerat för hand, `docker compose exec api node apps/api/dist/exempeldata.js` i katalogen med `docker-compose.yml`.",
    ],
    added: [
      "`sudo nav exempeldata` skapar det påhittade företaget — en tillverkare av rostfri storköksinredning — och skriver vad som skapades. Som förut går det bara på en tom installation: finns det redan artiklar, kunder, leverantörer eller resurser säger kommandot vilket register som inte är tomt, och ingenting ändras.",
      "`sudo nav börja-om` tömmer hela databasen och startar Nav som en ny installation, så att man kan prova med exempeldata och sedan börja på riktigt på samma server. Kommandot tar en säkerhetskopia först och kräver att man skriver RADERA. Därefter skapas den första användaren med engångskoden (`sudo nav kod`).",
    ],
    changed: [
      "`nav uppdatera` tar bort förra versionens färdigbyggda program när uppdateringen är klar. Tidigare låg varje gammal version kvar och tog omkring 1 GB disk. Det gäller från nästa uppdatering: uppdateringen till 0.8.44 körs av 0.8.43:s `nav`, så 0.8.43:s program ligger kvar till dess.",
      "Kom igång inne i Nav länkar till manualens avsnitt om exempeldata (Prova med exempeldata) i stället för till den borttagna sidan. Installationsskripten tipsar om `nav exempeldata` och `nav börja-om` när installationen är klar.",
      "Manualen beskriver kommandona (System: Exempeldata, och Drift och utveckling: Kommandot nav).",
    ],
  },
  {
    version: "0.8.43",
    date: "2026-12-10",
    summary:
      "Nav kan nu installeras med ett kommando också på en Mac, med Apple-processor eller Intel. Skriptet installerar Docker Desktop om det saknas, hämtar det färdigbyggda programmet, startar Nav när man loggar in och säkerhetskopierar databasen varje natt. Kommandot nav fungerar likadant på Macen, utan sudo.",
    breaking: [
      "Inga migrationer.",
      "`API_PORT` i `.env` styr nu också porten API:t publiceras på (bara på serverns egen adress), och det nya, valfria `POSTGRES_PORT` porten för databasen. Utan dem är det 4000 och 5432 som förut. Den som har ändrat `API_PORT` får API:t på den porten efter uppdateringen.",
    ],
    added: [
      "Installationsskriptet för Mac: `curl -fsSL https://raw.githubusercontent.com/ubbe76/Nav-ERP/main/scripts/installera-mac.sh | bash` i Terminal, som det konto Nav ska höra till. Det kontrollerar Macen, installerar Docker Desktop om det saknas (Dockers villkor godkänns med ett ja, och Macen frågar efter kontots lösenord), hämtar senaste versionen till `~/Nav-ERP`, skriver `.env` med alla hemligheter, hämtar de färdigbyggda programmen och startar Nav. Till sist visar det adressen, engångskoden och krypteringsnyckeln.",
      "På Macen startar Docker Desktop, och med det Nav, när man loggar in, och databasen säkerhetskopieras varje natt kl. 02.30 till `~/backups/nav-erp` — har Macen sovit görs kopian när den vaknar. Skriptet erbjuder att hålla Macen vaken på ström och att starta den igen efter ett strömavbrott.",
      "Kommandot `nav` på Macen utan sudo: `nav status`, `nav uppdatera`, `nav säkerhetskopia` och de andra. En uppdatering hämtar den nya versionen och lägger den förra i `~/Nav-ERP.forra`.",
      "Installationsskriptet för Linux och det för Mac väljer en ledig port för databasen och API:t när 5432 eller 4000 redan används, till exempel av en annan PostgreSQL.",
    ],
    changed: [
      "README:n har installationskommandona direkt under introduktionen, och Komma igång börjar med att installera och använda Nav. Utvecklarnas avsnitt heter Installation för utveckling.",
      "Kommandot `nav` och den nattliga säkerhetskopian fungerar med både Linux och macOS. Säkerhetskopians logg skriver tidszonen som `+0100` i stället för `+01:00`.",
      "Manualen beskriver installationen på en Mac (Drift och utveckling: Installera på en Mac).",
    ],
  },
  {
    version: "0.8.42",
    date: "2026-12-10",
    summary:
      "Nav kan nu installeras med ett kommando på en server med Ubuntu eller Debian. Installationsskriptet installerar Docker, hämtar färdigbyggda program och lägger upp säkerhetskopian, och kommandot nav sköter uppdateringar och säkerhetskopior efteråt. Tillverkning har fått en rapporteringslogg med alla ordrars rapporteringar, och en sida per resurs med operationerna i beredningen, där Byt resurs flyttar valda operationer till en annan resurs.",
    breaking: [
      "En migration körs när API:et startar (0248). Den lägger till ett index på tillverkningsordrarnas rapporteringar, för rapporteringsloggen. Ingen ändring krävs i `.env`.",
      "`docker-compose.yml` namnger nu API- och webbimagen `ghcr.io/ubbe76/nav-erp-api` och `ghcr.io/ubbe76/nav-erp-web`, med versionen ur det nya, valfria `NAV_VERSION` i `.env`. Den som uppdaterar som förut med `git pull` och `docker compose up -d --build` bygger som tidigare. Den som i stället vill hämta de färdigbyggda programmen sätter `NAV_VERSION=0.8.42` i `.env` och kör `docker compose pull` och `docker compose up -d --no-build`.",
    ],
    added: [
      "Installationsskriptet för Ubuntu och Debian: `curl -fsSL https://raw.githubusercontent.com/ubbe76/Nav-ERP/main/scripts/installera.sh | sudo bash`. Det kontrollerar servern, installerar Docker, lägger upp kontot `naverp`, hämtar senaste versionen, skapar `.env` med alla hemligheter, startar Nav, lägger upp en säkerhetskopia varje natt och visar till sist adressen, engångskoden för den första användaren och krypteringsnyckeln. Nav öppnas bara i det lokala nätet, och en publik adress kräver ett uttryckligt ja.",
      "Kommandot `nav` på en server som installerats med skriptet: `sudo nav status`, `sudo nav uppdatera` (säkerhetskopierar först och går till senaste versionen, eller till en viss version), `sudo nav säkerhetskopia`, `sudo nav loggar`, `sudo nav starta`, `sudo nav stoppa`, `sudo nav omstart`, `sudo nav kod`, `sudo nav adress` och `sudo nav version`.",
      "Färdigbyggda program: varje version byggs för x86 (amd64) och ARM (arm64) och läggs på ghcr.io, märkt med versionen och `latest`. En server som hämtar dem behöver inget bygge, så 2 GB minne och 20 GB disk räcker.",
      "Tillverkning → Rapporteringslogg: allt som rapporterats på tillverkningsordrarna i en lista, senaste först, med tid, order, rapportering, artikel, operation, resurs, OK, kasserat, inlevererat, timmar och vem. Listan filtreras på sökord, sorts rapportering, resurs, anställd och datum, kan dölja ångrade rapporteringar och kan exporteras.",
      "Operationer i beredningen i radens meny (⋯) i Resurser och Legoresurser: alla operationer i artiklarnas beredning som ligger på resursen, som ordinarie eller alternativ, med tiderna resursen kör dem med (för en legoresurs leverantör och priser) och kolumnen Öppna TO. Listan kan exporteras, och en rad öppnar artikelns flik Beredning.",
      "Byt resurs… på samma sida flyttar valda operationer till en annan aktiv resurs av samma slag, som ordinarie eller i alternativets plats. En operation där den nya resursen redan finns byts inte, och Byt de övriga flyttar resten. Med Byt också på öppna tillverkningsordrar byts operationerna också på frisläppta och pågående ordrar, som med Ändra på TO-kortet, utom där någon är instämplad eller en legooperation har inköpsorder. Bytet syns i händelseloggen.",
      "API: `GET /manufacturing-reports` med `from`, `to`, `type`, `workCenterId`, `employeeId` och `hideUndone`. `GET /work-centers/:id/routing-operations` (och `/csv`) och `POST /work-centers/:id/routing-operations/switch` med `toWorkCenterId`, `operationIds`, `skipBlocked` och `includeOpenOrders`. Operationer som inte kan bytas ger 409 `work-center-switch-blocked` med `problems`.",
    ],
    changed: [
      "API-containerns hälsokontroll väntar upp till 10 minuter vid start (`start_period`), så att `docker compose up` inte ger upp medan den första starten på en tom databas kör alla migrationer.",
      "Webbens port på servern kan väljas med det nya, valfria `WEB_PORT` i `.env`. Utan det är porten 3000 som förut.",
      "Manualen beskriver Rapporteringslogg, Operationer i beredningen och Byt resurs (Tillverkning) och installationsskriptet och kommandot `nav` (Drift och utveckling).",
    ],
  },
  {
    version: "0.8.41",
    date: "2026-12-09",
    summary:
      "Leverantörsfakturorna visar var varje faktura står i betalningen och betalas direkt från listan eller kortet. Inköpsordern kan påminna leverantören om ordererkännande eller leverans, en eller flera åt gången, och ett ordererkännande kan föra det nya priset till leverantörskatalogen och standardpriset per rad. Mobildelen har fått tillverkningsorder.",
    breaking: [
      "En migration körs när API:et startar (0247). Den lägger till två dokumenttyper i e-postloggen, `purchase_order_confirmation_reminder` och `purchase_order_delivery_reminder`, och ett index på loggen. Ingen ändring i `.env`.",
      "En nyss inläst debiteringsavi under Inköp → Bankfiler bokför nu direkt de poster som stämmer exakt med betalfilen, så att fakturorna blir Betalda. Poster med annat belopp, returer och okända poster väntar som förut på Bokför.",
      "En skannad tillverkningsorder i mobildelen öppnar ordern i stället för Rapportera. Rapportera är en knapp på ordern.",
    ],
    added: [
      "Betalningsläge för leverantörsfakturor: Utkast, Att betala, I betalfil, Skickad till banken, Betald och Avbruten. Det räknas fram ur fakturans status och betalfil och lagras aldrig. Listan har flikarna Alla, Att godkänna, Att betala, Väntar på banken och Betalda, och kolumnerna Förfaller och Öppet.",
      "Betala från listan: under Att betala och Öppna poster kryssar man i fakturor och väljer Skapa betalfil eller Registrera betalning…, för fakturor som redan är betalda i internetbanken. En kreditfaktura kvittas därifrån. Fakturakortet visar stegen Utkast → Godkänd → Betalning → Betald med nästa steg, och Registrera betalning… öppnar en dialog direkt på kortet.",
      "Påminn leverantör… på inköpsordern, om ordererkännande (en Skickad order) eller om leverans (en öppen order med rader kvar). Mejlet har inköpsordern som PDF, och en leveranspåminnelse listar raderna som återstår med antal och datum. Texterna är två nya e-postmallar under Mina inställningar.",
      "Påminn om ordererkännande… och Påminn om leverans… för flera ikryssade ordrar i inköpsorderlistan. Dialogen visar vilka ordrar som hoppas över. Fler påminnelser än Varna vid fler påminnelser än (System → Inställningar, förvalt 10) ger en varning. Listan har kolumnen Påmind, och ordern visar senaste påminnelsen.",
      "Uppdatera leverantörens pris och Uppdatera standardpris per orderrad när ett ordererkännande läses in och priset skiljer sig. Leverantörens pris ändras för radens antal, alltså staffelsteget när ett steg gäller och annars grundpriset. Standardpriset blir priset per grundenhet i kronor med inköpsorderns kurs och kräver behörigheten Artiklar. Båda sparas i samma steg som Bekräfta ordern och syns i prishistoriken.",
      "Tillverkningsorder i mobildelen: en lista med Öppna och Alla och markeringarna Sen, Halvfabrikat sent och Material saknas. Ordern visar antal och inlevererat, färdigdatum och planerade dagar, kundordern, operationerna med OK och kasserat, materialet med vad som täcker det och ritningarna. Den har knapparna Rapportera och Stämpla. Kundordern och artikeln i mobildelen länkar till tillverkningsordrarna.",
      "API: `stage` och sorteringen `dueDate`/`openAmount` i `GET /supplier-invoices`, med `paymentStage`, `openAmount` och `paymentBatch` på raderna. `POST /purchase-orders/:id/reminders` med `kind` `confirmation`/`delivery`, sorteringen `lastReminder` i `GET /purchase-orders` och inställningen `purchaseReminderWarnLimit`. `updateSupplierPrice` och `updateStandardCost` per rad i `POST /order-confirmations/:id/apply`.",
    ],
    changed: [
      "Täthet visas inte i användarmenyn på en telefon, och Flikar visas inte när fönstret är för smalt för flikar (under 1 100 px). Valen gjorde ingen skillnad där.",
      "Stämpla i mobildelen kan visa bara en tillverkningsorders operationer, med Visa alla för resten.",
      "Manualen beskriver betalningsläget och att betala från listan (Inköp och Ekonomi), påminnelserna och ordererkännandets priser (Inköp) och tillverkningsorder i mobildelen (Mobilen).",
    ],
  },
  {
    version: "0.8.40",
    date: "2026-12-06",
    summary:
      "Mobildelen har fått egna sidor för Mina inställningar och Hjälp, så att telefonen och surfplattan inte längre visar hela Navs ram där. Mobilvyn och Öppna hela Nav fungerar bakom en proxy, och användarmenyn ryms på telefonens skärm.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "På en telefon eller surfplatta öppnar Hjälp och Mina inställningar nu mobildelens egna sidor. Datorsidorna `/hjalp` och `/mina-installningar` öppnas där bara för den som får öppna hela Nav på enheten och har valt Öppna hela Nav.",
    ],
    added: [
      "Mina inställningar i mobildelen med Tema och Byt lösenord. E-postmallar och e-postsignatur ändras som förut på datorn.",
      "Hjälp i mobildelen: manualens kapitel i mobilramen, och länkarna mellan kapitlen stannar i mobildelen.",
    ],
    changed: [
      "Mobilvyn och Öppna hela Nav ledde till serverns interna adress (`localhost:3000`) när Nav körs bakom en proxy. Nu används en relativ adress.",
      "Användarmenyn går inte längre förbi skärmens nederkant. På en telefon hamnade Version och Logga ut bakom webbläsarens verktygsrad. Menyn rullar nu inuti.",
      "Manualens kapitel Mobilen beskriver kontomenyns Mina inställningar och Hjälp.",
    ],
  },
  {
    version: "0.8.39",
    date: "2026-12-06",
    summary:
      "En telefon och en surfplatta öppnar nu Navs egen mobildel, med inleverans, utleverans, inköps- och kundorder, artikel och saldo, flytt, rapportering och stämpling av arbeten. På surfplattan står listan bredvid ordern. Ett översiktsfönster följer klicken i Behovsberäkningen och Dagplan, och inköps-, kund- och tillverkningsorder har fått egna översikter.",
    breaking: [
      "Två migrationer körs när API:et startar. `users.full_nav_on_phone` (0245) är urkryssad för alla konton. `users.full_nav_on_tablet` (0246) kryssas i för alla konton som finns och är urkryssad för nya.",
      "En telefon och en surfplatta öppnar mobildelen efter inloggningen i stället för hela Nav. På surfplattan når de befintliga kontona resten av Nav med Öppna hela Nav, ett tryck per session. På telefonen gör bara konton med Får öppna hela Nav på telefonen det, och den rutan är urkryssad för alla, även administratörer. Båda rutorna finns under System → Användare. En dator visar som förut alltid hela Nav, och det gör också en surfplatta med styrplatta eller mus.",
      "Stämpelterminalen går inte längre att öppna på en telefon, eftersom närvaro bara ska stämplas i verkstaden. Arbeten stämplas på telefonen under Stämpla i mobildelen. På en surfplatta öppnas terminalen som förut, och ett verkstadskonto som bara har stämpelterminalen hamnar direkt i den.",
    ],
    added: [
      "Mobildelen på `/mobil`, en del av Nav och ingen egen app. Den har samma inloggning, behörigheter och version, och kan läggas på hemskärmen. Startskärmen har Skanna eller sök med kameran eller en handskanner, dagens inleveranser, leveranser och sena inköpsorder, och en ruta per rutin som behörighetsgruppen ger.",
      "Mobildelens rutiner: Inleverans och Utleverans med I dag, Veckan och Alla, skanning, lagerplats, batch och serienummer, etiketter, pallkort och Ångra. Inköpsorder kan läsas, skapas och ändras, skickas, bekräftas, tas emot och stängas. Kundorder kan läsas, med kontakten och adressen, och levereras. Dessutom Artikel och saldo, lagerplatsens innehåll, Flytta och Rapportera. En länk till en order eller artikel, till exempel i ett mejl, öppnar samma sak i mobildelen.",
      "Stämpla på telefonen: anställningsnummer och terminalkod som på terminalen, pågående arbeten, Stämpla in på arbete från terminalens operationslista och Stämpla ut med antal, kassation och pallkort. Den som inte är instämplad som närvarande får en varning och kan inte stämpla arbeten.",
      "Surfplattan visar mobildelen i större format. Rutinerna står i fler kolumner, och i Inleverans, Utleverans, Inköpsorder, Kundorder och Artikel och saldo står listan kvar till vänster medan det valda visas till höger. Den öppna ordern är markerad i listan, och listan uppdateras efter en bokning.",
      "Kryssrutorna Får öppna hela Nav på telefonen och Får öppna hela Nav på surfplattan under System → Användare, och Mobilvyn i användarmenyn för att gå tillbaka.",
      "Översiktsfönstret: ett eget fönster som följer det man klickar på i Behovsberäkningen och Dagplan, medan man arbetar vidare i det första. Den flytande översikten har Tillbaka och Eget fönster.",
      "Översikter för inköpsorder och kundorder (huvudet och raderna med leveransdatum, utan priser) och för tillverkningsorder (operationerna, alla materialrader med Antal, Uttaget och Kvar, det som täcker resten och halvfabrikatens tillverkningsordrar som ett träd). Översiktsknappen står vid numret i listornas tabellvy.",
      "API: `fullNavOnPhone` och `fullNavOnTablet` på användaren i `GET /auth/me` och `GET /auth/users`, och i `POST`/`PATCH /auth/users`. `POST /stamp-sessions` tar `requireAttendance: true`, som ger 409 `not-present` i stället för att stämpla in närvaron. `GET /planning/structure` tar `withMaterials=true` för alla materialrader i trädet.",
    ],
    changed: [
      "Resten i radens enhet är resten vid inleverans och utleverans. 1 st av en plåt på 24 kg räknades om till 23,9998 kg, och inköpsordern blev stående i Delvis mottagen för 0,0002 kg.",
      "Modulpanelens grupper syns tydligare: en linje ovanför, rubriken i textfärg och funktionerna indragna under den.",
      "Ingen vit blinkning när en funktion öppnas i en ny flik i mörkt tema (Safari som installerad app och Firefox).",
      "Datumfältet på telefon och surfplatta går inte längre in över fältet bredvid i Safari, och mobildelens fält har 16 px text så att Safari inte zoomar in.",
      "API-imagen bygger igen. `node:24-alpine` gick över till Alpine 3.25, som saknar `postgresql16-client`, så imagen är låst till Alpine 3.24.",
      "Manualen har ett nytt kapitel, Mobilen. Komma igång beskriver översikterna och översiktsfönstret, System beskriver kryssrutorna och Stämpelterminalen beskriver telefonen och surfplattan.",
    ],
  },
  {
    version: "0.8.38",
    date: "2026-12-04",
    summary:
      "En artikel kan vara en plåtdetalj, och då räknar Nav vikten ur arean i den utbredda plåtens DXF-ritning. En DXF under Filer öppnas som en ritning med area och yttermått. Versionen uppdaterar också ramverken av säkerhetsskäl, med Next.js 16.4.6, Fastify 5, nodemailer 10 och zod 4, och uppladdningar mellan 10 och 20 MB fungerar nu.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`. Bygg om som vanligt med `docker compose build --pull`, eftersom flera ramverk är uppdaterade.",
      "`TRUST_PROXY=1` litar nu bara på `X-Forwarded-For` när anropet kommer från en lokal adress: webbcontainern, loopback eller ett privat nät. Med Navs `docker-compose.yml` är det alltid så, och då behövs ingen ändring. Fastify 5 slutade godta ett antal mellanled. Utan rättelsen hade alla anrop fått webbcontainerns adress, och 30 felaktiga inloggningar från vem som helst hade spärrat alla.",
      "API: ett DELETE-anrop med `Content-Type: application/json` och tom kropp ger nu 400 `invalid-request-body` (Fastify 5). Skicka rubriken bara med en kropp.",
      "API: valideringsfelens `issues` följer zod 4. Fältet `type` heter `origin`, koden `invalid_enum_value` heter `invalid_value`, `invalid_string` heter `invalid_format`, och standardtexterna är nya. Felkoden `validation-failed` är densamma.",
      "API: ett id som inte är en giltig UUID ger 400 `validation-failed`, i sökvägen och i kroppen. Det gäller ett id med fel versions- eller variantsiffra, till exempel `11111111-1111-1111-1111-111111111111`. Id som Nav själv skapar är alltid giltiga.",
    ],
    added: [
      "Formen Plåtdetalj på artikelns flik Allmänt: tjocklek och area utan hål. Vikten blir area × tjocklek × densitet per styck.",
      "Läs in DXF räknar ut arean ur den utbredda plåtens DXF-fil, från datorn eller bland artikelns filer. Filen läses i webbläsaren: linjer, bågar, ellipser, splines och block kopplas ihop, hålen dras av och bockningslinjer räknas inte. Ritningen visar vad som räknats, med yttermått, antal hål, enhet och skikt. Har filen flera detaljer går det att välja vilken som gäller. Filen kan sparas under Filer i samma steg.",
      "DXF är en tillåten artikelfil under Filer. Den följer med när en order mejlas och till legoleverantören, men skrivs inte ut med tillverkningsordern, visas inte i terminalen och kan inte vara en ritningsrevisions fil.",
      "En DXF under Filer, i beredningens panel Ritningar och filer och på artikelöversiktens rad Ritningar öppnas som en ritning med area, yttermått, hål och skikt, och kan laddas ner därifrån.",
      "Artikelimporten och -exporten har kolumnen Form: area (mm²).",
      "API: artikelns `profile` kan ha formen `sheet_part` med `thickness` och `area` (mm²), och `POST /articles/:id/files` tar emot `application/dxf`.",
      "Guider på naverp.se: Nav|ERP bakom Tailscale (eller Headscale), NetBird och Twingate, med https och utan att öppna servern mot internet.",
    ],
    changed: [
      "Säkerhetsuppdateringar: Next.js 16.2.10 → 16.4.6 rättar bland annat hål i bildoptimeringen som kunde ge fjärrkörning av kod. Fastify 4 → 5, eftersom Fastify 4 inte längre får säkerhetsrättelser. Dessutom nodemailer 10, mailparser 3.15 och zod 4. `npm audit` hittar inga kända sårbarheter.",
      "Uppladdningar mellan 10 och 20 MB fungerar genom webben. Next skickade bara vidare de första 10 MB, så filen kom fram avklippt och uppladdningen slutade i ett serverfel. En fil över 20 MB får nu beskedet att den är för stor.",
      "Manualen beskriver Plåtdetalj, Läs in DXF och DXF under Filer i kapitlet Artiklar, och kolumnen Form: area i Importmallar.",
    ],
  },
  {
    version: "0.8.37",
    date: "2026-12-03",
    summary:
      "Navs egen svenska materiallista med 164 vanliga material ersätter FreeCADs materialbibliotek, och materialen kan sökas på andra länders beteckningar som AISI 304 och SS 2333. Det är också lättare att se var man är och vilket fält man skriver i: fälten har tydliga kanter, sidan har en mörkare bakgrund så att korten syns, fältet med markören får en svag ton, och varje modul har en egen färg i menyn och på flikarna.",
    breaking: [
      "Två migrationer (0243 och 0244), som körs automatiskt när API:t startar. Ingen ändring i `.env`.",
      "Materialens API heter om efter den nya listan. `POST /materials/freecad-import` heter `POST /materials/library-import` och `POST /materials/:id/freecad-reset` heter `POST /materials/:id/library-reset`. På materialet är `source` nu `library` i stället för `freecad`, `freecadUuid` heter `libraryId` och `freecadValues` heter `libraryValues`, och fältet `freecadCard` är borttaget. Felkoderna `material-not-freecad` och `material-freecad-card-missing` heter `material-not-in-library` och `material-library-entry-missing`.",
      "Nästa Hämta Navs materiallista tar bort de FreeCAD-material som inte finns i Navs lista, till exempel betong, glas, trä och titan, om ingen artikel är gjord av dem, ingen leverantör har en egen handelsdensitet för dem och ingen har ändrat dem. Övriga blir egna material och står kvar. De FreeCAD-material som listan har tagit över får listans svenska namn och värden, utom i fält som har ändrats i Nav. S335JR blir till exempel S355JR.",
      "Egna teman som sparats tidigare saknar de elva nya färgerna: tonen i fältet med markören och de tio modulfärgerna. Nav fyller i dem automatiskt och märker temat Behöver ses över. Öppna temat i redigeraren och spara om det.",
    ],
    added: [
      "Navs materiallista under Artiklar → Material: 164 material som är vanliga i svenska verkstäder, med svenska kategorier och typer. Listan innehåller konstruktionsstål, tunnplåt och rör, seghärdnings-, sätthärdnings-, automat- och verktygsstål, rostfritt, gjutjärn, aluminium, koppar, mässing och brons, plaster och gummi. Varje densitet och beteckning i listan är bekräftad av två oberoende källor. Knappen heter Hämta Navs materiallista.",
      "Andra beteckningar på materialen: materialets namn i andra standarder, till exempel AISI 304, SS 2333, UNS S30400 och det äldre DIN-namnet, högst 20 per material. Navs lista fyller i dem, och de kan ändras för hand. Registret, artikelns materialval och kolumnen Material i artikelimporten hittar materialet på dem, med eller utan mellanslag.",
      "Artikelns materialval på fliken Allmänt är en sökbar väljare.",
      "Färg per modul: varje moduls ikon i menyn har en egen dämpad färg, och modulen du är i fylls med sin färg. Varje flik har en linje i sin moduls färg överst, och modulpanelen har en markering i samma färg. Färgerna finns i alla tre teman och klarar kontrastkravet 3:1.",
      "Fältet du skriver i får en svag ton i accentfärgen utöver ramen, så att det syns var markören står.",
      "Temaredigeraren har gruppen Moduler under Avancerat. Under Kontrast står ett råd med Justera när fältens kanter eller modulfärgerna är svagare än 3:1. Samma råd visas när en temafil laddas upp. Temat går att spara och installera ändå.",
      "Materialet har det nya fältet `designations` med standard och beteckning. Sökningen `GET /materials?search=` hittar materialet också på dess beteckningar.",
    ],
    changed: [
      "Fältens kanter har minst kontrasten 3:1 mot kortet i alla tre teman, mot ungefär 1,3:1 tidigare. Sidans bakgrund är ett snäpp mörkare och kortens ramar tydligare, så att korten syns mot sidan. I det ljusa temat är hjälptexten, den gröna länktexten och den gula statustexten något mörkare, så att de fortfarande klarar 4,5:1 mot den mörkare bakgrunden.",
      "Modulen du är i markeras i menyn med modulens egen färg i stället för accentfärgen, och sidan du står på i modulpanelen med en linje i samma färg.",
      "Erkännandet av FreeCAD-materialen, förteckningen `licenses/FreeCAD-materials.md` och kortet i materialets dialog är borttagna, eftersom Nav inte längre använder FreeCADs data.",
      "Manualen beskriver Navs materiallista och andra beteckningar i kapitlet Artiklar, modulfärgerna under Navigering och Flikar, och fältkanterna och modulfärgerna i temaredigeraren. Skärmbilderna i README och på hemsidan är tagna om med de nya färgerna.",
    ],
  },
  {
    version: "0.8.36",
    date: "2026-12-03",
    summary:
      "Materialen som Hämta från FreeCAD lägger in visar nu var de kommer ifrån. Varje FreeCAD-material visar sitt materialkort, sin upphovsperson och sin licens, och en förteckning över alla kort, licenser och vad Nav ändrar i datan följer med källkoden.",
    breaking: ["Inga migrationer och ingen ändring i `.env`."],
    added: [
      "Materialets dialog visar för ett FreeCAD-material kortet, upphovspersonen och licensen, med länken upphovspersoner och licenser till förteckningen över alla kort.",
      "Förteckningen `licenses/FreeCAD-materials.md` i källkoden anger FreeCAD-versionen datan kommer från, hur många kort varje licens gäller med länk till licensen, vad Nav ändrar i datan och varje kort med upphovsperson och licens.",
      "`GET /materials/:id` har det nya fältet `freecadCard` med kortets fil, upphovsperson och licens.",
    ],
    changed: [
      "Frågan före Hämta från FreeCAD säger att datan används under materialkortens egna licenser (LGPL, CC BY och CC BY-SA).",
      "Manualens avsnitt Hämta från FreeCAD och README:s avsnitt om tredjepartsinnehåll beskriver licenserna.",
    ],
  },
  {
    version: "0.8.35",
    date: "2026-12-03",
    summary:
      "Artiklarna har fått material och form. Registret Artiklar → Material har en fysisk densitet och stålhandelns handelsdensitet för varje material, kan hämta materialen ur FreeCADs bibliotek och har leverantörernas egna handelsdensiteter. Med material och mått räknar artikelkortet teoretisk och verklig vikt för plåt, stång och rör, fyrkantrör efter KKR, VKR eller precisionsrör, och inköpsordern visar vad raderna väger och priset per kg.",
    breaking: [
      "Två migrationer (0241 och 0242), som körs automatiskt när API:t startar. Ingen ändring i `.env`.",
      "Artikelimportens mall och artikelexporten har nya kolumner direkt efter Vikt (kg): Vikt per meter (kg/m), Material, Form, Form: standard och en kolumn per mått (Form: tjocklek (mm) och så vidare). Ett eget skript som läser exporten efter kolumnernas plats i stället för rubrikerna behöver ändras.",
    ],
    added: [
      "Artiklar → Material: registret över material med Fysisk densitet och Handelsdensitet i kg/dm³. Handelsdensiteten är stålhandelns konvention för teoretisk vikt, till exempel 7,85 för kolstål, 8,00 för austenitiskt rostfritt och 2,70 för aluminium. Kolumnen Artiklar visar hur många artiklar som är gjorda av materialet.",
      "Hämta från FreeCAD lägger in omkring 140 material ur det fria CAD-programmet FreeCADs materialbibliotek, med benämning, materialnummer, standard och densitet. Knappen kan tryckas igen, och ett fält som har ändrats i Nav skrivs aldrig över. Återställ skriver tillbaka bibliotekets värde i ett ändrat fält.",
      "Leverantörernas handelsdensitet: en leverantör kan ha en egen handelsdensitet för ett material, och den går före materialets när leverantörens vikt räknas.",
      "Material och form på artikelns flik Allmänt: material, form (plåt, plattstång, rund-, fyrkant- eller sexkantstång, rundrör, fyrkant-/rektangelrör eller balk/standardprofil) och mått i millimeter. Kortet räknar teoretisk vikt med handelsdensiteten och verklig vikt med den fysiska, per meter, per m² och per styck, och Använd som vikt skriver den verkliga vikten i Vikt (kg).",
      "Fyrkant- och rektangelrör har valet Standard: Kallformat (KKR), EN 10219-2, Varmformat (VKR), EN 10210-2, och Precisionsrör, EN 10305-5. Tomma hörnradier räknas med standardens radier för godstjockleken, och en egen ytterradie utanför standardens tolerans ger en upplysning.",
      "Vikt per meter (kg/m) är katalogens vikt för balk och standardprofiler. För andra former visar det tomma fältet den vikt som räknas ur formen, och skriver ni in leverantörens tabellvärde gäller det i stället, även på inköpsordern.",
      "Teoretisk vikt och pris per kg på inköpsordern. Raden visar vad den väger med leverantörens handelsdensitet och vad priset blir per kg, och kortet visar orderns teoretiska vikt. Fältet Pris per kg i radens Ändra och i Lägg till rad räknar ut à-priset ur leverantörens kilopris.",
      "Ett material som används på artiklar kan tas bort genom att artiklarna flyttas till ett annat material i samma steg.",
      "Nya rutter i API:t: `GET`/`POST /materials`, `GET`/`PATCH`/`DELETE /materials/:id`, `POST /materials/freecad-import`, `POST /materials/:id/freecad-reset`, `GET /materials/:id/density`, `PUT`/`DELETE /materials/:id/suppliers/:supplierId` och `GET /articles/:id/trade-weight`. Artikeln har de nya fälten `materialId`, `profile` och `weightPerMeter`, och inköpsorderns rader har `tradeWeight`.",
    ],
    changed: [
      "Säkerhetslager, Beställningspunkt, Orderkvantitet och Avrundning på artikelns flik Lager visar grundenheten i etiketten, till exempel Säkerhetslager (m), och Artikelöversikten skriver enheten efter värdena.",
      "En hjälptext under ett fält lägger sig inte längre över fältet ovanför. Det syntes bland annat på datumfälten i inköpsorderns Lägg till rad och på kundorderradens leveransdatum.",
      "Manualen har det nya avsnittet Material och densitet i kapitlet Artiklar, avsnittet Teoretisk vikt och pris per kg i Inköp och de nya kolumnerna i Importmallar.",
    ],
  },
  {
    version: "0.8.34",
    date: "2026-12-02",
    summary:
      "Kundorder, tillverkningsorder och inköp hänger nu ihop. Skapa det som saknas tillverkar och köper det en kundorder eller tillverkningsorder saknar i ett svep. Inköpsordern visar vad varje rad köps till, och Leveransläget varnar när material kommer sent eller saknas. Ändringar på kundordern följer med till tillverkningen, och fliken Försörjning samlar allt för en order. Artikelns Styrning avgör nu om en artikel köps och tillverkas mot order eller fylls på mot lager, och fakturaskanningen läser fler fakturor rätt.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "Styrning på artikeln styr nu behovsberäkningen. En orderstyrd artikel köps och tillverkas bara mot verkliga behov. Dess Säkerhetslager och Beställningspunkt används inte längre, så den får inga påfyllnadsförslag. Artiklar som skapats i Nav utan att Styrning satts är orderstyrda. Filtret Orderstyrd med säkerhetslager/beställningspunkt i artikelregistret visar vilka det gäller. Byt dem till Lagerstyrd om de ska fyllas på mot lager.",
      "Leveranstidskontrollens kryssruta Skapa tillverkningsordrar för det som saknas gör inga tillverkningsordrar för lagerstyrda artiklar, och inte heller för delarna under dem. De fylls på av behovsberäkningen.",
      "Leverans i fara räknar nu också materialet. En kundorder är i fara när någon tillverkningsorder under en rad har köpt material som kommer efter att ordern ska starta (Material sent) eller material som inget täcker (Material saknas). Fler kundordrar kan därför stå i fara i listan, i filtret, i aviseringen Kundordrar med leverans i fara och på Översikten. Orsaken står i det nya fältet `riskCause`.",
      "Aviseringen Inköp som kommer för sent för behovet är ny. Den är gul, ligger under Inköp och syns för alla med behörigheten Inköp. Den kommer med i den dagliga sammanställningen för den som har valt alla typer.",
      "Skapa saknade halvfabrikat… på tillverkningsorderkortet och i Strukturvyn heter nu Skapa det som saknas… och köper också material och lego. API-rutten `POST /manufacturing-orders/:id/missing-components` svarar som förut.",
    ],
    added: [
      "Skapa det som saknas… på kundorderkortet (Bekräftad och Under tillverkning), och raden Saknar order: … när något fattas. Knappen skapar tillverkningsordrarna för hela strukturen, inköpen per huvudleverantör och legooperationerna i ett svep. Inköpen hamnar på leverantörens äldsta inköpsorder i Utkast, eller på en ny.",
      "Lagerstyrda artiklar som inte räcker visas i Skapa det som saknas med behovsberäkningens påfyllnadsförslag, som en kryssruta som inte är ikryssad från början. Efteråt kan varje inköpsorder mailas direkt.",
      "Skapa det som saknas… på tillverkningsorderkortet gör samma sak för ordern: halvfabrikaten som saknar tillverkningsorder, det köpta materialet och legot. Det gäller även orderns egna legooperationer som inte är beställda.",
      "Till på inköpsordern. Under varje rad står vad den köps till, till exempel Till TO-1050 → KO-1234 Kund AB · behövs 2026-11-24. Det kan också vara en kundorder direkt eller en legooperation, och Till lager för överskottet. En rad som kommer efter behovet visar N dagar för sent.",
      "Efter Bekräfta, Bekräfta rader och ett inläst ordererkännande visas rutan Kommer för sent för behovet med de rader som kommer efter behovet. Inköpsorderlistan har ett statusfilter med samma namn.",
      "Material sent och Material saknas på tillverkningsorderlistan, i Beläggningen och på tillverkningsorderkortet. Leveransläget på kundordern letar hela vägen ned genom halvfabrikaten och visar märket under raden.",
      "Ta bort en rad eller Avbryt order på en kundorder med tillverkning eller inköp: välj vilka tillverkningsordrar som ska makuleras, så behålls övriga till lager. Inköpsrader i Utkast som köptes till raden kan tas bort samtidigt, och allt görs på en gång.",
      "Sänks antalet på en kundorderrad föreslår Nav att minska tillverkningsordern. Materialet minskas i samma proportion, men aldrig under det som redan rapporterats.",
      "Ändras leveransdatumet på kundordern öppnar Nav Planera om strukturen för tillverkningsordern, med det nya datumet ifyllt.",
      "Fliken Försörjning på kundorderkortet. Överst står Att göra med det som saknas, det som är sent och inköpsordrar som inte är skickade, var och en med sin åtgärd. Under listan står orderns struktur, där inköpsordrarna visar leverantör och status. Att göra finns också i Strukturvyn när en kundorder ligger överst.",
      "Filtret Styrning i artikelregistret. Artikelns Lager-flik och artikelöversikten säger när Säkerhetslager och Beställningspunkt inte används.",
      "Fakturainkorgen hittar radernas artiklar även utan inköpsorder, ur leverantörens artikelnummer eller vårt artikelnummer i radtexten. Granskningen har fältet Artikel per rad.",
      "Nya rutter i API:t: `GET`/`POST /sales-orders/:id/supply`, `GET`/`POST /manufacturing-orders/:id/supply`, `GET /purchase-orders/:id/coverage`, `GET`/`POST /sales-orders/:id/follow-up` och `POST /manufacturing-orders/:id/reduce-quantity`.",
      "Nya filter och fält i API:t: statusfiltret `need_late` i inköpsorderlistan, `stockControl` i artikelregistret, `riskCause` och `materialLate`/`materialMissing` på leveransläget och tillverkningsordrarna, `documentStatus`/`partner` på leveranslägets och strukturens allokeringar och `rowArticles` på fakturaskanningen. Händelseloggen har de nya händelserna Det som saknas skapat, Antal minskat och Kopplingen till kundordern borttagen.",
    ],
    changed: [
      "Fakturaskanningen hittar fakturanumret i rubriken (Faktura FA-10045) och tar moms och belopp ur beloppskolumnen bredvid etiketten. Den läser alla sorters streck som bindestreck och klarar organisationsnummer med mellanslag eller sekelsiffror. Ett organisationsnummer med fel kontrollsiffra fylls inte längre i som fakturans nummer. Det matchar bara en leverantör med exakt samma nummer, som Osäker med en kontrolltext.",
      "Fakturainkorgen behåller artikeln från en e-faktura. Förut kunde raden tappa den eller hamna på en annan artikels inköpsorderrad.",
      "Leveranstidskontrollen hänvisar till Skapa det som saknas för inköpen.",
      "Manualen har nya avsnitt i Försäljning (Skapa det som saknas, Försörjning, När kundordern ändras), Tillverkning (Skapa det som saknas, Material sent och Material saknas) och Inköp (Till).",
    ],
  },
  {
    version: "0.8.33",
    date: "2026-11-30",
    summary:
      "API-nycklar och lösenord som sparas i Nav lagras nu krypterade i databasen med en nyckel som bara finns i serverns .env. En databasdump eller säkerhetskopia avslöjar dem alltså inte längre.",
    breaking: [
      "`.env` behöver en ny rad, `SECRETS_KEY`, innan uppdateringen startas, och `docker compose up` vägrar starta utan den. Skapa den med `echo \"SECRETS_KEY=$(openssl rand -hex 32)\" >> .env` och spara en kopia av raden på ett säkert ställe utanför servern, skilt från säkerhetskopiorna.",
      "Vid första starten krypteras de nycklar och lösenord som redan är sparade, och inget behöver skrivas in igen. Återställs en säkerhetskopia på en server med en annan nyckel läses de sparade nycklarna och lösenorden som tomma och måste skrivas in igen. All annan data påverkas inte.",
      "En migration (0240), som körs automatiskt när API:t startar: tilläggens webhook-hemlighet får plats för det krypterade värdet.",
    ],
    added: [
      "Krypterade hemligheter: lösenorden för e-post (SMTP) och e-postlådorna för fakturor och ordererkännanden, AI-nyckeln, nycklarna till Sendify, nShift och Shipmondo, e-fakturans nyckel och webhook-hemlighet, Riksbankens nyckel och tilläggens webhook-hemligheter lagras med AES-256-GCM under `SECRETS_KEY`.",
      "API:t kontrollerar nyckeln när det startar och skriver ett kort fingeravtryck av den i loggen, aldrig nyckeln själv. En nyckel som inte går att använda stoppar starten med en instruktion.",
    ],
    changed: [
      "Manualen (System → Säkerhetskopiering och Drift & utveckling → Backup), README och SECURITY.md beskriver nyckeln och hur den sparas.",
    ],
  },
  {
    version: "0.8.32",
    date: "2026-11-30",
    summary:
      "Leverantörens ordererkännande kan läsas in som PDF eller foto, från inköpsordern, en egen inkorg eller en egen e-postlåda. Nav tolkar det med regler eller AI och bekräftar inköpsordern med leverantörens ordernummer och leveransdatum. Inköpsordern har fått fältet Leverantörens ordernummer, artikelsökningen hittar leverantörers och kunders artikelnummer, och en kundorder kan levereras direkt från Bekräftad.",
    breaking: [
      "Två migrationer (0238 och 0239), som körs automatiskt när API:t startar. Ingen ändring i `.env`.",
      "En kundorder i status Bekräftad kan nu levereras utan Starta tillverkning. En delleverans behåller statusen, och den sista leveransen ger Levererad. Ångra utleverans från Levererad går till Under tillverkning bara när ordern har en tillverkad rad eller en kopplad tillverkningsorder, annars till Bekräftad. Faktureringen tar med delleverade ordrar i Bekräftad. Den som läser orderstatusen via API:t och räknar med att Bekräftad betyder att inget är levererat behöver ta hänsyn till det.",
      "Avbryt order vägras på en order där något redan är levererat: 409 `sales-order-cancel-has-deliveries`.",
      "Aviseringen E-postlådan för ordererkännanden kunde inte läsas är ny och syns för administratörer när den nya lådan är påslagen och senaste läsningen misslyckades.",
    ],
    added: [
      "Inköp → Ordererkännanden: ladda upp leverantörens ordererkännande som PDF, JPEG eller PNG. Nav letar upp leverantören och inköpsordern och läser leverantörens ordernummer, leveransdatum (även en leveransvecka, som blir veckans fredag) och raderna.",
      "Läs in ordererkännande… på inköpsorderkortet tar dig direkt till granskningen med ordern vald.",
      "Granskningen visar originalet bredvid förslaget. Avvikelser i antal och pris visas per rad och förs bara över på de rader du väljer. Bekräfta ordern fyller i leverantörens ordernummer och de bekräftade leveransdatumen och sätter ordern i Bekräftad, och ordererkännandet sparas under inköpsorderns flik Dokument.",
      "AI-tolkning av ordererkännanden med samma API-nyckel och modell som fakturorna. Läge för ordererkännanden under System → Fakturaskanning: Av, Automatiskt när reglerna inte räcker eller Bara med knappen.",
      "En egen e-postlåda för ordererkännanden under System → Fakturaskanning, med samma inställningar, Testa anslutning och Senast lästa brev som fakturalådan.",
      "Leverantörens ordernummer på inköpsordern. Det skrivs som Ert ordernummer på inköpsorderns PDF, listans sökning hittar det och exporten har kolumnen. Fakturaskanningen matchar en faktura mot ordern på numret, och Byt leverantör rensar det.",
      "Artikelregistret, artikelväljaren, Ctrl K och Saldon hittar en artikel också på en leverantörs eller kunds artikelnummer, och träffen visas som Leverantörens art.nr eller Kundens art.nr. Inköpsorderlistan söker på leverantörens nummer och kundorder- och offertlistan på kundens.",
      "Anslutning för fakturalådan: SSL/TLS (port 993) eller STARTTLS (port 143), som för SMTP. Anslutningsfelen säger mer, till exempel när certifikatet inte gäller för servernamnet, som är vanligt hos webbhotell.",
      "Nytt i API:t: `/order-confirmations` (lista, uppladdning, granskning, tolkning, Bekräfta ordern, avvisa, återställ, radera), `POST /settings/invoice-scan/order-confirmation-mail/test` och `GET /settings/invoice-scan/order-confirmation-mail/log`, fälten `orderConfirmationAiMode` och `orderConfirmationMail` i `/settings/invoice-scan`, `supplierOrderNumber` på inköpsordern och `searchMatch` i `GET /articles` vid sökning.",
    ],
    changed: [
      "Starta tillverkning visas bara när kundordern har en tillverkad rad.",
      "Fakturalådan heter E-postlåda för fakturor och dess lista Senast lästa brev (fakturor), och loggen skriver fler än 10 bilagor i brevet i stället för fakturabilagor.",
      "Verktygsraden på dokumenten blinkade vid vissa fönsterbredder. Det är rättat.",
    ],
  },
  {
    version: "0.8.31",
    date: "2026-11-29",
    summary:
      "Nav känns mer som ett program på datorn. Kompakt är nytt förval och gör hela Nav tätare, och hela raden i en lista öppnar posten. Listorna sorteras på kolumnrubriken, fyller fönstret och hämtar fler rader när man rullar, och statusraden visar antalet rader, markerade rader med summa och när man senast sparade. Alla datumfält har en kalender med veckonummer, flikarna och listornas filter sparas på kontot, och dagplanens Mötesläge har fått Grupp, Visa, Utleveranser, Inleveranser och länkar.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "Kompakt är nytt förval för Täthet och gäller nu hela Nav på datorn, inte bara tabellerna. Den som inte har valt täthet ser ett tätare Nav efter uppdateringen, och Bekväm i användarmenyn ger tillbaka det gamla utseendet. `GET /me/settings` svarar `density: \"compact\"` när inget är valt.",
    ],
    added: [
      "Täthet gäller hela programmet på datorn: text, rubriker, fält, knappar, dialoger och marginaler. Valen heter Kompakt och Bekväm (det gamla Normal). Telefonen, stämpelterminalen och dagplanens Mötesläge ser ut som förut.",
      "Hela raden i en lista öppnar posten. Ctrl- eller ⌘-klick ger posten en egen flik, mittenklick öppnar en ny webbläsarflik och markerad text öppnar ingenting.",
      "Sortering på kolumnrubriken i 35 listor: ett klick sorterar stigande, nästa fallande och det tredje tillbaka till listans egen ordning. Tomma värden hamnar sist och statusar sorteras i flödets ordning. Valet står i adressen, sparas per lista och följer med till Exportera.",
      "Listor som fyller fönstret: på datorn räcker listan ned till statusraden med fast rubrikrad, och fler rader hämtas när man rullar mot slutet. Rader per sida styr hur många som hämtas åt gången. I smala fönster och på telefonen finns sidknapparna kvar, liksom i Behovsberäkningen och Meddelanden.",
      "Statusraden visar sidan man står på: Visar 50 av 340 eller 340 rader, de markerade raderna med summa per kolumn och enhet, och Sparad hh:mm efter att ett formulär sparats. Skift-klick och Skift+↑/↓ markerar rader, och Esc tar bort markeringen.",
      "F1 öppnar hjälpen för sidan man står på. Fönstret och webbläsarfliken heter som sidan även när Flikar är avslaget.",
      "Datumväljaren: alla datumfält har en kalender med veckonummer som börjar på måndag och markerar helger och helgdagsregistrets fridagar och halvdagar. I fältet går det att skriva v52, v52 2027, +5, -3, 21/12, 1221 och idag. Telefonen använder sin egen datumväljare.",
      "Flikarna sparas på kontot. Öppnar man Nav i en ny webbläsarflik eller på en annan dator öppnas flikarna från förra gången igen, och raden Flikarna från förra gången är öppna igen har Stäng alla.",
      "Listorna minns sitt filter: en lista som öppnas utan filter får det man senast valde. Filtren som gäller står som brickor under verktygsraden, med ✕ på varje och Rensa filter. Sökningen sparas inte.",
      "Utleveranser och Inleveranser under Visa i dagplanen listar dagens kundorderrader att skicka och inköpsorderrader att ta emot. Dagens lista tar också med det som är försenat, och på en fredag även helgen.",
      "Dagplanens Mötesläge har samma Grupp och Visa som dagplanen. Länkarna öppnar kortet, och bakåt kommer man tillbaka till mötet med samma dag och visning. Mötet ändrar fortfarande ingenting.",
      "Nytt i API:t: `?sort=<nyckel>` eller `?sort=-<nyckel>` på 35 listor och deras export (en okänd nyckel ger 400), `GET` och `PUT /me/open-tabs` och `GET /planning/day-plan/orders`. Listorna i `listColumns` under `/me/settings` tar `sort` och `filter`.",
    ],
    changed: [
      "Kolumnrubrikerna är vanlig text i stället för spärrade versaler i Kompakt, och numren i tabellerna är understrukna först när man pekar på dem.",
      "Knappar, menyer, flikar och kolumnrubriker markeras inte längre som text när man drar med musen. Data i fält och tabeller går att markera och kopiera som förut.",
      "Sidhuvudets genvägar till grannregistren är knappar med modulens ikon, och Exportera har fått en ikon.",
      "Skärmbilderna i manualen och på hemsidan är tagna i Kompakt.",
      "Manualen säger rätt om var offertens och orderns e-post finns: på fliken Dokument.",
    ],
  },
  {
    version: "0.8.30",
    date: "2026-11-27",
    summary:
      "Planeringen av tillverkningen har fått nya verktyg. Dagplanen visar dagens arbeten per resurs i körordning, med materialet och vem som är på plats, och jobb som använder samma material kan samköras. Strukturvyn visar en orders hela träd på en dagaxel och kan planera om halvfabrikaten före ordern de ska till. Kundordern visar om leveransen ser ut att hålla, och offerten räknar fram tidigaste leverans medan man skriver. Dessutom kan en leverantör kopieras till kund och tvärtom.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "Aviseringen Kundordrar med leverans i fara är ny och syns för alla med behörighet för försäljning, så antalet aviseringar kan öka efter uppdateringen. Den som får den dagliga sammanställningen med alla typer får den också i mejlet.",
    ],
    added: [
      "Tillverkning → Dagplan visar en dag med alla resurser eller en produktionsgrupp: last mot kapacitet, vem som är på plats och dagens operationer i körordning med antal och tid kvar, färdigdatum, material och vem som är instämplad. Ordningen ändras med dragning eller Upp/Ned, och radmenyn har Flytta…, I morgon, Lägg på i dag och Lås upp. Dagplanen kan skrivas ut, och stämpelterminalen har en länk till den.",
      "Mötesläget visar dagplanen utan ram och skrivknappar, för en stor skärm, och läser om sig varje minut.",
      "Materialet står på varje rad i Dagplan och Körplan: finns, saknas N st, kommer 2 dec med inköps- eller tillverkningsordern, eller försenad sedan ett datum. Det gäller kopplat köpt material med rest.",
      "Växeln Visa: Körordning | Material i Dagplan och Körplan grupperar jobben per kopplat köpt material, med behovet mot saldot. Samkör valda… flyttar de valda jobben till samma dag, låser dem och lägger dem intill varandra i körordningen. Dialogen visar först vad som händer: dagens last före och efter, vad som flyttas med och vilka ordrar som blir sena.",
      "Leveransläge på kundordern: varje rad med rest får I tid, Sen N dagar, Tillgång utan datum eller Saknar täckning, och märket Halvfabrikat sent när ett halvfabrikat blir klart för sent. Raden fälls ut till det som täcker den: lager, inköpsorder eller tillverkningsorder med klar-dag.",
      "Filtret Leverans i fara i kundorderlistan, ett märke på de ordrar som behöver ses över, kolumnen Leveransläge i listans export, aviseringen Kundordrar med leverans i fara och kortet Leverans i fara på Översikten (inte i standardvalet).",
      "Rutan Leveranstid i Ny offert, Ny kundorder och på offertkortet räknar fram tidigaste leverans en stund efter att raderna, antalet eller kunden ändrats. Använd datumet sätter leveransdatumet och Visa hur visar hela kedjan. Rutan fyller aldrig i datumet själv, och ingenting bokas.",
      "Tillverkning → Struktur visar en kundorders eller tillverkningsorders hela träd med halvfabrikat, inköp, lager och det som saknas, med de planerade dagarna på en dagaxel och sena delar markerade. Sidan öppnas med Visa strukturen från tillverkningsorderkortet, kundorderns leveransläge och Beläggningen. Där finns Flytta…, Lås upp, Lås upp hela ordern och Lås upp strukturen.",
      "Planera om strukturen… på strukturvyn och tillverkningsorderkortet planerar ordern och de valda halvfabrikaten i ett svep, halvfabrikaten först. Varje order får börja den dag dess material är klart, och dagarna låses. Förhandsvisningen visar dagarna före och efter och vilka låsta operationer som planeras om. Med Flytta även halvfabrikatens färdigdatum får halvfabrikaten sin nya klar-dag som färdigdatum. Halvfabrikat som också täcker andra behov är inte förvalda.",
      "I Beläggningens dagvy kan en operation dras till en annan dag på samma resurs. En bekräftelse visar de nya dagarna och dagens last före och efter. Det går också med tangentbordet, och på telefon används Flytta….",
      "Kopiera till kund på leverantörskortet och Kopiera till leverantör på kundkortet skapar en ny post på andra sidan med namn, adress, organisations- och momsnummer, kontaktperson, kontakter och leveransadresser. Villkor, priser och bankuppgifter följer inte med, och dialogen säger till om en trolig dubblett.",
      "Nya anrop i API:t: `GET /planning/day-plan` och `/planning/day-plan/pdf`, `POST /planning/co-run` och `/planning/co-run/preview`, `GET /sales-orders/:id/delivery-outlook`, `GET /planning/structure`, `POST /planning/unlock-orders`, `POST /planning/operations/:opId/move/preview`, `POST /manufacturing-orders/:id/replan-structure` och `/replan-structure/preview`, `POST /customers/from-supplier` och `POST /suppliers/from-customer`.",
      "`GET /sales-orders` tar `status=delivery_risk`, och med `withOutlook=true` får raderna fältet `deliveryOutlook`. `POST /planning/operations/:opId/move` tar det valfria `expectedStartDate`: är den lagrade startdagen en annan svarar API:t 409 `operation-plan-changed` och inget skrivs. Körplanens rader har fått materialfälten, och svaret har `materialGroups` och `unlinkedRowKeys`.",
    ],
    changed: [
      "Flytta-dialogen i Beläggning, Dagplan och Struktur visar de nya dagarna och varningarna innan man flyttar.",
      "Ett fel vid omordning, Flytta eller Lås upp i Körplanen syntes aldrig, eftersom sidan lästes om direkt efteråt. Nu visas det som en notis.",
      "Sökningen i kund- och leverantörslistorna matchar också organisationsnummer.",
      "Projektets princip för planeringen i CLAUDE.md är omskriven: planeringen är ett av huvudområdena, fortfarande per dag och utan timplanering eller automatisk optimering.",
    ],
  },
  {
    version: "0.8.29",
    date: "2026-11-26",
    summary:
      "Tillverkning → Rapportera är en ny rutin för att rapportera tillverkning för hand: tiden och antalen för en operation i ett svep, förifyllda med det som återstår. Stämpelterminalen kan skriva ut arbetsordern med ritningarna av sig själv när någon stämplar in. Kolonet i tidsfälten fylls i medan man skriver, och huvudmenyn kan visa namnen under ikonerna.",
    breaking: [
      "Migration 0237 lägger till källan `manual_report` (Manuell rapport) i tillverkningsordrarnas rapporteringslogg. Ingen ändring i `.env`.",
      "Tidsfälten (tt:mm) läser siffror utan skiljetecken med de två sista som minuter: `130` är nu 1:30, och förut var det 130 minuter (2:10). Kolonet syns medan man skriver, och en eller två siffror är fortfarande minuter, så `90` blir 1:30.",
    ],
    added: [
      "Tillverkning → Rapportera listar de operationer som går att rapportera, samma som i stämpelterminalen men utan lego, med sök, handskanner och Kamera. En sökning som bara lämnar en operation öppnar den direkt.",
      "Rapportera på raden tar Anställd, Datum, Tid (tt:mm), Antal OK, Kasserat med orsak, Operationen är klar och Anteckning. Tiden är förifylld med det som återstår av den planerade tiden och Antal OK med det som är kvar. Anställd och Datum står kvar till nästa rapport.",
      "Rapporten skapar en manuell tidrapport och rapporterar antalen i en transaktion. Kopplat material dras och sista operationens antal OK levereras in, som vid annan rapportering. Den syns som Manuell rapport under Rapporteringar på tillverkningsordern, och Ångra tar bort både tiden och antalen.",
      "`POST /operation-reports` gör samma rapport via API:t, med skrivbehörighet för tillverkning.",
      "Inställningen Skriv ut arbetsorder och ritning vid instämpling under System → Inställningar, med lägena Manuellt (förval), Första operationen och Alla operationer. Första operationen skriver ut när någon stämplar in på ordern första gången, Alla operationer vid första instämplingen på varje operation. En kollega, en ny dag eller Ställ klart skriver aldrig ut igen, och flera ordrar i samma Starta valda blir en utskrift.",
      "Knappen Skriv ut arbetsorder under varje pågående stämpling i terminalen, i alla lägen. Arbetsordern är samma utskrift som Skriv ut TO, med ritningarna som extra sidor. Webbläsaren visar sin utskriftsdialog. Med kioskutskrift går utskriften direkt till skrivaren, och på iPad, Android och i Safari visar terminalen en påminnelse i stället för att skriva ut av sig själv.",
      "`POST /stamp-sessions` svarar också med `firstStampOnOrder` och `firstStampOnOperation`, och inställningen heter `terminalPrintWorkOrder` (`manual`, `first_operation`, `every_operation`) i `/settings` och `/settings/terminal`.",
      "Namn under ikonerna i användarmenyn och under Mina inställningar: Av, Liten, Normal eller Stor. Valet sparas på kontot (`navLabels` i `/me/settings`).",
      "Klockslagen i scheman och OB-tillägg får också kolonet medan man skriver: `0730` blir 07:30, och en eller två siffror är hela timmar. Det gäller även terminalens ATF-tid.",
    ],
    changed: [
      "`GET /manufacturing-orders/pdf` (flera tillverkningsordrar i en PDF) kan läsas med samma behörighet som `GET /manufacturing-orders/:id/pdf`, alltså också av stämpelterminalen. Förut krävdes kontorsbehörighet.",
    ],
  },
  {
    version: "0.8.28",
    date: "2026-11-24",
    summary:
      "Artikelöversikten kan stå öppen bredvid Behovsberäkningen och följer raden du arbetar med. Med Visa förslag visar den också behovsberäkningens orderförslag och materialet som förslagen högre upp i strukturen behöver, så att man ser vilket behov en order läggs mot. Uppdatera i Behovsberäkningen börjar om rutinen.",
    breaking: ["Inga migrationer och ingen ändring i `.env`."],
    added: [
      "Artikelöversikten följer raden i Behovsberäkningen: klickar du på en rad, eller står i dess antalsfält, byter ett öppet fönster till den artikeln. Fönstret har fått ett grepp i nedre högra hörnet för att ändra storleken, som sparas i webbläsaren precis som positionen.",
      "Kryssrutan Visa förslag i artikelöversikten, ikryssad när översikten öppnas från Behovsberäkningen. Raderna Orderförslag visar artikelns egna förslag och Material till förslag behovet från förslagen på artiklar högre upp i strukturen, med behovsberäkningens datum. Disponibelt slutar då på samma tal som behovsberäkningen räknar med.",
      "Antal som skrivs in i Förslag eller Antal i Behovsberäkningen räknas in i översikten direkt, och materialet för förslagets egna komponenter räknas om efter det. Ändrade antal är understrukna och visar det föreslagna antalet när man pekar på dem.",
      "Artikeln i kolumnen Kund/Leverantör på raderna Material till förslag och Material till TO går att klicka på, så att översikten byter till den. På så sätt kan man följa behovet uppåt till kundordern.",
      "Artikelöversiktens huvud visar Säkerhetslager.",
      "`GET /articles/:id/overview?planned=true` ger den planerade vyn. Den har radtyperna `proposal` och `derived_demand` och fälten `proposal`, `sourceProposal` och `parentArticleId` på raderna. Utan parametern är svaret som förut, med det nya fältet `article.safetyStock`.",
    ],
    changed: [
      "Uppdatera i Behovsberäkningen tar också bort korten Skapade ordrar och Skapade förfrågningar, så att rutinen ser ut som nyöppnad. Förut stod de kvar, och det gick bara att börja om genom att stänga fliken. Den automatiska omräkningen direkt efter Skapa ordrar låter kortet stå kvar så att ordrarna kan mejlas och skrivas ut.",
    ],
  },
  {
    version: "0.8.27",
    date: "2026-11-23",
    summary:
      "En inköpsorder som har mejlats får nu status Skickad, så att man ser vilka ordrar som har gått iväg. Bara Bekräfta gör ordern Bekräftad, och Bekräftad betyder alltså att leverantören har bekräftat datumen med ett ordererkännande.",
    breaking: [
      "Migration 0235 lägger till inköpsorderstatusen `sent` (Skickad) och migration 0236 kolumnen `confirmed_at`. Ingen ändring i `.env`.",
      "`POST /purchase-orders/:id/send-email` (Skicka via e-post) och Skicka om i e-postloggen ger nu status `sent` i stället för `confirmed`. Bara `POST /purchase-orders/:id/confirm` (Bekräfta) och Ändra status manuellt ger `confirmed`. En integration som väntar på Bekräftad efter utskicket behöver läsa `sent`.",
      "`status` på en inköpsorder kan vara `sent`, och statusfiltret i `GET /purchase-orders` tar emot det värdet. Inköpsordern har det nya fältet `confirmedAt`, som anger när ordern bekräftades och är null tills dess.",
      "Ordrar som mejlades före uppdateringen står kvar som Bekräftad.",
    ],
    added: [
      "Statusen Skickad syns på inköpsordern, i statusstegen och i listans filter. Den går också att välja i Ändra status manuellt, till exempel för en order som lagts per telefon.",
    ],
    changed: [
      "En Skickad order går att ta emot, bekräfta rader på, byta leverantör på och avbryta, precis som en Bekräftad. Byter man leverantör går ordern tillbaka till Utkast.",
      "Behovsberäkningen räknar en Skickad order som vanlig inkommande tillgång. Bara inköpsordrar som inte har skickats står som IO-utkast.",
      "Ångra inleverans: när inget är mottaget längre går ordern tillbaka till Bekräftad om den har bekräftats, och annars till Skickad.",
      "Översiktens Inleveranser denna vecka, Inleverans, Avsändning lego och aviseringen Försenade inköpsordrar tar med Skickad.",
    ],
  },
  {
    version: "0.8.26",
    date: "2026-11-23",
    summary:
      "Bekräfta på inköpsordern fyller nu i bekräftat leveransdatum ur det önskade, så ordern visas som bekräftad av leverantören. Breda tabeller rullar i sidled med första kolumnen låst, och listan bredvid kortet visar ändringar direkt när kortet sparas.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "`POST /purchase-orders/:id/confirm` (knappen Bekräfta) fyller nu i bekräftat leveransdatum. Saknar ordern Bekräftat leveransdatum får den sitt Önskat leveransdatum, och en rad med eget önskat datum men utan eget bekräftat får det önskade som bekräftat. Datum som redan är ifyllda ändras inte, och ordern får ingen ny revision. Förut ändrades bara statusen. Skicka via e-post sätter fortfarande status Bekräftad utan att fylla i några datum.",
    ],
    added: [
      "Historiken på inköpsordern visar vilka datum Bekräfta fyllde i.",
      "Tabeller som är bredare än kortet rullar i sidled med första kolumnen låst till vänster, med en kantlinje när raden har rullat. Det gäller på dator och inte när första kolumnen är en kryssruta.",
    ],
    changed: [
      "Listan bredvid kortet läses om när kortet sparas, så att till exempel inköpsorderlistan visar Leverantören har bekräftat direkt efter Bekräfta. Förut stod det gamla kvar tills man bytte kort.",
      "Har inköpsordern osparade ändringar säger Bekräfta till i stället för att bekräfta, eftersom datumen tas från det sparade.",
      "Rapportera på tillverkningsordern staplas efter kortets bredd. Vid 1280 px blev sidan för bred, och operationsnamnen försvann.",
      "Resurslistan, listan Tillverkningsordrar och listan Inköpsorder får plats bredvid modulpanelen vid 1280 px, och sökfältet och filtren i inköpsorderlistan står på en rad vid 1440 px.",
      "Skärmbilderna på naverp.se och i README är tagna om med den nya ramen, i ljust, mörkt och Dracula.",
    ],
  },
  {
    version: "0.8.25",
    date: "2026-11-22",
    summary:
      "Webbens typsnitt ligger nu i Nav själv i stället för att hämtas från Google när webben byggs, och två tabeller som inte fick plats bredvid listan är rättade.",
    breaking: ["Inga migrationer och ingen ändring i `.env`."],
    added: [],
    changed: [
      "Typsnitten Space Grotesk och Figtree följer med i källkoden under SIL Open Font License, med licenstexterna bredvid filerna. Bygget av webben hämtar dem inte längre från Google Fonts, där det ibland föll med felet `next/font/google queries have exactly one entry`.",
      "Rapporteringar på tillverkningsordern: när listan stod bredvid kortet ritades kolumnrubrikerna över varandra. Nu rullar tabellen i sidled i stället.",
      "Resurslistan får plats bredvid modulpanelen vid 1440 px bredd, så att Ändra inte längre hamnar utanför kortet.",
    ],
  },
  {
    version: "0.8.24",
    date: "2026-11-22",
    summary:
      "Personal & lön har fått rutinen Stämplingar, där en anställds närvaro, frånvaro och arbete en dag rättas på ett ställe. Tidsfälten fylls i som timmar och minuter (tt:mm). Listorna för kundorder, inköpsorder och tillverkningsorder döljer avslutade ordrar och filtrerar på flera statusar samtidigt. En inköpsorder stängs när sista inleveransen är gjord, och raderna kan följa ett nytt bekräftat leveransdatum i huvudet.",
    breaking: [
      "Migration 0234 lägger till rapportkällan `stamp_correction` (Rättad stämpling). `source` på tillverkningsorderns rapporter kan alltså ha det värdet. Ingen ändring i `.env`.",
      "Tidsfälten fylls i som tt:mm, t.ex. 1:30. Ett tal utan kolon är minuter, så den som skrev 8 i fältet Timmar för åtta timmar får nu 0:08. Fältet skriver om tiden när man lämnar det, så att tolkningen syns innan man sparar. Fälten heter bland annat Tid (tt:mm), Paus (tt:mm), Övertidströskel per dag (tt:mm) och Kapacitet per dag (tt:mm). API:t tar emot minuter och timmar som förut.",
      "En inköpsorder får status Stängd (`closed`), inte Mottagen (`received`), när allt är inlevererat, och historiken visar Stängd automatiskt. Ångra inleverans öppnar den igen. Äldre ordrar med status Mottagen ligger kvar och stängs med Stäng order.",
      "Listorna Kundorder, Inköpsorder och Tillverkningsordrar döljer avslutade ordrar tills Visa avslutade är ikryssad, och exporten följer urvalet. Statusgruppen Öppna finns bara kvar på Förfrågningar.",
    ],
    added: [
      "Personal & lön → Stämplingar: välj anställd och dag och ändra, lägg till eller ta bort närvaropass, frånvaro och arbetsstämplingar. Ett glömt närvaropass läggs till med Kom och Gick och får inte överlappa ett annat.",
      "En arbetsstämpling går att ändra ända ner till antalet. Tider, paus, typ och anteckning ändras på plats. Byter man operation eller antal ångras arbetets rapport och görs om i ett steg, med material och färdiga varor, och den nya raden heter Rättad stämpling på tillverkningsordern. Går något steg inte sparas ingenting. Arbete kan också registreras i efterhand och tas bort.",
      "Ändra på frånvaron, både på personalkortet och i Stämplingar.",
      "Attesteringens Detaljer länkar varje datum till dagen i Stämplingar.",
      "Statusfiltret väljer flera statusar samtidigt, både i listan bredvid kortet och i tabellen.",
      "Manualen har avsnittet Tider (tt:mm) i Kom igång.",
      "API (tillägg): `GET /employees/:id/stamp-day`, `POST /employees/:id/stamp-sessions`, `PATCH` och `DELETE /stamp-sessions/:id`, `POST /employees/:id/attendance-sessions`, `PATCH /absences/:id` och `rowsFollowConfirmed` på `PATCH /purchase-orders/:id`.",
    ],
    changed: [
      "Ändras inköpsorderns Bekräftat leveransdatum medan rader har ett eget bekräftat datum, frågar kortet om raderna ska följa det nya datumet (Uppdatera raderna). Förut stod raderna kvar på sina gamla datum. Mottagna rader ändras aldrig.",
      "Listan bredvid inköpsordern visar leverantörens bekräftelse på en egen rad.",
      "System → Frakt: kortet Förmedlare har en kryssruta per förmedlare som sparas direkt, och sidan visar bara påslagna förmedlares inställningar.",
      "Sökväljarens lista hamnar ovanpå allt och klipps inte längre av radtabellen på kundordern.",
      "+ i den smala listan, till exempel + Ny tillverkningsorder, öppnar dialogen igen. Förut stängdes den direkt.",
      "Två sparningar av upphämtningstiderna i följd gav ett serverfel. Nu väntar den andra på den första, och knappen är avstängd medan den sparar.",
      "Kolumnerna Faktisk tid på tillverkningsordern och Ställtid i kalkylspecifikationen visar enheten (h), och resursens fält heter Förvald ställtid (min).",
    ],
  },
  {
    version: "0.8.23",
    date: "2026-11-20",
    summary:
      "Kundorder, offert, inköpsorder och förfrågan har fått ett nytt kort. Huvudet ändras direkt på kortet, nya rader skrivs in sist i radlistan, orderns steg syns överst och resten av kortet är uppdelat i flikar. Artikelregistret visar en sammanfattning av artikeln bredvid listan.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "Dialogerna Ändra orderhuvud (kundorder, offert och inköpsorder) och Ändra villkor och frakt (förfrågan) finns inte längre. Fälten står direkt i huvudet på kortet.",
      "Knappen Lägg till rad i verktygsraden är ersatt av raden + Ny rad sist i radlistan. Dialogen Lägg till rad finns kvar och öppnas med ikonen Fler fält… på raden, för konfiguration, egna leveransdatum och legorader.",
      "Följesedlar, inleveranser, avsändningar, e-post och PDF, avvikelser och historik står på kortens flikar i stället för under raderna.",
      "En artikel i artikelregistrets lista öppnar en sammanfattning bredvid listan (`/artiklar/register/:id`). Hela artikelkortet (`/artiklar/:id`) visas utan listan och öppnas med Öppna artikelkort.",
    ],
    added: [
      "Huvudet direkt på kortet. Fälten står i ett rutnät och sparas i ett svep med Spara eller Ctrl+S. När något är ändrat visas Osparade ändringar i huvudet med Ångra ändringar, och den som lämnar sidan innan får frågan först. Sällan använda fält som valuta och kurs, påslag, fakturakund, kostnadsställe och projekt ligger under Fler uppgifter, som är utfällt när något där är ifyllt. Revisionsfrågan och påslagens omräkning fungerar som förut.",
      "+ Ny rad sist i radlistan. Man söker artikel, skriver antal och à-pris och lägger till med Enter, och raden står tom för nästa artikel. À-priset föreslås som i Lägg till rad: ur priskedjan på kundorder och offert, ur leverantörens katalog med staffel på inköpsordern. Ett pris man skriver själv vinner. Inköpsorderns rad får artikelns ledtid som eget önskat leveransdatum när det är senare än orderns.",
      "Kortets huvud: var man är (till exempel Försäljning › Kundorder › KO-5008) med länkar tillbaka, numret med status, kundens eller leverantörens namn som rubrik och dokumentets steg med det aktuella markerat.",
      "Kortets flikar: Rader, Leverans, Dokument, Avvikelser och Historik på kundordern, Mottagning och Avsändning på inköpsordern och Dokument på förfrågan. Fliken man väljer står i adressen.",
      "Netto, moms per sats och Totalt under raderna på kundorder, offert och inköpsorder.",
      "Sammanfattning i artikelregistret: I lager, Disponibelt (i lager minus de öppna behoven), Inkommande, standardpris med lagervärde, saldo per lagerplats med Flytta till Lagerflytt, de närmaste behoven och inleveranserna, huvudleverantören och beställningspunkten.",
    ],
    changed: [
      "Verktygsraden på tillverkningsordern och fakturan visar också var man är.",
      "Förfrågans radlista har samma kolumnbredder som orderkorten, så artikeln inte trängs ihop bredvid listan.",
    ],
  },
  {
    version: "0.8.22",
    date: "2026-11-20",
    summary:
      "Nav har fått en ny ram som liknar ett program. Menyn har en ikonlist med en panel för varje moduls funktioner, och varje funktion öppnas i en egen flik. Tio register visar en smal lista bredvid dokumentet, så att man går från order till order utan att lämna listan. Knapparna på dokumenten är kompaktare och har ikoner.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "Sidomenyn är ersatt av en ikonlist med en modulpanel. Modulsidorna finns kvar och öppnas med Översikt överst i panelen. Valet att fälla ihop menyn sparades förut i webbläsaren och sparas nu på användaren, så den som hade fällt ihop menyn ser panelen igen första gången.",
      "Delad vy finns inte längre. Lista och kort ersätter den.",
      "Flikarna är per funktion i stället för per dokument. En order öppnas i fliken Kundorder, och Ctrl-klick ger ett dokument en egen flik.",
      "Manualens avsnitt Flikar och delad vy heter nu Flikar (`/hjalp/komma-igang#flikar`).",
    ],
    added: [
      "Ikonlist och modulpanel. Ett klick på en modulikon visar modulens funktioner i panelen, grupperade som på modulsidan, utan att man lämnar sidan man står på. Ett klick på den modul som redan visas fäller ihop panelen så att bara ikonlisten syns. Favoriterna är stjärnan i ikonlisten. Loggan står till vänster i toppremsan och öppnar Översikten. På mobilen ligger ikonlist och panel bakom knappen med tre streck.",
      "Flikar per funktion. Ett menyval öppnar funktionen i en ny flik, eller visar dess flik om den redan är öppen. En länk till en annan funktion, till exempel kunden på en order, öppnar den funktionens flik. Statusraden visar hur många flikar som är öppna, och adressfältet och fönstrets namn följer fliken man står i.",
      "Lista och kort för Kundorder, Offerter, Inköpsorder, Förfrågningar, Tillverkningsordrar, Fakturor, Leverantörsfakturor, Artikelregister, Kunder och Leverantörer. En smal lista med sökfält, snabbfilter och två rader per dokument står till vänster och dokumentet till höger. Listan behåller sökning, urval och rullning när man byter dokument, och fler rader hämtas när man rullar mot slutet. Visa som tabell byter till den breda tabellen med kolumner och export, och Visa som lista går tillbaka. Valet sparas per lista i webbläsaren.",
      "Knapparna i dokumentens verktygsrad är kompakta med en ikon, och den gröna huvudknappen står sist.",
      "API (tillägg, befintliga anrop svarar som förut): `navPanelCollapsed` i `GET` och `PATCH /me/settings`.",
    ],
    changed: [
      "Ett tema som väljs i användarmenyn gäller direkt i alla flikar och i andra öppna fönster.",
      "Inställningen Dokument i flikar heter Flikar.",
      "Kompakta dialoger, till exempel Kortkommandon, klipptes på iPhone så att bara rubriken syntes. Anpassa Översikten är en helskärmsdialog på mobilen.",
      "Artikelkortets huvud anpassar sina kolumner efter sin egen bredd, även bredvid listan.",
    ],
  },
  {
    version: "0.8.21",
    date: "2026-11-20",
    summary:
      "Utleveransen visar saldot i lager och radens tillverkningsordrar och varnar innan något levereras som inte är tillverkat. Inköpsordrarna visar om leverantören har bekräftat leveransen, och datumen kan bekräftas rad för rad. Orderförteckningen för kundorder räknar bara kundordrar, så en offert som blivit order räknas inte längre dubbelt.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "Orderförteckning kundorder visar bara kundordrar. Tidigare togs även offerterna med: en offert med status Order stod bredvid kundordern som skapats ur den, så summan blev dubbel, och öppna och förlorade offerter räknades som ordervärde. Summorna kan därför bli lägre än i en tidigare utskrift. Öppna ordrar är nu Bekräftad och Under tillverkning.",
      "API: `GET /reports/sales-order-register` och dess `/csv` och `/pdf` tar bara orderstatusarna `confirmed`, `in_production`, `delivered`, `invoiced` och `cancelled` i `status`, förutom `open`. `quote`, `lost` och `ordered` ger 400. `open` omfattar inte längre `quote`.",
      "Inköpsorderlistans export till CSV och Excel har den nya kolumnen Bekräftad av leverantör efter Nästa leveransdatum. Kolumnerna efter den flyttas ett steg.",
    ],
    added: [
      "Saldo i utleveransen. Kolumnen I lager visar artikelns användbara saldo, utan spärrade lagerplatser, och radens tillverkningsordrar står under benämningen med status och inlevererat antal. Räcker saldot inte till det som ska levereras varnar raden och nämner tillverkningsordrar som inte är klara. En sammanfattning står ovanför tabellen, och Rapportera utleverans frågar först, med Leverera ändå. Det är en varning, inget stopp.",
      "Bekräftad av leverantör i inköpsorderlistan: Ja när alla rader med rest har ett bekräftat leveransdatum, Delvis när några har det och Nej när ingen har det. En rad utan eget datum räknas med orderns. Mottagna, stängda och avbrutna ordrar visar –.",
      "Bekräfta rader… på inköpsorderkortet, i Bekräftad och Delvis mottagen. Dialogen visar varje rad med rest och önskat datum, och leverantörens bekräftade datum skrivs in rad för rad. Som önskat fyller i radens önskade datum och Alla som önskat gör det för alla rader. Ett tomt fält betyder att raden följer orderns datum. Bara ändrade rader sparas, och ordern får ingen ny revision.",
      "Kolumnen Bekräftat på inköpsorderns rader visar radens bekräftade datum, annars orderns, och Nej när en rad med rest saknar bekräftelse på en öppen order.",
      "API (tillägg, befintliga anrop svarar som förut): raderna i `GET /purchase-orders` bär `supplierConfirmation` med `confirmed`, `partial` eller `none`, och `null` för mottagen, stängd och avbruten.",
    ],
    changed: [
      "Översiktens kort Inleveranser denna vecka tar med utkast och visar orderns status och om leverantören har bekräftat. Kortens andra rad bryts i stället för att kapas.",
      "Aviseringen Försenade inköpsordrar inleder raden med orderns status, så ett försenat utkast som aldrig skickats syns.",
      "Nav hålls borta från sökmotorerna. `robots.txt` spärrar allt och varje sida har noindex, även inloggningssidan på en installation som nås från internet.",
    ],
  },
  {
    version: "0.8.20",
    date: "2026-11-18",
    summary:
      "Användarna i Nav kan skicka meddelanden till varandra, till stämpelterminalens anslagstavla och till enskilda anställda, som läser och svarar i terminalen. Terminalen kan kräva en egen kod på fyra siffror efter anställningsnumret. Favoriterna på Översikten grupperas per modul.",
    breaking: [
      "Tre migrationer (0231–0233). Ingen ändring i `.env`. 0231 och 0232 lägger till meddelandena och 0233 terminalkoden. Inställningen Kräv kod i stämpelterminalen är av från början, så terminalen fungerar som förut.",
      "API, när Kräv kod i stämpelterminalen är på: ett konto utan meny, som stämpelterminalens konto eller ett tilläggs tekniska konto, måste skicka en bevistoken i headern `X-Terminal-Pin-Token` när det agerar åt en anställd. Det gäller `POST /stamp-sessions`, `POST /stamp-sessions/:id/stop`, `POST /attendance-sessions`, `POST /attendance-sessions/:id/stop`, `GET /employees/:id/atf`, `POST /employees/:id/atf-transactions`, `GET /employees/:id/schedule-calendar` och meddelandenas anställdrutter. Utan token svarar de 403 `terminal-pin-required`. Token fås från `POST /employees/:id/terminal-pin/verify` och gäller 15 minuter. Kontorsanvändare berörs inte. En integration som stämplar med ett konto utan meny ska därför inte slå på inställningen.",
    ],
    added: [
      "Meddelanden. Kuvertet i toppremsan visar antalet olästa och leder till Inkorgen och + Nytt meddelande. Ett meddelande går till en eller flera användare, terminaler och anställda. Det har ett ämne och kan få en länk till sidan man står på (Bifoga länk till sidan du står på). Svaren samlas i en tråd. Konversationen visar när en anställd läst, med klockslag, och hur länge den står på terminalen. Arkivera döljer en konversation tills något nytt kommer. Kuvertet frågar varje minut och visar en notis när något nytt har kommit.",
      "Deltagare och radering. Alla i en konversation kan lägga till deltagare. Den som startade den kan ta bort deltagare, och övriga kan Lämna konversationen. En rad i tråden visar varje ändring. Egna meddelanden kan raderas, och då står Meddelandet togs bort kvar i tråden.",
      "Meddelanden på stämpelterminalen. Ett meddelande till en terminal står överst på startvyn, ovanför knappsatsen. Det står kvar till och med ett slutdatum, en vecka som förval, eller tills avsändaren väljer Ta bort från terminalen. Ett meddelande till en anställd visas när hen slagit sitt anställningsnummer. Hen kvitterar det med OK, läst eller svarar med Svara. Svaret skrivs med snabbsvar, terminalens eget skärmtangentbord med å, ä och ö, eller enhetens tangentbord. Svaret står i den anställdes namn och är märkt via terminalen.",
      "Systeminställningen Kräv kod i stämpelterminalen. När den är på frågar terminalen efter den anställdes kod på fyra siffror efter anställningsnumret, innan stämpling, rapportering och meddelanden öppnas. Första gången väljer den anställde koden själv och slår den två gånger. Fem fel försök i rad spärrar koden i 15 minuter. Personalkortet visar Kod vald eller Ingen kod. Nollställ terminalkoden tar bort både koden och spärren. Koden sparas krypterad och visas aldrig.",
      "API (tillägg, befintliga anrop svarar som förut). Meddelanden: `GET` och `POST /conversations`, `GET /conversations/:id`, `POST /conversations/:id/messages`, `/read`, `/archive`, `/unarchive`, `/remove-from-board`, `/participants` och `/leave`. Radering: `DELETE /conversations/:id/participants/:participantId` och `DELETE /conversations/:id/messages/:messageId`. Olästa och mottagare: `GET /messages/unread`, `GET /messages/recipients` och `GET /messages/terminal-board`. Anställda: `GET /messages/employees/:employeeId/unread`, `POST /messages/employees/:employeeId/read` och `POST /messages/employees/:employeeId/conversations/:conversationId/messages`. Terminalkoden: `GET`, `POST` och `DELETE /employees/:id/terminal-pin`, `POST /employees/:id/terminal-pin/verify`, och `terminalPinRequired` i `GET` och `PATCH /settings` och i `GET /settings/terminal`.",
    ],
    changed: [
      "Favoriterna på Översikten visas som rader per modul i stället för stora rutor. Under Ändra flyttas en favorit inom sin modul, och hela modulen flyttas för sig. En ny favorit hamnar sist i sin modul.",
      "Använd gruppens favoriter visas bara när behörighetsgruppen har förvalda favoriter. Frågan visar antalet, och bytet kan ångras direkt efteråt. `GET /me/settings` har det nya fältet `groupFavoritesCount`, som inte kan skickas i `PATCH`.",
      "Radering och anonymisering av en anställd tömmer också den anställdes egna svar i meddelandena.",
    ],
  },
  {
    version: "0.8.19",
    date: "2026-11-18",
    summary:
      "Fakturan för en kundorder kan gå till en annan kund än beställaren, och kunden på en offert eller kundorder kan bytas, liksom leverantören på en inköpsorder. Skriv ut öppnar webbläsarens utskriftsdialog direkt, även i den installerade appen. En ny systeminställning styr om antalsfälten i inleverans, utleverans, rapportering och stämpling föreslår det som är kvar.",
    breaking: [
      "En migration (0230). Ingen ändring i `.env`. 0230 lägger till Fakturakund på kunden och på offert och order. Befintliga kunder och ordrar får inget värde och faktureras som förut.",
      "API, när en order har en fakturakund: fakturan för ordern skapas för fakturakunden, inte för beställaren. `GET /invoiceable-orders`, `GET /invoiceable-shipments` och `GET /collective-invoicing/candidates` listar ordern under fakturakunden, och en fakturarad mot ordern på en faktura till beställaren vägras med `sales-order-row-mismatch`. Samlingsfakturan går per fakturakund, och fakturakundens Samlingsfaktura och Vänteläge gäller. En integration som förutsätter att fakturans kund är orderns kund ska läsa `billToCustomerId` i `GET /sales-orders/:id`.",
    ],
    added: [
      "Fakturakund. Kundkortets flik Villkor & frakt har fältet Fakturakund, och den kund som betalar visar Fakturakund åt. En ny offert eller order tar förvalet, och fältet kan ändras i orderhuvudet. Fakturan får fakturakundens adress, moms, språk, betalningsvillkor, e-fakturaleverans och reskontra, medan priserna är beställarens. Varje fakturarad visar beställaren och beställarens artikelnummer, och offert och orderbekräftelse skriver Fakturamottagare. En ändring gäller fakturor som skapas efteråt. En kund som har en egen fakturakund kan inte väljas som fakturakund.",
      "Byt kund… på offert- och kundorderkortet, i Offert, Bekräftad och Under tillverkning, så länge inget har levererats, fakturerats eller fraktbokats och ingen avvikelse är kopplad. Dialogen visar varje rad före och efter. Rader som priskedjan prissatt får den nya kundens pris. Handskrivna priser, konfigurerade rader och frakt behåller sitt pris och markeras för översyn. Har den nya kunden en annan valuta byter ordern valuta till dagens kurs, och priserna räknas om till samma värde i kronor. Leveransadress, villkor, Er referens och fakturakund hämtas från den nya kunden, och kundens ordernummer och förfrågan rensas. Statusen står kvar, och kortet påminner om en ny orderbekräftelse eller offert.",
      "Byt leverantör… på inköps- och legoinköpsorder i Utkast eller Bekräftad, så länge inget har tagits emot, skickats till lego eller fakturerats av leverantören och ingen avvikelse är kopplad. Den nya leverantörens katalogpris gäller där det finns i orderns valuta, och övriga rader behåller sitt pris och markeras. Valutabyte räknas om på samma sätt som för kunden. Villkor, Frakt på vårt konto och Er referens hämtas från den nya leverantören. Bekräftat leveransdatum rensas, och en bekräftad order går tillbaka till Utkast.",
      "Systeminställningen Rest som förslag i antalsfältet med rutorna Inleverans, Utleverans, Rapportering och Stämpling. De tre första är på från början och Stämpling är av, så allt fungerar som förut tills någon ändrar. När en ruta är av börjar antalsfältet tomt och skanningen räknar från noll. Är Stämpling på fylls Antal OK i terminalen och under Pågående med det som är kvar. Om någon annan stämplar på samma operation står fältet tomt, och en rad förklarar varför.",
      "API (tillägg, befintliga anrop svarar som förut): `POST /sales-orders/:id/change-customer/preview` och `POST /sales-orders/:id/change-customer`, där en inaktuell förhandsvisning ger 409 `sales-order-customer-change-stale`. `POST /purchase-orders/:id/change-supplier/preview` och `POST /purchase-orders/:id/change-supplier`, där en inaktuell förhandsvisning ger 409 `purchase-order-supplier-change-stale`. `invoiceCustomerId` på kunden och i orderhuvudets PATCH, och `invoiceCustomer` och `billToCustomerId` i `GET /sales-orders/:id`. `restSuggestReceipt`, `restSuggestDelivery`, `restSuggestReport` och `restSuggestStamp` i `GET` och `PATCH /settings`, och de två sista även i `GET /settings/terminal`.",
    ],
    changed: [
      "Skriv ut öppnar webbläsarens utskriftsdialog direkt i stället för en ny flik eller en nedladdning. Det gäller även i den installerade appen i Edge och Chrome. Safari öppnar PDF:en i en ny flik. Tillverkningsorderns kort har Skriv ut TO och Ladda ner PDF, och dokumentdialogens bilagor har Skriv ut bredvid nedladdningen.",
      "Fyll i restantal i Inleverans och Utleverans fyller i resten när förslaget är avstängt.",
      "Orderkortets Fakturera leder till fakturan för fakturakunden, eller till Samlingsfakturering när fakturakunden faktureras där.",
    ],
  },
  {
    version: "0.8.18",
    date: "2026-11-18",
    summary:
      "Produktionsplaneringen räknar per dag i stället för per vecka. En operation är klar den dag den görs och nästa börjar arbetsdagen efter, Beläggning har en dagvy och körplanen kan ordnas inom dagen. Offert och orderbekräftelse visar moms, artikelnumren på ordrarna länkar till artikelkortet och temat kan väljas redan på inloggningssidan.",
    breaking: [
      "En migration (0229). Ingen ändring i `.env`. 0229 flyttar produktionsplanen från veckor till dagar: varje planerad veckas tid fördelas jämnt på veckans arbetsdagar, måndag–fredag utom helgdagar. Kör Planera i Tillverkning → Beläggning efter uppdateringen, så läggs alla olåsta operationer på rätt dagar efter resursernas scheman. Låsta operationer, flyttade för hand eller reserverade från Leveranstidskontrollen, ligger kvar i sin vecka fördelade på dagarna. Flytta dem igen om dagen spelar roll.",
      "Planeringen räknar per dag. En operation är klar den dag sista minuten läggs, inte sista arbetsdagen i veckan, och nästa operation börjar tidigast arbetsdagen efter. Planerade klardagar och leveransdatumen i Leveranstidskontrollen blir därför normalt tidigare. Kötid mellan operationer räknas nu även i planen och i Leveranstidskontrollen, inte bara i ledtiden. Se över värdet under System → Inställningar.",
      "Ledtiden ur rutten räknar som planen: varje operation tar minst en hel dag, och en legooperation tar dagen den skickas plus resursens Ledtid och Kötid. Artiklar med många korta operationer eller med lego får längre ledtid, så materialbehov och senaste start flyttas tidigare, och fler förslag i Behovsberäkningen kan visas som Passerat direkt efter uppdateringen.",
      "Offert och orderbekräftelse för en privatperson avrundar momsen per rad som fakturan gör. Varav moms på en offert med flera rader kan därför skilja ett öre mot en tidigare utskrift.",
      "API: veckofälten är ersatta av datum. `plannedStartWeek` och `plannedEndWeek` heter `plannedStartDate` och `plannedEndDate` i `GET /manufacturing-orders`, `GET /manufacturing-orders/:id`, `GET /manufacturing-orders/:id/operations`, `GET /terminal/operations` och `GET /planning/capacity`. Förslagens `toWeek` och `currentToWeek` heter `toDate` och `currentToDate`. `POST /planning/operations/:opId/move` tar `{ date, moveFollowing }` i stället för `weekMonday`. `GET /planning/run-plan` och PDF:en tar `toDate` i stället för `toWeek` och svarar med `days` i stället för `weeks`. Leveranstidskontrollens operationssteg har `fromDate`, `toDate` och `days`, och `alternativeOf.toDate`. Felkoderna `plan-week-in-past` och `plan-week-no-capacity` heter `plan-date-in-past` och `plan-date-no-capacity`.",
    ],
    added: [
      "Beläggning har växeln Vecka och Dag. Dagvyn visar 7, 14 eller 28 dagar framåt, och veckovyn markerar en vecka där någon dag är överbelagd. Flytta… väljer en dag och visar hur mycket tid resursen har ledigt den dagen.",
      "Körplanen visar arbetena dag för dag med T.o.m. som datum. Med rättigheten Tillverkning kan arbetsledaren flytta en planerad operation upp eller ned inom dagen med pilknapparna. Ordningen följer med till utskriften och stämpelterminalens sortering Planerad dag, och den ändrar aldrig datumen.",
      "Moms på offert och orderbekräftelse. PDF:en skriver Summa exkl. moms, Moms (25 %) på underlaget per momssats och Summa inkl. moms. Offert- och orderkortet visar samma summering under raderna, med en förklaring när en rad inte får svensk moms. Momsen räknas med samma momskod och avrundning som fakturan.",
      "Artikelnumren på kundorder, offert och inköpsorder, även under Inleveranser och Avsändningar, och i artikelns Beredning länkar till artikelkortet. Utan rättigheten Artiklar är numret vanlig text.",
      "Temaväljaren finns på inloggningssidan. Valet sparas i webbläsaren, och efter inloggningen gäller användarens sparade tema.",
      "API (tillägg, befintliga anrop svarar som förut): `GET /planning/capacity?granularity=day&days=` (7–42) ger dagceller, varje resurs bär `dayLoads`, veckocellen `overloadedDays` och svaret `today`. `PUT /planning/run-plan/order` sparar ordningen inom en dag, och körplanens rader bär `runPosition` och `reorderable`. `GET /sales-orders/:id` bär `vatSummary`.",
    ],
    changed: [
      "Förslag på alternativ resurs gäller när alternativet blir klart en tidigare dag, inte en tidigare vecka.",
      "Historiken på tillverkningsordern skriver Operation flyttad, Operation upplåst och Körordning ändrad i stället för de interna händelsenamnen.",
      "Importen känner igen en kund- eller leverantörsfil med bara numret och adresskolumner som Adressrad 1 eller Stad som Leveransadresser, inte som kunder eller leverantörer. `POST /imports/detect` svarar `customerDeliveryAddresses` eller `supplierDeliveryAddresses` för en sådan fil.",
    ],
  },
  {
    version: "0.8.17",
    date: "2026-11-16",
    summary:
      "Det som tas emot från en inköpsorder kan få etiketter och pallkort direkt i Inleverans och på inköpsordern. Flera lager är nu en systeminställning som är avstängd från början, så ett företag med ett lager slipper se lagrets namn framför varje lagerplats.",
    breaking: [
      "En migration (0228). Ingen ändring i `.env`. 0228 slår på den nya inställningen Flera lager där fler än ett lager redan används, så de installationerna ser ut som förut.",
      "Med Flera lager avstängt, som är förvalet när högst ett lager används, skrivs lagerplatsen utan lagrets namn i webben, på plocklistan, räknelistan och lagerplatsetiketten, och sektionen Lager och lagrets kolumner och filter döljs. Exporterna och API-svaren har kvar lagret.",
      "API: `POST /stock/locations` utan `warehouseId` lägger platsen i standardlagret, där den förut gav 400. Med Flera lager avstängt vägras ett andra lager i bruk med 409 `multiple-warehouses-disabled`: att skapa eller återaktivera ett lager, flytta en lagerplats dit eller importera saldon till det. `PATCH /settings` med `multipleWarehouses: false` ger 409 `multiple-warehouses-in-use` när fler än ett lager används.",
    ],
    added: [
      "Etiketter och pallkort vid inleverans. Knapparna Etiketter och Pallkort finns efter Rapportera inleverans och i listan Inleveranser på inköpsordern, för alla inleveranser eller för en rad i ⋯-menyn. Etiketten har artikelnumret som streckkod, antal, inköpsorder, leverantör, mottagningsdag, lagerplats och batch eller serienummer, på A4-ark eller etikettskrivare. Pallkortet INLEVERANS har eget antal per kolli och följer inställningen Kod på pallkort.",
      "Systeminställningen Flera lager under System → Inställningar. Avstängd har Nav ett lager som inte visas, och nya lagerplatser hamnar i det. Påslagen fungerar lagren som förut.",
      "API (tillägg, befintliga anrop svarar som förut): `POST /purchase-orders/:id/receipts/labels` och `POST /purchase-orders/:id/receipts/pallet-card` ger PDF. `GET /settings/stock` och `multipleWarehouses` i `/settings` ger inställningen.",
    ],
    changed: [
      "Etikettdialogen kommer ihåg formatet du valde, A4-ark eller etikettskrivare, i webbläsaren.",
      "Ny lagerplats förväljer ett riktigt lager i stället för reservlagret ***.",
    ],
  },
  {
    version: "0.8.16",
    date: "2026-11-15",
    summary:
      "Lagerjusteringar och inleveranser kan bokföras per ett tidigare datum, så att en rörelse som glömdes räknas in i rätt lagervärdering och bokslut. En faktura på 0 kr kan utfärdas, en kreditfaktura skrivs på samma språk som fakturan den krediterar, och löneperiodens Lås får inte längre med en ändring som görs medan underlaget räknas.",
    breaking: [
      "Två migrationer (0226–0227). Ingen ändring i `.env`. 0227 gör OB-regelns namn unikt. Har två regler samma namn döps den senare om till \"namn (2)\" när migrationen körs.",
      "Bokföring: en faktura på 0 kr utfärdas och blir Betald direkt, där den förut vägrades. Rader som tar ut varandra på samma konton bokförs inte alls, och rader som går jämnt ut på olika konton bokförs utan rad för kundfordran. Samma sak gäller en kreditfaktura på 0 kr.",
      "API: `POST /invoices/:id/issue` för en faktura på 0 kr utfärdar fakturan i stället för att svara 409 `zero-amount-posting`. Webhooks får `invoice.paid` direkt efter `invoice.issued`.",
      "API: `language` på en kreditfaktura, både utkastet i `GET /invoices/:id` och den utfärdade krediten, följer fakturan som krediteras i stället för kundens nuvarande språk.",
    ],
    added: [
      "Bokför per i Lager → Justering, i Inleverans och i dialogen Ta emot leverans på inköpsordern. Rörelsen räknas in i lagervärderingen, FIFO och bokslutets Lagerförändring per det datumet, och raden i Transaktioner visar när den registrerades. En inleverans räknas som mottagen det datumet även i leveransprecisionen, Inleveransloggen, Fakturaunderlag och listan Inleveranser på ordern. Datumet vägras efter i dag, i en låst period eller ett stängt räkenskapsår, och när artikeln har inventerats eller fått ett importerat saldo på lagerplatsen samma dag eller senare. En legorad inlevereras alltid per i dag.",
      "API (tillägg, befintliga anrop svarar som förut): `valuedOn` på `POST /stock/transactions`, `receivedOn` på `POST /purchase-orders/:id/rows/:rowId/receive` och `receivedAt` på `GET /purchase-orders/:id/receipts`, som sorteras på det. Nya felkoder: 400 `stock-backdate-in-future`, 409 `stock-backdate-refused` och 400 `purchase-receipt-backdate-lego`.",
    ],
    changed: [
      "Löneperiodens Lås väntar ut ändringar i personalkortet, dags- och veckoscheman, OB-regler, frånvarokoder och lönens inställningar. Förut kunde en sådan ändring medan Lås räknade ge ett underlag som var hälften före och hälften efter ändringen. En ändring som görs under Lås sparas när Lås är klart.",
      "Attestering vägras när den anställda stämplar in samtidigt. Förut kunde en anställd som höll på att stämpla in bli attesterad med en öppen närvaro.",
      "Två OB-regler kan inte få samma namn, inte heller när de sparas samtidigt.",
      "En faktura på 0 kr visar Inget verifikat — fakturan är på 0 kr på fakturakortet, och Räntefakturering hoppar över den.",
    ],
  },
  {
    version: "0.8.15",
    date: "2026-11-15",
    summary:
      "En version med rättelser och förbättringar under ytan. Två samtidiga ändringar på samma order kunde ge ett fel, och ett enhetsbyte på en orderrad kunde avrunda antalet eller priset en gång för mycket. Konfiguratorn går snabbare, och spärrarna i bokslutet är skärpta.",
    breaking: [
      "Två migrationer (0224–0225). Ingen ändring i `.env`. 0225 gör att databasen vägrar lägga till eller ta bort perioder i ett stängt räkenskapsår. Förut gällde spärren bara att låsa upp en period. 0224 kontrollerar att vinstdispositionens omföring är ett annat verifikat än dispositionen. Ingen del av Nav har brutit mot någon av reglerna.",
      "API: en bankfil större än 20 MB ger 400 med samma fel som en avkortad fil, i stället för 413.",
      "API: konfiguratorns omsortering av grupper, alternativ och regler med fel uppsättning id:n svarar 400 `validation-failed` med `issues` (fältet `ids`), som alla andra valideringsfel.",
      "API: en bokslutsdag som saknar räkenskapsperiod ger spärren `closing-period-missing` i stället för `closing-period-locked`.",
    ],
    added: [
      "API (tillägg, befintliga anrop svarar som förut): `GET /articles/:id?withVariantOf=true` bär `variantOf`, variantens mall och val, och `null` för en vanlig artikel och för mallen själv.",
    ],
    changed: [
      "Två samtidiga radändringar på samma offert eller kundorder, eller en radändring medan en ny rad läggs till, kunde ge ett internt fel. Nu väntar den ena på den andra.",
      "Ett antal eller à-pris som visar det sparade värdet i den nya enheten sparas oförändrat vid ett enhetsbyte. Förut kunde 12,3456 st som 1,2346 förp bli 12,346 st, och 245,8333 kr/st som 49,1667 kr/kg bli 245,8335 kr/st. Gäller raderna på kundorder, inköpsorder och förfrågan.",
      "Konfiguratorn går snabbare. Mallen läses en gång per rad, priskedjan frågar bara efter varianter när artikeln är en variant, och självkostnaden för en beställningsvara hämtas när du slutat skriva.",
      "Årsbokslut: en bokslutsdag som saknar räkenskapsperiod sägs som det, i stället för att sidan erbjuder Lås upp period för en månad som inte finns. Bokslutssidan räknar lagervärderingen en gång.",
      "Leveranstidskontrollen visar orderraderna i samma ordning som orderkortet.",
      "Sökfälten med lista, till exempel artikelväljaren, öppnar listan vid ett klick även när fältet redan har fokus. Listan öppnas inte av sig själv när en dialog stängs, till exempel efter Konfigurera.",
    ],
  },
  {
    version: "0.8.14",
    date: "2026-11-14",
    summary:
      "Behörighetsgrupper kan få förvalda favoriter, och en favorit kan vara en genväg som + Ny kundorder som öppnar formuläret direkt. Kopiera från befintlig artikel kan ta med ritningarnas revisioner, kvalitetsorsakerna får en engelsk benämning, och flera mindre saker blir tydligare.",
    breaking: [
      "Två migrationer (0222–0223). Ingen ändring i `.env`.",
      "API: `GET /me/settings` har fältet `favoritesFromGroup`. En användare som aldrig har sparat egna favoriter får sin behörighetsgrupps förvalda favoriter i `favorites`, där det förut var en tom lista. `PATCH /me/settings` tar `favorites: null`, som tar bort användarens egen lista.",
      "API: `POST /quotes` med flera ogiltiga konfigurerade rader svarar med alla raderna i `details` (`Rad 2: …`) i stället för bara den första. Ett antalsbyte på en beställningsvarurad vars mall inte längre är en beställningsvara ger 409 `row-template-not-to-order` i stället för `configurator-not-to-order-mode`.",
    ],
    added: [
      "Förvalda favoriter per behörighetsgrupp. Under System → Behörighetsgrupper väljer administratören sidor och genvägar som gruppens medlemmar får. En medlem som inte har ändrat sina favoriter ser gruppens lista, och en ändring i gruppen når medlemmen direkt. Ändrar medlemmen något blir listan hens egen, och Använd gruppens favoriter byter tillbaka.",
      "Genvägar som favoriter: + Ny offert, kundorder, faktura, kund, förfrågan, inköpsorder, leverantörsfaktura, leverantör, artikel, tillverkningsorder, tidrapport och avvikelse finns under Favoriter → Ändra. En genväg öppnar listan med formuläret för en ny post direkt.",
      "Kopiera från befintlig artikel har delen Ritningsrevisioner. Ritningarna kopieras då med alla revisioner, och varje revisions fil hamnar på sin revision, även de äldre.",
      "Kvalitetsorsakerna har Benämning (engelska), som skrivs på reklamationer och reklamationsbesked på engelska.",
      "API (tillägg, befintliga anrop svarar som förut): `PUT /permission-groups/:id/default-favorites` och `defaultFavorites` på behörighetsgrupperna, delen `revisioner` i `copyFrom.parts` på `POST /articles` (bara tillsammans med `filer`) och `nameEn` på kvalitetsorsakerna.",
    ],
    changed: [
      "Momsrapporten visar Delvis deklarerad när bara en del av perioden är deklarerad, till exempel ett kvartal där en månad är deklarerad.",
      "Varningen för ett okänt konto på en inläst bankfil tipsar om att lägga in företagets IBAN när det saknas.",
      "Behovsberäkningen: en legorads förfrågningar står på en rad med + N till, och sektionen Konfigurerade kundorderrader har Välj alla.",
      "Konfiguratorn: en återanvänd inaktiv variant ger en notis, Konfigurera visar en laddningstext, ett artikelnummer som blir lika för två kombinationer i samma körning får en egen förklaring, och hjälptexten för förval nämner Med/Utan och tomt mått.",
      "Ett antalsbyte på en beställningsvarurad vars mall inte längre är en beställningsvara säger att raden ska tas bort och läggas in på nytt.",
      "Manualen förklarar att Vägt snitt och FIFO prissätter tillverkade artiklar och justeringar med standardpriset, både under Lagervärdering och Årsbokslut.",
    ],
  },
  {
    version: "0.8.13",
    date: "2026-11-14",
    summary:
      "Frakt kan nu bokas via nShift och Shipmondo bredvid Sendify, med förmedlarens priser eller företagets egna avtal hos till exempel DHL och DB Schenker. Frakt som inte bokas i Nav, som egen bil eller när kunden hämtar, registreras med Eget fraktsätt. Versionen rättar också två omgångar mindre fel.",
    breaking: [
      "Två migrationer (0220–0221). Ingen ändring i `.env`.",
      "nShift och Shipmondo är byggda efter förmedlarnas dokumentation och har inte provats mot riktiga konton. Prova först med nShifts Testläge eller Shipmondos sandlåda. Försändelser via nShift och Shipmondo spåras inte automatiskt än. De markeras levererade för hand.",
      "API: försändelserna har fälten `provider` (`sendify`, `nshift`, `shipmondo` eller `manual`) och `carrier`. `pickupFrom` och `pickupTo` är `null` för en försändelse med eget fraktsätt. `GET /invoiceable-shipments` kan ha `productName: null`.",
      "API: ett pris i prissvaret kan vara `null` (Pris saknas, för ett eget avtal utan prisfråga), och kundpriset är då också `null`. `GET /freight-settings/status` svarar `{ enabled, brokers }`, där `enabled` är sant när någon förmedlare är aktiverad.",
      "API: en nummerserie som har vuxit förbi 20 tecken, till exempel från 9999 till 10000 med ett långt prefix, ger 409 `document-number-too-long` när dokumentet skapas i stället för 500. Ett LF-nummer som redan finns ger `document-number-taken` i stället för `duplicate-supplier-invoice-number`, som nu bara gäller leverantörens eget fakturanummer.",
    ],
    added: [
      "Eget fraktsätt bredvid Boka transport i Utleverans och på kundorderkortet. Det registrerar en försändelse utan bokning, till exempel med egen bil, när kunden hämtar eller med ett eget avtal som bokas utanför Nav. Försändelsen har speditör ur registret Speditörer, fraktsedelsnummer, datum och kundpris, och kundpriset blir en fraktrad på fakturan. Den kan ändras, markeras levererad och makuleras, och fungerar även när ingen förmedlare är aktiverad.",
      "nShift som förmedlare för företagets egna avtal, till exempel DHL Freight, DB Schenker och PostNord. Med nShift Professional hämtas priset för varje vald tjänst. Annars visas Pris saknas och kundpriset skrivs för hand. Fraktsedel och etikett sparas direkt vid bokningen.",
      "Shipmondo som förmedlare, med Shipmondos egna priser och med företagets egna avtal hos bland annat DHL Freight, DSV Road och PostNord.",
      "Förmedlare per försändelse. En ny försändelse får förmedlaren från orderns eller kundens fraktprodukt, annars Förvald förmedlare under System → Frakt. På ett utkast kan förmedlaren bytas.",
      "API (tillägg, befintliga anrop svarar som förut): `POST /shipments/manual`, `PATCH /shipments/:id/manual` och `POST /shipments/:id/delivered`. `PATCH /shipments/:id` tar `broker`, och `POST /freight-settings/test` och `POST /freight-settings/fetch-products` tar `broker`. Fraktinställningarna har `defaultBroker`, `nshift` och `shipmondo`.",
    ],
    changed: [
      "System → Frakt har korten Förmedlare, nShift och Shipmondo. Varje förmedlare har egna uppgifter som aldrig visas igen, Testa anslutning och Hämta produkter. Påslagen, fraktartikeln, avsändaren och upphämtningstiderna gäller alla förmedlare.",
      "En konfigurerad orderrad vars mall har fått ett nytt förval efter att raden konfigurerades visar \"Mallen har ändrats sedan raden konfigurerades — använd Ändra konfiguration\" i behovsberäkningen och Leveranstidskontrollen, och ger inget materialbehov för val som raden inte visar.",
      "Säkerhetskopian är klar först när databasdumpen har avslutats utan fel. Ett fel sent i dumpen gör att nedladdningen misslyckas, i stället för att en avkortad fil ser ut som en lyckad säkerhetskopia.",
      "Fakturaunderlaget under Inköp tar mottagningsdatumet ur inleveransloggen, så lego- och tjänsterader får sitt riktiga datum. Förut användes orderns senaste ändring.",
      "Två samtidiga Aktivera på olika revisioner körs efter varandra i stället för att den ena får ett fel.",
      "Ändra status manuellt är spärrad på kundorder- och inköpsorderkortet medan en rad står öppen i Ändra, som de andra knapparna.",
      "Förfrågans Ställpris visar leverantörens valuta.",
    ],
  },
  {
    version: "0.8.12",
    date: "2026-11-14",
    summary:
      "Sidan Mina inställningar med egna e-postmallar, e-postsignatur med företagets logotyp och Byt lösenord. Stycktiden sparas med åtta decimaler, så snabba operationer räknas rätt, och API:t kontrollerar storleken på varje tal.",
    breaking: [
      "Två migrationer (0218–0219). Ingen ändring i `.env`.",
      "Migration 0218 räknar om beredningens tider som skrevs i st/h eller sek/st från det inskrivna talet. 9 000 st/h, som tidigare visades som 8 955,22 st/h, sparas nu exakt. Kalkyl och beläggning för sådana operationer ändras därför lite, som mest en halv procent i våra prov. Tider skrivna i minuter, tillverkningsordrarnas operationer och konfiguratorns operationer rörs inte.",
      "API: `runTimePerUnit` och `cycleTimePerUnit` kommer som text med åtta decimaler (`\"1.50000000\"` i stället för `\"1.5000\"`) på beredningen, alternativen, tillverkningsordrarnas operationer och konfiguratorn. Konfiguratorns operationer tar emot upp till åtta decimaler.",
      "API: varje tal har en övre gräns efter sin databaskolumn. Ett för stort tal ger 400 `validation-failed` med fältet i `issues` i stället för `number-out-of-range`. Ett positivt tal under kolumnens minsta steg, till exempel antalet 0,00004 där kolumnen har fyra decimaler, vägras med 400 i stället för att avrundas till 0 och sparas som en nollrad. Listornas `offset` har också en övre gräns.",
      "Dokumentmejlen har Ämne och Meddelande från användarens e-postmall. Förvalen är de gamla texterna med avsändarens namn på raden efter hälsningen, så även den som aldrig ändrar en mall får sitt namn i mejlen.",
    ],
    added: [
      "Mina inställningar i användarmenyn. Sidan samlar Utseende och arbetssätt (samma val som i användarmenyn), Byt lösenord, E-postmallar och E-postsignatur.",
      "Byt lösenord för det egna kontot. Det nya lösenordet loggar ut kontot på andra datorer och telefoner, men inte där du bytte.",
      "E-postmallar per användare, dokumenttyp och språk, med platshållare som `{nummer}`, `{kund}`, `{belopp}` och `{avsändare}`. Mallen har förhandsvisning och Återställ förval.",
      "E-postsignatur per användare med företagets logotyp. Användaren slår på signaturen och väljer sina uppgifter: namn, befattning, telefon, mobil och e-post. Admin väljer under Företagsinformation vilka företagsuppgifter som tas med. Dokumentmejlen får då en formaterad del med logotypen och har kvar textdelen. Signaturen följer dokumentets språk, och Skicka om i e-postloggen signerar som den som skickade först.",
      "API (tillägg, befintliga anrop svarar som förut): `POST /me/password`, `GET /me/mail-templates`, `PUT` och `DELETE /me/mail-templates/:kind/:language`, `POST /me/mail-text`, `GET` och `PUT /me/mail-signature` och `POST /me/mail-signature/preview`. Systeminställningarna har `mailSignatureCompanyFields`, och e-postloggens rader har `senderId`.",
    ],
    changed: [
      "Stycktid och cykeltid sparas med åtta decimaler i minuter. 0,05 sek/st och 36 000 st/h läses tillbaka exakt som de skrevs. Förut sparades 0,05 sek/st som 0,048 sek, så kalkyl och beläggning blev 4 % för låga. st/h visas som det kortaste talet som räknas tillbaka till den sparade tiden, och minuter under en minut visas med sex värdesiffror.",
      "Ett för stort eller för litet tal i ett formulär ger meddelandet \"Ett tal är för stort — högst …\" eller \"Ett tal är för litet — minst …\" med gränsen.",
      "Reklamationens och avvikelserapportens förvalda mejltext säger \"Se bifogad\" i stället för \"Se bifogat\".",
    ],
  },
  {
    version: "0.8.11",
    date: "2026-11-13",
    summary:
      "Aviseringarna grupperas per område med fem rader per typ, och Översiktens Att bevaka visar antalet per typ. De utgående dokumenten har ett mindre huvud, så att tabellen kommer högre upp på sidan, och Utleverans säger direkt när den valda ordern inte kan levereras.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "De utgående dokumenten har ett nytt huvud (se Ändrat). Två texter har blivit etiketter i uppgiftsrutan: \"Offerten gäller till och med X.\" heter nu Offerten gäller t.o.m., och kreditfakturans \"Ordernummer: Krediterar faktura X\" heter nu Krediterar faktura. Redan utfärdade fakturor behåller sitt arkiverade dokument med det gamla huvudet.",
    ],
    added: [
      "Aviseringar per område i sidomenyns ordning: Inköp, Försäljning, Tillverkning, Lager, Kvalitet, Ekonomi och System. Varje område har en rubrik med antal och en röd eller gul prick, och en rad överst hoppar till området. Varje typ visar fem rader, och Visa fler fäller ut resten direkt på sidan.",
      "API (tillägg, befintliga anrop svarar som förut): varje grupp i `GET /alerts` har fältet `area` med området.",
    ],
    changed: [
      "Mindre huvud på offert, orderbekräftelse, faktura och kreditfaktura, förfrågan, inköpsorder, följesedel, betalningspåminnelse och reklamationsbesked. Titel och nummer står uppe till höger och adresserna till vänster. Datum, nummer, referenser och villkor står i en uppgiftsruta till höger. Tabellen börjar ungefär en tredjedel ned på sidan i stället för nästan halvvägs, och inga uppgifter har tagits bort.",
      "Översiktens Att bevaka visar en rad per aviseringstyp med antalet, under samma områdesrubriker som sidan Aviseringar. En rad öppnar typen på sidan.",
      "Aviseringarnas länk till typens lista heter Öppna listan i stället för Visa alla. Markera alla i Behöver beställas fäller ut listan, så att inget markeras utan att synas. Kryssrutorna för den dagliga sammanställningen står per område, men mejlet är som förut.",
      "Utleverans säger direkt varför den valda ordern inte kan levereras, till exempel att en bekräftad order först måste startas med Starta tillverkning eller Skapa TO, eller att det är en offert.",
    ],
  },
  {
    version: "0.8.10",
    date: "2026-11-13",
    summary:
      "Spårbarhet med batch- och serienummer, frivilligt per artikel. Funktionen har utgångsdatum med FEFO, serienummer ur egna serier, GS1-skanning och sidan Spårbarhet, som följer en batch bakåt till leverantören och framåt till kunden. Dessutom fyller leverantörens förval i nya inköpsdokument, och dokumenten kan skickas med kopia till fler kontakter.",
    breaking: [
      "Fem migrationer (0213–0217). De lägger till batcher och serienummer på lagerloggen (kolumnen `batch_id` på `stock_transactions`, där NULL betyder batchen Okänd), artikelns Spårning, Hållbarhet och Serienummer skapas, serienummerserierna och leverantörens förval. Ingen ändring i `.env`.",
      "Spårbarheten är avstängd tills den slås på under System → Inställningar → Använd batch- och serienummer. Artiklar utan Spårning fungerar som förut. Saldot som finns när en artikel får Spårning hamnar i batchen Okänd.",
      "Databasen vägrar en lagerrörelse som skulle ge ett serienummer mer än ett exemplar i lager (SQLSTATE `NV003`, 409 `serial-balance-violated`), även när rörelsen kommer från SQL.",
      "API: `GET /scan` har en ny träfftyp, `kind: \"batch\"`, för ett batch- eller serienummer, även ur en GS1-kod. En integration som läser svaret måste tåla den.",
      "API: för en serienummerstyrd artikel måste inleverans, rapportering och justering ange ett serienummer per styck, och antalet måste vara ett helt antal styck (`serial-numbers-required`, `serial-quantity-not-integer`). Räcker inte en namngiven batch som valts vid ett uttag blir svaret 409 `batch-insufficient`.",
      "API, inköp: ett utelämnat `yourReference` på en ny inköpsorder blir namnet på leverantörens huvudkontakt, och `\"\"` ger ingen referens. Ett utelämnat `freightPaidByUs` på en ny förfrågan eller inköpsorder blir leverantörens förval, som är avslaget tills det slås på.",
      "Inköpsordern skickas till leverantörens nya fält E-post för inköpsorder när det är ifyllt, och annars som förut till huvudkontaktens e-post.",
    ],
    added: [
      "Spårning på artikelkortets flik Lager: Ingen, Batch eller Serienummer. Där finns också Hållbarhet i dagar och Saldo per batch eller per serienummer.",
      "Batch vid inleverans. Lämnas fältet tomt blir inköpsorderns nummer batch, och en leverans kan delas på flera batcher. Tillverkade varor får tillverkningsorderns nummer som batch. Batch kan väljas i Förbruka, Utleverans, Leverera på kundordern, Lagerflytt och Justering. Annars tar Automatiskt den äldsta först.",
      "Utgångsdatum per batch, angivet vid inleveransen eller räknat från artikelns hållbarhet. Med FEFO tar Automatiskt den batch som går ut först och hoppar över utgångna vid förbrukning och utleverans. Aviseringen Utgångna batcher varnar ett valfritt antal dagar före utgångsdatumet (förval 30).",
      "Serienummer per styck. Vid inleveransen skrivs eller skannas ett nummer per styck, och tillverkade styck får löpnummer ur artikelns serienummerserie (System → Nummerserier). Numren kan också skapas Vid utleverans. Ångra utleverans bränner de nummer som redan har getts.",
      "Batch och serienummer på följesedel, pallkort, plocklista, faktura och räknelista. Inventeringen räknas per batch och serienummer, och lagerloggen har kolumnen och filtret Batch. Batchen Okänd skrivs aldrig på ett kunddokument.",
      "Lager → Spårbarhet följer en batch eller ett serienummer bakåt genom inleveranserna och tillverkningsordrarnas material, och framåt genom förbrukningen och utleveranserna till kunderna.",
      "GS1-skanning: Skanna, inleveransen, utleveransen och inventeringen läser artikel, batch, serienummer och utgångsdatum ur en GS1-kod. Lagersaldoimporten har kolumnerna Batch, Serienummer, Batchdatum och Utgångsdatum, och artikelimporten har kolumnen Spårning.",
      "Leverantörens förval på leverantörskortet: Frakt på vårt konto och E-post för inköpsorder. Huvudkontakten blir Er referens på nya inköpsordrar. Förvalen gäller alla vägar som skapar förfrågningar och inköpsordrar, och leverantörsimporten och exporten har kolumnerna.",
      "Kopia när en inköpsorder eller förfrågan skickas via e-post: leverantörens kontakter eller egna adresser, högst tio. Kopian syns i e-postloggen och följer med när ett utskick skickas om.",
      "API (tillägg, befintliga anrop svarar som förut): `GET /stock/batches`, `GET /stock/batches/:id/trace`, `PATCH /stock/batches/:id`, `POST /stock/batches/labels`, `GET /stock/batch-balances`, `GET /articles/:id/batch-balances`, `GET /serial-number-series` och `GET /serial-suggestions`. Artikeln har `tracking`, `shelfLifeDays` och `serialAssignedAt`, lagerrörelserna har fält för batch- och serienummer, och utskicken av inköpsorder och förfrågan har `cc`. `to` får utelämnas på `POST /purchase-orders/:id/send-email`, och saknas en adress blir svaret `purchase-order-recipient-missing`.",
    ],
    changed: [
      "Ny inköpsorder fyller i Er referens med leverantörens huvudkontakt och Frakt på vårt konto med leverantörens förval när leverantören väljs. Det du själv har skrivit eller kryssat i står kvar.",
    ],
  },
  {
    version: "0.8.9",
    date: "2026-11-12",
    summary:
      "Sex nyheter: fliken Försäljning på artikelkortet, Efterkalkylera flera, Skapa kundorder från offert, Körplan per resurs, export till Excel och export av registren som importfiler, och Behöver beställas grupperad per leverantör med inköpsorder direkt ur listan.",
    breaking: [
      "Tre migrationer (0210–0212): index för artikelns kundpriser och prislisterader, statusen `ordered` (Order) för offerter och kopplingen från en kundorder till offerten den skapades ur. Ingen ändring i `.env`.",
      "Offertkortet har Skapa kundorder i stället för Bekräfta: offerten står kvar med statusen Order och en ny kundorder skapas. En offert med status Order kan inte bli Förlorad, makuleras eller öppnas igen. API:ts bekräftelsevägar (`POST /quotes` med `confirm`, `POST /sales-orders/:id/confirm`) fungerar som förut på en vanlig offert.",
      "API: kundorderstatus har ett nytt värde, `ordered`, som räknas som offert (`documentKind: \"quote\"`) — en integration som läser status ska tåla det. Bekräfta, makulera, förlorad, öppna igen och manuell status på en `ordered`-offert ger 409 `quote-already-ordered`.",
      "Försäljningspris och Försäljningsenhet har flyttat från artikelkortets flik Allmänt till den nya fliken Försäljning.",
      "Behörighet: Skapa ordrar i behovsberäkningen (`POST /planning/orders`) får nu också användas av den som har Inköp, för köp- och legoförslag. Ett tillverkningsförslag kräver fortfarande Tillverkning.",
      "Import: en apostrof framför ett formeltecken (`'+46…`, `'-100`) tas bort när filen läses in, och en operationskommentar som är densamma som den sparade skrivs inte om, så Skriv ut kommentaren på arbetskortet behålls.",
      "Rapporter: Offertuppföljningen räknar en offert med status Order som vunnen, och Orderförteckningens filter Öppna tar inte med den — värdet ligger i ordrarna som skapats ur den.",
    ],
    added: [
      "Fliken Försäljning på artikelkortet: kundpriser med staffel och kundens artikelnummer, en rad per kund, artikelns priser i prislistorna och kundernas regler för artikelns varugrupp — samma uppgifter som på kundkortet.",
      "Efterkalkylera flera (Tillverkning): efterkalkyl för ett urval tillverkningsordrar i ett svep — urval på senaste inleverans, artikel, varugrupp och status — med Kalkylerat och Efterkalkyl per styck och avvikelsen, och Spara markerade.",
      "Skapa kundorder från offert: rader, priser och huvud kopieras till en ny kundorder, orderhuvudet visar Offertnummer och offerten visar Ordrar från offerten. Samma offert kan ge flera ordrar.",
      "Körplan (Tillverkning): kommande arbeten per resurs vecka för vecka, med tid kvar, antal kvar och om föregående operation är klar, utskrivbar som PDF och nåbar från stämpelterminalen.",
      "Exportera → CSV eller Excel på listor och rapporter. I Excel är tal och datum riktiga tal och datum.",
      "Exportera på importsidan: alla 16 importtyper med importmallens kolumner, med urval för de artikelbundna och flera filer om det blir fler än 10 000 rader. En export kan ändras och läsas in igen.",
      "Behöver beställas (Aviseringar och Översikten) grupperas per förvald leverantör, och inköpsorder skapas direkt ur listan.",
      "API (tillägg, befintliga anrop svarar som förut): `GET /articles/:id/sales-prices`, `PUT /articles/:id/customer-prices/:customerId`, `PUT /articles/:id/price-lists/:priceListId`, `POST /sales-orders/:id/create-order`, `POST /costing/post-calculations/batch` (och `/selection`, `/save`), `GET /planning/run-plan` (och `/pdf`), en `…/xlsx` bredvid varje tabellexport på `…/csv`, och `GET /imports/:entity/export`.",
    ],
    changed: [
      "Behöver beställas står i leverantörsordning även i den dagliga sammanställningen.",
    ],
  },
  {
    version: "0.8.8",
    date: "2026-11-12",
    summary:
      "Samma versionsserie som förut, nu utan alfamarkeringen. Granskningen av kodbasen är klar: den delade koden och databasschemat och hela webben, område för område. Formulären skickar bara det du ändrat och tar hänsyn till osparade ändringar, stämpelterminalen nollställs mellan personerna, fel visas på svenska överallt, och en SEK-betalning till utlandet där banken räknat in avgiften stäms av automatiskt.",
    breaking: [
      "Versionen heter 0.8.8 utan \"-alpha\", och GitHub-releasen är inte längre märkt som förhandsversion. Versionsnumret börjar fortfarande på 0: datamodell och API kan ändras mellan versionerna.",
      "Två migrationer (0208–0209). 0208 stoppar om två räkenskapsår överlappar — rätta dem före uppdateringen (Nav har inte släppt igenom sådana tidigare). Den spärrar också lagerloggen i databasen: rader i `stock_transactions` kan inte ändras eller tas bort, inte ens med SQL. 0209 låter en SEK-betalning bära en bankavgift. Ingen ändring i `.env`.",
      "Öresavrundningen avrundar ett halvt öre uppåt även över cirka 2 kronor, som Postgres. Momsen på en fakturarad kan därför bli ett öre högre än förut.",
      "API: ett talfält som är `null` eller en tom sträng ger 400 i stället för att sparas som 0, och ett tal som är för stort för fältet ger 400 `number-out-of-range` i stället för 500. Där `null` betyder något (till exempel att rensa ett pris) gäller det som förut.",
      "API: en inköpsorderrad som tas bort lämnar sina ångrade inleveranser kvar i historiken i stället för att ta bort dem.",
    ],
    added: [
      "Bankavstämningen: en betalning i SEK till ett utländskt konto där banken räknat in sin avgift i beloppet stäms av automatiskt, och avgiften bokförs som bankkostnad på samma verifikat.",
      "Skapa ordrar i behovsberäkningen visar Varning vid frisläpp i resultatet, och samma varning står på tillverkningsordern.",
      "Tillverkningsordern frågar innan Stäng order, och åtgärderna som räknar från färdigdatumet väntar tills ett ändrat datum är sparat.",
      "API (tillägg, befintliga anrop svarar som förut): `releaseWarnings` per tillverkningsorder i svaret från `POST /planning/orders`, `materialConsumptionId` på rapporteringarnas materialrader, `articleUnitCode` i tillverkningsorderlistan och felkoderna `logo-file-missing` och `invalid-logo-file-type` för logotypen.",
    ],
    changed: [
      "Bokför, Utfärda och Godkänn sparar ett ändrat huvud först, i stället för att bokföra det som senast sparats. Det gäller verifikat, fakturor och leverantörsfakturor.",
      "Ändra på en rad skickar bara det du ändrat: en orderrad, inköpsorderrad, strukturrad, operation eller materialrad räknas inte längre om med enhetens nuvarande omräkningsfaktor, och en ändring skriver inte över det en annan användare just sparat.",
      "Osparade ändringar skyddas på fler ställen: kortens flikar behåller det du skrivit, flera formulär på samma sida varnar tillsammans, och Skicka via e-post vägras tills ändringarna är sparade.",
      "Stämpelterminalen: det som skrivits på utstämplingen töms innan nästa person stämplar ut, Ta ut ATF kan inte registrera samma uttag två gånger, och terminalen går aldrig tillbaka till knappsatsen mitt i en sparning.",
      "Slutför order lägger bara in det som återstår efter en delinleverans.",
      "Inleverans tar inte emot redan bokade rader igen efter en delvis misslyckad Rapportera.",
      "En utgången session leder till inloggningen i stället för en felsida, och ett tillfälligt serverfel loggar inte ut någon. Logga ut tömmer Senast öppnade och de öppna flikarna i webbläsaren.",
      "Artikelväljaren väljer aldrig en artikel ur en gammal träfflista när man trycker Enter direkt efter att ha skrivit ett nummer.",
      "Prisfälten med fyra decimaler tar emot och visar fyra decimaler.",
      "Felmeddelanden visas på svenska överallt, också vid uppladdningar, en utgången session och när servern inte nås.",
    ],
  },
  {
    version: "0.8.8-alpha",
    date: "2026-11-11",
    summary:
      "En genomgång av hela kodbasen, modul för modul: kapplöpningar, avrundningar och fel som gav 500 är rättade i ekonomin, lagret, tillverkningen, försäljningen och inköpet, behörigheterna, planeringen, banken och e-fakturan, tid och lön, importen, artiklarna och konfiguratorn, frakten och PDF:erna, systemet och rapporterna. PDF:erna har fått ett typsnitt som klarar alla europeiska tecken, och bankavstämningen kan ignorera poster.",
    breaking: [
      "Sex migrationer (0202–0207). 0205 gör alla e-postadresser till gemener och stoppar om två användare har samma adress i olika skiftläge (till exempel `Anna@x.se` och `anna@x.se`) — rätta dem före uppdateringen. 0204 nollar lagersaldon som tjänster fått tidigare, med en lagerjustering per plats. 0207 sorterar om strukturrader som skapats samtidigt (import, Kopiera från, varianter) efter Pos. Ingen ändring i `.env`.",
      "Ett nytt lösenord loggar ut kontot på alla enheter. Logga ut gäller fortfarande bara den egna enheten.",
      "Tjänster lagerförs inte längre: inleverans, utleverans och tillverkningens uttag av en tjänst bokar ingen lagerrörelse, justering, flytt och inventering vägrar tjänster, och en artikel med lagersaldo kan inte göras till tjänst förrän saldot är 0.",
      "API: `POST /stock/transactions` bokar bara justeringar.",
      "API: svaren till OAuth-klienter innehåller bara det klienten behöver. `order` i `POST /quotes` och `POST /sales-orders/:id/confirm` har `id`, `orderNumber`, `quoteNumber`, `documentKind`, `status`, `customerId`, `customerOrderNumber`, `customerInquiryNumber`, `customerReference`, `deliveryAddressId`, `expectedDeliveryDate`, `quoteValidUntil`, `note`, `currency`, `exchangeRate`, `revision`, `costCenterId`, `projectId` och `createdAt`; raderna `id`, `articleId`, `quantityOrdered`, `unitId`, `unitFactor`, `unitPrice`, `discountPercent`, `calculatedPrice`, `expectedDeliveryDate`, `configuration` och `setupForRowId`. Bland annat fraktens inköpspris och påslagen följer inte längre med. `GET /articles/:id/bom` saknar `routingOperationId` och filernas id för klienter.",
      "API: `GET /stamp-sessions` och `GET /attendance-sessions` utan `?open=true` svarar `{ rows, total }` med `search`, `limit` och `offset`. Närvarohistoriken och anledningarna kräver behörigheten Personal & lön.",
      "API: ett felaktigt urval på en variantmall (okänd valgrupp, fel värdetyp) ger 400 `configurator-invalid-configuration` med `details` på `POST /configurator/:id/variant`, orderraderna och `POST /quotes` — förut `invalid-configurator-variant-set` respektive 500.",
      "E-faktura: en nyckel vars prefix (`test_`, `stag_`, `prod_`) motsäger vald Miljö sparas inte.",
      "PDF-dokumenten skrivs med Liberation Sans i stället för Helvetica (samma teckenbredder, så layouten är densamma). Antal och à-pris visas med upp till fyra decimaler, och fakturans momsrader visar underlaget per sats. Redan arkiverade fakturor ändras inte.",
      "Lön: dagar före Anställd från och efter Anställd till på personalkortet har inget schema i löneunderlaget. En OB-regel med Till 00:00 gäller till midnatt — ändra regler som slutar 23:59, annars får den sista minuten fortfarande ingen OB.",
      "Legopriser räknas om med orderns kurs när leverantören har annan valuta, och efterkalkylens Per st, Sätt standardpris och Sätt försäljningspris delar med inlevererat antal (en preliminär efterkalkyl sätter inga priser).",
    ],
    added: [
      "Bankavstämningen: Ignorera poster med orsak och Ångra ignorering, så en felimport inte låser Avstämd t.o.m. för alltid.",
      "Förkalkylera flera: Visa urval listar artiklarna urvalet träffar innan något räknas, och Från/Till föreslår artiklar medan man skriver.",
      "Leveransadress på kunden: kryssrutan Ändra inte befintliga ordrar när adressen ändras. Ordrarna behåller alltid adressen när den tas bort.",
      "Personalkortets kalender visar Ej anställd före Anställd från och efter Anställd till.",
    ],
    changed: [
      "PDF:erna klarar polska, baltiska och andra europeiska tecken samt Ω och ≤ — förut förstörde ett sådant tecken resten av raden. Långa namn och artikelnummer skriver inte längre över grannraderna, inköpsorderns moms avrundas till öre som på kortet, och visningskopian av en mottagen e-faktura visar rabatt, tillägg och förskott.",
      "Löneperiodens Lås väntar in frånvaro, övertidsval, attest, närvarorättningar, ATF och schemaavvikelser som sparas samtidigt, och två samtidiga Lås ger fel i stället för att skriva över varandra.",
      "Ekonomi: en omföring kan inte ändras eller omföras, Lås period väntar in en pågående bokning, Nordirlands XI-nummer godtas för EU-varor och ogiltiga anrop ger begripliga fel i stället för 500.",
      "Lager och tillverkning: decimalsummor avrundas till fyra decimaler (0,7 + 0,1 når 0,8, och 0,1 + 0,2 av 0,3 godtas), statusbyten görs under lås så att en samtidig Slutför, Makulera eller leverans inte skrivs över, och frisläppet klarar fantomer vars rader är kopplade till fantomens egna operationer.",
      "Försäljning och inköp: en inköpsorder till en utländsk leverantör får dagens kurs (förut 1), kreditfakturorna mot en faktura kan inte överstiga dess belopp, och en inbetalning på en påminnelse betalar avgiften före kapitalet.",
      "Behovsberäkningen: Skapa ordrar vägrar förslag som redan täckts i en annan flik, och cachen nollas efter Leveranstidskontrollens reservation och Skapa saknade halvfabrikat.",
      "Importen: strukturrader visas i filens ordning, en kolumnrubrik som är ett tal förskjuter inte längre kolumnerna, betalningsvillkor som \"1 månad netto\" får ingen kod som läses som dagar, tom Land på en leveransadress blir kundens land, och rader med bara semikolon, UTF-16-filer och för stora Excel-filer ger tydliga fel.",
      "Konfiguratorn: en rad vars valgrupp döpts om eller tagits bort fastnar inte längre, variantpriset följer bara en variant vars val fortfarande stämmer, och ingen kurs hämtas medan mallen är låst.",
      "Artiklar: aktivera en revision som tagits bort lämnar den aktiva kvar, Kopiera från ger operationerna källans filer, strukturens cykelkontroll håller vid samtidiga tillägg, och en streckkod hittas både som UPC-A (12 siffror) och EAN-13.",
      "Frakt: ett osäkert svar på en bokning visas som Bokningen kan ha genomförts och loggas, och två samtidiga prishämtningar kan inte peka försändelsen på fel sändning hos Sendify.",
      "Tid och lön: en öppen närvaro kan inte tas bort (sätt en sluttid först), en starttid i framtiden vägras, en manuell tidrapport kräver en frisläppt, pågående eller klar order, och Radera anställd rensar händelseloggens fritext.",
      "System och rapporter: en avbruten nedladdning av säkerhetskopian lämnar ingen databasprocess kvar, en nummerserie som skulle ge för långa eller upptagna nummer sparas inte, en manuell kurs för en framtida dag gäller den dagen, inköpets leveransprecision mäter lego- och tjänsteordrar, och räntefakturor räknas inte som nettoomsättning.",
      "Webben visar API-fel med svensk text överallt, även i formulären där den engelska texten tidigare syntes.",
    ],
  },
  {
    version: "0.8.7-alpha",
    date: "2026-11-09",
    summary:
      "Beläggning, tillverkningsorderlistan och lagervärderingen går betydligt snabbare i stora register. Dessutom sidan Kopierat, eget antal per rad i Förkalkylera flera, säkerhetslagrets påfyllning som eget förslag och ett svep av förbättringar i behovsberäkningen, inköpsordern, fakturan, huvudboken och artikelimporten.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`.",
      "API: `POST /costing/pre-calculations/batch` tar artikelnummerintervallen som `selection.articleNumberRanges: [{ from, to }]` (högst 20 intervall). De tidigare fälten `articleNumberFrom` och `articleNumberTo` ger 400.",
      "API: förslagens `reason` i behovsberäkningen och i `POST /planning/orders` kan nu vara `safety_stock`. En integration som jämför mot en fast lista måste ta med det nya värdet.",
    ],
    added: [
      "Sidan Artiklar → Kopierat: listan i den ordning artiklarna kopierades, med Lägg till, Ta bort per rad och för de markerade, Töm Kopierat och Förkalkylera Kopierat. Den nås också från Förkalkylera flera, artikelregistret och Ctrl+K.",
      "Förkalkylera flera: Antal i tabellen går att ändra per rad, och det egna antalet följer med när urvalet förkalkyleras igen och när raderna sparas. Filtrera tar flera artikelnummerintervall.",
      "Inköpsorderraden visar Staffelpris från N under à-priset när priset kommer från leverantörens staffel, både i Lägg till rad och i Ändra.",
      "Lägg till rad på fakturan har fältet Enhet när en artikel är vald, förvalt på artikelns försäljningsenhet. Antal och à-pris anges i den enheten.",
      "Artikelimporten och importmallen har kolumnen Prognosstyrd (Ja eller Nej).",
      "API: fakturaraden tar `unitId` som visningsenhet för en fri rad med artikel, `POST /costing/pre-calculations/batch` tar `quantities` och `onlyArticleIds`, och `GET /articles/copied?details=true` ger de kopierade artiklarna i ordning. Allt är tillägg, så befintliga anrop svarar som förut.",
    ],
    changed: [
      "Beläggning svarar på en tiondel av tiden och tillverkningsorderlistan på en tredjedel eller mindre i ett register med 25 000 artiklar. Lagervärderingen är omkring 40 % snabbare. Svaren är desamma som förut.",
      "Behovsberäkningen: en artikel under sitt säkerhetslager får förslaget Säkerhetslager, daterat i dag och aldrig Passerat, i stället för Förslag vecka N märkt Passerat vid varje körning. Antalen är desamma.",
      "Behovsberäkningen: Sortering: Senaste datum sätter ett inköpsförslag som inte längre hinner fram först. När listan räknas om stäms valda förslag av mot det nya resultatet, även på andra sidor, och förslagsraderna under en artikel visar artikelnumret.",
      "Skapa ordrar utan behovsdatum, som integrationer använder, daterar inköpsraderna från behovet utan tillverkningens ledtid.",
      "Huvudboken ordnar raderna inom en dag efter verifikatserie och nummer, även på PDF och CSV.",
      "Fakturalistans sökning hittar en faktura både på namnet som står på fakturan och på kundens nuvarande namn. Fakturera på en order som inte har något kvar att fakturera säger det i dialogen.",
      "Verifikatnumren i tabellerna Betalningar och Påminnelser och på betalningarna visas som text för den som inte har behörighet till Ekonomi, och som länk för den som har det.",
      "Staffeln på en leverantörsrad stoppar vid 50 steg i formuläret.",
      "Aviseringar står längre ner i sidomenyn, efter Rapporter. Lagertransaktionernas Mängd och Saldo skrivs med decimalkomma.",
      "Tider och datum i webben visas alltid i svensk tid, så sidorna inte längre får fel när servern går i en annan tidszon. En flik i Delad vy kan inte längre visa Nav inuti sig själv.",
    ],
  },
  {
    version: "0.8.6-alpha",
    date: "2026-11-09",
    summary:
      "Nav som program: en fast ram med toppremsa och statusrad, Sök eller gå till (Ctrl+K), verktygsraden överst på dokumenten, kortkommandon, flikar och delad vy, täthet och egna kolumner i listorna, notiser med Ångra och Installera Nav. Dessutom ritningsrevisioner med filer, revisionerna en tillverkningsorder byggs efter, och ritningar och filer per operation, som stämpelterminalen visar.",
    breaking: [
      "Migrationerna 0200–0201 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Migrationen 0200 sparar på varje frisläppt eller pågående tillverkningsorder vilka revisioner och ritningsrevisioner den byggs efter, så att de står still när en ny revision aktiveras. Klara, stängda och makulerade ordrar får ingen sådan bild och visar de gällande revisionerna.",
    ],
    added: [
      "Programramen: toppremsan med sökningen, Favorit, Aviseringar-klockan och användarmenyn står kvar när sidan scrollar, och statusraden längst ned visar om Nav har kontakt med servern.",
      "Sök eller gå till (Ctrl+K): hoppa till en sida eller sök fram en kundorder, inköpsorder, tillverkningsorder, artikel, kund eller leverantör med tangentbordet. Paletten minns de senast öppnade.",
      "Verktygsraden överst på kundorder, offert, inköpsorder, förfrågan, tillverkningsorder och kundfaktura: dokumentets knappar i en rad som står kvar när du scrollar och då visar numret och statusen. Knappar som inte får plats samlas under ⋯, och huvudknappen står alltid kvar.",
      "Kortkommandon: när inget fält har fokus visar ? dem, N är sidans + Ny …, ↑/↓ och Enter flyttar och öppnar i listorna och 1–9 byter flik. Ctrl+S sparar formuläret du står i, och högerklick på en tabellrad öppnar radens ⋯-meny. Webbläsarens egna genvägar lämnas orörda.",
      "Flikar och delad vy: på en bred skärm öppnas dokument som flikar under toppremsan. Scroll och osparat finns kvar när du byter flik, och Delad vy visar listan och dokumentet bredvid varandra. En flik kan dras till en ny plats, och ett dokument som skapas från ett annat, som en kreditfaktura eller en tillverkningsorder från en kundorderrad, öppnas i en ny flik. Högst 8 flikar. Dokument i flikar i användarmenyn stänger av dem.",
      "Täthet i användarmenyn (Normal eller Kompakt) för alla tabeller, och Kolumner på listorna: välj kolumner, dra i kanten för bredden och flytta kolumner med greppet i rubriken eller pilarna. Valen sparas per användare och lista.",
      "Notiser nere till höger efter inleverans, utleverans och rapportering på tillverkningsordern (Slutför, Förbruka, Rapportera tid och Slutför order), ofta med Ångra. Tabellerna visar grå platshållarrader medan de hämtas.",
      "Installera Nav i användarmenyn när webbläsaren erbjuder det (Chrome och Edge), med en kort instruktion för Safari. Nav öppnas då i ett eget fönster. Installationen kräver https.",
      "Osparade ändringar: en ändrad rad på kundorder, offert, inköpsorder eller förfrågan och ett oskrivet färdigdatum på tillverkningsordern ger en fråga innan du lämnar sidan eller stänger fliken.",
      "Favoriter som kort på Översikten. Favoriter i användarmenyn väljer om de visas i menyn, på Översikten eller båda.",
      "Fil på ritningsrevisionen: varje ritningsrevision kan ha en egen fil (PDF, JPEG eller PNG), uppladdad eller vald bland artikelns filer. Bara den aktiva revisionens fil följer med tillverkningsorderns utskrift, legomejlet och ordermejlen. En äldre revisions fil öppnas och skrivs ut från fliken Revisioner.",
      "Revisionerna en tillverkningsorder byggs efter sparas vid frisläpp. Kortet Ritningar på tillverkningsordern visar dem med filerna, varnar för Ny revision sedan frisläpp och har Uppdatera till gällande revisioner. Utskriften visar revisionerna under artikeln.",
      "Ritningar och filer per operation: operationsdialogen väljer vilka ritningar och filer en operation arbetar efter. Stämpelterminalen visar dem som knappar under en pågående stämpling, utskriften skriver dem under operationen och legomejlet skickar bara dem. Utan val gäller alla, som förut.",
      "Panelen Ritningar och filer i Beredningen, med nya ritningar, revisioner och filer på samma ställe, och komponentens gällande ritning på strukturraden.",
      "API: svaren från Förbruka och Slutför order har `reportId`, rutten har `drawings` och `files` per operation och tar `drawingIds` och `fileIds`, `GET /articles/:id/bom` har `componentDrawings` och `POST /articles/:id/files` tar `drawingRevisionId`. Allt är tillägg, så befintliga anrop svarar som förut.",
    ],
    changed: [
      "Dokument öppnas i flikar på en bred skärm som förval. Den som vill ha vanliga sidor väljer Av under Dokument i flikar i användarmenyn.",
      "Fliken Revisioner har två kort, Artikelrevisioner och Ritningar, med dialoger och ⋯-menyer i stället för formulär under varje tabell. Fliken Filer visar vilken ritningsrevision en fil hör till.",
      "Kopiera från befintlig artikel tar med de gällande filerna, inte äldre revisioners. Operationernas valda ritningar och filer följer med via ritningsnumret och filnamnet.",
      "Lagersaldon och inventeringslistan har nu också Kolumner.",
    ],
  },
  {
    version: "0.8.5-alpha",
    date: "2026-11-08",
    summary:
      "Översikten per användare med sju nya kort att välja, marginaler för sena och för tidiga leveranser i leveransprecisionen, listan Kopierat och Förkalkylera flera för artiklar, sparade underlag när en löneperiod låses upp och raden Skapad i tillverkningsorderns historik.",
    breaking: [
      "Migrationen 0199 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
    ],
    added: [
      "Anpassa Översikten: varje användare väljer själv vilka kort startsidan visar och i vilken ordning. Valet gäller bara den användaren, och Återställ standard ger tillbaka de fyra ursprungliga korten.",
      "Sju nya kort att välja på Översikten: Leveranser denna vecka, Inleveranser denna vecka, Beläggning denna vecka, Förfallna kundfakturor, Leverantörsfakturor att betala, Offerter att följa upp och Öppna avvikelser. Ett kort erbjuds bara den som får öppna kortets lista. Inget nytt kort visas förrän användaren väljer det.",
      "Marginaler i leveransprecisionen under System → Inställningar → Leveransprecision, för kundordrar och inköpsordrar var för sig: Sen efter (dagar) och För tidig före (dagar). Med en marginal för tidiga leveranser får rapporten kolumnen För tidiga, och en för tidig leverans sänker precisionen som en sen. Utan inställning räknas allt som förut.",
      "Kopierat: en egen lista med artiklar per användare. Kopiera i artikelregistret, Kopiera alla träffar, Kopiera artiklar i behovsberäkningen och Kopiera komponenterna i beredningen lägger till artiklar, och registret kan filtreras på Kopierat.",
      "Förkalkylera flera under Artiklar: förkalkylera Kopierat eller ett filtrerat urval i ett svep, med förra tillverkningskostnaden och ändringen per artikel. Spara markerade kan samtidigt sätta standardpris eller försäljningspris. Ett pris som skulle bli 0 sätts aldrig från svepet.",
      "Tidigare låsta underlag på Personal & lön → Löneunderlag: när en löneperiod låses upp sparas det frysta underlaget, med när och av vem det låstes, och kan laddas ner som CSV i samma format som periodens egen. Upplåsningar före uppdateringen sparade inget underlag.",
      "Raden Skapad i tillverkningsorderns historik, med artikelnummer, antal, planerat färdigdatum och kundorder, oavsett hur ordern skapades. Ordrar från före uppdateringen har bara raden Frisläppt.",
      "API: `GET /alerts` tar `kinds` för att bara räkna vissa aviseringar, och kund- och inköpsorderlistorna tar `deliveryTo` och `sort=delivery`. Parametrarna är valfria, så befintliga anrop svarar som förut.",
    ],
    changed: [
      "Lön & PAXml heter nu Lön, PAXml & schema. Inställningarna ATF-intjäning och Tillåt ATF-uttag via schemat har flyttat dit från System → Inställningar och sparas med sidans Spara. Värdena följer med.",
      "Översikten hämtar bara det de valda korten behöver. Behovsberäkningen körs bara när Materialflöde eller Att bevaka visas. Faktura- och offertkorten räknar bara sina egna aviseringar.",
      "Händelseloggens rad för en upplåst löneperiod visar bara att underlaget är sparat, inte själva underlaget.",
      "För utvecklare: API-testerna typkontrolleras i CI med `npm run typecheck:test` i `apps/api`.",
    ],
  },
  {
    version: "0.8.4-alpha",
    date: "2026-11-08",
    summary:
      "Kopplingen mellan en tillverkningsorder och tillverkningsordrarna för dess halvfabrikat, med Flytta halvfabrikaten och Skapa saknade halvfabrikat, prognos per artikel i behovsberäkningen och ABC-klassning på förbrukningsvärde.",
    breaking: [
      "Migrationen 0198 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Behovsberäkningens CSV har den nya kolumnen Varav prognos direkt efter Behov, och Behov tar med prognosen. Den som läser filen efter kolumnernas plats måste ta med den nya kolumnen.",
      "API: förslagens `reason` i behovsberäkningen och i `POST /planning/orders` kan nu vara `forecast`. En integration som jämför mot en fast lista måste ta med det nya värdet. Inga siffror ändras förrän en artikel markeras Prognosstyrd.",
    ],
    added: [
      "Täcks av och Går till på tillverkningsordern: kolumnen Täcks av visar för varje materialrad vad som täcker den, lager eller en inköps- eller tillverkningsorder med datum, och vad som saknas eller kommer för sent. Sektionen Går till visar vilka kundorder och tillverkningsordrar ordern själv täcker. Kopplingen räknas fram varje gång, och ingenting reserveras.",
      "Märket Halvfabrikat sent på TO-kortet, i Tillverkning → Ordrar och i Beläggningen, när en tillverkningsorder för ett halvfabrikat blir klar efter att ordern behöver det. Listan kan filtreras på Halvfabrikat sent.",
      "Flytta halvfabrikaten… på TO-kortet föreslår nya färdigdatum för halvfabrikatens tillverkningsordrar, nivå för nivå, och flyttar aldrig en order så att den blir sen för ett annat behov. Bara färdigdatumen ändras. Kör Planera i Beläggningen för att lägga om veckorna.",
      "Skapa saknade halvfabrikat… på TO-kortet skapar tillverkningsordrar för de tillverkade material som ingenting täcker, hela strukturen i ett svep och med antalet nettat som i behovsberäkningen. Köpta artiklar som saknas listas och föreslås i behovsberäkningen.",
      "Prognos per artikel: kryssrutan Prognosstyrd under Planering på artikelns flik Lager och kortet Prognos med snittet av förbrukningen de senaste hela månaderna, ett eget antal per månad och historiken. Kända order förbrukar prognosen, så ingenting räknas två gånger. Prognosbehovet fördelas per vecka i behovsberäkningen och syns i artikelöversikten, men flyttar aldrig ett färdigdatum och räknas inte av Leveranstidskontrollen.",
      "ABC-analys under Lager: artiklarna delas in i klasserna A, B och C efter förbrukningsvärdet, med beställningspunkt, säkerhetslager och CSV. Klassen syns också på artikelkortet och i artikelregistret, med kolumnen och filtret ABC. Värdena visas bara för den som får se priser.",
      "Fem nya inställningar under System → Inställningar: prognosens historik och horisont och ABC-analysens period och gränser.",
    ],
    changed: [
      "Fältet Ställpris på inköpsorderraden radbryts i en smal kolumn i stället för att klippas.",
    ],
  },
  {
    version: "0.8.3-alpha",
    date: "2026-11-07",
    summary:
      "Alternativa resurser per operation, som beläggningen och Leveranstidskontrollen föreslår när den ordinarie är full, påslag per varugrupp, kund eller order som ger ett Kalkylpris i priskedjan, Lön & PAXml på en egen sida, och en rättelse så att en ny installation går igenom igen.",
    breaking: [
      "Migrationerna 0191–0197 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Ny installation: 0.8.2-alpha gick inte att installera på en tom databas. Migreringen stannade på 0187 med felet `New enum values must be committed before they can be used`. Har ni fått det felet, uppdatera till 0.8.3-alpha och starta om. Den misslyckade körningen rullades tillbaka helt, så databasen installeras nu från början. Varje migration körs nu i en egen transaktion. En installation som har uppgraderats version för version berördes inte.",
      "Priskedjan har ett nytt steg, Kalkylpris, efter prislistan. Det används bara när kunden eller ordern har ett eget påslag, så inga priser ändras förrän ni sätter ett. API: `source` i `GET /price-quote` kan nu vara `calculated`, och orderraderna har fältet `priceOrigin` (`manual`, `chain` eller `calculated`). En integration som jämför `source` mot en fast lista måste ta med det nya värdet.",
      "Orderrader som fanns före uppdateringen räknas som handskrivna, eftersom det inte går att veta i efterhand varifrån priset kom. De räknas därför inte om när ordern får ett påslag. Ta bort raden och lägg till den igen om den ska följa påslagen.",
      "Lagervärderingen per datum tar standardpriset per svensk dag. Ett standardpris som ändrades mellan midnatt och klockan ett eller två på natten räknades förut till föregående dag. Värdet per ett sådant datum kan därför ändras, och bokslutets steg Lagerförändring kan bli Inaktuell.",
    ],
    added: [
      "Alternativa resurser per operation i beredningen, högst fem, med egna ställ- och stycktider (tomt betyder samma som den ordinarie). De följer med till tillverkningsordern vid frisläpp. Ändra på TO-kortet listar operationens resurser först, fyller i tiderna och märker operationen Vald för hand.",
      "Förslag på alternativ resurs: när den ordinarie resursen är full och ett alternativ skulle bli klart en tidigare vecka visar Beläggningen, Planera-resultatet och TO-kortet förslaget med knappen Byt till. Planera byter aldrig resurs av sig självt.",
      "Leveranstidskontrollen prövar de alternativa resurserna och visar både datumet med ordinarie och det tidigare datumet med alternativ. Skapas ordrarna på datumet med alternativ läggs operationerna på de valda resurserna, märkta Vald för hand.",
      "Påslag per varugrupp: ett eget generellt påslag och materialpåslag på varugruppen, som förkalkylen använder i stället för företagets. Bara prispåslagen kan sättas per nivå, så tillverkningskostnad, självkostnad, standardpris och lagervärde är desamma. System → Kalkyler visar var varje påslag sätts.",
      "Pröva påslag på artikelns flik Kalkyl: förkalkylera med andra påslag utan att ändra inställningarna, och spara resultatet som en prövad kalkyl.",
      "Påslag per kund på kundkortets flik Villkor & frakt ger Kalkylpris: när kunden saknar kundpris och prislistepris räknas priset på artikelns senaste sparade förkalkyl med kundens påslag, utan kundrabatt. Formulären visar förkalkylens datum och vilken nivå varje påslag kommer från.",
      "Påslag på offert och kundorder i Ändra orderhuvud, före kundens. När påslaget ändras visar Nav vilka rader som räknas om, med à-pris före och efter, och sparar med Räkna om och spara. Handskrivna priser och levererade eller fakturerade rader ändras aldrig.",
    ],
    changed: [
      "Lön & PAXml har en egen sida under Personal & lön, för administratörer. Inställningarna låg förut under System → Inställningar.",
      "Tidrapporter och stämplingar sparar sin resurs. Efterkalkylen och produkter i arbete räknar varje rapports timmar med den resursens timkostnad, så ett senare resursbyte räknar inte om kostnaden bakåt. Tid som rapporterades före uppdateringen räknas som förut på operationens nuvarande resurs.",
      "Produktionsplaneringen räknar ställtiden som gjord när operationen har rapporterad tid på sin nuvarande resurs, även innan något antal är rapporterat.",
      "Svensk dag oberoende av serverns tidszon: lönen, ATF, makuleringarnas datum, SIE, händelseloggens datumfilter, filtret på förfallna kund- och leverantörsfakturor och PDF:ernas datum räknas i svensk tid även när API:et körs i UTC. Filtret på förfallna fakturor jämförde förut med databasens dag i UTC. Gå hem nu i stämpelterminalen räknade fel dag natten efter omställningen till sommar- eller vintertid.",
      "Docker-bygget tar inte längre med en lokal `apps/web/.next`. Den som bygger ur en arbetskopia där `next dev` har körts får en mycket mindre webbimage och ett snabbare bygge.",
    ],
  },
  {
    version: "0.8.2-alpha",
    date: "2026-11-06",
    summary:
      "Spärrade lagerplatser för karantän, ett lagerplatsregister med saldo per plats, huvudplats och alternativa lagerplatser per artikel, och avvikelseanalys i efterkalkylen: pris, mängd, ställtid och stycktid, med Ställ och Produktion i stämpelterminalen och timkostnad per arbetsdag.",
    breaking: [
      "Migrationerna 0185–0190 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Lagerplats: fältet Lagerplats har flyttat från artikelkortets flik Allmänt till kortet Lagerplatser på fliken Lager och heter nu Huvudplats. API:t `defaultLocationId` på `/articles` fungerar som förut. En artikel med huvudplatsen `*** (standard)` räknas som utan huvudplats, så inleveranser utan vald plats går till första alternativa plats när en sådan finns.",
      "Uttag med Automatiskt tar nu i ordningen huvudplats, alternativa platser i ordning, övriga platser med saldo och sist `***`. Plocklistan visar samma ordning.",
      "Tillverkningsorder: när sista operationen rapporteras med en vald Lagerplats för materialuttag läggs de färdiga varorna på den platsen, och okopplat material tas därifrån, som vid Slutför order. Förut hamnade varorna alltid på artikelns plats.",
      "Kalkylutfall: Efterkalkyl TVK/st delas nu med inlevererat antal när ordern är klar, inte med orderantalet. Siffrorna ändras därför för kortstängda ordrar. En konfigurerad tillverkningsorder jämförs mot sin egen konfiguration i stället för att räknas som ej jämförbar.",
      "Efterkalkylen: en legooperation utan inleverans på inköpsordern tar ställ- och transportpris bara när operationen har arbetats. Lönen räknas med resursens timkostnad den arbetsdagen. Historiken börjar vid uppdateringen, så tid före den behåller dagens timkostnad. Redan sparade efterkalkyler ändras inte.",
    ],
    added: [
      "Spärrade lagerplatser (Lager → Lagerplatser, Spärra…): saldot på en spärrad plats räknas inte i behovsberäkningen, artikelöversikten, Materialbrist eller Leveranstidskontrollen och tas aldrig med Automatiskt, men värderas som vanligt i lagervärderingen och bokslutet. Utleverans, Leverera och Förbruka från en spärrad plats vägras. Inleverans, justering, flytt och inventering fungerar som vanligt, så gods kan läggas i karantän. Artikelkortet och artikelöversikten visar \"varav spärrat\", och Saldon har ett filter för spärrade platser.",
      "Lagerplatsregistret har sök på plats, lager och etikettkod, filter för lager, status och spärr, sidor, CSV och kolumnerna Artiklar och Saldo summerat per enhet. Visa saldon öppnar Saldon för platsen.",
      "Huvudplats och alternativa lagerplatser per artikel på fliken Lager, i ordning med ↑/↓. Inleveranser utan vald plats går till huvudplatsen, eller till första användbara alternativa plats när huvudplatsen är spärrad eller inaktiv.",
      "Avvikelseanalys i efterkalkylen: avvikelsen mot orderns egen kalkyl delas i pris, mängd (varav kassation), ställtid, stycktid, timpris och påslag, och delarna summerar exakt. Kalkylerat är tillverkningsorderns egna rader prissatta som förkalkylen gjorde när ordern skapades, räknat på inlevererat antal. Analysen visas på TO-kortet efter Efterkalkylera och i Kalkylspecifikation, och sparas med efterkalkylen.",
      "Kalkylutfall har vyerna Mot förkalkyl och Avvikelseanalys, grupperad per order, artikel eller resurs, med summarutor och CSV.",
      "Ställ och Produktion: med inställningen Dela tid i ställ och produktion (System → Inställningar, av som förval) får stämpelterminalen Starta ställ och Starta produktion och knappen Ställ klart, och Tidrapporter och Rapportera tid får fältet Typ. Analysen visar då verklig ställtid och stycktid för sig. Löneunderlaget och PAXml påverkas inte.",
      "Timkostnad per datum: resursens timkostnad får historik, och efterkalkylen och produkter i arbete räknar lönen med den timkostnad som gällde arbetsdagen.",
    ],
    changed: [
      "Prishistoriken för försäljningspris, leverantörspris och standardkostnad kunde i sällsynta fall få fel senaste värde när två ändringar gjordes samtidigt. Det är rättat.",
      "Arbetsledaren kan stämpla ut en gammal pausad stämpling under Pågående arbete även när pausens dag ligger i en låst löneperiod; tiden hamnar då på dagens datum.",
    ],
  },
  {
    version: "0.8.1-alpha",
    date: "2026-11-06",
    summary:
      "Produkter i arbete per datum med ett eget steg i bokslutet, e-faktura till utländska kunder och i fakturans valuta, leverantörernas e-fakturor via Peppol direkt i Fakturainkorgen, avsändning till legoleverantör och legoinköp direkt från tillverkningsordern.",
    breaking: [
      "Migrationerna 0182–0184 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "E-faktura: inställningen Skicka e-faktura automatiskt vid Utfärda under System → E-faktura är ny och förvald på. En faktura eller kreditfaktura till en kund med Fakturaleverans E-faktura (Peppol) skickas därför i samma ögonblick som den utfärdas, även från samlingsfaktureringens Utfärda direkt. Stäng av inställningen om ni vill fortsätta skicka med Skicka e-faktura på fakturakortet.",
      "Bokslutet: det nya steget Produkter i arbete måste bokföras innan året kan stängas och resultatet föras över, när de pågående tillverkningsordrarna har ett värde per bokslutsdagen eller kontot Produkter i arbete har ett saldo. Har ni redan bokfört produkter i arbete med ett eget verifikat bokför steget bara skillnaden mot kontots saldo. Migrationen lägger in kontona 1440 Produkter i arbete och 4940 Förändring av produkter i arbete i kontoplanen när de saknas.",
      "Behovsberäkningen lägger legobehovet på dagen då operationen ska börja hos leverantören, räknad bakåt från tillverkningsorderns färdigdatum, i stället för på orderns startdatum. Legoförslagen kan därför hamna i en senare vecka än förut.",
    ],
    added: [
      "Rapporten Produkter i arbete (Rapporter, administratörer): värdet av varje tillverkningsorder som var öppen per ett valfritt datum, upparbetat minus det som levererats in till lagret, med Tillverkningskostnad eller Direkta kostnader som underlag. Visa kostnadsslag delar upp på material, lön, lego och påslag, och rapporten finns som PDF.",
      "Bokslutets steg Produkter i arbete bokför skillnaden mot kontot Produkter i arbete (förval 1440) mot Förändring av produkter i arbete (förval 4940) och blir Inaktuell om värdet ändras efter bokningen, som Lagerförändring. Kontona ställs in under Konteringsregler.",
      "E-faktura till företagskunder i andra länder, i fakturans egen valuta. Momskoden avgör momskategorin i Peppol (unionsintern leverans, omvänd betalningsskyldighet, export), och Peppol-id härleds ur organisationsnumret för kunder i Sverige, Norge, Danmark och Belgien.",
      "Statusbesked direkt: Nav kan registrera en webhook hos B2Brouter, så att e-fakturans leveransstatus uppdateras utan att vänta på den schemalagda hämtningen. Det kräver att Nav nås utifrån med https.",
      "Mottagning av e-faktura: Ta emot e-faktura under System → E-faktura gör företaget till mottagare i Peppol. Leverantörernas e-fakturor hämtas till Inköp → Fakturainkorg med källan E-faktura, redan tolkade och matchade mot leverantör och inköpsorder, och originalet (XML) sparas oförändrat som räkenskapsinformation.",
      "Avsändning till legoleverantör (Inköp → Avsändning lego): rapportera antal och kolli per legorad och skriv ut pallkort till leverantören. Avsändningen påverkar inte lagret och kan ångras, och Skickat syns på inköpsordern och tillverkningsordern.",
      "Inköpsordern får en egen leveransadress, som kan hämtas från en kundorder eller en kund, och Företagsinformation får en godsadress.",
      "Tillverkningsorderns operationsrader har Ändra och en ⋯-meny. På en väntande legooperation skapas inköpsorder och förfrågan direkt, och legoinköpen står under operationen. Lego-inköpsorderns leveransdatum räknas bakåt från tillverkningsorderns färdigdatum, med en varning när det inte hinner.",
      "Inköpsordern visar moms ur leverantörens momskod på kortet och i PDF:en: Summa exkl. moms, Moms och Summa inkl. moms.",
    ],
    changed: [
      "Inköpsorderns PDF skriver alltid Leveransadress: orderns egen adress, annars företagets godsadress och sist företagets adress.",
      "Lagervärderingens förvalda datum är dagens datum i svensk tid.",
    ],
  },
  {
    version: "0.8.0-alpha",
    date: "2026-11-04",
    summary:
      "Inventering som bokförs per dagen då underlaget skapades, FIFO som fjärde metod i lagervärderingen, fasta lagerplatser med uttag där saldot finns, import av alla kund- och leverantörsfiler på en gång, och betalfiler som är provade i Swedbanks och Nordeas testtjänster.",
    breaking: [
      "Migrationerna 0178–0181 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Nordea: betalfilerna följer nu Nordea Corporate Access. CCM-avtals-ID är obligatoriskt under System → Bank (8–18 siffror, eller NB och siffror i Nordea Business), och utan det går ingen betalfil att skapa. Signer-ID får börja med NB. Utlandsbetalningar kräver företagets ort under System → Företagsinformation, som Nordea kräver från den 14 november 2026.",
      "Periodisk sammanställning: kontaktpersonens namn ska vara 5–35 tecken, eftersom Skatteverket avvisar kortare namn. Är ett kortare namn sparat skapas ingen fil förrän det är ändrat.",
      "Lagerplatser som finns sedan tidigare blir fasta och inaktiveras inte längre när de blir tomma. Utleverans och materialuttag utan vald plats tas nu där saldot finns, med artikelns egen plats först, i stället för att alltid dras från artikelns lagerplats, även om den då gick minus.",
      "Lagervärderingen räknar dagar i svensk tid. Förut användes UTC, så en lagerrörelse mellan midnatt och klockan ett eller två på natten hamnade på föregående dag. Värdet per ett sådant datum kan därför ändras, och bokslutets steg Lagerförändring kan bli Inaktuell.",
      "API: `POST /stock-counts/:id/post` bokför som förval per underlagets datum när det är tillåtet, och tar `bookOn` (`count_date` eller `today`). Lagerloggens CSV-export har kolumnen Registrerad efter Datum, och Datum är värderingsdatumet. Lagerloggens rader bär `valuedAt`.",
    ],
    added: [
      "Inventering per underlagets datum: Registrera kan bokföra differenserna per tidpunkten då underlaget skapades, så att en inventering som börjar på bokslutsdagen kommer med i bokslutet. Det går när artiklarna inte har rört sig på lagerplatsen efter att underlaget skapades och dagen inte ligger i en låst period eller ett stängt räkenskapsår. Lagerloggen visar både datum och registreringsdag.",
      "FIFO som värderingsmetod i lagervärderingen och i bokslutets Lagerförändring.",
      "Fasta och tillfälliga lagerplatser. Utleverans och materialuttag tas där saldot finns, Utleverans har Lagerplats per rad, och plocklistan listar artikelns egen plats först. Ångra lägger tillbaka varje del där den togs.",
      "Importera kunder och leverantörer: fliken Alla filer känner igen exportfilerna, kör dem i rätt ordning och förhandsgranskar alla filer i en provkörning innan något sparas. Personnummer fyller ett tomt organisationsnummer.",
      "Artikelimporten läser Ledtid ur planeringsfilen, och strukturimporten läser kalkylmarkeringen. En strukturrad markerad Kalkyl räknas i förkalkylen men tas inte ut på tillverkningsordern.",
      "Bokslutets steg Lagerförändring blir Inaktuell även när lagervärdet per bokslutsdagen ändras efter bokningen, och kortet visar det nya värdet.",
    ],
    changed: [
      "Betalfilerna är godkända i Swedbanks Validex och i Nordeas testverktyg för Corporate Access, där både inrikes- och utlandsfilen provades. Momsdeklarationsfilen är provad i Skatteverkets e-tjänst och den periodiska sammanställningen i Skatteverkets filtest.",
      "Kundorder- och inköpsorderkortet har en kompaktare radtabell med Ändra och en ⋯-meny, och Skapa TO ligger i kolumnen I tillverkning. Tillverkningsorderns Operationer och Rapportera tar mindre plats, och tabellerna ryms utan sidledsscroll.",
    ],
  },
  {
    version: "0.7.2-alpha",
    date: "2026-11-02",
    summary:
      "Tidsfasade förslag i behovsberäkningen med ledtid för tillverkning, dokument på engelska för kunder och leverantörer, samma artikel flera gånger på en order och i en struktur, och import av stafflade kundpriser.",
    breaking: [
      "Migrationerna 0174–0177 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Behovsberäkningen ger nu ett förslag per behovsvecka i stället för ett per artikel, och materialbehovet för en tillverkningsorder räknas på orderns startdatum (färdigdatum minus ledtid) i stället för på färdigdatumet. Förslagen för köpta komponenter kan därför komma tidigare än förut. Ange Ledtid (dagar) på tillverkade artiklar, eller Standardledtid och Kötid mellan operationer under System → Inställningar, om ruttens tider inte ger en rimlig ledtid.",
      "Samma artikel får nu ligga på flera rader på en kundorder, offert, inköpsorder och förfrågan, och flera gånger i en struktur. API:t svarar inte längre 409 `duplicate-purchase-order-row`, `duplicate-inquiry-row`, `row-variant-exists` eller `duplicate-bom-component` — raden läggs till. `POST /quotes` med två likadana konfigurationer ger två rader på samma variant. En integration som letar upp \"raden\" för en artikel på en order behöver ta hänsyn till att det kan finnas flera.",
      "API: `GET /planning/requirements` bär `proposals[]` per artikel (`proposalQuantity` är summan, som förut) och tar `sort` och `latest`; CSV-exporten har en rad per förslag. `POST /planning/orders` tar `needDate` och `reason` per förslag, och Skapa ordrar lägger alla förslag till en leverantör på en inköpsorder med eget datum per rad.",
    ],
    added: [
      "Tidsfasade förslag: behovsberäkningen visar ett förslag per behovsvecka med behovsdatum, senaste dag att beställa eller starta och markeringen Passerat, med sorteringen Senaste datum och filtret Senast (passerat, denna vecka, nästa vecka, fyra veckor). Skapa ordrar sätter färdigdatum och önskat leveransdatum ur förslagets behovsdatum och varnar när det inte hinner.",
      "Ledtid (dagar) på tillverkade artiklar, och systeminställningarna Standardledtid och Kötid mellan operationer. Artikelöversikten och färdigdatumsförslaget räknar med dem.",
      "Dokument på engelska: Språk på kunden och leverantören. Offert, orderbekräftelse, följesedel, pallkort, faktura, påminnelse, förfrågan, inköpsorder och reklamationsbesked skrivs på motpartens språk, med Benämning (engelska) och Extra benämning (engelska) på artikeln och engelska namn på villkor, enheter och momskoder. Fakturan behåller språket den utfärdades på, och mejlens förval följer dokumentets språk.",
      "Samma artikel på flera rader på en kundorder, offert, inköpsorder och förfrågan — till exempel en delad leverans med olika datum, eller två legooperationer på samma artikel. Formulären visar en notis när artikeln redan finns, och skanningen i Inleverans och Utleverans räknar raden med tidigast leveransdatum först.",
      "Samma material flera gånger i en struktur, med en varning på artikelkortet och i strukturimporten.",
      "Import av stafflade kundpriser: kolumnerna Gränsvärde antal och Pris (staffling) i kundprisimporten blir ett pris per steg.",
      "Importerna av kunder, leverantörer och artiklar läser kolumnerna Språk, Benämning engelska och Extra benämning engelska.",
    ],
    changed: [
      "Rättat: Inleveransloggen på artikelkortet kunde visa en inleverans två gånger och med fel à-pris när samma artikel låg på flera rader på en inköpsorder.",
      "Fakturainkorgens matchning mot inköpsordern väljer den rad vars öppna antal stämmer när artikeln finns på flera rader, och leverantörsfakturans Koppla till inköpsorderrad visar antal och leveransdatum.",
      "Momsdeklarationsfilens elementordning är kontrollerad mot Skatteverkets DTD.",
      "Layout: avskrivningsplanen och attesteringen ryms utan sidledsscroll, och artikelkortets rubrik, periodiseringarna och sidhuvudet fungerar på mobil.",
    ],
  },
  {
    version: "0.7.1-alpha",
    date: "2026-10-31",
    summary:
      "Rapportering på en klar tillverkningsorder fram till Stäng order, ett samlat kort Rapportera på tillverkningsordern och statusfiltret Sen i orderlistorna — och en lång rad rättningar efter genomgången av kända fel: beställningsvaror som inte går att tillverka stoppas redan vid försäljningen, ett stängt räkenskapsår säger det, och bankfiler, bokslut, anläggningsregister, konfigurator och stämpelterminal har fått sina småfel rättade.",
    breaking: [
      "Inga migrationer och ingen ändring i `.env`. Uppdatera som vanligt.",
      "En kundorder- eller offertrad på en beställningsvara vars struktur inte går att härleda för valen (ett alternativ utan artikel, en formel som inte går att räkna, ett operationsnummer som krockar) vägras nu när raden läggs in, när antalet ändras och vid Ändra konfiguration — förut sparades den och felet syntes först när tillverkningsordern skapades. Redan sparade rader ändras inte. API: 409 `configuration-not-derivable` på `POST /quotes`, orderradernas `POST`/`PATCH` och `PUT …/configuration`; `details` med härledningens fel bara för inloggade användare, aldrig för en API-klient.",
      "Bokföring i ett stängt räkenskapsår svarar 409 `fiscal-year-closed` (\"Räkenskapsåret är stängt — öppna det igen under Bokslut\") — förut `accounting-period-locked` för ett manuellt verifikat och `bookkeeping-record-locked` från databasspärren.",
      "Ett fel i förkalkylen för en beställningsvara (till exempel en valutakurs som inte går att hämta) stoppar inte längre raden eller tillverkningsordern: raden sparas utan förkalkyl och kundorderkortet säger \"Förkalkyl saknas för konfigurationen\".",
      "Ett tillgångs- eller ack-konto får inte ha en annan roll i någon annan anläggningsgrupp (409 `fixed-asset-category-account-role-conflict`); befintliga grupper prövas först när ett konto ändras. En anläggning med ingående avskrivning kan inte byta grupp.",
      "Villkorstexten om dröjsmålsränta skrivs bara på fakturor i SEK, som räntefaktureringen, och förseningsersättningen bedömer privatperson utifrån fakturan, inte kundkortet.",
      "API: Makulera på en kundorder svarar 409 när ordern hunnit gå till Under tillverkning; en tillverkningsorder mot en kundorderrad vägras (409) om ordern makulerats under tiden, och med 409 `configurator-mode-changed` om mallens läge ändrats.",
    ],
    added: [
      "Rapportering på en klar tillverkningsorder: fram till Stäng order tar ordern emot Slutför operation, Förbruka och Rapportera tid för operationer som inte hann rapporteras — antal, kassation och material bokförs, men inga fler färdiga varor läggs in och statusen ändras inte.",
      "Tillverkningsorderns kort Rapportera: en rad per operation (Antal klart, Kasserat, Faktisk tid, Slutför) med dess material under, material utan operation, Rapportera tid och Slutför order, med en gemensam lagerplats för uttaget.",
      "Statusfiltret Sen i kund-, inköps- och tillverkningsorderlistorna, med samma regel som aviseringarna (även i CSV-exporten). Aviseringarnas Visa alla går dit.",
      "API: `status=late` på orderlistorna.",
    ],
    changed: [
      "Rättat: förfallodagen räknas i hela kalenderdagar och kunde förut bli en dag fel över ett sommartidsskifte.",
      "Rättat: ett förifyllt pris som var på väg när du började skriva kunde skriva över det du skrev, på kund- och inköpsorderrader och i Ny offert.",
      "Rättat: att bokföra en post i en bankfil nollställde de andra posternas osparade fördelning; fel per rad ligger kvar tills posten ändrar läge, och okända fel visas med en allmän text i stället för ett tekniskt meddelande.",
      "Rättat: kontrollerna i bokslutet fäller inte längre hela sidan när en av dem misslyckas, och ett osparat utkast av periodiseringarna döljer inte rader som någon annan bokfört.",
      "Rättat: verifikatredigeraren visar Kostnadsställe och Projekt så fort en rad står på ett konto som kräver kostnadsställe, och användningen av ett kostnadsställe eller projekt räknar offerter för sig.",
      "Rättat: färdigdatumsförslaget för en helt levererad konfigurerad rad, en inaktiv mall som fortfarande gav förslag i behovsberäkningen, och flera fel i mallredigeringen och dialogen Konfigurera (Ändra konfiguration behåller valen vid fel, förval för tal prövas mot steget).",
      "Stämpelterminalen: Starta valda startar bara rader som syns efter Sök och Bara redo, och Gå hem nu erbjuds bara för en närvaro som började i går.",
      "Rättningar av races, felmeddelanden och layout i bland annat anläggningsregistret, årsbokslutet, reskontran, betalfilerna, frakten och Personal & lön.",
    ],
  },
  {
    version: "0.7.0-alpha",
    date: "2026-10-30",
    summary:
      "Skanning med handskanner eller mobilens kamera i inleverans, plock och inventering, med streckkod (EAN) på artikeln och etiketter för artiklar och lagerplatser. Prishistorik och en efterkalkyl prissatt vid uttaget, leverantörspriser i valuta omräknade i kalkylen, tillåten överleverans till kund, import av lagersaldon och radering eller anonymisering av anställda — och rättningar av fel som kunde ge fel belopp eller dubbla timmar i löneunderlaget.",
    breaking: [
      "Migrationerna 0167–0173 körs automatiskt när API:et startar. Ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Kalkylen räknar om leverantörspriser i utländsk valuta till kronor med dagens kurs — förut lästes 10 EUR som 10 kr. En förkalkyl med materialkällan Aktiv leverantörs pris och en leverantör i annan valuta blir därför högre när den räknas om. Saknas kurs används standardpriset och kalkylen varnar.",
      "Efterkalkylen har en egen materialkälla under System → Kalkyler och prissätter, med Standardpris eller Aktiv leverantörs pris, varje komponent som den var vid sitt senaste uttag på ordern. En efterkalkyl som görs om kan alltså få andra materialbelopp än förut. Förkalkylens källa Verklig kostnad heter nu Standardpris — den räknade redan så.",
      "Inköpsorderns PDF har nu ordernumret som streckkod uppe till höger, även den PDF som skickas till leverantören. Stäng av den under System → Inställningar → Streckkod på inköpsorder om ni inte vill det.",
      "En anställd kan bara ha en öppen närvaro, och bara en öppen stämpling per operation (migration 0173). Har installationen redan dubbletter — som felet kunde ge — stängs den senare vid sin egen start: passet ligger kvar i historiken men räknar inga timmar. Kontrollera löneunderlaget om ni misstänker dubbla timmar i en öppen period.",
      "API: `timeUnit` på operationer kan vara `seconds_per_unit`. `PATCH /sales-orders/:id/rows/:rowId` med ändrat antal på en beställningsvara vars mall har fått ett förval sedan raden konfigurerades svarar 409 `row-configuration-outdated` — använd `PUT …/configuration`. `POST /planning/orders` skapar aldrig mer tillverkningsorder för en konfigurerad rad än raden saknar.",
    ],
    added: [
      "Skanning: Lager → Skanna visar vad en kod är — en artikel med saldo per lagerplats, en lagerplats med innehåll eller en order. Koderna är artikelnummer, ordernummer, Streckkod (EAN) på artikeln och lagerplatsens etikettkod (LP0042). En handskanner som skriver som ett tangentbord fungerar, och knappen Kamera läser streckkoder och QR-koder med mobilen.",
      "Inleverans med skanning: skanna inköpsordern, lagerplatsen och varje artikel — en skanning räknar en enhet, och bara det räknade tas emot. En artikel som skannas innan ordern är vald hittar de ordrar som väntar på den.",
      "Plock och utleverans med skanning: skanna kundordern (plocklistan har numret som streckkod) och artiklarna. Kolumnen Kvar att plocka visar det som återstår, och ett överplock räknas aldrig.",
      "Inventering med skanning: lagerplatsens etikett öppnar platsens inventering, eller Ny inventering med platsen förvald, och artikeln tar fram raden att skriva räknat antal på. Räknelistan har platsens kod som streckkod.",
      "Etiketter för artiklar och lagerplatser på A4-ark (70 × 37 mm, valbar startetikett) eller för etikettskrivare (100 × 50 mm), med Code 128 eller QR-kod.",
      "Tillåten överleverans till kund: en procentsats under System → Inställningar och fältet Överleverans på kundkortet (Systemets förval, Tillåt med egen procentsats, Tillåt inte). En överlevererad rad faktureras med det levererade antalet.",
      "Prishistorik för försäljningspriset och leverantörskatalogen (pris, valuta, staffel och huvudleverantör), som Historik på artikelkortets Allmänt och Katalogprishistorik på Inköp.",
      "Import av lagersaldon: Antal är saldot på platsen efter importen, och skillnaden bokas som en lagerjustering med à-pris. Saknade lager och lagerplatser skapas.",
      "Radera eller anonymisera en anställd (GDPR) från personalkortet. En anställd utan historik raderas; en med historik anonymiseras, och anställningsnumret behålls för avstämning mot lönesystemet.",
      "Operationens tidsenhet kan vara sek/st, och arbetskortet skriver tiderna utan onödiga decimaler.",
      "API: `GET /scan?code=`, `POST /articles/labels` och `POST /stock/locations/labels`; `barcode` på artiklar och `labelCode` på lagerplatser; `openArticleId` på `GET /purchase-orders` och `locationId` på `GET /stock-counts`; `salesOverDeliveryPercent` och `purchaseOrderBarcode` i `/settings`, `overDelivery`/`overDeliveryPercent` på kunder och `overDeliveryPercent` på `GET /sales-orders/:id`; `sourceRowId` på kreditfakturans rader.",
    ],
    changed: [
      "Rättat: två samtidiga stämplingar (ett dubbeltryck eller två terminaler) kunde stämpla in en anställd två gånger, så att löneunderlaget räknade timmarna dubbelt.",
      "Rättat: en kreditfaktura med angivna rader kunde bokas på ett annat intäktskonto än fakturan den krediterade, till exempel en räntefaktura.",
      "Rättat: Ändra på en kundorderrad prissätter om efter det senast prissatta antalet (10 → 100 → 10 ger 10-stegets pris igen), och priset skrivs inte längre över bara genom att Ändra öppnas på en rad i en annan enhet.",
      "Rättat: ett antalsbyte på en beställningsvara visar direkt när konfigurationen inte längre håller, i stället för att spara det gamla priset tyst.",
      "Rättat: behovsberäkningens Skapa ordrar kunde ge en konfigurerad rad en andra tillverkningsorder från en lista som var upp till en minut gammal.",
      "Antal, saldon och timmar visas med svenska decimaler överallt.",
    ],
  },
  {
    version: "0.6.1-alpha",
    date: "2026-10-28",
    summary:
      "ATF och inarbetning kan läggas in i veckoschemat: ATF och inarbetad tid räknas per arbetsdag, och veckans sista arbetsdag blir den korta dagen — längre i veckor med helgdag eller sjukfrånvaro, och flyttad till dagen före när den är röd.",
    breaking: [
      "Migration 0166 körs automatiskt när API:et startar. Den lägger till fält på veckoscheman och frånvarokoder och slår av Tjänar in ATF för frånvarokoderna SJK, VAB, FPE och TJL. Ingen ändring i `.env` behövs, och utan den nya inställningen beter sig scheman och lön som förut.",
    ],
    added: [
      "Utjämning av ATF och inarbetning i veckoschemat, påslagen under System → Inställningar (Tillåt ATF-uttag via schemat, av från början). Veckoschemat får Ordinarie arbetstid per vecka och ATF per vecka, som tjänas in per arbetsdag, och veckans sista arbetsdag får det som återstår av veckan. En helgdag gör veckan kortare och sista arbetsdagen längre, och är fredagen röd blir torsdagen den korta dagen. Formuläret förhandsvisar en hel och en kort vecka och kontrollerar att veckan går ihop för alla kombinationer av helgdagar. Lönen, attesteringens Ofördelat och Avvikelser, stämpelterminalens fråga om tidig hemgång och Hämta ur schema räknar med den uträknade dagen, och personalkortets Kommande 4 veckor visar den. ATF:en dras inte från Nav|ERP:s eget ATF-saldo — kontot förs i lönesystemet.",
      "Frånvarokoderna har Tjänar in ATF. Sjukfrånvaro, vård av barn, föräldraledighet och tjänstledighet tjänar inte in sin ATF-andel, så veckans sista arbetsdag blir så mycket längre — proportionellt när frånvaron gäller en del av dagen.",
      "API: `scheduleBalancing` i `/settings`, `ordinaryMinutesPerWeek` och `atfMinutesPerWeek` på veckoscheman, `POST /week-schedules/preview`, `earnsAtf` på frånvarokoder, och `scheduleNetMinutes`, `scheduleEndTime` och `balance` i `GET /employees/:id/schedule-calendar`, där `netMinutes` och `endTime` på en utjämnad veckas sista arbetsdag är den uträknade tiden. Frånvarons inverkan syns där bara för administratörer och arbetsledare.",
    ],
    changed: [],
  },
  {
    version: "0.6.0-alpha",
    date: "2026-10-27",
    summary:
      "Bokföringen blir komplett med momskoder och hela momsdeklarationen, fakturor och betalningar i utländsk valuta, bankavstämning, kostnadsställen och projekt, budget och räntefakturering. Leverantörsfakturor tolkas i en ny Fakturainkorg, reklamationer och avvikelser har fått menyn Kvalitet, och momssatsen följer nu artikelns varugrupp.",
    breaking: [
      "Migrationerna 0142–0165 körs automatiskt när API:et startar. Flera av dem flyttar data (se nedan), så ta en säkerhetskopia först. Ingen ändring i `.env` behövs.",
      "Artikeln har ingen egen momssats längre — den följer varugruppen (Artikelgrupp heter nu Varugrupp). Migration 0155 ger varje varugrupp den momssats som är vanligast bland dess artiklar (vid lika många vinner den högre, en tom grupp får 25 %), och 0156 tar bort artikelns egen sats. En artikel med en annan sats än gruppen, eller utan varugrupp och med en annan sats än 25 %, byter alltså momssats. Kör den här kontrollen före uppdateringen för att se vilka det gäller, och flytta dem efteråt till en varugrupp med rätt Momssats: `docker compose exec postgres psql -U erp -d erp -c 'SELECT a.article_number, a.vat_rate, coalesce(g.rate, 25) AS ny_sats FROM articles a LEFT JOIN (SELECT group_id, mode() WITHIN GROUP (ORDER BY vat_rate DESC) AS rate FROM articles WHERE group_id IS NOT NULL GROUP BY group_id) g ON g.group_id = a.group_id WHERE a.vat_rate <> coalesce(g.rate, 25)'`. Utfärdade fakturor påverkas inte.",
      "API: `POST`/`PATCH /articles` tar inte längre `vatRate` — fältet ignoreras, och i svaret är det härlett från varugruppen. `POST`/`PATCH /article-groups` tar `vatRate`, och varugruppens kod får vara 1–4 siffror. API-sökvägarna och `groupId` heter som förut; i webben skickas `/artikelgrupper` vidare till `/varugrupper`.",
      "Varje kundfakturarad har en Momskod i stället för en momssats, och Nav väljer koden utifrån kundens Land, VAT-nummer, Privatperson och Omvänd betalningsskyldighet för byggtjänster. En ny faktura till ett företag i ett annat EU-land med VAT-nummer, eller till en kund utanför EU, blir därför utan svensk moms, och Utfärda vägrar en faktura med EU-försäljning eller omvänd betalningsskyldighet när kundens momsnummer inte är giltigt. Kontrollera Land och VAT-nummer på utländska kunder — kundkortets Momsbehandling visar vad kunden får.",
      "Leverantörer har fått Land och Momskod (förval), och leverantörsfakturor bokförs per momskod, så att en leverantör i ett annat EU-land ger omvänd moms. Migrationen läser landet ur leverantörens momsnummer och annars ur IBAN; övriga får SE. Kontrollera Land på varje utländsk leverantör, annars får fakturorna svensk moms. Öppna också Ekonomi → Momskoder och Momsrapport och läs varningarna: konton som redan har bokförda verifikat har inte fått sin momsruta ändrad automatiskt, eftersom det skulle ändra redan deklarerade perioder (manualens avsnitt Efter uppgraderingen under Momskoder).",
      "Intäkts- och momskontona per momssats har flyttat från Konteringsregler till momskoderna, med de konton ni hade. Momsomföringen bokför nu ruta 49 i hela kronor och öresdifferensen på Öres- och kronutjämning. API: `PATCH /settings/posting` tar inte längre `postingRevenue25`/`12`/`6`/`0`, `postingVatOut25`/`12`/`6` eller `postingVatIn` — använd `PATCH /vat-codes/:id`. Konteringsreglerna (`/posting-rules`) har `vatCodeId` i stället för `vatRate`, och kund- och leverantörsfakturarader tar `vatCodeId`; en ensam `vatRate` på en kundfakturarad betyder fortfarande den svenska koden för satsen.",
      "En leverantörsfaktura i annan valuta än SEK som sparades som utkast före uppdateringen saknar kurs och kan inte godkännas förrän kursen är bekräftad eller inskriven på utkastet. Godkända fakturor var alla i SEK och påverkas inte.",
      "Den nya behörigheten Kvalitet styr menyn Kvalitet och genvägarna som skapar dokument åt ett avvikelseärende. Varje behörighetsgrupp som hade Försäljning, Inköp eller Tillverkning får den vid uppdateringen. API: `deviationId` på `POST /quotes`, `/purchase-orders`, `/manufacturing-orders` och `POST /invoices/:id/credit` kräver `kvalitet` (403 annars).",
      "Så fort det finns en aktiv kassationsorsak under Kvalitetsorsaker måste varje kassation i stämpelterminalen, Pågående arbete och på tillverkningsorderns kort ha en orsak (API: `scrapReasonId`, annars 400 `scrap-reason-required`). Utan kassationsorsaker är kassationens orsak fritext som förut.",
      "Operationsimporten läser kolumnen Cykeltid som operationens egen Cykeltid, inte längre som Stycktid. Ställtid och Stycktid / Tid per enhet är inte längre obligatoriska kolumner, men en rad på en vanlig resurs utan tider blir ett radfel — finns stycktiden bara i kolumnen Cykeltid, mappa den till Stycktid / Tid per enhet i steget Kolumner.",
      "Kundprisimporten kräver inte längre Pris: en rad behöver ett pris eller ett kundens artikelnummer, och rader utan kund, pris och kundens artikelnummer hoppas över i stället för att bli radfel.",
      "När en Ställkostnadsartikel är vald under System → Inställningar (tom från början) får en ny offert- eller orderrad på en artikel med ställpris en kopplad ställkostnadsrad direkt efter sig, även via `POST /quotes` i konfiguratorns API. Raden bär `setupForRowId`, och regeln att samma artikel bara får ligga en gång per order gäller inte ställkostnadsraderna — en integration som letar upp raden för en viss artikel behöver ta hänsyn till det.",
    ],
    added: [
      "Momskoder under Ekonomi → Momskoder: en fast katalog med företagets konton och fakturatext per kod, för svensk moms, EU-försäljning, export, omvänd betalningsskyldighet, inköp från EU och utanför EU och importmoms. Momsrapport visar hela deklarationen med alla rutor och Att deklarera (hela kr), Redovisningsperiod för moms (Månad, Kvartal eller Helår) och Ladda ned fil till Skatteverket. Bokför importmoms bokför importmomsen på tullbeslutet, och fakturan skriver köparens momsnummer, momskodens text och Levererad-datum per rad. Ekonomi → Periodisk sammanställning sammanställer EU-försäljningen per köparens momsnummer, stämmer av mot momsrapporten och laddar ned filen till Skatteverket.",
      "Valuta: Ekonomi → Valutakurser hämtar Riksbankens dagskurser och tar egna kurser. Leverantörsfakturor kan registreras i utländsk valuta och bokförs i SEK, och utbetalningen registreras med Belopp i SEK och Bankavgift så att kursdifferensen bokförs. Betalfilen klarar SEPA- och utlandsbetalningar med leverantörens utländska konto, Avgiftsfördelning och Betalningskod (Skatteverket), och markerar betalningar som ska rapporteras till Skatteverket (KU81). Kunder och prislistor kan ha valuta, och offert, kundorder, faktura och kundbetalning går då i kundens valuta med kursen vid Utfärda. Årsbokslutet har steget Valutaomvärdering för öppna fakturor i valuta.",
      "Manuell bokföring: Nytt verifikat registreras i en tabell med kontosök, tangentbordsflöde, motrad och Momskod som delar upp beloppet, och Spara och bokför gör allt i ett steg. Verifikat kan kopieras och sparas som mall (Ekonomi → Verifikatmallar), Ekonomi → Återkommande verifikat skapar verifikat varje månad ur en mall, Fördela över perioder periodiserar en kostnad eller intäkt, och SIE-filer har fliken Importera verifikat — till exempel lönejournalen, i serien LÖ — med förhandsgranskning.",
      "Ekonomi → Bankavstämning: importera kontoutdraget (camt.053 eller CSV), matcha posterna mot bokföringen, bokför det som saknas och markera kontot avstämt t.o.m. ett datum. Bankregler känner igen återkommande poster som avgifter, ränta och skattekontot.",
      "Kostnadsställen och projekt (SIE-dimension 1 och 6) som register under Ekonomi, på verifikatrader, mallar, kund- och leverantörsfakturor, kundorder och inköpsorder, med förval från varugrupp, leverantör och anläggningsgrupp. Kontot kan Kräva kostnadsställe, resultaträkningen kan visas per kostnadsställe eller projekt, Rapporter har projektrapporten, och SIE-exporten och -importen tar med objekten.",
      "Ekonomi → Budget: budget per räkenskapsår med belopp per konto och månad och valfritt per kostnadsställe, Fördela årsbelopp jämnt, kopiera budget eller utfall och CSV-export och -import. Resultaträkningen visar budget och avvikelse för perioden och ackumulerat.",
      "Räntefakturering under Försäljning → Fakturering: dröjsmålsränta enligt räntelagen på Riksbankens referensränta (Ekonomi → Referensränta, Hämta från Riksbanken) och förseningsersättning på 450 kr, en räntefaktura per kund, med Utfärda direkt. Rutinen är avstängd från början och slås på under Konteringsregler (Debitera dröjsmålsränta, Debitera förseningsersättning); kundkortet har Dröjsmålsränta, Avtalad räntesats och Förseningsersättning.",
      "Inköp → Fakturainkorg tar emot leverantörsfakturor som PDF, foto (Fota faktura) eller e-post och tolkar dem lokalt till ett förslag med leverantör, fakturanummer, datum, belopp och inköpsorder, som du granskar bredvid originalet och gör till en leverantörsfaktura som utkast. Nav lär sig var varje leverantör har sina uppgifter. AI-tolkning med företagets egen API-nyckel hos Anthropic kan slås på för foton och fakturor som reglerna inte klarar, och en e-postlåda kan läsas automatiskt — båda under System → Fakturaskanning.",
      "Kvalitet: en egen meny med Avvikelser — kundreklamation, leverantörsavvikelse och intern avvikelse med egen nummerserie (AV-…), status Börja utreda/Avsluta/Makulera/Öppna igen, kostnader, kopplade dokument, bilder och filer och historik. Genvägar skapar kreditfaktura, ersättningsorder, inköpsorder och tillverkningsorder åt ärendet, och reklamationsrapporten kan skrivas ut och skickas. Kundorder-, faktura-, inköpsorder-, tillverkningsorder-, kund- och leverantörskorten har sektionen Avvikelser, Kvalitetsorsaker är ett nytt register, och Leveransprecision kan grupperas per motpart med kvalitetskolumnerna.",
      "Artikelkod: ett nytt register under Grunddata för urval och gruppering, med fält på artikelkortet, kolumn och filter i Artiklar, filter i Orderförteckningen och Lagervärderingen, som också kan grupperas per Varugrupp eller Artikelkod. Artikelimporten läser Varugrupp (kod) och Artikelkod.",
      "Favoriter överst i sidomenyn: stjärnan på modulsidornas rader och Favorit uppe till höger sparar en sida med sina filter. Favoriterna sparas på användaren, högst 20.",
      "System → Säkerhetskopiering visar Lagringsutrymme — hur mycket de uppladdade filerna tar per slag och databasens storlek, med en påminnelse när filerna passerar 50 GB — och Exportera filer laddar ner alla lagrade filer som en zip med en mapp per slag och post.",
      "Artikelkortet har Extra benämning, en flerradig text som skrivs ut under benämningen på de dokument som väljs under System → Inställningar (Extra benämning på dokument), och Lager-flikens Planering har Säkerhetslager och Styrning (Lagerstyrd/Orderstyrd). Behovsberäkningen föreslår påfyllning när saldot faller under det största av beställningspunkt och säkerhetslager, och visar kolumnen BP / SL.",
      "Kundkortets flik Kundens artikelnummer: vad kunden kallar artikeln, utskrivet som Ert art.nr på offert, orderbekräftelse, plocklista, följesedel och faktura. Kundpriser har Ställpris, som läggs på ordern som en egen rad med texten Ställkostnad för {artikelnummer}, och kunden kan ha Faktura i vänteläge, så att Samlingsfaktureringens Utfärda direkt lämnar fakturan som utkast för granskning.",
      "Strukturraden har Pos., operationen Cykeltid och legooperationen Transportkostnad (kr), som läggs till ställpriset på legoinköpsordern och i kalkylen. Resursen har Kalkylpris 2, som sparas men inte används av kalkylen ännu.",
      "Importerna läser fler kolumner ur exporterna från det tidigare affärssystemet: lego-operationslistan känns igen som operationsimport (legoleverantör, ställ- och styckpris och transportkostnad), artikelimporten läser Artikelrevision, Ritningsnummer, Ritningsrevision, Extra benämning, Säkerhetslager, Styrning, Antal/kolli (Inköp) och Leverantörsnr (förvald leverantör), strukturimporten Pos. med kryssrutan Uppdatera befintliga strukturrader, kundprisimporten Ställpris och Kundens artikelnummer ur filen Kundkopplingar, kundimporten Faktura i vänteläge, Valuta och Alternativa leveransadresser med adressens namn och Förvald, och resursimporten Kalkylpris 2.",
      "API: `/vat-codes`, `GET /vat-report/file`, `/settings/vat-reporting`, `POST /import-vat`, `GET /periodic-summary` och `…/file`, `/exchange-rates` med `…/fetch`, `/exchange-rate-settings`, `currency` och `exchangeRate` på kund, prislista, offert, kundorder och faktura, `POST /year-end-closings/:id/fx-revaluation`, `PUT /verifications/:id/rows`, `book` på `POST /verifications`, `POST /verifications/:id/copy` och `…/template`, `/verification-templates`, `/recurring-verifications`, `POST /sie/verifications/preview` och `…/import`, `/bank-accounts`, `POST /bank-statements/preview` och `…/import`, `/bank-matches`, `/bank-rules`, `POST /bank-reconciliations`, `/cost-centers`, `/projects`, `costCenterId` och `projectId` på rader och dokument, `GET /reports/project-report`, `/budgets`, `GET /late-interest/candidates`, `POST /late-interest/invoices`, `/reference-rates`, `/invoice-scans`, `/settings/invoice-scan`, `/deviations`, `/deviation-reasons`, `/article-codes` och `articleCodeId`, `/customers/:id/article-numbers`, `GET /storage` och `/storage/export`, `favorites` i `PATCH /me/settings`, `extraDescription`, `safetyStock` och `stockControlled` på artikeln, `position` på strukturraden, `cycleTimePerUnit` och `transportPrice` på operationen, `calcRate2` på resursen, `setupPrice` på kundpriset, `invoiceOnHold` på kunden och `vatCodeId` och `deliveryDate` på fakturaraden.",
    ],
    changed: [
      "Behovsberäkningen: Förslag visar det nyräknade förslaget efter Uppdatera. Tidigare behöll en rad sitt första förslag tills sidan laddades om; nu behåller bara rader där du själv ändrat antal eller val sitt värde.",
      "Konton med Endast läsning kan spara sina egna inställningar — favoriter, tema, rader per sida och aviseringsmejlet. `PATCH /me/settings` är det enda skrivande undantaget; affärsdata går fortfarande inte att ändra.",
      "Importens Förhandsgranska och Importera tar emot upp till 16 MB, så stora filer med upp till 10 000 rader går igenom (tidigare tog det stopp vid 1 MB). Flerradiga celler i Excelfilerna blir riktiga radbrytningar.",
      "Lego-operationslistan tolkades tidigare som en artikelimport, där kolumnen Namn blev artiklarnas benämning. Nu känns den igen som operationsimport.",
      "Knappen på kundkortet heter Kundordrar i stället för Säljordrar.",
    ],
  },
  {
    version: "0.5.0-alpha",
    date: "2026-10-23",
    summary:
      "Tillägg: externa program som får händelser från Nav|ERP och kan visa egna sidor och flikar, egna färgteman med temaredigerare, och offerter som en egen rutin med egen nummerserie.",
    breaking: [
      "Migrationerna 0138–0141 körs automatiskt när API:et startar.",
      "Ändringsanrop med en inloggad session (även inloggning, registrering och utloggning) som kommer från en annan webbplats vägras nu med 403 `cross-site-request`. Webben, stämpelterminalen och integrationer med API-klient (OAuth2) påverkas inte. Har du gett API:et en egen publik adress med `NEXT_PUBLIC_API_URL` måste `WEB_ORIGIN` vara adressen användarna öppnar webben på.",
      "En ny offert får sitt nummer ur den nya serien Offert (`OF-…`), även via `POST /quotes` utan `confirm`; när offerten bekräftas får den nästa kundordernummer och offertnumret sparas. Ny kundorder får ett kundordernummer direkt som förut, och befintliga offerter behåller sina nummer. Kontrollera serien under System → Nummerserier. `GET /sales-orders` tar `kind=quote|order`.",
      "Användarregistret visar tilläggens tekniska användare, märkta Tillägg. De kan inte loggas in med eller ändras där. API: `GET /auth/users` har fältet `kind`.",
    ],
    added: [
      "Tillägg under System → Tillägg: ett externt program installeras från sin adress och får en egen API-nyckel och behörighetsgrupp, med Endast läsning om man vill. Det kan prenumerera på 16 händelser — artikel, kund och leverantör skapad eller ändrad, offert skapad, kundorder bekräftad, levererad eller makulerad, faktura utfärdad eller betald, inköpsorder skapad eller mottagen och tillverkningsorder skapad eller klar — som skickas som signerade webhooks och försöks igen automatiskt. Tillägget kan visa egna sidor i modulernas menyer och egna flikar på artikel-, kund- och leverantörskorten, och de följer användarens tema. Ett tillägg måste köras på en annan värd än Nav|ERP. Ett exempeltillägg utan beroenden finns i `examples/nav-plugin-exempel/`, och manualen har kapitlet Tillägg.",
      "Egna färgteman under System → Teman: skapa ett tema i temaredigeraren utifrån fyra grundfärger — Nav|ERP räknar fram resten och kontrollerar att all text klarar WCAG AA — eller ladda upp en temafil. Teman kan exporteras, och administratören väljer företagets förvalda tema och kan låsa valet för alla.",
      "Offerter är en egen rutin under Försäljning → Offerter, skild från Kundorder, och offerten har fältet Kundens förfrågan som skrivs ut som Er förfrågan på offerten och orderbekräftelsen. Orderbekräftelsen visar Vår offert.",
      "API: `/themes` med `/themes/validate` och export, `GET /theme-boot`, `/plugins` med förhandsgranskning, nyckelbyte, testhändelse och leveranser, `GET /plugin-ui`, `POST /plugins/:id/context`, `GET /plugin-kit.css` och `customerInquiryNumber` på offerten.",
    ],
    changed: [
      "Användarens temaval sparas på användaren och följer med mellan datorer.",
      "Personalkortets Schema visar Kommande 4 veckor staplat på mobilen.",
    ],
  },
  {
    version: "0.4.2-alpha",
    date: "2026-10-22",
    summary:
      "Aviseringar med daglig sammanställning per e-post, uppföljning av offerter med giltighetstid, status Förlorad och hit rate, Excelmallar för alla importer, anledning vid sen ankomst och tidig hemgång och val av övertidsersättning i stämpelterminalen, och en egen huvudmeny Personal & lön.",
    breaking: [
      "Migrationerna 0134–0137 körs automatiskt när API:et startar.",
      "Personal & lön är en egen huvudmeny och en egen behörighet. Anställda (tidigare Personal), Attestering, Löneunderlag och Lönekoder har flyttat från Tillverkning till `/personal/…`; de gamla adresserna skickas vidare. Varje behörighetsgrupp som hade Tillverkning får Personal & lön vid uppdateringen, så ingen tappar åtkomst — men en grupp som ska attestera eller se personalregistret behöver från och med nu Personal & lön, och en grupp med bara Tillverkning når inte längre de sidorna. Attestering och Löneunderlag kräver fortfarande rollen arbetsledare eller administratör.",
      "API: personal-, frånvaro-, attesterings- och lönerutterna (`/employees`, frånvaron, löneperioden, övertidsvalen, lönekoderna och arbetsledarens rättning av närvaro) kräver behörigheten `personal` i stället för Tillverkning. Terminalens rutter, `/employees/directory`, tidrapporterna och scheman är oförändrade.",
      "En ny offert får Giltig t.o.m. dagens datum plus 30 dagar, även via `POST /quotes`. Sätt Offertens giltighetstid (dagar) till 0 under Systeminställningar för att stänga av det. Kundorder har en ny status, `lost` (Förlorad).",
    ],
    added: [
      "Aviseringar: en egen sida och Översiktens Att bevaka visar det som behöver åtgärdas — negativa saldon, försenade kundordrar, inköpsordrar och tillverkningsordrar, inköps- och tillverkningsbehov, förfallna kundfakturor, leverantörsfakturor att betala, misslyckade e-fakturor och utskick och offerter att följa upp. En avisering försvinner när orsaken är åtgärdad. Varje användare kan slå på en daglig sammanställning per e-post; fyll i Navs adress under Systeminställningar för att få länkar i mejlet.",
      "Offerter har Giltig t.o.m. och kan markeras Förlorad… med en förlustorsak ur det nya registret Förlustorsaker, och öppnas igen. Rapporten Offertuppföljning visar hit rate i antal och värde per kund, månad och förlustorsak.",
      "Ladda ned mall i varje importflik ger en Excelmall med rätt kolumner, en kommentar per kolumn och ett instruktionsblad. Importguidens mappningssteg visar förklaringen för varje fält, och manualen har kapitlet Importmallar.",
      "Stämpelterminalen kan kräva en anledning när någon stämplar in senare eller går hem tidigare än schemat, med en marginal i minuter, och fråga om övertiden ska betalas ut eller sparas. Båda är av som förval och slås på under Systeminställningar → Lön & PAXml; anledningarna väljs ur registret Avvikelseorsaker under Personal & lön → Lönekoder. Attesteringen visar avvikelserna och anledningarna per dag.",
      "API: `GET /alerts`, `POST /sales-orders/:id/lose` och `…/reopen`, `GET /reports/quote-followup`, registret `/quote-loss-reasons`, `GET /imports/:entity/fields`, `GET /attendance-deviation-reasons` och `reason`/`overtimeDisposition` på närvarostämplingen.",
    ],
    changed: [
      "Översiktens Att bevaka och flödesremsans försenade och negativa siffror räknas nu på samma sätt som Aviseringar.",
    ],
  },
  {
    version: "0.4.1-alpha",
    date: "2026-10-21",
    summary:
      "E-faktura via Peppol till svenska företagskunder, ångra en utleverans per leveransrad, nya pallkort med streck- eller QR-kod och eget antal per kolli, materialpåslag i kalkylen och TO-påslaget sist på försäljningspriset.",
    breaking: [
      "Migrationerna 0129–0133 körs automatiskt när API:et startar. Befintliga leveransrader paras ihop med sina lagerrader så att de kan ångras; en leveransrad som inte går att para ihop kan inte ångras.",
      "Kalkylen: TO-påslaget ingår inte längre i tillverkningskostnaden (TVK) eller självkostnaden (SVK) utan läggs sist, direkt på försäljningspriset, utan Affo eller generellt påslag på sig. En ny kalkyl kan därför ge lägre TVK, SVK och försäljningspris än förut, och standardpris, varianters standardpris, lagervärdet vid inleverans av en konfigurerad tillverkningsorder, marginal och Kalkylutfall följer med. Sparade kalkyler summerar fortfarande till sitt sparade försäljningspris.",
      "Pallkort: utan egen inställning får dialogen Pallkort skriva ut även när kollina inte stämmer med totalt antal — den varnar men spärrar inte. Stäng av Tillåt utskrift av pallkort även om kollina inte stämmer med totalt antal under Systeminställningar för att spärra.",
    ],
    added: [
      "E-faktura via Peppol (Peppol BIS Billing 3): Skicka e-faktura på fakturakortet skickar fakturan eller kreditfakturan till en svensk företagskund genom accesspunkten B2Brouter, och statusen (Skickad, Mottagen, Avvisad, Misslyckad) hämtas automatiskt. Inställningarna finns under System → E-faktura, och kundkortet har Fakturaleverans och Peppol-id med Kontrollera mot Peppol-katalogen. Börja i B2Brouters testmiljö (Sandbox). Ingen ändring i `.env` behövs.",
      "Ångra… i kundorderkortets Följesedlar ångrar en leveransrad: varorna går tillbaka till sin lagerplats och ordern öppnas igen. Det går inte när raden är fakturerad (även utkast) eller följesedeln ligger på en bokad transport.",
      "Nya pallkort: ett vikbart A4-kort med Kolli n av m, kund och båda ordernumren, och valfri streckkod eller QR-kod (Kod på pallkort i Systeminställningar och per kund). Dialogen Pallkort fördelar ett totalt antal på flera kolli, och pallkorten kan skrivas ut igen per rapport i tillverkningsorderns logg och per följesedel.",
      "Materialpåslag (%) under System → Kalkyler: ett påslag på direkt material och MO som läggs på försäljningspriset bredvid det generella påslaget, utan att ändra självkostnaden.",
      "Kundorderkortet visar tillverkningsorderns nummer och status på raden, och Skapa TO skapar bara det som återstår.",
      "API: `GET`/`POST /invoices/:id/einvoice`, `POST /einvoice-transmissions/:id/refresh`, `GET /einvoice-transmissions/:id/document`, `GET`/`PATCH /einvoice-settings`, `POST /customers/:id/peppol-lookup`, `invoiceDelivery` och `peppolId` på kunden, `einvoiceStatus` i fakturalistan och `POST /sales-orders/:id/deliveries/:deliveryId/rows/:deliveryRowId/undo`.",
    ],
    changed: [
      "Följesedelns PDF markerar ångrade rader, och leveransprecisionen räknar bara följesedlar som inte är ångrade.",
    ],
  },
  {
    version: "0.4.0-alpha",
    date: "2026-10-19",
    summary:
      "Leveransdatum per orderrad och bekräftat leveransdatum på inköpsorder, ny leveransadress direkt på kundordern, ändringar av material och operationer på en skapad tillverkningsorder, orderförteckning för kundorder och inköp, nummerserie för artikelnummer, användarkonton som bara kan läsa och sökning i manualen.",
    breaking: [
      "Migrationerna 0125–0128 körs automatiskt när API:et startar. Befintliga orderrader och inköpsordrar får inga egna datum — de följer orderns datum som förut.",
      "Planeringen räknar inköpsorderns rader på Bekräftat leveransdatum när ett sådant finns, före Önskat leveransdatum. Kundorder- och inköpsorderlistornas Leveransdatum och Översiktens försenade ordrar visar nu nästa leveransdatum bland raderna som inte är fullt levererade eller mottagna, i stället för orderhuvudets datum.",
      "Planera, Flytta och en ny tillverkningsorder varnar när en operation ensam skulle fylla resursen i fler än 4 normalveckor. Gränsen ställs in under Systeminställningar (Orimligt mycket tid på en operation (veckor), 0 stänger av varningen). Operationen planeras ändå.",
      "Rapporten Kalkylutfall jämför nu varje orders efterkalkyl med artikelns förkalkyl som gällde då, så siffrorna ändras. API: räknaren `notComparable.onlyPre` är borttagen.",
      "API: en rad på en leverantörsfaktura kan IO-matchas mot en inköpsorder från en annan leverantör än fakturans — bara artikeln måste stämma. `PATCH /supplier-invoices/:id` tar `supplierId` på ett utkast.",
    ],
    added: [
      "Kundorderrader kan få ett eget Leveransdatum (Ny kundorder med Eget leveransdatum per rad, kortets Lägg till rad och Ändra). Offert, orderbekräftelse och plocklista skriver radens datum när det avviker från orderns.",
      "Inköpsordern har Bekräftat leveransdatum i huvudet och per rad; raderna ärver huvudets.",
      "+ Ny leveransadress… i Ny kundorder, Ny offert och Ändra orderhuvud. Utan Spara på kunden blir adressen en engångsadress som bara gäller ordern.",
      "Material och operationer kan läggas till, ändras och tas bort på en Frisläppt eller Pågående tillverkningsorder, utan att artikelns beredning ändras. Operationsändringar planerar om ordern direkt.",
      "Rapporter → Orderförteckning kundorder och Orderförteckning inköp: ordervärde och restvärde per order eller med rader, urval på datum, kund/leverantör, status, artikel och artikelgrupp, som PDF i liggande A4 och CSV.",
      "Ett tomt Artikelnummer i Ny artikel får nästa lediga nummer ur standardserien Artikelnummer eller ur en egen artikelserie som kopplas till artikelgrupper (System → Nummerserier → Egna artikelserier).",
      "Endast läsning under System → Användare: kontot ser allt dess behörighetsgrupp ger men kan inte ändra något.",
      "Ny leverantörsfaktura förifyller Momsbelopp och Bruttobelopp ur nettot och Momssats, och fakturan kan registreras med Betalas till en annan leverantör.",
      "Sökfält i manualen, på Hjälp och ovanför varje kapitel.",
      "API: `newDeliveryAddress` på `POST /quotes` och `PATCH /sales-orders/:id`, `expectedDeliveryDate` på kundorderrader, `confirmedDeliveryDate` på inköpsorder och inköpsorderrader, `nextDeliveryDate` i orderlistorna, `POST /articles` utan `articleNumber`, `GET /reports/sales-order-register` och `/reports/purchase-order-register`, och `POST/PATCH/DELETE /manufacturing-orders/:id/materials` och `…/operations`.",
    ],
    changed: [
      "Ett konto som är markerat Endast läsning får 403 `read-only-account` på allt utom läsningar. En administratör kan inte vara Endast läsning.",
    ],
  },
  {
    version: "0.3.0-alpha",
    date: "2026-10-18",
    summary:
      "Produktionsplanering: tillverkningsordrarnas operationer planeras på resursernas lediga kapacitet vecka för vecka, kan flyttas och låsas för hand, och Leveranstidskontrollen kan skapa tillverkningsordrarna för det som saknas direkt från kundordern.",
    breaking: [
      "Migration 0124 körs automatiskt när API:et startar och lägger till planerade veckor på operationerna. Befintliga tillverkningsordrar lämnas oplanerade och räknas i beläggningen som förut, i färdigdatumets vecka. Tryck Planera under Tillverkning → Beläggning en gång efter uppdateringen för att planera dem.",
      "API: en tillverkningsorder som skapas med `POST /manufacturing-orders` planeras nu direkt i samma transaktion. `releaseWarnings` kan därför också innehålla planeringsvarningar, till exempel att ordern blir klar efter färdigdatumet eller hamnar utanför planeringshorisonten. Ordern skapas ändå; varningarna stoppar aldrig.",
    ],
    added: [
      "Planera under Beläggning lägger alla öppna tillverkningsordrars operationer på resursernas lediga kapacitet, i färdigdatumsordning och i operationsordning. Sammanfattningsraden visar när planen senast gjordes och varnar för ordrar som blir sena.",
      "Flytta… i beläggningens utfällda cell flyttar en operation till en annan vecka, som förval tillsammans med de efterföljande. En flyttad operation låses och ligger kvar vid nästa Planera tills någon väljer Lås upp.",
      "En ny tillverkningsorder planeras direkt när den skapas, från alla vägar: Ny tillverkningsorder, kundorderradens Skapa TO, behovsberäkningens Skapa ordrar och API:t.",
      "TO-listan och TO-kortet visar Planerad vecka, Sen och Låst. Terminalens operationslista har förvalet Planerad vecka.",
      "Leveranstidskontroll på en bekräftad kundorder har kryssrutan Skapa tillverkningsordrar för det som saknas: Använd datumet skapar då hela strukturens tillverkningsordrar i de veckor kontrollen räknade med och låser dem, så att det lovade datumet håller. Har läget ändrats sedan kontrollen visas den nya kontrollen och ingenting skapas.",
      "API: `POST /planning/plan`, `POST /planning/operations/:opId/move`, `POST /planning/operations/:opId/unlock` och `POST /delivery-time-check/apply`.",
    ],
    changed: [
      "Beläggningen och Leveranstidskontrollen räknar en planerad operations återstående tid i de planerade veckorna i stället för i färdigdatumets vecka.",
      "En operation på en resurs utan kalender blir inte längre klar en helgdag.",
    ],
  },
  {
    version: "0.2.5-alpha",
    date: "2026-10-17",
    summary:
      "Rättningar efter granskningen av leveransdagarna och Leveranstidskontrollen — kontrollen räknar nu mot projicerat saldo och skjuter eftersläpande last framåt — och versionsnumret syns i appen.",
    breaking: [
      "API: datumfält som räknas på (kundorderns `expectedDeliveryDate` i `POST /quotes` och `PATCH /sales-orders/:id`, `date` i förslagsendpointsen) tar nu bara år 1900–2999 — ett datum utanför ger 400. Integrationer som skickar platshållardatum som 9999-12-31 behöver ändras.",
    ],
    added: [
      "Versionen syns längst ned i sidomenyn, under användaren, med länk till versionssidan. API:ets `GET /health` svarar också med versionen.",
    ],
    changed: [
      "Leveranstidskontroll räknar det som redan finns mot det projicerade saldot: en kundorder långt fram tar inte längre lagret framför en ny order. Last som inte ryms i en vecka skjuts framåt vecka för vecka i stället för att försvinna. Datumen kan därför bli både tidigare och senare än förut.",
      "Försenade order och utkast till inköpsorder räknas fortfarande som tillgång men märks i kedjan och i noteringarna. En tillverkad artikel utan beredning noteras, och ett avrundat inköp delas mellan raderna.",
      "Använd datumet visas bara när kontrollen räknats med en kund, och en order som inte är öppen kan inte kontrolleras.",
      "Fasta leveransdagar: långa transporttider räknas nu rätt i planeringen, i Skapa ordrar och i datumvarningarna — tidigare försvann transporten tyst.",
      "Kontrollen är snabbare på stora strukturer. Ingen migration i den här versionen.",
    ],
  },
  {
    version: "0.2.4-alpha",
    date: "2026-10-17",
    summary:
      "Resurser kan få kapacitet i timmar per dag i stället för ett veckoschema — beläggningen och Leveranstidskontrollen räknar med den direkt.",
    breaking: [],
    added: [
      "Kapacitet (timmar per dag) på resursen: så många timmar måndag–fredag (× kapacitetsfaktorn), en röd dag i helgdagskalendern ledig och en halvdag på helgdagens dagschema. Har resursen ett veckoschema gäller schemat. Beläggningen och Leveranstidskontrollen räknar med timmarna.",
      "Resurslistans kolumn Kapacitet visar veckoschemat eller t.ex. 8 h/dag, och timmarna kan ändras direkt i listan.",
      "API: resurser bär `hoursPerDay`.",
    ],
    changed: ["Databasen migreras automatiskt (migration 0123) när API:et startar."],
  },
  {
    version: "0.2.3-alpha",
    date: "2026-10-17",
    summary:
      "Leveranstidskontroll: tidigaste avsändnings- och leveransdatum för en kundorder ur lager, öppna order, materialets ledtid och ledig kapacitet i produktionen.",
    breaking: [],
    added: [
      "Leveranstidskontroll på kundorderkortet och i Ny kundorder, och som egen sida under Försäljning → Leveranstidskontroll (valfria artiklar och antal, valfri kund). Kontrollen räknar med lager och öppna order efter de behov som redan är lovade, ledtiden på material som måste köpas, och ledig tid per resurs och vecka för det som måste tillverkas — på alla nivåer i strukturen och för konfigurerade rader.",
      "Resultatet visar leveransdatum, avsändningsdag och vad som begränsar varje rad steg för steg; Använd datumet sätter orderns Förväntat leveransdatum. Kontrollen bokar varken tid eller material.",
      "Beläggningen räknas för resurser som har ett veckoschema — lägg in veckoscheman på resurserna för att kapaciteten ska påverka datumen.",
      "API: `POST /delivery-time-check`; `PATCH /sales-orders/:id` tar `expectedDeliveryDate`.",
    ],
    changed: ["Ingen migration i den här versionen."],
  },
  {
    version: "0.2.2-alpha",
    date: "2026-10-17",
    summary:
      "Fasta leveransdagar och transportdagar för leverantörer och kunder: datumen på inköps- och kundorder föreslås ur dem, Skapa ordrar följer leverantörens dagar och ledtid, och planeringen räknar kundorderns behov på avsändningsdagen.",
    breaking: [
      "Skapa ordrar i behovsberäkningen använder nu ledtiden i leverantörskatalogen (Ledtid (dagar), räknat i arbetsdagar). Tidigare visades den bara. Inköpsordrar till leverantörer som har en ledtid får därför ett senare Önskat leveransdatum än förut när ledtiden inte hinner före behovet — resultatet listar då en varning. Se över ledtiderna i katalogen innan ni skapar ordrar.",
    ],
    added: [
      "Leveransdagar på leverantörs- och kundkortet (fliken Villkor & frakt): veckodagar, om dagarna avser ankomst eller avsändning, och transportdagar. Förvalen för läge och transportdagar ställs in under System → Inställningar → Leveransdagar.",
      "Ny inköpsorder och Ny kundorder föreslår datum ur partnerns leveransdagar, och Lägg till rad på inköpsordern föreslår radens datum med artikelns ledtid. Ett datum du skriver själv rörs inte.",
      "Datumfälten på inköps- och kundorder visar partnerns dagar och varnar när ett datum inte passar dem — varningen spärrar aldrig.",
      "Skapa ordrar lägger inköpens datum på leverantörens leveransdagar före behovet och varnar när leveransen kommer efter behovet.",
      "API: `GET /supplier-delivery-date-suggestion` och `GET /customer-delivery-date-suggestion`; leverantörer och kunder bär `deliveryWeekdays`, `deliveryDayMode` och `transitDays`, och svaret från `POST /planning/orders` har listan `warnings`.",
    ],
    changed: [
      "Kundorderns Förväntat leveransdatum är dagen kunden får varan. Artikelöversikten, färdigdatumsförslaget för nya tillverkningsordrar och Skapa ordrar räknar kundorderns behov på avsändningsdagen, alltså leveransdatumet minus kundens transportdagar. Utan transportdagar och leveransdagar är allt som förut.",
      "Stämpelterminalens stationsval är kompaktare och ligger i en egen panel.",
      "Databasen migreras automatiskt (migration 0122) när API:et startar.",
    ],
  },
  {
    version: "0.2.1-alpha",
    date: "2026-10-16",
    summary:
      "Stämpelterminalens arbetslista visar nu en operation per rad — med station, beredskap, färdigdatum och material — och installationen körs av ett eget servicekonto.",
    breaking: [
      "Lägg in Förvalda stationer på personalkorten (Tillverkning → Personal → fliken Allmänt). Terminalen väljer dem när den anställde identifierar sig; utan förval visas Alla stationer.",
      "Stämpelterminalen fungerar annorlunda: steget där man först valde en order är borta, och Stämpla in på arbete visar direkt alla operationer att börja på. Berätta för personalen innan ni uppdaterar.",
    ],
    added: [
      "Stämpelterminalen visar en operation per rad. Välj Station (resurserna i nummerordning, egna stationer förvalda, byt fritt eller välj Alla stationer), filtrera på Material eller Bara redo, sortera Brådskande (färdigdatum) eller Material (samma material intill varandra), och sök.",
      "Varje rad visar Redo, 8 av 20 redo eller Inte redo — det spärrar aldrig — tillsammans med färdigdatum (försenade markerade) och kopplat material. Starta valda ligger fast längst ned och fungerar över flera ordrar.",
      "Förvalda stationer per anställd på personalkortet.",
      "API: `GET /terminal/operations` och `GET /terminal/stations`; personalkatalogen och `GET/PATCH /employees/:id` bär `defaultWorkCenterIds`.",
    ],
    changed: [
      "Installationsanvisningarna kör Nav|ERP som ett eget servicekonto, `naverp`, med `.env` bara läsbar för det kontot. Befintliga installationer fungerar som förut.",
      "Databasen migreras automatiskt (migration 0121) när API:et startar.",
    ],
  },
  {
    version: "0.2.0-alpha",
    date: "2026-10-16",
    summary:
      "Närvaro och arbete i verkstaden, behörigheter per API-klient, Kom igång och exempeldata — och en härdad driftmiljö på Node.js 24.",
    breaking: [
      "Node.js 24 krävs. Node.js 20 slutade få säkerhetsuppdateringar i april 2026, och både imagerna och lokal utveckling går nu på Node.js 24. Bygg om med `docker compose build --pull`.",
      "Servern går i svensk tid (`TZ: Europe/Stockholm` i `docker-compose.yml`). Löneunderlaget jämförde tidigare schemats klockslag i UTC, alltså 1–2 timmar fel. Övertid, OB och ofördelad tid i öppna löneperioder räknas om när ni uppdaterar — se över innevarande månad i Attestering. Låsta perioder påverkas inte.",
      "Containrarna `api` och `web` körs som den oprivilegierade användaren `node`, utan Linux-capabilities, och `api` har skrivskyddat filsystem. Har ni egna ändringar som skriver till disk i containrarna behöver de ses över.",
      "API-klienter har nu rättigheter och kan knytas till en kund. Befintliga klienter får alla rättigheter och fungerar som förut, men en klient som knyts till en kund kan bara agera för den kunden och inte sätta egna priser.",
    ],
    added: [
      "Närvaro och arbete: instämpling på arbete stämplar in närvaron, en glömd Gå hem fångas i stämpelterminalen (med Gå hem nu för den som jobbat över midnatt), arbetsledaren anger Sluttid när någon stämplas ut på Pågående arbete, och en rättad närvaro i Attestering följer med till arbetena.",
      "Frånvarande märks på Pågående arbete och på personalkortet, och när en operation eller order blir klar stämplas andra som är instämplade på den ut automatiskt — raden Automatisk utstämpling kan ångras som en vanlig utstämpling.",
      "Behörigheter per API-klient med förvalen Hemsida, Återförsäljare och Intern.",
      "Kom igång: en checklista för nya installationer under System → Kom igång och på Översikten.",
      "Exempeldata: ett påhittat företag med artiklar, strukturer, kunder och leverantörer att prova med, under System → Exempeldata.",
      "Anvisningar för att köra Nav|ERP på Windows med Docker Desktop och WSL 2.",
    ],
    changed: [
      "Kundorder: när antalet på en rad ändras och ingen prisregel finns behåller raden sitt pris, i stället för att ändringen avvisas.",
      "Nummerserierna för följesedel, försändelse och inventering har fått namn.",
      "Databasen migreras automatiskt (migration 0119 och 0120) när API:et startar.",
    ],
  },
  {
    version: "0.1.0-alpha",
    date: "2026-10-15",
    summary:
      "Första alfaversionen: artiklar med struktur och beredning, lager, inköp, försäljning, tillverkning med stämpling, kalkyl, produktkonfigurator, bokföring med reskontra, moms, bokslut och bankfiler, löneunderlag, frakt och import.",
    breaking: [],
    added: [],
    changed: [],
  },
];
