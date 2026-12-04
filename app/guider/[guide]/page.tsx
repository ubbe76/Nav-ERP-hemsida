import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { StepList } from "@/components/StepList";
import { GUIDES, getGuide } from "@/content/guider";
import { SITE } from "@/lib/site";
import { breadcrumbs, guideArticle, withSoftware } from "@/lib/structured-data";
import styles from "../guider.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ guide: g.slug }));
}

type Props = { params: Promise<{ guide: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const guide = getGuide((await params).guide);
  if (!guide) return {};
  return { title: guide.seoTitle, description: guide.description };
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("sv-SE", { dateStyle: "long", timeZone: "Europe/Stockholm" }).format(new Date(`${date}T12:00:00Z`));

export default async function GuidePage({ params }: Props) {
  const guide = getGuide((await params).guide);
  if (!guide) notFound();
  const others = GUIDES.filter((g) => g.slug !== guide.slug && g.group === guide.group);
  return (
    <>
      <JsonLd data={withSoftware(guideArticle(guide))} />
      <JsonLd
        data={breadcrumbs([
          { name: SITE.name, path: "/" },
          { name: "Guider", path: "/guider/" },
          { name: guide.cardTitle },
        ])}
      />
      <PageHero eyebrow={`Guider · ${guide.group}`} title={guide.title} lead={guide.lead} />

      <div className="container">
        <p className={styles.checked}>
          Kontrollerad mot {guide.cardTitle}s dokumentation{" "}
          <time dateTime={guide.checked}>{formatDate(guide.checked)}</time>. Konsolernas menyer kan ha bytt namn sedan
          dess.
        </p>

        <section className={styles.box} aria-labelledby="behover">
          <h2 id="behover" className={styles.h2}>
            Det här behöver ni
          </h2>
          <ul className={styles.list}>
            {guide.needs.map((need, i) => (
              <li key={i}>{need}</li>
            ))}
          </ul>
        </section>

        <StepList steps={guide.steps} label={`Steg för ${guide.cardTitle}`} className={styles.steps} />

        {guide.sections.map((section) => (
          <section key={section.id} id={section.id} className={styles.section} aria-labelledby={`${section.id}-rubrik`}>
            <h2 id={`${section.id}-rubrik`} className={styles.h2}>
              {section.title}
            </h2>
            {section.body}
          </section>
        ))}

        <section className={styles.section} aria-labelledby="kallor">
          <h2 id="kallor" className={styles.h2}>
            Källor
          </h2>
          <ul className={styles.sources}>
            {guide.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </section>

        {others.length > 0 && (
          <section className={styles.section} aria-labelledby="fler">
            <h2 id="fler" className={styles.h2}>
              Andra sätt
            </h2>
            <ul className={styles.others}>
              {others.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guider/${g.slug}/`}>{g.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/guider/">Alla guider</Link>
              </li>
            </ul>
          </section>
        )}
      </div>

      <CtaBand
        title="Inte installerat än?"
        text="Kom igång visar installationen från en tom server till första inloggningen, och README:n beskriver varje inställning i .env."
      >
        <div className="btnRow">
          <Link href="/kom-igang/" className="btn btnPrimary">
            Kom igång
          </Link>
          <a href={`${SITE.repoUrl}#readme`} className="btn btnSecondary">
            README på GitHub
          </a>
        </div>
      </CtaBand>
    </>
  );
}
