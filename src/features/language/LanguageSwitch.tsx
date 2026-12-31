import Link from "next/link";
import styles from "@/features/language/LanguageSwitch.module.css";
import type { Locale } from "@/features/language/locales";

interface LanguageSwitchProps {
  current: Locale;
  label: string;
}

const otherLocale: Record<Locale, Locale> = { en: "es", es: "en" };

export function LanguageSwitch({ current, label }: LanguageSwitchProps) {
  const target = otherLocale[current];

  return (
    <Link className={styles.link} href={`/${target}`} hrefLang={target} lang={target}>
      {label}
    </Link>
  );
}
