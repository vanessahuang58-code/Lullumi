// Reads a hero book through as one child: walk.mjs <id> <outdir> <hair> <color> <skin 0-5> <glasses 0/1> [base]
import { createRequire } from 'module';
const { chromium } = createRequire('/')('playwright');
const [id, out, hair, color, skin, g, base = 'http://localhost:4199/Lullumi'] =
  process.argv.slice(2);
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 760, height: 960 }, timezoneId: 'Asia/Tokyo' });
const p = await c.newPage();
p.setDefaultTimeout(12000);
p.on('pageerror', (e) => console.log('ERR', e.message.slice(0, 200)));
p.on('response', (r) => {
  if (r.status() >= 400 && /webp|json/.test(r.url())) bad++;
});
let n = 0,
  bad = 0;
const shot = async () => {
  await p.waitForTimeout(1500);
  await p.screenshot({ path: `${out}/${String(n++).padStart(2, '0')}.png` });
};
try {
  await p.goto(`${base}/read?book=${id}`);
  await p.getByPlaceholder("Child's name").fill('Theo');
  const pick = (n) => p.getByRole('radio', { name: n, exact: true }).click();
  await pick(hair);
  if (hair !== 'No hair') await pick(color);
  const start = hair === 'No hair' ? 8 : 13;
  await p
    .getByRole('radio')
    .nth(start + +skin)
    .click();
  if (g === '1') await p.getByText('Wears glasses').click();
  await shot();
  await p.getByRole('button', { name: /Next/ }).click();
  await p.getByRole('button', { name: /Open the book/ }).click();
  for (let i = 0; i < 22; i++) {
    await shot();
    const next = p.getByRole('button', { name: 'Next page' });
    if ((await next.count()) === 0) break;
    if (await next.isDisabled()) {
      const o = p.getByRole('radio').first();
      if ((await o.count()) === 0) break;
      await o.click();
      await p.waitForTimeout(1200);
      if (await next.isDisabled()) break;
      continue;
    }
    await next.click();
  }
} catch (e) {
  console.log(e.message.slice(0, 400));
  await shot();
}
await b.close();
console.log(n, 'shots', bad, 'missing pictures');
