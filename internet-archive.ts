import type { FilmRecord, FilmSourceLinks, VideoSource } from "@/lib/types";

function normalizeArchivePathSegment(value: string) {
  return value
    .split("/")
    .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
    .join("/");
}

export function getInternetArchivePlayerUrl(internetArchive: FilmRecord["internetArchive"]) {
  const directFileUrl = internetArchive.directFileUrl?.trim();

  if (directFileUrl) {
    const match = directFileUrl.match(/^https:\/\/archive\.org\/download\/([^/]+)\/(.+)$/i);

    if (match) {
      const [, itemId, filePath] = match;
      return `https://archive.org/embed/${encodeURIComponent(itemId)}/${normalizeArchivePathSegment(filePath)}`;
    }
  }

  return internetArchive.embedUrl;
}

function isVideoFileUrl(url: string) {
  return /\.(mp4|m4v|webm|ogv|ogg)(?:$|[?#])/i.test(url);
}

function getYouTubeEmbedUrl(url: string) {
  try {
    const parsed = new URL(url);

    if (parsed.hostname.includes("youtu.be")) {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }

    if (parsed.hostname.includes("youtube.com")) {
      const id = parsed.searchParams.get("v");
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
  } catch {
    return null;
  }

  return null;
}

function looksLikeCommonsVideo(url: string) {
  if (!/wikimedia\.org|wikipedia\.org/i.test(url)) {
    return false;
  }

  try {
    return isVideoFileUrl(decodeURIComponent(url));
  } catch {
    return isVideoFileUrl(url);
  }
}

function pushVideoSource(sources: VideoSource[], source: VideoSource) {
  if (sources.some((entry) => entry.provider === source.provider && entry.href === source.href)) {
    return;
  }

  sources.push(source);
}

export function buildFilmVideoSources({
  internetArchive,
  sourceLinks
}: {
  internetArchive: FilmRecord["internetArchive"];
  sourceLinks: FilmSourceLinks;
}) {
  const sources: VideoSource[] = [];
  const internetArchiveHref = internetArchive.sourceUrl || internetArchive.directFileUrl || internetArchive.embedUrl;

  if (internetArchiveHref) {
    pushVideoSource(sources, {
      id: "internet-archive",
      provider: "internet_archive",
      label: "Internet Archive",
      href: internetArchiveHref,
      embedUrl: getInternetArchivePlayerUrl(internetArchive),
      isPrimary: true
    });
  }

  const youtubeUrl = sourceLinks.youtube;

  if (youtubeUrl) {
    pushVideoSource(sources, {
      id: "youtube",
      provider: "youtube",
      label: "YouTube",
      href: youtubeUrl,
      embedUrl: getYouTubeEmbedUrl(youtubeUrl),
      isPrimary: false
    });
  }

  const commonsCandidates = [
    sourceLinks.wikimedia,
    sourceLinks.wikimediaCommons,
    sourceLinks.wikimediaVideo,
    sourceLinks.commonsVideo,
    sourceLinks.commonsMedia,
    sourceLinks.commons
  ].filter((value): value is string => Boolean(value));

  const commonsUrl = commonsCandidates.find((candidate) => looksLikeCommonsVideo(candidate));

  if (commonsUrl) {
    pushVideoSource(sources, {
      id: "wikimedia-commons",
      provider: "wikimedia_commons",
      label: "Wikimedia Commons",
      href: commonsUrl,
      embedUrl: isVideoFileUrl(commonsUrl) ? commonsUrl : null,
      isPrimary: false
    });
  }

  return sources;
}
