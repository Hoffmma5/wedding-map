// Everything that describes *this* wedding (place, sides, palette) lives here.
export const VENUE = { place: "Algarve, Portugal", lon: -8.45, lat: 37.12 };

// every guest's route and point is drawn in one colour (the venue keeps the orange)
export const GUEST_COLOR = "#1e4bb8";

export const PALETTE = {
  paper: "#fbf7f0", cream: "#f4eee3", terra: "#c2541f", cobalt: "#1e4bb8",
  olive: "#7f8f5f", sage: "#c9d2ad", portugal: "#e3a57c", ink: "#4a3b2f", sea: "#dfe8f2", orange: "#e8892b",
  background: "#efe7da",
};

// Runtime data (served from public/data). Swap RSVPS_URL for a hosted feature layer later.
const base = import.meta.env.BASE_URL;
export const DATA = {
  guests: `${base}data/guests.csv`,
  world: `${base}data/world.json`,
  contours: `${base}data/contours.json`,
  relief: proj => `${base}data/relief_${proj}.png`,
  reliefMeta: proj => `${base}data/relief_${proj}.json`,
  currents: `${base}data/currents.json`,
};
