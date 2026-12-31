import Link from "next/link";
import { locale as readLocale } from "next/root-params";
import styles from "@/app/[locale]/not-found.module.css";
import { getMessages } from "@/features/language/getMessages";
import { defaultLocale, isLocale } from "@/features/language/locales";

export default async function NotFoundPage() {
  const requested = await readLocale();
  const locale = isLocale(requested) ? requested : defaultLocale;
  const { notFound } = getMessages(locale);

  return (
    <div className={styles.message}>
      <h1>{notFound.title}</h1>
      <p>{notFound.text}</p>
      <Link className={styles.back} href={`/${locale}`}>
        {notFound.back}
      </Link>
    </div>
  );
}
