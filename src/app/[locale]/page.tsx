import { notFound } from "next/navigation";
import styles from "@/app/[locale]/page.module.css";
import { getMessages } from "@/features/language/getMessages";
import { isLocale } from "@/features/language/locales";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const { home } = getMessages(locale);

  return (
    <div className={styles.intro}>
      <h1 className={styles.title}>{home.title}</h1>
      <p className={styles.lead}>{home.lead}</p>
    </div>
  );
}
