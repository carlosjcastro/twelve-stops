import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import type { ReactNode } from "react";
import { SiteHeader } from "@/app/[locale]/SiteHeader";
import { getMessages } from "@/features/language/getMessages";
import { isLocale } from "@/features/language/locales";
import { barlow } from "@/shared/fonts/barlow";
import "@/shared/styles/globals.css";

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  return {
    ...getMessages(locale).metadata,
    alternates: { languages: { en: "/en", es: "/es", "x-default": "/en" } },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  await connection();

  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html lang={locale} className={barlow.variable}>
      <body>
        <SiteHeader locale={locale} />
        <main id="content">{children}</main>
      </body>
    </html>
  );
}
