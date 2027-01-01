import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "@/app/[locale]/workshop/page.module.css";
import { getMessages } from "@/features/language/getMessages";
import { isLocale } from "@/features/language/locales";
import { readToy } from "@/features/toys/readToy";
import { robot } from "@/features/toys/robot";
import { shelf } from "@/features/toys/shelf";
import { table } from "@/features/toys/table";
import { Workbench } from "@/features/toys/workbench/Workbench";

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

  const { title, lead, toys, ...messages } = getMessages(locale).workshop;

  return (
    <div className={styles.workshop}>
      <h1>{title}</h1>
      <p className={styles.lead}>{lead}</p>
      <Workbench
        messages={messages}
        toys={[
          { ...toys.robot, pieces: readToy(robot).pieces },
          { ...toys.shelf, pieces: readToy(shelf).pieces },
          { ...toys.table, pieces: readToy(table).pieces },
        ]}
      />
    </div>
  );
}
