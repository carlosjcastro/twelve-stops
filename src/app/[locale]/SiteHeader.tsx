import Link from "next/link";
import styles from "@/app/[locale]/SiteHeader.module.css";
import { getMessages } from "@/features/language/getMessages";
import { LanguageSwitch } from "@/features/language/LanguageSwitch";
import type { Locale } from "@/features/language/locales";

interface SiteHeaderProps {
  locale: Locale;
}

export function SiteHeader({ locale }: SiteHeaderProps) {
  const { metadata, navigation } = getMessages(locale);

  return (
    <>
      <a className={styles.skip} href="#content">
        {navigation.skipToContent}
      </a>
      <header className={styles.header}>
        <Link className={styles.name} href={`/${locale}`}>
          {metadata.title}
        </Link>
        <LanguageSwitch current={locale} label={navigation.changeLanguage} />
      </header>
    </>
  );
}
