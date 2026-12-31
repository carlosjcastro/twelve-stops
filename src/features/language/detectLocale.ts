import { defaultLocale, isLocale, type Locale } from "@/features/language/locales";

interface LanguagePreference {
  language: string;
  weight: number;
}

function parsePreference(entry: string): LanguagePreference {
  const [tag = "", ...parameters] = entry.trim().split(";");
  const quality = parameters.find((parameter) => parameter.trim().startsWith("q="));
  const weight = quality ? Number(quality.trim().slice(2)) : 1;

  return {
    language: tag.split("-")[0]?.toLowerCase() ?? "",
    weight: Number.isFinite(weight) ? weight : 0,
  };
}

export function detectLocale(acceptLanguage: string | null): Locale {
  const preferences = (acceptLanguage ?? "")
    .split(",")
    .map(parsePreference)
    .filter(({ weight }) => weight > 0)
    .sort((first, second) => second.weight - first.weight);

  for (const { language } of preferences) {
    if (isLocale(language)) return language;
  }

  return defaultLocale;
}
