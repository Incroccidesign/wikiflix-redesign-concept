import type { Locale, LocalizedString } from "@/lib/types";

export const defaultLocale = "en";

export const supportedLocales = ["en", "it", "fr", "es", "de", "pt"] as const;

export function getLocalizedText(
  value?: Partial<LocalizedString> | null,
  locale: Locale = defaultLocale,
  fallback = ""
) {
  const directValue = value?.[locale] || value?.en;

  if (directValue) {
    return directValue;
  }

  const nestedLabel = (value as { label?: Partial<LocalizedString> } | null | undefined)?.label;

  return nestedLabel?.[locale] || nestedLabel?.en || fallback || "";
}

export const dictionary = {
  en: {
    about: "About",
    sources: "Sources",
    github: "GitHub",
    searchPlaceholder: "Search films, directors, years...",
    all: "All",
    clearSearch: "Clear search",
    clearFilter: "Clear filter",
    advancedFilters: "Advanced filters",
    searchResults: "Search results",
    source: "Source",
    rights: "Rights",
    sound: "Sound",
    dataQuality: "Data quality",
    yearUnknown: "Year unknown",
    claimedPublicDomain: "Claimed public domain",
    needsManualReview: "Needs manual review",
    internetArchive: "Internet Archive"
  }
} as const;
