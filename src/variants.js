/* Design variants, chosen in the URL hash, e.g.
     #proj=aeqd&sea=contours+currents&land=relief&rim=tiles&flows=arrive
   Every axis is independent, so looks can be mixed and matched. Without a hash the map uses DEFAULT.
   (The "Design" panel that edits the hash lives on the design-variants branch.) */

export const AXES = {
  proj:  { label: "Projection", options: { laea: "Equal-area", aeqd: "Equidistant" } },
  sea:   { label: "Sea", multi: true, options: { waves: "Waves", contours: "Depth lines", currents: "Currents" } },
  land:  { label: "Land", options: { sage: "Sage", apricot: "Apricot", relief: "Blue relief", azulejo: "Azulejo" } },
  rim:   { label: "Rim", options: { simple: "Simple", tiles: "Tiles" } },
  flows: { label: "Flows", options: { loop: "Looping dots", arrive: "Arrive & rest" } },
};

export const ORIGINAL = { proj: "laea", sea: ["waves"], land: "sage", rim: "simple", flows: "loop" };
// Marek's picks (Nov 2026): equidistant plate, faint currents, azulejo land, tile rim, arrive & rest
export const DEFAULT = { proj: "aeqd", sea: ["currents"], land: "azulejo", rim: "tiles", flows: "arrive" };

function parse() {
  const raw = location.hash.replace(/^#/, "");
  const q = new URLSearchParams(raw === "cim" ? "cim=1" : raw);
  const v = structuredClone(DEFAULT);
  if (q.get("preset") === "original") Object.assign(v, structuredClone(ORIGINAL));
  for (const [k, ax] of Object.entries(AXES)) {
    if (!q.has(k)) continue;
    const val = q.get(k);
    if (ax.multi) v[k] = val.split(/[+, ]/).filter(x => x in ax.options);
    else if (val in ax.options) v[k] = val;
  }
  v.cim = q.has("cim");   // native CIM symbol animations (experimental)
  return v;
}

export const VARIANT = parse();
