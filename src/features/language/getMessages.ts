import type { Locale } from "@/features/language/locales";
import { en, type Messages } from "@/features/language/messages/en";
import { es } from "@/features/language/messages/es";

const messagesByLocale: Record<Locale, Messages> = { en, es };

export function getMessages(locale: Locale): Messages {
  return messagesByLocale[locale];
}
