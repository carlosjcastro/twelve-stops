import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "@/app/[locale]/workshop/page.module.css";
import { getMessages } from "@/features/language/getMessages";
import { isLocale } from "@/features/language/locales";
import { readToy } from "@/features/toys/readToy";
import { robot } from "@/features/toys/robot";
import { ToyViewer } from "@/features/toys/scene/ToyViewer";

interface WorkshopPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: WorkshopPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    title: getMessages(locale).workshop.title,
    alternates: { languages: { en: "/en/workshop", es: "/es/workshop" } },
    robots: { index: false },
  };
}

export default async function WorkshopPage({ params }: WorkshopPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { workshop } = getMessages(locale);

  return (
    <div className={styles.workshop}>
      <h1>{workshop.title}</h1>
      <p className={styles.lead}>{workshop.lead}</p>
      <ToyViewer
        pieces={readToy(robot).pieces}
        description={workshop.robot}
        loading={workshop.loading}
        unavailable={workshop.unavailable}
      />
    </div>
  );
}
