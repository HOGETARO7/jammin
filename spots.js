// Noto Forestry Guide — 2D map spot data
// Coordinates are registered ONLY where the location was confirmed from published sources
// (municipality entries on Wikipedia / GeoHack, cross-checked). No guessed coordinates.
// Pins are municipality representative points (city/town centre), linked to their articles.
var SPOTS = [
  {"name": "Wajima", "area": "THE TREES", "color": "#2f7d46", "lat": 37.39056, "lng": 136.89917, "desc": "Home of twisty Ma-ate — and of the ate base wood beneath Wajima lacquerware.", "anchor": "#spot-4", "note": "Pin: Wajima city centre (coordinates: Wikipedia, 'Wajima, Ishikawa')"},
  {"name": "Anamizu", "area": "THE TREES", "color": "#2f7d46", "lat": 37.23092, "lng": 136.91228, "desc": "Kusa-ate country — the faster-growing local ate variety is centred here.", "anchor": "#spot-3", "note": "Pin: Anamizu town centre (coordinates: Wikipedia, 'Anamizu, Ishikawa')"},
  {"name": "Nanao", "area": "THE TREES", "color": "#2f7d46", "lat": 37.04314, "lng": 136.96744, "desc": "Eso-ate country, at the base of the Noto Peninsula.", "anchor": "#spot-3", "note": "Pin: Nanao city centre (coordinates: GeoHack, 'Nanao, Ishikawa')"},
  {"name": "Noto Town", "area": "THE HARVEST", "color": "#e8641e", "lat": 37.30658, "lng": 137.14997, "desc": "Where premium log-grown shiitake — Noto Temari and Noto 115 — are produced and researched.", "anchor": "#spot-5", "note": "Pin: Noto town centre (coordinates: Wikipedia, 'Noto, Ishikawa')"},
  {"name": "Suzu", "area": "THE SATOYAMA", "color": "#1f9d8f", "lat": 37.43633, "lng": 137.26047, "desc": "At the tip of the peninsula — home ground of Suzu-ate and the Satoyama Meister school.", "anchor": "#spot-8", "note": "Pin: Suzu city centre (coordinates: Wikipedia, 'Suzu, Ishikawa')"}
];

// Articles without a pin (region-wide themes — no single confirmed point to mark)
var SPOTS_UNCONFIRMED = [
  {"no": 1, "title": "Noto Hiba (Ate) — The Tree That Defines Noto", "memo": "Peninsula-wide theme; no single pin"},
  {"no": 2, "title": "A Forest of Four Generations", "memo": "Ate forests across Oku-Noto; no single pin"},
  {"no": 6, "title": "The Log Behind the Mushroom", "memo": "Research is based in Noto Town (already pinned via spot-5); no separate pin"},
  {"no": 7, "title": "A Landscape the World Chose to Keep", "memo": "The GIAHS area covers the whole Noto region; no single pin"},
  {"no": 9, "title": "Half the Hands It Used to Have", "memo": "Prefecture-wide theme; no single pin"},
  {"no": 10, "title": "When the Mountains Moved", "memo": "Damage spanned Oku-Noto (340 sites); no single pin"},
  {"no": 11, "title": "The Back Roads That Became Lifelines", "memo": "Forest roads across Wajima; the Wajima pin (spot-4) covers the city"},
  {"no": 12, "title": "First Chainsaws on the Scene", "memo": "The cooperative works across Oku-Noto; no single pin"}
];
