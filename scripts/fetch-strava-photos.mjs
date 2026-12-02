#!/usr/bin/env node
/**
 * Download Strava activity photos → public/running/photos/
 * and merge filenames into src/data/run-photos.json.
 *
 * Requires the same env as scripts/fetch-strava.mjs:
 *   STRAVA_CLIENT_ID, STRAVA_CLIENT_SECRET, STRAVA_REFRESH_TOKEN
 *
 * Optional:
 *   STRAVA_PHOTO_IDS  — comma-separated activity ids (default: known race ids)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PHOTO_DIR = path.join(ROOT, "public", "running", "photos");
const PHOTO_MAP = path.join(ROOT, "src", "data", "run-photos.json");

const CLIENT_ID = process.env.STRAVA_CLIENT_ID;
const CLIENT_SECRET = process.env.STRAVA_CLIENT_SECRET;
const REFRESH_TOKEN = process.env.STRAVA_REFRESH_TOKEN;

const DEFAULT_IDS = [
  "20811748125", // Hitec marathon
  "20628727991", // Vedanta
  "20054628774", // Run for Nature
  "20344850070", // Soldierathon
  "20720045223", // Times Internet
  "21078313214", // IIT Hyderabad
  "19956634788", // NMDC
  "19762807960", // Monsoon
];

{
  const missing = [];
  if (!CLIENT_ID) missing.push("STRAVA_CLIENT_ID");
  if (!CLIENT_SECRET) missing.push("STRAVA_CLIENT_SECRET");
  if (!REFRESH_TOKEN) missing.push("STRAVA_REFRESH_TOKEN");
  if (missing.length) {
    console.error(`Missing: ${missing.join(", ")}`);
    process.exit(1);
  }
}

async function refreshAccessToken() {
  const res = await fetch("https://www.strava.com/oauth/token", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      refresh_token: REFRESH_TOKEN,
      grant_type: "refresh_token",
    }),
  });
  if (!res.ok) throw new Error(`Token refresh failed: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

async function stravaGet(token, urlPath, params = {}) {
  const url = new URL(`https://www.strava.com/api/v3${urlPath}`);
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`GET ${urlPath} failed: ${res.status} ${await res.text()}`);
  return res.json();
}

function pickUrl(photo) {
  const urls = photo.urls || {};
  return (
    urls["600"] ||
    urls["500"] ||
    urls["1000"] ||
    urls[Object.keys(urls).sort((a, b) => Number(b) - Number(a))[0]] ||
    null
  );
}

function slugify(name) {
  return String(name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
}

async function download(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed ${res.status} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
}

async function main() {
  fs.mkdirSync(PHOTO_DIR, { recursive: true });
  const token = await refreshAccessToken();
  const ids = (process.env.STRAVA_PHOTO_IDS || DEFAULT_IDS.join(","))
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  let map = {};
  if (fs.existsSync(PHOTO_MAP)) {
    map = JSON.parse(fs.readFileSync(PHOTO_MAP, "utf8"));
  }
  const comment = map._comment;
  delete map._comment;

  for (const id of ids) {
    process.stdout.write(`Photos for ${id}… `);
    let photos = [];
    try {
      photos = await stravaGet(token, `/activities/${id}/photos`, {
        size: 600,
        photo_sources: true,
      });
    } catch (err) {
      console.log(`skip (${err.message})`);
      continue;
    }
    if (!Array.isArray(photos) || photos.length === 0) {
      console.log("none");
      continue;
    }

    const saved = [];
    for (let i = 0; i < photos.length; i++) {
      const url = pickUrl(photos[i]);
      if (!url) continue;
      const base = slugify(photos[i].caption || `activity-${id}`) || `activity-${id}`;
      const filename = `${base}-${id}-${i + 1}.jpg`;
      const dest = path.join(PHOTO_DIR, filename);
      if (!fs.existsSync(dest)) {
        await download(url, dest);
      }
      saved.push(filename);
      await new Promise((r) => setTimeout(r, 150));
    }

    const existing = Array.isArray(map[id]) ? map[id] : [];
    map[id] = [...new Set([...existing, ...saved])];
    console.log(`${saved.length} saved`);
  }

  const out = comment ? { _comment: comment, ...map } : map;
  fs.writeFileSync(PHOTO_MAP, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`Updated ${path.relative(ROOT, PHOTO_MAP)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
