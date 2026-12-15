// Keep photo distances in their original scroll units. Only the prologue grows.
export const stops = [0.38, 0.465, 0.555, 0.645, 0.735, 0.82, 0.9];
export const clamp = (v: number) => Math.min(1, Math.max(0, v));
export function ease(t: number) {
  const u = clamp(t);
  return u * u * (3 - 2 * u);
}
export function photoStop(position: number, narrow = false) {
  const extra = narrow ? 1.5 : 2,
    base = narrow ? 4 : 6;
  return (extra + base * position) / (extra + base);
}
export function resolveStoryState(progress: number, narrow = false) {
  const p = clamp(progress),
    intro = clamp(p / photoStop(0.268, narrow));
  const photo = clamp((p - photoStop(0, narrow)) / (1 - photoStop(0, narrow)));
  const keys = [0.303, ...stops];
  let orbit = -1;
  for (let i = 1; i < keys.length; i++)
    orbit += ease((photo - keys[i - 1]) / (keys[i] - keys[i - 1]));
  const impact = clamp((intro - 0.32) / 0.12);
  const spin = clamp((intro - 0.37) / 0.565);
  const turn = spin * 0.72 + ease(spin) * 0.28;
  return {
    p,
    photo,
    orbit,
    chapter: Math.max(0, Math.round(orbit)),
    power: ease((intro - 0.028) / 0.105) * (1 - ease((intro - 0.38) / 0.075)),
    charge: ease((intro - 0.11) / 0.097),
    beam: ease((intro - 0.207) / 0.113),
    intensity: 1 - ease((intro - 0.356) / 0.04),
    impact,
    spread: clamp((intro - 0.32) / 0.615),
    rotation: Math.PI * 2 * turn,
    bearing:
      0.06 * Math.PI * 2 * (1 - ease(intro / 0.207)) -
      Math.PI * 2 * turn -
      0.66 * ease((photo - 0.268) / 0.732),
    outro: ease((photo - 0.92) / 0.08),
  };
}
// Longitude and latitude of illustrative light clusters, grouped across six continents.
export const locations = [
  [106, 16],
  [101, 4],
  [120, 15],
  [78, 22],
  [139, 36],
  [116, 39],
  [102, 32],
  [128, 36],
  [110, -7],
  [90, 24],
  [67, 29],
  [49, 31],
  [45, 24],
  [36, 39],
  [28, 55],
  [15, 51],
  [2, 47],
  [-4, 40],
  [10, 60],
  [23, 44],
  [12, 42],
  [31, 28],
  [8, 9],
  [39, 9],
  [37, -3],
  [23, -24],
  [28, -15],
  [-7, 32],
  [-74, 41],
  [-118, 34],
  [-98, 30],
  [-99, 20],
  [-81, 28],
  [-113, 52],
  [-79, 46],
  [-88, 41],
  [-74, 5],
  [-75, -11],
  [-47, -17],
  [-68, -31],
  [-56, -28],
  [-65, -8],
  [152, -28],
  [145, -37],
  [116, -31],
  [135, -22],
  [172, -43],
  [144, -6],
];

// A geographic sweep with a slight local stagger. One new site every .02
// of the propagation interval allows at most three simultaneous flashes.
export const siteInterval = 0.02;
export const sites = locations
  .map(([lon, lat], id) => {
    const east = (lon - 106 + 360) % 360;
    const phase =
      id === 0
        ? -100
        : Math.max(-2, east > 306 ? east - 360 : east) +
          ((id * 13) % 17) * 0.584;
    return { id, lon, lat, phase };
  })
  .sort((a, b) => a.phase - b.phase)
  .map(({ id, lon, lat }, index) => ({
    id,
    lon,
    lat,
    time: index * siteInterval,
  }));
