"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "@/features/language/LanguageSwitch.module.css";
import type { Locale } from "@/features/language/locales";

interface LanguageSwitchProps {
  current: Locale;
  label: string;
}

const otherLocale: Record<Locale, Locale> = { en: "es", es: "en" };

export function LanguageSwitch({ current, label }: LanguageSwitchProps) {
  const target = otherLocale[current];
  const samePage = usePathname().replace(`/${current}`, `/${target}`);

  return (
    <Link className={styles.link} href={samePage} hrefLang={target} lang={target}>
      {label}
    </Link>
  );
}
