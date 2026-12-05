import { DATA } from "./config.js";

/** Minimal RFC 4180 CSV parser (quoted fields, embedded commas/quotes/newlines). */
export function parseCsv(text) {
  const rows = []; let row = [], field = "", q = false;
  text = text.replace(/^﻿/, "");
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
      else field += c;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.length > 1 || row[0] !== "") rows.push(row);
      row = [];
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  const [head, ...body] = rows;
  return body.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ""])));
}

const NUMERIC = ["guests", "lon", "lat"];

/** Anonymous: one row per place (country, city, guests, lon, lat). City is optional: countries with only a few guests
    are one point (the capital), countries many guests come from are split into their cities. */
export async function loadGuests(url = DATA.guests) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Guests: ${res.status} ${url}`);
  return parseCsv(await res.text()).map(r => {
    for (const k of NUMERIC) r[k] = Number(r[k]);
    return r;
  });
}

export async function loadJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

/** Natural Earth 1:50m countries (flat lon/lat rings), ocean wave points, graticule. Built by scripts/world.py */
export const loadWorld = (url = DATA.world) => loadJson(url);

/** One origin per place (rows of the same city, or of a country without cities, are summed) */
export function toOrigins(rows) {
  return Object.values(rows.reduce((acc, r) => {
    const place = r.city || r.country;
    const o = acc[`${r.country}|${place}`] ??= { country: r.country, city: r.city, place, lon: r.lon, lat: r.lat, guests: 0 };
    o.guests += r.guests;
    return acc;
  }, {}));
}
