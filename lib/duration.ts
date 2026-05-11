import type { FilmRecord } from "@/lib/types";
import { durationOverrides } from "@/lib/duration-overrides";

const MIN_PLAUSIBLE_DURATION_MINUTES = 3;
const MAX_PLAUSIBLE_DURATION_MINUTES = 300;
const MAX_PLAUSIBLE_DURATION_SECONDS = MAX_PLAUSIBLE_DURATION_MINUTES * 60;

type DurationNormalizationKind =
  | "missing"
  | "invalid"
  | "minutes"
  | "seconds"
  | "too_short"
  | "too_long";

export type DurationNormalizationResult = {
  minutes: number | null;
  kind: DurationNormalizationKind;
  rawValue: unknown;
};

type DurationInput = {
  slug?: string | null;
  durationMinutes?: unknown;
};

function roundSecondsToMinutes(seconds: number): number {
  return Math.max(MIN_PLAUSIBLE_DURATION_MINUTES, Math.round(seconds / 60));
}

export function normalizeDurationToMinutes(rawValue: unknown): DurationNormalizationResult {
  if (rawValue === null || rawValue === undefined || rawValue === "") {
    return { minutes: null, kind: "missing", rawValue };
  }

  const numericValue =
    typeof rawValue === "number"
      ? rawValue
      : typeof rawValue === "string"
        ? Number.parseFloat(rawValue.trim())
        : Number.NaN;

  if (!Number.isFinite(numericValue)) {
    return { minutes: null, kind: "invalid", rawValue };
  }

  const normalizedValue = Math.round(numericValue);

  if (normalizedValue < MIN_PLAUSIBLE_DURATION_MINUTES) {
    return { minutes: null, kind: "too_short", rawValue };
  }

  if (normalizedValue <= MAX_PLAUSIBLE_DURATION_MINUTES) {
    return { minutes: normalizedValue, kind: "minutes", rawValue };
  }

  if (normalizedValue <= MAX_PLAUSIBLE_DURATION_SECONDS) {
    return {
      minutes: roundSecondsToMinutes(normalizedValue),
      kind: "seconds",
      rawValue
    };
  }

  return { minutes: null, kind: "too_long", rawValue };
}

export function getDisplayDurationMinutes(input: DurationInput): number | null {
  if (input.slug) {
    const override = durationOverrides[input.slug as keyof typeof durationOverrides];
    if (typeof override === "number") {
      return override;
    }
  }

  return normalizeDurationToMinutes(input.durationMinutes).minutes;
}

export function getFilmDisplayDurationMinutes(film: Pick<FilmRecord, "displayDurationMinutes" | "durationMinutes">) {
  if (typeof film.displayDurationMinutes === "number") {
    return film.displayDurationMinutes;
  }

  return normalizeDurationToMinutes(film.durationMinutes).minutes;
}

export function formatDurationLabel(minutes: number | null | undefined): string | null {
  if (!minutes || minutes < MIN_PLAUSIBLE_DURATION_MINUTES) {
    return null;
  }

  return `${minutes} min`;
}
