// World land outline as an SVG path, equirectangular, from world-atlas (Natural Earth 110m).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { feature } from 'topojson-client';

const require = createRequire(import.meta.url);
const topo = JSON.parse(readFileSync(require.resolve('world-atlas/land-110m.json'), 'utf8'));
const land = feature(topo, topo.objects.land);

// Visible window: the inhabited world, Antarctica cropped.
export const VIEW = { lonMin: -170, lonMax: 180, latMax: 78, latMin: -48 };

export function projector(width, height) {
  const sx = width / (VIEW.lonMax - VIEW.lonMin);
  const sy = height / (VIEW.latMax - VIEW.latMin);
  return (lon, lat) => [(lon - VIEW.lonMin) * sx, (VIEW.latMax - lat) * sy];
}

export function landPath(width, height) {
  const p = projector(width, height);
  const parts = [];
  const geoms = land.type === 'FeatureCollection' ? land.features.map((f) => f.geometry) : [land.geometry];
  const polys = geoms.flatMap((g) => (g.type === 'MultiPolygon' ? g.coordinates : [g.coordinates]));
  for (const poly of polys) {
    for (const ring of poly) {
      if (ring.every(([, lat]) => lat < -58)) continue; // Antarctica
      let d = '', prevLon = null;
      for (const [lon, lat] of ring) {
        const [x, y] = p(lon, lat);
        const jump = prevLon !== null && Math.abs(lon - prevLon) > 180;
        d += (d === '' || jump ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
        prevLon = lon;
      }
      parts.push(d + 'Z');
    }
  }
  return parts.join('');
}
