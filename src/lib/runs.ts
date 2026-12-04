// Typed accessors over the Strava-derived run dataset in src/data/runs.json.
//
// runs.json is generated from Strava (route maps decoded from GPS polylines,
// elevation/heart-rate profiles from activity streams). To refresh or enrich
// more runs, see scripts/README-strava.md.
//
// Photos attach separately via src/data/run-photos.json → public/running/photos/
// and are never overwritten by a Strava refresh.

import runsData from "@/data/runs.json";
import runPhotos from "@/data/run-photos.json";
import runVideosData from "@/data/run-videos.json";
import stravaMeta from "@/data/strava-meta.json";
import { parseRunVideos, type RunVideo } from "@/lib/run-videos";
import { races, raceTimeLabel } from "@/lib/running";

export type RunMap = { viewBox: string; path: string };

export type ElevationProfile = {
  viewBox: string;
  area: string;
  line: string;
  min: number;
  max: number;
};

export type HeartRateProfile = {
  viewBox: string;
  area: string;
  line: string;
  avg: number;
  max: number;
};

export type Run = {
  id: string;
  name: string;
  description: string | null;
  sport: string;
  date: string; // ISO local, e.g. "2026-08-02T05:41:07"
  gearId: string | null;
  isTrainer: boolean;
  isCommute: boolean;
  distance: number; // metres
  movingTime: number; // seconds
  elapsedTime: number;
  elevationGain: number; // metres
  avgSpeed: number; // m/s
  maxSpeed: number;
  calories: number | null;
  avgCadence: number | null; // spm (one leg)
  relativeEffort: number | null;
  kudos: number;
  achievements: number;
  prCount: number;
  pace: string | null; // "5:03" min/km
  duration: string | null; // "1:59:15"
  map: RunMap | null;
  elevation: ElevationProfile | null;
  hr: HeartRateProfile | null;
  photos: string[]; // filenames in public/running/photos/
  video: RunVideo | null;
};

// Merge user-supplied photos (keyed by Strava activity id) onto each run.
const photoMap = runPhotos as unknown as Record<string, string[]>;
const videoMap = parseRunVideos(runVideosData as Record<string, unknown>);

const rawRuns = (Array.isArray(runsData) ? runsData : []) as Omit<Run, "photos" | "video">[];

export const runs: Run[] = rawRuns.map((r) => ({
  ...r,
  photos: Array.isArray(photoMap[r.id]) ? photoMap[r.id] : [],
  video: videoMap[r.id] ?? null,
}));

// Runs only (excludes the handful of walks/hikes/rides also on Strava).
export const runsOnly = runs.filter((r) => r.sport === "Run");

export const hasRunData = runsOnly.length > 0;

// Shoe metadata keyed by Strava gear id.
export const gearById: Record<string, { model: string; label: string }> = {
  "31577296": { model: "ASICS Gel-Nimbus 27", label: "Daily trainer" },
  "31160220": { model: "ASICS Novablast 5", label: "Race day" },
  "31050860": { model: "Adidas Duramo SL", label: "Easy days" },
  "29723521": { model: "Barefoot", label: "No shoes" },
  "33825735": { model: "ASICS Gel-Nimbus 27", label: "Daily trainer" },
  "33825748": { model: "ASICS Novablast 5", label: "Race day" },
};

export type RunMonth = {
  key: string; // "2026-08"
  label: string; // "August 2026"
  runs: Run[];
  distanceKm: number;
  elevation: number;
  count: number;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// Group a list of runs into months, newest month first.
export function groupByMonth(list: Run[]): RunMonth[] {
  const map = new Map<string, Run[]>();
  for (const r of list) {
    const key = r.date.slice(0, 7);
    if (!map.has(key)) map.set(key, []);
    map.get(key)!.push(r);
  }
  return [...map.entries()]
    .sort((a, b) => (a[0] < b[0] ? 1 : -1))
    .map(([key, rs]) => {
      const [y, m] = key.split("-");
      return {
        key,
        label: `${MONTHS[Number(m) - 1]} ${y}`,
        runs: rs,
        count: rs.length,
        distanceKm: rs.reduce((s, r) => s + r.distance, 0) / 1000,
        elevation: Math.round(rs.reduce((s, r) => s + r.elevationGain, 0)),
      };
    });
}

/** Month-by-month distance (km) from live Strava data, chronological. */
export function monthlyDistanceKm(
  list: Run[] = runsOnly,
  now = new Date(),
): { key: string; label: string; km: number; longestKm: number; complete: boolean }[] {
  const months = groupByMonth(list).slice().reverse();
  const currentKey = kolkataDateISO(now).slice(0, 7);
  return months.map((m) => ({
    key: m.key,
    label: `${MONTHS[Number(m.key.split("-")[1]) - 1].slice(0, 3)} '${m.key.slice(2, 4)}`,
    km: Math.round(m.distanceKm),
    longestKm: Math.round(Math.max(...m.runs.map((r) => r.distance / 1000), 0) * 10) / 10,
    /** Current Asia/Kolkata month is still in progress. */
    complete: m.key < currentKey,
  }));
}

/** "5:03" → seconds per km */
export function parsePace(pace: string | null): number | null {
  if (!pace) return null;
  const parts = pace.split(":").map(Number);
  if (parts.length !== 2 || parts.some((n) => Number.isNaN(n))) return null;
  return parts[0] * 60 + parts[1];
}

export function formatPace(secPerKm: number): string {
  const m = Math.floor(secPerKm / 60);
  const s = Math.round(secPerKm % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function median(nums: number[]): number {
  const s = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

/** Monthly median pace (sec/km) for runs ≥ minKm — chronological. */
export function monthlyMedianPace(
  list: Run[] = runsOnly,
  minKm = 5,
): { key: string; label: string; paceSec: number; pace: string; count: number }[] {
  const byMonth = new Map<string, number[]>();
  for (const r of list) {
    if (r.distance < minKm * 1000) continue;
    const sec = parsePace(r.pace);
    if (sec == null) continue;
    const key = r.date.slice(0, 7);
    if (!byMonth.has(key)) byMonth.set(key, []);
    byMonth.get(key)!.push(sec);
  }
  return [...byMonth.entries()]
    .sort((a, b) => (a[0] < b[0] ? -1 : 1))
    .map(([key, secs]) => {
      const [y, m] = key.split("-");
      const paceSec = Math.round(median(secs));
      return {
        key,
        label: `${MONTHS[Number(m) - 1].slice(0, 3)} '${y.slice(2)}`,
        paceSec,
        pace: formatPace(paceSec),
        count: secs.length,
      };
    });
}

/** Chronological distance PRs (each time the longest run grows). */
export function longestRunProgression(
  list: Run[] = runsOnly,
): { date: string; label: string; km: number; name: string }[] {
  const sorted = [...list].sort((a, b) => (a.date < b.date ? -1 : 1));
  let max = 0;
  const out: { date: string; label: string; km: number; name: string }[] = [];
  for (const r of sorted) {
    const km = r.distance / 1000;
    if (km > max + 0.05) {
      max = km;
      out.push({
        date: r.date.slice(0, 10),
        label: fmtDay(r.date),
        km: Math.round(km * 10) / 10,
        name: r.name,
      });
    }
  }
  return out;
}

/** ISO-week buckets for the last `weeks` weeks (oldest → newest). */
export function weeklyConsistency(
  list: Run[] = runsOnly,
  weeks = 16,
): { key: string; label: string; days: number; count: number; km: number }[] {
  const byWeek = new Map<string, { days: Set<string>; count: number; km: number }>();

  for (const r of list) {
    const d = new Date(r.date.slice(0, 10) + "T12:00:00");
    if (Number.isNaN(d.getTime())) continue;
    // ISO week: Thursday-based year
    const tmp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = tmp.getUTCDay() || 7;
    tmp.setUTCDate(tmp.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil(((tmp.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
    const key = `${tmp.getUTCFullYear()}-W${String(weekNo).padStart(2, "0")}`;
    if (!byWeek.has(key)) byWeek.set(key, { days: new Set(), count: 0, km: 0 });
    const bucket = byWeek.get(key)!;
    bucket.days.add(r.date.slice(0, 10));
    bucket.count += 1;
    bucket.km += r.distance / 1000;
  }

  const keys = [...byWeek.keys()].sort();
  const recent = keys.slice(-weeks);
  // Fill gaps so empty weeks show as 0
  if (recent.length === 0) return [];

  return recent.map((key) => {
    const b = byWeek.get(key)!;
    const weekNum = key.split("-W")[1];
    return {
      key,
      label: `W${weekNum}`,
      days: b.days.size,
      count: b.count,
      km: Math.round(b.km),
    };
  });
}

/** Pick a run by Strava id, or the longest run as a fallback for hero route art. */
export function findRunById(id: string | undefined): Run | undefined {
  if (!id) return undefined;
  return runs.find((r) => r.id === id);
}

/** Prefer finish-line photo, then medal, otherwise first attached photo. */
export function primaryPhoto(photos: string[]): string | null {
  if (photos.length === 0) return null;
  return (
    photos.find((p) => /finish/i.test(p)) ??
    photos.find((p) => /medal/i.test(p)) ??
    photos[0]
  );
}

export function photoSrc(filename: string): string {
  return `/running/photos/${filename}`;
}

export function longestRun(list: Run[] = runsOnly): Run | undefined {
  if (list.length === 0) return undefined;
  return list.reduce((best, r) => (r.distance > best.distance ? r : best));
}

export type HeadlineStat = { value: string; label: string; hint?: string };
export type HeadlineRecord = { value: string; label: string; note: string };

/** Live totals from runs.json — used by the hero so Strava syncs update the page. */
export function headlineStats(list: Run[] = runsOnly): HeadlineStat[] {
  if (list.length === 0) return [];

  const km = list.reduce((s, r) => s + r.distance, 0) / 1000;
  const elev = Math.round(list.reduce((s, r) => s + r.elevationGain, 0));
  const hours = list.reduce((s, r) => s + r.movingTime, 0) / 3600;
  const days = new Set(list.map((r) => r.date.slice(0, 10))).size;
  const dates = list.map((r) => r.date.slice(0, 10)).sort();
  const spanMs =
    new Date(`${dates[dates.length - 1]}T12:00:00`).getTime() -
    new Date(`${dates[0]}T12:00:00`).getTime();
  const weeks = Math.max(1, spanMs / (7 * 86400000));
  const kmPerWeek = Math.round(km / weeks);

  return [
    {
      value: `${Math.round(km)} km`,
      label: "Distance run",
      hint: `Across ${list.length} runs`,
    },
    {
      value: `${list.length}`,
      label: "Runs logged",
      hint: `${days} different days out`,
    },
    {
      value: `${Math.round(hours)} h`,
      label: "Time on feet",
      hint: `~${kmPerWeek} km every week`,
    },
    {
      value: `${elev.toLocaleString("en-US")} m`,
      label: "Elevation climbed",
      hint: "From Strava elevation",
    },
  ];
}


/** Day-level training consistency for heatmap (runs only, authentic dates). */
export function activityHeatmap(
  list: Run[] = runsOnly,
  days = 126,
): { date: string; count: number; km: number; level: 0 | 1 | 2 | 3 | 4 }[] {
  if (list.length === 0) return [];

  const byDay = new Map<string, { count: number; km: number }>();
  for (const r of list) {
    const key = r.date.slice(0, 10);
    const cur = byDay.get(key) ?? { count: 0, km: 0 };
    cur.count += 1;
    cur.km += r.distance / 1000;
    byDay.set(key, cur);
  }

  const latest = [...byDay.keys()].sort().at(-1);
  if (!latest) return [];

  const end = new Date(`${latest}T12:00:00`);
  const start = new Date(end);
  start.setDate(start.getDate() - (days - 1));

  // Align to Monday so the grid reads as weeks × weekdays.
  const startDay = (start.getDay() + 6) % 7;
  start.setDate(start.getDate() - startDay);

  const out: { date: string; count: number; km: number; level: 0 | 1 | 2 | 3 | 4 }[] = [];
  const cursor = new Date(start);
  const endPad = new Date(end);
  const endDay = (endPad.getDay() + 6) % 7;
  endPad.setDate(endPad.getDate() + (6 - endDay));

  while (cursor <= endPad) {
    const y = cursor.getFullYear();
    const m = String(cursor.getMonth() + 1).padStart(2, "0");
    const d = String(cursor.getDate()).padStart(2, "0");
    const key = `${y}-${m}-${d}`;
    const bucket = byDay.get(key);
    const count = bucket?.count ?? 0;
    const km = bucket?.km ?? 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (count > 0) {
      if (km >= 15 || count >= 2) level = 4;
      else if (km >= 10) level = 3;
      else if (km >= 5) level = 2;
      else level = 1;
    }
    out.push({ date: key, count, km: Math.round(km * 10) / 10, level });
    cursor.setDate(cursor.getDate() + 1);
  }

  return out;
}

/** Overlay the live longest run onto the static PR strip. */
export function withLiveLongest(
  records: HeadlineRecord[],
  list: Run[] = runsOnly,
): HeadlineRecord[] {
  const longest = longestRun(list);
  if (!longest) return records;
  const km = (longest.distance / 1000).toFixed(1);
  return records.map((rec) =>
    rec.label === "Longest run"
      ? {
          value: `${km} km`,
          label: rec.label,
          note: `${longest.name} · ${fmtDay(longest.date)}`,
        }
      : rec,
  );
}

function parseRaceTime(time: string): number {
  const cleaned = time.replace(/^sub-?\s*/i, "").trim();
  const parts = cleaned.split(":").map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  // Editorial shorthand H:MM (e.g. Sub-1:42 half, Sub-4:16 marathon).
  if (parts.length === 2 && parts.every((n) => !Number.isNaN(n)) && parts[0] <= 12) {
    return parts[0] * 3600 + parts[1] * 60;
  }
  if (parts.length === 2 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] * 60 + parts[1];
  }
  return Number.POSITIVE_INFINITY;
}

function raceBestTime(race: (typeof races)[number]): string {
  return raceTimeLabel(race).time;
}

/** Best half marathon from the editorial race list (chip when available). */
export function withLiveHalfMarathon(records: HeadlineRecord[]): HeadlineRecord[] {
  const halves = races.filter((race) => /half/i.test(race.distance));
  let best = halves[0];
  let bestSec = best ? parseRaceTime(raceBestTime(best)) : Number.POSITIVE_INFINITY;

  for (const race of halves.slice(1)) {
    const sec = parseRaceTime(raceBestTime(race));
    if (sec < bestSec) {
      best = race;
      bestSec = sec;
    }
  }

  if (!best) return records;

  return records.map((rec) =>
    rec.label === "Half marathon"
      ? {
          value: raceBestTime(best),
          label: rec.label,
          note: `${best.name} · ${best.date}`,
        }
      : rec,
  );
}

/** Best marathon from the editorial race list (chip when available). */
export function withLiveMarathon(records: HeadlineRecord[]): HeadlineRecord[] {
  const fulls = races.filter((race) => /full marathon|marathon/i.test(race.distance) && !/half/i.test(race.distance));
  let best = fulls[0];
  let bestSec = best ? parseRaceTime(raceBestTime(best)) : Number.POSITIVE_INFINITY;

  for (const race of fulls.slice(1)) {
    const sec = parseRaceTime(raceBestTime(race));
    if (sec < bestSec) {
      best = race;
      bestSec = sec;
    }
  }

  if (!best) return records;

  return records.map((rec) =>
    rec.label === "Marathon"
      ? {
          value: raceBestTime(best),
          label: rec.label,
          note: `${best.name} · ${best.date}`,
        }
      : rec,
  );
}

/** Best 10K from the editorial race list (chip time when recorded). */
export function withLive10K(records: HeadlineRecord[]): HeadlineRecord[] {
  const tens = races.filter((race) => /^10K$/i.test(race.distance.trim()));
  let best = tens[0];
  let bestSec = best ? parseRaceTime(raceBestTime(best)) : Number.POSITIVE_INFINITY;

  for (const race of tens.slice(1)) {
    const sec = parseRaceTime(raceBestTime(race));
    if (sec < bestSec) {
      best = race;
      bestSec = sec;
    }
  }

  if (!best) return records;

  const paceSec = Math.round(bestSec / 10);
  const pace = `${Math.floor(paceSec / 60)}:${String(paceSec % 60).padStart(2, "0")} /km`;

  return records.map((rec) => {
    if (rec.label === "10K") {
      return {
        value: raceBestTime(best),
        label: rec.label,
        note: `${best.name} · ${best.date}`,
      };
    }
    if (rec.label === "10K race pace") {
      return {
        value: pace,
        label: rec.label,
        note: `${best.name} · ${best.date}`,
      };
    }
    return rec;
  });
}

// Formatting helpers.
export const fmtKm = (m: number) => (m / 1000).toFixed(2);

export const KOLKATA_TZ = "Asia/Kolkata";

/** YYYY-MM-DD in Asia/Kolkata. */
export function kolkataDateISO(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: KOLKATA_TZ,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

/** Weekday 0=Mon … 6=Sun in Asia/Kolkata. */
export function kolkataWeekdayIndex(now = new Date()): number {
  const label = new Intl.DateTimeFormat("en-US", {
    timeZone: KOLKATA_TZ,
    weekday: "short",
  }).format(now);
  const map: Record<string, number> = {
    Mon: 0,
    Tue: 1,
    Wed: 2,
    Thu: 3,
    Fri: 4,
    Sat: 5,
    Sun: 6,
  };
  return map[label] ?? 0;
}

export function fmtDay(iso: string): string {
  // Activity timestamps are local wall-clock strings; avoid shifting TZ.
  const bare = iso.length >= 10 ? iso.slice(0, 10) : iso;
  const d = new Date(`${bare}T12:00:00`);
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    timeZone: KOLKATA_TZ,
  });
}

export function fmtTimeOfDay(iso: string): string {
  const hour = Number(iso.slice(11, 13));
  if (Number.isNaN(hour)) return "";
  if (hour < 12) return "Morning";
  if (hour < 17) return "Afternoon";
  if (hour < 21) return "Evening";
  return "Night";
}

/** Latest five run activities, newest first. */
export function latestRuns(limit = 5, list: Run[] = runsOnly): Run[] {
  return [...list].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, limit);
}

/** Last successful Strava sync timestamp (written by scripts/fetch-strava.mjs). */
export function stravaSyncedAt(): string | null {
  const raw = (stravaMeta as { syncedAt?: string }).syncedAt;
  return raw || null;
}

export function formatStravaSyncedAt(iso: string | null = stravaSyncedAt()): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleString("en-GB", {
    timeZone: KOLKATA_TZ,
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}
