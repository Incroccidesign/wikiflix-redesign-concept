export type SourcePlatform = "internet_archive" | "commons" | "youtube";

export type SourceOption = {
  value: SourcePlatform;
  label: string;
  property: string;
  hint: string;
};

export type ResolvedSourceStatement = {
  isValid: boolean;
  label: string;
  property: string;
  source: SourcePlatform;
  value: string;
};

export const SOURCE_OPTIONS: SourceOption[] = [
  {
    value: "internet_archive",
    label: "Internet Archive",
    property: "P724",
    hint: "Paste the Internet Archive item page URL."
  },
  {
    value: "commons",
    label: "Wikimedia Commons",
    property: "P10",
    hint: "Paste the Wikimedia Commons file page URL."
  },
  {
    value: "youtube",
    label: "YouTube",
    property: "P1651",
    hint: "Paste the YouTube video URL."
  }
] as const;

function parseYoutubeId(rawValue: string) {
  try {
    const url = new URL(rawValue);

    if (url.hostname.includes("youtu.be")) {
      return url.pathname.replace(/^\/+/, "").split("/")[0] ?? "";
    }

    if (url.searchParams.get("v")) {
      return url.searchParams.get("v") ?? "";
    }

    const segments = url.pathname.split("/").filter(Boolean);
    const embedIndex = segments.findIndex((segment) => segment === "embed" || segment === "shorts" || segment === "live");

    if (embedIndex >= 0) {
      return segments[embedIndex + 1] ?? "";
    }

    return "";
  } catch {
    return "";
  }
}

function parseInternetArchiveId(rawValue: string) {
  try {
    const url = new URL(rawValue);
    const segments = url.pathname.split("/").filter(Boolean);
    const detailsIndex = segments.indexOf("details");
    const downloadIndex = segments.indexOf("download");

    if (detailsIndex >= 0) {
      return segments[detailsIndex + 1] ?? "";
    }

    if (downloadIndex >= 0) {
      return segments[downloadIndex + 1] ?? "";
    }

    return "";
  } catch {
    return "";
  }
}

function parseCommonsFileName(rawValue: string) {
  try {
    const url = new URL(rawValue);
    const pathname = decodeURIComponent(url.pathname);
    const segments = pathname.split("/").filter(Boolean);

    if (pathname.includes("/wiki/File:")) {
      return pathname.split("/wiki/File:")[1] ?? "";
    }

    if (pathname.includes("/wiki/Special:Redirect/file/")) {
      return pathname.split("/wiki/Special:Redirect/file/")[1] ?? "";
    }

    const commonsIndex = segments.indexOf("commons");

    if (commonsIndex >= 0) {
      if (segments[commonsIndex + 1] === "thumb") {
        return segments[commonsIndex + 4] ?? "";
      }

      const maybeFileName = segments[segments.length - 1] ?? "";
      return maybeFileName.startsWith("File:") ? maybeFileName.replace(/^File:/, "") : maybeFileName;
    }

    return "";
  } catch {
    return "";
  }
}

export function extractSourceValue(source: SourcePlatform, rawValue: string) {
  if (!rawValue.trim()) {
    return "";
  }

  switch (source) {
    case "youtube":
      return parseYoutubeId(rawValue.trim());
    case "internet_archive":
      return parseInternetArchiveId(rawValue.trim());
    case "commons":
      return parseCommonsFileName(rawValue.trim());
    default:
      return "";
  }
}

export function getSourceOption(source: SourcePlatform) {
  return SOURCE_OPTIONS.find((option) => option.value === source) ?? SOURCE_OPTIONS[0];
}

export function resolveSourceStatement(source: SourcePlatform, rawValue: string): ResolvedSourceStatement {
  const option = getSourceOption(source);
  const value = extractSourceValue(source, rawValue);

  return {
    isValid: value.length > 0,
    label: option.label,
    property: option.property,
    source,
    value
  };
}
