// Shows the styles the app recommends for one story idea (src/artStyles/recommend.ts):
//
//   node scripts/art-match/recommend.mjs "a dragon who is scared of the dark" [--bedtime] [--count 12]
import { recommend } from '../../src/artStyles/recommend.ts';
import { loadStyles } from './styles.mjs';

const args = process.argv.slice(2);
const countAt = args.indexOf('--count');
const count = countAt === -1 ? 12 : Number(args[countAt + 1]);
const idea = args
  .filter((a, i) => !a.startsWith('--') && (countAt === -1 || i !== countAt + 1))
  .join(' ');
if (!idea) throw new Error('Give a story idea, for example: "a dragon who is scared of the dark"');
const { top, more } = recommend(idea, loadStyles(), { bedtime: args.includes('--bedtime'), count });
for (const r of top)
  console.log(`${r.score}  ${r.style.name} (${r.style.group}): ${r.why.join('; ')}`);
console.log(`+ ${more.length} more under "See more"`);
