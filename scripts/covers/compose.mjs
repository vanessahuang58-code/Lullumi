// Puts one cover together from its spec: sky, place, the story's main subject,
// the child, small props, then light, grain and a soft frame.
import {
  animal,
  butterfly,
  child,
  fish,
  ghost,
  kids,
  mermaid,
  octopus,
  robot,
  snail,
  snowman,
  whale,
} from './characters.mjs';
import { H, INK, Paint, W, at, f, filters, hash, random } from './lib.mjs';
import { objects, props } from './objects.mjs';
import { cloud, ground, roomWall, skies, speckle, sky } from './scenes.mjs';

const special = { whale, fish, octopus, robot, snowman, mermaid, butterfly, snail, ghost };

/** Draws one subject: an animal preset, a special character, an object, or the child. */
function subject(p, rand, s, look) {
  if (s.kind === 'child')
    return child(p, {
      ...s,
      look: typeof s.look === 'number' ? { ...kids[s.look], outfit: look.outfit } : look,
    });
  if (special[s.kind]) return special[s.kind](p, { look, ...s });
  if (objects[s.kind]) return objects[s.kind](p, s, rand);
  return animal(p, s.kind, s);
}

/**
 * A spec: { sky, ground, wall?, moon?, sun?, subjects: [{ kind, x, y, s, r, ...look }], props: [...], tint? }.
 * Subjects are drawn in order; give the main one first with the biggest scale.
 */
export function cover(id, spec, index = 0) {
  const seed = hash(id);
  const rand = random(seed);
  const p = new Paint();
  const outfits = [
    '#6c5ce7',
    '#e86a7a',
    '#3fa0c8',
    '#f2a03a',
    '#4fb07a',
    '#c85ab0',
    '#5a7ad8',
    '#e8c43a',
  ];
  const look = {
    ...(spec.look != null ? kids[spec.look] : kids[index % kids.length]),
    outfit: spec.outfit ?? outfits[(seed >>> 3) % outfits.length],
  };
  const skyName = spec.sky ?? 'night';
  let body = sky(p, rand, skyName, { moonAt: spec.moon, sunAt: spec.sun, noStars: spec.noStars });
  if (spec.wall) body += roomWall(p, rand, { night: skies[skyName].stars >= 0.6, ...spec.wall });
  body += spec.backdrop
    ? spec.backdrop.map((b) => at(b.x, b.y, b.s ?? 1, b.r ?? 0, subject(p, rand, b, look))).join('')
    : '';
  body += ground(p, rand, spec.ground ?? 'hills', skyName);
  const glowColor = skies[skyName].glow;
  const [main] = spec.subjects;
  if (main && !spec.noHalo)
    body += `<ellipse cx="${main.x}" cy="${main.y}" rx="${230 * (main.s ?? 1)}" ry="${210 * (main.s ?? 1)}" fill="${p.glow(glowColor, 0.5)}"/>`;
  for (const s of spec.subjects) {
    const shadow = s.float
      ? ''
      : `<ellipse cx="${s.x}" cy="${f(s.y + (s.shadowY ?? (s.kind === 'child' ? 192 : objects[s.kind] ? 150 : 132)) * (s.s ?? 1))}" rx="${f(90 * (s.s ?? 1))}" ry="${f(16 * (s.s ?? 1))}" fill="${INK}" opacity="0.18" filter="url(#shadow)"/>`;
    body += shadow + at(s.x, s.y, s.s ?? 1, s.r ?? 0, subject(p, rand, s, look));
  }
  for (const pr of spec.props ?? []) body += props[pr.kind ?? pr](p, random(seed + 7), pr);
  if (spec.front)
    body += spec.front
      .map((b) => at(b.x, b.y, b.s ?? 1, b.r ?? 0, subject(p, rand, b, look)))
      .join('');
  if (spec.frontClouds)
    body += cloud(p, rand, 60, 790, 1.2, '#ffffff') + cloud(p, rand, 560, 800, 1.3, '#ffffff');
  body += speckle(rand, skies[skyName].stars >= 0.6 ? 140 : 70);
  const tint = spec.tint ?? skies[skyName].glow;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${filters(seed)}${p}
<radialGradient id="vig" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stop-color="${INK}" stop-opacity="0"/><stop offset="1" stop-color="${INK}" stop-opacity="0.35"/></radialGradient>
<radialGradient id="light" cx="0.5" cy="0.35" r="0.6"><stop offset="0" stop-color="${tint}" stop-opacity="0.22"/><stop offset="1" stop-color="${tint}" stop-opacity="0"/></radialGradient></defs>
${body}<rect width="${W}" height="${H}" fill="url(#light)"/><rect width="${W}" height="${H}" filter="url(#paper)" opacity="0.5"/><rect width="${W}" height="${H}" filter="url(#fibers)" opacity="0.12"/><rect width="${W}" height="${H}" fill="url(#vig)"/></svg>`;
  return svg;
}
