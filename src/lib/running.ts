// ---------------------------------------------------------------------------
// Running journey content — single source of truth for /running.
//
// Stats/timeline/races were seeded from Strava (athlete 202080481),
// Jan 2026 → Aug 2026. Photos plug in later via src/data/run-photos.json
// (filenames in public/running/photos/) without touching this file.
// ---------------------------------------------------------------------------

import { profile } from "@/lib/resume";

export const runningProfile = {
  brand: "Running",
  name: profile.name,
  kicker: "Running",
  headline: "Built one mile at a time.",
  intro:
    "I started running in early 2026. I log most of my training on Strava, race when I can, and keep this page as a simple record of the work.",
  stravaUrl: "https://www.strava.com/athletes/202080481",
  since: "Logging since Jan 2026",
  /** Strava activity id for hero route art when runs.json is populated. */
  heroRunId: "20811748125",
  /** Primary editorial photograph on the hub. */
  heroPhoto: "vedanta-finish.jpg",
  heroPhotos: [
    "vedanta-finish.jpg",
    "hitec-finish.jpg",
    "vedanta-india-gate.jpg",
    "hitec-mid.jpg",
  ] as const,
};

/** Official chip vs GPS moving time for display. */
export function raceTimeLabel(race: { chipTime?: string; time: string }): {
  time: string;
  source: "chip" | "gps";
} {
  if (race.chipTime) return { time: race.chipTime, source: "chip" };
  return { time: race.time, source: "gps" };
}

export function parseRaceTimeSec(time: string): number {
  const cleaned = time.replace(/^sub-?\s*/i, "").trim();
  const parts = cleaned.split(":").map(Number);
  if (parts.length === 3 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2 && parts.every((n) => !Number.isNaN(n))) {
    return parts[0] <= 12 ? parts[0] * 3600 + parts[1] * 60 : parts[0] * 60 + parts[1];
  }
  return Number.POSITIVE_INFINITY;
}

export type RunStat = { value: string; label: string; hint?: string };

// Fallback only — the hero prefers live totals from runs.json (see headlineStats).
export const runStats: RunStat[] = [
  { value: "1409 km", label: "Distance run", hint: "Across 157 runs" },
  { value: "157", label: "Runs logged", hint: "From Strava" },
  { value: "160 h", label: "Time on feet", hint: "Moving time" },
  { value: "9,406 m", label: "Elevation climbed", hint: "Cumulative gain" },
];

export type RunRecord = { value: string; label: string; note: string };

/** Fallback PBs — prefer `personalBests()` derived from `races`. */
export const records: RunRecord[] = [
  { value: "4:16:38", label: "Marathon", note: "Hyderabad Hitec Marathon · 1 Nov 2026 · chip" },
  { value: "1:42:34", label: "Half marathon", note: "Vedanta Delhi Half · 18 Oct 2026 · chip" },
  { value: "47:10", label: "10K", note: "Run for Nature · 6 Sep 2026 · chip" },
  { value: "42.5 km", label: "Longest run", note: "Hyderabad Hitec Marathon · 1 Nov 2026 · GPS distance" },
];

// ── Origin chapter (day zero → first double digits) ─────────────────────────
export type OriginBeat = {
  date: string;
  title: string;
  detail: string;
  stat?: string;
};

export const originBeats: OriginBeat[] = [
  {
    date: "Jan 2026",
    title: "Lacing up",
    detail:
      "The honest starting line. Walks, one easy ride, and a body that couldn't finish a loop of the park. The only plan: keep showing up.",
    stat: "Day 0",
  },
  {
    date: "1 Feb 2026",
    title: "First real run — 8 km",
    detail:
      "Opened the account with an 8 km morning run. Slow and heavy-legged — proof the engine just needed building.",
    stat: "8.0 km",
  },
  {
    date: "8 Feb 2026",
    title: "First 10K",
    detail:
      "Double digits before breakfast. A number that had felt impossible a month earlier.",
    stat: "10.0 km",
  },
];

// ── Full journey timeline (kept for reference / archive chapters) ───────────
export type TimelineEntry = {
  date: string;
  kind: "start" | "milestone" | "race" | "present";
  title: string;
  detail: string;
  stat?: string;
};

export const timeline: TimelineEntry[] = [
  {
    date: "Jan 2026",
    kind: "start",
    title: "Lacing up",
    detail:
      "The honest starting line. January was walks, one easy ride, and a body that couldn't run a full loop of the park. No plan beyond a simple one: keep showing up.",
    stat: "Day 0",
  },
  {
    date: "1 Feb 2026",
    kind: "milestone",
    title: "First real run — 8 km",
    detail:
      "Opened the account with an 8 km morning run. Slow and heavy-legged, but the distance was there from day one — proof the engine just needed building.",
    stat: "8.0 km",
  },
  {
    date: "8 Feb 2026",
    kind: "milestone",
    title: "First 10K",
    detail:
      "Double digits for the first time — 10 km before breakfast. A number that had felt impossible a month earlier.",
    stat: "10.0 km",
  },
  {
    date: "15 Feb 2026",
    kind: "milestone",
    title: "Stretching the long run",
    detail:
      "Pushed the long run to 14.5 km and started learning the real craft — how to pace the early kilometres and hold form when it gets hard.",
    stat: "14.5 km",
  },
  {
    date: "29 Mar 2026",
    kind: "race",
    title: "First race bib — The IT-Run Sprint",
    detail:
      "First time on a start line with a bib. Nerves, a crowd, and a clean 10K in 55:17. Racing turned out to be addictive.",
    stat: "10K · 55:17",
  },
  {
    date: "26 Apr 2026",
    kind: "race",
    title: "TCS World 10K",
    detail:
      "Big-city race energy for the first time. The heat bit hard, but I held it together to the line for 59:25 — and learned how much summer pacing matters.",
    stat: "10K · 59:25",
  },
  {
    date: "24 May 2026",
    kind: "race",
    title: "Hyderabad Summer City Slam — 10K PB",
    detail:
      "The day it all clicked. A personal-best 10K at 5:03/km in brutal summer conditions — four minutes faster than the same distance a month before.",
    stat: "10K · 51:11 PB",
  },
  {
    date: "31 May 2026",
    kind: "milestone",
    title: "Learning to run easy",
    detail:
      "A deliberate 16 km held in Zone 2 — training the body to stay relaxed for two hours. The unglamorous easy miles quietly became the foundation for everything.",
    stat: "16.1 km",
  },
  {
    date: "7 Jun 2026",
    kind: "race",
    title: "First half marathon — sub-2:00",
    detail:
      "The big one. Toed the line at the Telangana Run and broke two hours on the very first attempt — 1:59:15. From 'can't finish a lap' to 21.1 km in five months.",
    stat: "21.1 km · 1:59:15",
  },
  {
    date: "Jul 2026",
    kind: "milestone",
    title: "Building the base",
    detail:
      "The biggest month yet — speed sessions (8×800, 8×400), progression runs, a 19 km long run, and back-to-back weeks around 26 km. Training with intent, not just mileage.",
    stat: "≈ 150 km",
  },
  {
    date: "2 Aug 2026",
    kind: "present",
    title: "NMDC dry run — half marathon distance",
    detail:
      "Back out to 21.3 km with 254 m of climbing and 36 personal records in a single morning. The base is set. Now the work turns toward the next start line — and faster times.",
    stat: "21.3 km · 254 m",
  },
  {
    date: "23 Aug 2026",
    kind: "present",
    title: "Sunday long run — new distance PR",
    detail:
      "22.4 km before breakfast on a humid Hyderabad morning. Easy effort, two and a half hours on feet, and a new longest run — proof the base can stretch when the calendar asks.",
    stat: "22.4 km · 2:27",
  },
  {
    date: "30 Aug 2026",
    kind: "race",
    title: "NMDC half — sub-1:50",
    detail:
      "Chip time 1:49:01 at the 15th NMDC Hyderabad Half Marathon. Ten minutes faster than the first half in June — the season goal landed on race morning.",
    stat: "21.1 km · 1:49:01",
  },
  {
    date: "6 Sep 2026",
    kind: "race",
    title: "Run for Nature — 10K PB",
    detail:
      "A new 10K personal best at 47:10 — four minutes faster than City Slam. The race that proved the half base still had speed left.",
    stat: "10K · 47:10 PB",
  },
  {
    date: "27 Sep 2026",
    kind: "race",
    title: "Federal Bank Soldierathon half",
    detail:
      "21.1 km in 1:46:12 — faster than the NMDC chip, another data point that the engine was still climbing into autumn.",
    stat: "21.1 km · 1:46:12",
  },
  {
    date: "18 Oct 2026",
    kind: "race",
    title: "Vedanta Delhi — half PB",
    detail:
      "Vedanta Delhi Half: 1:42:34 chip. Strava GPS was 1:44:13.",
    stat: "1:42:34 chip",
  },
  {
    date: "1 Nov 2026",
    kind: "present",
    title: "First full marathon — Hitec",
    detail:
      "Hitec Marathon: 4:16:38 chip. Strava GPS moving time was 4:14:27 for 42.5 km.",
    stat: "4:16:38 chip",
  },
  {
    date: "6 Dec 2026",
    kind: "race",
    title: "Godavari River Marathon",
    detail:
      "Second full marathon in Bhadrachalam. Official net time 4:37:31 (bib 42078), 30th of 63.",
    stat: "4:37:31 chip",
  },
  {
    date: "20 Dec 2026",
    kind: "race",
    title: "Tata Steel Kolkata 25K",
    detail:
      "Procam Slam 25K in Kolkata. Official chip 2:13:17 (bib 5412), 5:20/km. Overall 974.",
    stat: "2:13:17 chip",
  },
];

// ── Month-by-month progression (fallback when runs.json is empty) ───────────
export type ProgressionMonth = {
  key: string;
  label: string;
  km: number;
  longestKm: number;
};

export const progressionFallback: ProgressionMonth[] = [
  { key: "2026-02", label: "Feb '26", km: 116, longestKm: 14.5 },
  { key: "2026-03", label: "Mar '26", km: 101, longestKm: 12 },
  { key: "2026-04", label: "Apr '26", km: 30, longestKm: 12 },
  { key: "2026-05", label: "May '26", km: 89, longestKm: 16.1 },
  { key: "2026-06", label: "Jun '26", km: 138, longestKm: 21.1 },
  { key: "2026-07", label: "Jul '26", km: 187, longestKm: 19 },
  { key: "2026-08", label: "Aug '26", km: 203, longestKm: 22.4 },
  { key: "2026-09", label: "Sep '26", km: 196, longestKm: 25.3 },
  { key: "2026-10", label: "Oct '26", km: 166, longestKm: 32.9 },
  { key: "2026-11", label: "Nov '26", km: 184, longestKm: 42.5 },
];

// ── Races ───────────────────────────────────────────────────────────────────
export type Race = {
  date: string;
  name: string;
  distance: string;
  time: string;
  note?: string;
  featured?: boolean;
  /** Second hero card — usually the latest race with photos. */
  spotlight?: boolean;
  story?: string;
  /** Optional Strava activity id to pull a route map when available. */
  runId?: string;
  /** Official chip time when it differs from the Strava moving time. */
  chipTime?: string;
  /** Override cover image in public/running/photos/ */
  coverPhoto?: string;
  /** Editorial photos when Strava id is not synced yet (or as override). */
  photos?: string[];
  /** Official chip-time / results page when available. */
  resultUrl?: string;
  /** Downloadable race certificate in public/running/certificates/. */
  certificateUrl?: string;
  /** External event photo gallery (e.g. Memzo finish-line album). */
  eventGallery?: {
    url: string;
    bannerPhoto: string;
    title: string;
    subtitle: string;
  };
};

export const races: Race[] = [
  {
    date: "29 Mar 2026",
    name: "The IT-Run Sprint",
    distance: "10K",
    time: "55:17",
    note: "First bib",
    runId: "17895204432",
  },
  {
    date: "26 Apr 2026",
    name: "TCS World 10K",
    distance: "10K",
    time: "59:25",
    note: "Heat lesson",
    runId: "18259820429",
  },
  {
    date: "24 May 2026",
    name: "Hyderabad Summer City Slam",
    distance: "10K",
    time: "51:11",
    note: "Former 10K PB",
    story: "Four minutes faster than the same distance a month before — 5:03/km in brutal summer heat.",
    runId: "18628386726",
  },
  {
    date: "7 Jun 2026",
    name: "Telangana Run",
    distance: "Half marathon",
    time: "1:59:15",
    note: "First HM · sub-2:00",
    story:
      "From a body that couldn't finish a park loop to 21.1 km under two hours — five months, one stubborn habit, and a first half that broke the tape.",
    runId: "18817317833",
  },
  {
    date: "16 Aug 2026",
    name: "Hyderabad Monsoon Run",
    distance: "16.1 km",
    time: "1:22:35",
    note: "Same pace as City Slam 10K",
    story:
      "16.1 km in 1:22:35 at about 5:03/km at T-Works — same pace as the City Slam 10K, held longer.",
    runId: "19762807960",
    coverPhoto: "monsoon-finish.jpg",
    photos: ["monsoon-stride.jpg", "monsoon-finish.jpg", "monsoon-medals.jpg"],
    resultUrl:
      "https://www.ifinish.in/myresultdetail/LR8npB5a1C3nK6gWWd9yzuB7mUTtOEw1kbqlTQ96UBhkBxZ1PKViEowlGnrEJB3IO_-bzn7H-vrNywW9mH0DuA",
  },
  {
    date: "30 Aug 2026",
    name: "NMDC Hyderabad Half Marathon",
    distance: "Half marathon",
    time: "1:49:01",
    note: "Sub-1:50 breakthrough",
    spotlight: true,
    story:
      "1:49:01 chip at the NMDC Hyderabad Half — first time under 1:50 on an official course.",
    runId: "19956634788",
    chipTime: "1:49:01",
    coverPhoto: "nmdc-finish.jpg",
    photos: ["nmdc-finish.jpg", "nmdc-medal.jpg", "nmdc-celebrate.jpg"],
    resultUrl:
      "https://sportstimingsolutions.in/results?q=eyJlX25hbWUiOiJOTURDIEh5ZGVyYWJhZCBNYXJhdGhvbiAyMDI2IiwiZV9pZCI6OTQxMzUsImJpYk5vIjoiMjM5NzgifQ%3D%3D",
    eventGallery: {
      url: "https://event.memzo.ai/m/my-photo/22723/194999/al35135_B2088775",
      bannerPhoto: "nmdc-memzo-banner.jpg",
      title: "Finish line photos",
      subtitle:
        "Relive the best moments from NMDC Hyderabad Marathon 2026 — tap to browse the full gallery.",
    },
  },
  {
    date: "6 Sep 2026",
    name: "Run for Nature 2026",
    distance: "10K",
    time: "47:10",
    note: "10K PB · sub-48",
    story: "47:10 chip for 10K — current 10K PB, about four minutes faster than City Slam.",
    runId: "20054628774",
    chipTime: "47:10",
  },
  {
    date: "27 Sep 2026",
    name: "Federal Bank Soldierathon",
    distance: "Half marathon",
    time: "1:46:12",
    note: "Faster than NMDC chip",
    story: "1:46:12 GPS moving time — faster than the NMDC chip, still short of the later Delhi PB.",
    runId: "20344850070",
  },
  {
    date: "18 Oct 2026",
    name: "Vedanta Delhi Half Marathon",
    distance: "Half marathon",
    time: "1:44:13",
    chipTime: "1:42:34",
    note: "Half marathon PB",
    story:
      "Half PB: 1:42:34 net chip (bib 5370). Strava GPS was 1:44:13 for 21.4 km. Overall 855 of 11,050.",
    runId: "20628727991",
    coverPhoto: "vedanta-finish.jpg",
    photos: [
      "vedanta-finish.jpg",
      "vedanta-celebrate.jpg",
      "vedanta-india-gate.jpg",
      "vedanta-course.jpg",
    ],
    resultUrl:
      "https://sportstimingsolutions.in/results?q=eyJlX25hbWUiOiJWZWRhbnRhIERlbGhpIEhhbGYgTWFyYXRob24gMjAyNiIsImVfaWQiOjk1MDc1LCJiaWJObyI6IjUzNzAifQ%3D%3D",
    certificateUrl: "/running/certificates/vedanta-delhi-half-2026.pdf",
  },
  {
    date: "25 Oct 2026",
    name: "Times Internet Half Marathon",
    distance: "Half marathon",
    time: "2:37:23",
    note: "Easy effort · tune-up",
    story:
      "Logged as a controlled 21.4 km at 7:21/km — volume and legs for Hitec, not a time trial.",
    runId: "20720045223",
  },
  {
    date: "1 Nov 2026",
    name: "Hyderabad Hitec Marathon",
    distance: "Full marathon",
    time: "4:14:27",
    chipTime: "4:16:38",
    note: "First full marathon",
    featured: true,
    story:
      "First full marathon. Official chip 4:16:38 (bib 40536); Strava GPS moving time 4:14:27 for 42.5 km. Chip is the race PB.",
    runId: "20811748125",
    coverPhoto: "hitec-finish.jpg",
    photos: ["hitec-finish.jpg", "hitec-mid.jpg", "hitec-course.jpg"],
    resultUrl:
      "https://www.mysamay.in/race/results/c6acc89a-9536-4a23-bb3f-41edffff79ac/40536/c5e47f2f-51f2-452d-ab17-5b777cb55fa9",
    certificateUrl: "/running/certificates/hitec-marathon-2026.pdf",
  },
  {
    date: "22 Nov 2026",
    name: "IIT Hyderabad Half Marathon",
    distance: "Half marathon",
    time: "1:48:54",
    note: "Post-marathon half",
    story: "21.1 km in 1:48:54 GPS — two weeks after Hitec.",
    runId: "21078313214",
  },
  {
    date: "6 Dec 2026",
    name: "Godavari River Marathon",
    distance: "Full marathon",
    time: "4:37:31",
    chipTime: "4:37:31",
    note: "Second full marathon",
    story:
      "4:37:31 net chip in Bhadrachalam (bib 42078). Gross time 4:37:35. Overall 30 of 63. Hitec remains the marathon PB.",
    coverPhoto: "godavari-course.jpg",
    photos: [
      "godavari-course.jpg",
      "godavari-stride.jpg",
      "godavari-medal.jpg",
      "godavari-start.jpg",
    ],
    resultUrl:
      "https://ifinish.in/myresultdetail/LjATY_O52vxseTWSyGDdBqo73DM93z4dCqfFmrAIJqcC0JL3sKxf7BVpIgfIwkmWPtPnmbda-rVVvU4skgn5IQ",
  },
  {
    date: "20 Dec 2026",
    name: "Tata Steel Kolkata 25K",
    distance: "25 km",
    time: "2:13:17",
    chipTime: "2:13:17",
    note: "Procam Slam checkpoint",
    story:
      "2:13:17 chip in Kolkata (bib 5412) at 5:20/km. Gun time 2:17:09. Overall 974. Next Procam race is Mumbai.",
    coverPhoto: "kolkata-cover.jpg",
    photos: [
      "kolkata-cover.jpg",
      "kolkata-celebrate.jpg",
      "kolkata-stride.jpg",
      "kolkata-course.jpg",
      "kolkata-pack.jpg",
    ],
    resultUrl:
      "https://sportstimingsolutions.in/results?q=eyJlX25hbWUiOiJUYXRhIFN0ZWVsIFdvcmxkIDI1SyBLb2xrYXRhIDIwMjYiLCJlX2lkIjo5NjI2NSwiYmliTm8iOiI1NDEyIn0%3D",
  },
];

export const featuredRace = races.find((r) => r.featured)!;
export const spotlightRace = races.find((r) => r.spotlight);
export const supportingRaces = races.filter((r) => !r.featured && !r.spotlight);

/** Homepage race stories — latest races with photos. */
export const homepageFeaturedRaces = races.filter((r) =>
  /Vedanta Delhi Half|Hyderabad Hitec Marathon|Godavari River Marathon|Tata Steel Kolkata 25K/i.test(
    r.name,
  ),
);

function bestRace(test: (distance: string) => boolean): Race | null {
  const list = races.filter((r) => test(r.distance));
  if (list.length === 0) return null;
  return list.reduce((best, race) =>
    parseRaceTimeSec(raceTimeLabel(race).time) < parseRaceTimeSec(raceTimeLabel(best).time)
      ? race
      : best,
  );
}

/** Single source of truth for race PBs (chip preferred via raceTimeLabel). */
export function personalBests(): {
  marathon: { race: Race; time: string; source: "chip" | "gps" } | null;
  half: { race: Race; time: string; source: "chip" | "gps" } | null;
  tenK: { race: Race; time: string; source: "chip" | "gps" } | null;
} {
  const wrap = (race: Race | null) =>
    race ? { race, ...raceTimeLabel(race) } : null;
  return {
    marathon: wrap(bestRace((d) => /full marathon/i.test(d))),
    half: wrap(bestRace((d) => /half/i.test(d))),
    tenK: wrap(bestRace((d) => /^10K$/i.test(d.trim()))),
  };
}

export type ProgressionPoint = {
  date: string;
  name: string;
  time: string;
  source: "chip" | "gps";
  seconds: number;
};

/** Chronological race times for progression charts (excludes easy tune-ups). */
export function raceProgression(kind: "half" | "10k"): ProgressionPoint[] {
  const list = races.filter((r) => {
    if (/easy effort/i.test(r.note ?? "")) return false;
    if (kind === "half") return /half/i.test(r.distance);
    return /^10K$/i.test(r.distance.trim());
  });
  return list
    .map((r) => {
      const { time, source } = raceTimeLabel(r);
      return { date: r.date, name: r.name, time, source, seconds: parseRaceTimeSec(time) };
    })
    .sort((a, b) => parseRaceDateLabel(a.date) - parseRaceDateLabel(b.date));
}

const MONTH_INDEX: Record<string, string> = {
  Jan: "01",
  Feb: "02",
  Mar: "03",
  Apr: "04",
  May: "05",
  Jun: "06",
  Jul: "07",
  Aug: "08",
  Sep: "09",
  Oct: "10",
  Nov: "11",
  Dec: "12",
};

/** Parse editorial dates like "18 Oct 2026" or "1 Nov 2026" to epoch ms. */
export function parseRaceDateLabel(label: string): number {
  const m = label.match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4})$/);
  if (!m) return 0;
  const month = MONTH_INDEX[m[2]];
  if (!month) return 0;
  return new Date(`${m[3]}-${month}-${m[1].padStart(2, "0")}T12:00:00+05:30`).getTime();
}

/** Upcoming events still on or after today in Asia/Kolkata. */
export function remainingUpcoming(now = new Date()): UpcomingEvent[] {
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  return upcoming.filter((event) => {
    const ms = parseRaceDateLabel(event.date);
    if (!ms) return true;
    const eventDay = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(ms));
    return eventDay >= today;
  });
}

/** Days until an editorial date label, Asia/Kolkata calendar. */
export function daysUntilDateLabel(label: string, now = new Date()): number {
  const target = parseRaceDateLabel(label);
  if (!target) return 0;
  const todayLabel = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
  const today = new Date(`${todayLabel}T00:00:00+05:30`).getTime();
  const raceDay = new Date(
    new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(target)) + "T00:00:00+05:30",
  ).getTime();
  return Math.max(0, Math.round((raceDay - today) / 86400000));
}

/** Display-name overrides for Strava titles that need editorial cleanup. */
export const runDisplayNames: Record<string, string> = {
  "20054628774": "Run for Nature 2026",
  "20055111169": "Run for Nature — cooldown",
  "19956634788": "NMDC Hyderabad Half Marathon",
  "20628727991": "Vedanta Delhi Half Marathon",
  "20811748125": "Hyderabad Hitec Marathon",
  "20344850070": "Federal Bank Soldierathon",
  "20720045223": "Times Internet Half Marathon",
  "21078313214": "IIT Hyderabad Half Marathon",
};

/** Soft-hide cooldown / duplicate race-day activities from the default archive. */
export const archiveHiddenRunIds = new Set(["20055111169"]);

export function raceForRunId(runId: string | undefined) {
  if (!runId) return undefined;
  return races.find((r) => r.runId === runId);
}

export function chipTimeForRunId(runId: string | undefined): string | undefined {
  return raceForRunId(runId)?.chipTime;
}

export function displayNameForRun(runId: string, fallback: string): string {
  return runDisplayNames[runId] ?? fallback;
}

/** Featured video card in the training chapter. */
export const videoSpotlight = {
  runId: "19858726882",
  title: "Sunday long run",
  date: "23 Aug 2026",
  stat: "22.4 km · 2:26:59",
  story:
    "A humid Hyderabad morning, easy effort, and a new longest run — captured in a short recap from the road.",
};

/** Official results link keyed by Strava activity id. */
export function resultUrlForRunId(runId: string | undefined): string | undefined {
  if (!runId) return undefined;
  return races.find((r) => r.runId === runId)?.resultUrl;
}

// ── Training engine beats ───────────────────────────────────────────────────
export type EngineBeat = {
  date: string;
  title: string;
  detail: string;
  stat?: string;
};

export const engineBeats: EngineBeat[] = [
  {
    date: "31 May 2026",
    title: "Learning to run easy",
    detail:
      "A deliberate 16 km held in Zone 2 — training the body to stay relaxed for two hours. The unglamorous easy miles became the foundation.",
    stat: "16.1 km",
  },
  {
    date: "Jul 2026",
    title: "Building the base",
    detail:
      "Speed sessions (8×800, 8×400), progression runs, a 19 km long run, and weeks around 26 km. Training with intent, not just mileage.",
    stat: "≈ 150 km",
  },
  {
    date: "2 Aug 2026",
    title: "NMDC dry run",
    detail:
      "Back out to 21.3 km with 254 m of climbing. The base is set — next work is the start line, and faster times.",
    stat: "21.3 km · 254 m",
  },
  {
    date: "16 Aug 2026",
    title: "Monsoon 16.1K",
    detail:
      "Held 5:03/km — the City Slam 10K pace — for 16.4 km at T-Works. Same effort, longer tape.",
    stat: "1:22:35 · 5:03/km",
  },
  {
    date: "23 Aug 2026",
    title: "Sunday 22.4K",
    detail:
      "A new longest run at easy effort — 22.4 km in 2:27 before the NMDC half. The engine is stretching, not sprinting.",
    stat: "22.4 km · 6:34/km",
  },
  {
    date: "30 Aug 2026",
    title: "NMDC half marathon",
    detail:
      "1:49:01 — ten minutes off the June half and under the 1:50 target. Corral A, humid air, and a finish-line medal that tasted like the whole season.",
    stat: "1:49:01 · 5:10/km",
  },
  {
    date: "6 Sep 2026",
    title: "Run for Nature 10K",
    detail:
      "47:10 chip — a new 10K PB at 4:43/km. Four minutes faster than City Slam, and the first time under 48.",
    stat: "47:10 · 4:43/km",
  },
  {
    date: "18 Oct 2026",
    title: "Vedanta Delhi half",
    detail:
      "1:42:34 chip — new half PB, well under the NMDC chip. Strava GPS was 1:44:13.",
    stat: "1:42:34 chip",
  },
  {
    date: "1 Nov 2026",
    title: "Hitec full marathon",
    detail:
      "4:16:38 chip — first full marathon. Strava GPS moving time was 4:14:27.",
    stat: "4:16:38 chip",
  },
  {
    date: "6 Dec 2026",
    title: "Godavari River Marathon",
    detail: "4:37:31 net chip — second full marathon. Overall 30 of 63.",
    stat: "4:37:31 chip",
  },
  {
    date: "20 Dec 2026",
    title: "Tata Steel Kolkata 25K",
    detail: "2:13:17 chip — Procam Slam 25K at 5:20/km.",
    stat: "2:13:17 chip",
  },
];

/** Highlight cards for the training chapter when live run data is thin. */
export type FeaturedRunHighlight = {
  title: string;
  date: string;
  distance: string;
  finishTime?: string;
  pace?: string;
  note: string;
  runId?: string;
};

export const featuredRunHighlights: FeaturedRunHighlight[] = [
  {
    title: "Hyderabad City Slam",
    date: "24 May 2026",
    distance: "10.0 km",
    finishTime: "51:11",
    pace: "5:03",
    note: "10K PB",
    runId: "18628386726",
  },
  {
    title: "Telangana Run",
    date: "7 Jun 2026",
    distance: "21.1 km",
    pace: "5:37",
    note: "First half · sub-2",
    runId: "18817317833",
  },
  {
    title: "NMDC dry run",
    date: "2 Aug 2026",
    distance: "21.3 km",
    note: "Longest · 254 m ↑",
    runId: "19563722110",
  },
  {
    title: "Hyderabad Monsoon Run",
    date: "16 Aug 2026",
    distance: "16.4 km",
    finishTime: "1:22:35",
    pace: "5:03",
    note: "16K at 10K pace",
    runId: "19762807960",
  },
  {
    title: "Sunday long run",
    date: "23 Aug 2026",
    distance: "22.4 km",
    finishTime: "2:26:59",
    pace: "6:34",
    note: "Longest · video",
    runId: "19858726882",
  },
  {
    title: "NMDC Hyderabad Half",
    date: "30 Aug 2026",
    distance: "21.1 km",
    finishTime: "1:49:01",
    pace: "5:10",
    note: "Sub-1:50 breakthrough",
    runId: "19956634788",
  },
  {
    title: "Vedanta Delhi Half",
    date: "18 Oct 2026",
    distance: "21.1 km",
    finishTime: "1:42:34",
    pace: "4:51",
    note: "Half marathon PB · chip",
    runId: "20628727991",
  },
  {
    title: "Hyderabad Hitec Marathon",
    date: "1 Nov 2026",
    distance: "42.2 km",
    finishTime: "4:16:38",
    pace: "6:05",
    note: "First full marathon · chip",
    runId: "20811748125",
  },
  {
    title: "Godavari River Marathon",
    date: "6 Dec 2026",
    distance: "42.2 km",
    finishTime: "4:37:31",
    pace: "6:35",
    note: "Second full · chip",
  },
  {
    title: "Tata Steel Kolkata 25K",
    date: "20 Dec 2026",
    distance: "25 km",
    finishTime: "2:13:17",
    pace: "5:20",
    note: "Procam Slam · chip",
  },
];

// Crafted hero route silhouette (no GPS required) — reads as a winding long run.
export const heroRouteSilhouette = {
  viewBox: "0 0 800 420",
  path: "M40 320 C80 280 100 200 160 180 C220 160 240 240 300 220 C360 200 380 120 440 100 C500 80 520 160 580 150 C640 140 680 80 720 60 C740 50 760 70 780 90",
};

// ── Shoe rotation ───────────────────────────────────────────────────────────
export type Gear = { name: string; model: string; km: number; role: string };

export const gear: Gear[] = [
  { name: "Daily trainer", model: "ASICS Gel-Nimbus 27", km: 304, role: "Long runs & most weekly miles" },
  { name: "Race day", model: "ASICS Novablast 5", km: 59, role: "Half marathons & fast efforts" },
  { name: "College shoe", model: "Adidas Duramo SL", km: 52, role: "Easy and recovery days" },
  { name: "Barefoot", model: "No shoes", km: 19, role: "Hikes & giri pradakshina" },
];

// ── Season roadmap ──────────────────────────────────────────────────────────
export type UpcomingEvent = {
  date: string;
  name: string;
  distance: string;
  location?: string;
  status: "registered" | "target" | "planned";
  /** Visual weight on the path: next | build | peak | close */
  chapter: "next" | "build" | "peak" | "close";
  goalTime?: string;
  note?: string;
  prep?: string[];
  url?: string;
};

export const upcoming: UpcomingEvent[] = [
  {
    date: "3 Jan 2027",
    name: "Hyderabad City Slam Winter Run",
    distance: "Half marathon",
    location: "Hyderabad",
    status: "registered",
    chapter: "next",
    note: "Winter Slam — closing the Summer → Monsoon → Winter set.",
    url: "https://thehigh5tribe.com/hyderabad-city-slam/",
  },
  {
    date: "17 Jan 2027",
    name: "Tata Mumbai Marathon",
    distance: "Full marathon",
    location: "Mumbai",
    status: "registered",
    chapter: "peak",
    goalTime: "Sub-3:30",
    note: "A-race — finishes the Procam Slam.",
    url: "https://tatamumbaimarathon.procam.in/",
  },
  {
    date: "21 Feb 2027",
    name: "Tata Ultra Marathon",
    distance: "50 km",
    location: "Lonavala",
    status: "registered",
    chapter: "close",
    note: "First ultra after Mumbai.",
    url: "https://tataultra.com/",
  },
];

export type Goal = { title: string; detail: string };

export const goals: Goal[] = [
  {
    title: "Finish the Procam Slam at TMM",
    detail:
      "Kolkata 25K chip was 2:13:17. Next is Tata Mumbai Marathon on 17 Jan 2027. Goal Sub-3:30.",
  },
  {
    title: "Half marathon under 1:40",
    detail: "Vedanta chip is 1:42:34. Next target is under 1:40.",
  },
  {
    title: "First 50K at Tata Ultra",
    detail: "Lonavala on 21 Feb 2027.",
  },
];
