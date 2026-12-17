export const areas = [
  "Thirumullaivoyal",
  "Ambattur",
  "Avadi",
  "Thiruverkadu",
  "Paruthippattu",
  "Red Hills",
  "Puzhal",
  "Ambattur Industrial Estate",
  "Anna Nagar",
  "Mogappair West",
  "Anna Nagar West Extension",
  "Avadi IAF",
  "Pattabiram",
  "Veppampattu",
  "Poonamallee",
  "Ayyappakkam",
  "Vellanur",
  "Korattur",
  "Mathavaram",
  "Alamathi",
];

export const areaSlug = (area) =>
  area.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
