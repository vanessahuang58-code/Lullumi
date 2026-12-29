/**
 * What happens in each clip of the demo video: the page it opens, what is saved before it, and
 * what the arrow does. A `scene` in scenes.json sets how long it runs; several clips can share one.
 * Buttons are found by the names a screen reader says.
 */

/** The hero in the books, picked to look like the girl made in the first scenes. */
const hero = { hair: 'puffs', hairColor: 1, skin: 4, glasses: true, outfit: 0, kept: true };

/** The girl as the first scene leaves her, by the names in src/avatar/options.ts. */
const girl = {
  kid: 'girl',
  skin: 'Cinnamon',
  freckles: 'Some',
  hairStyle: 'Curly puffs',
  hairColor: 'Brown',
  smile: 'Happy',
  outfit: 'Star blouse',
  accessories: ['Star clip'],
};

const option = (page, name) => page.getByRole('radio', { name, exact: true });
const extra = (page, name) => page.getByRole('checkbox', { name, exact: true });
const tab = (page, name) => page.getByRole('tab', { name, exact: true });
const button = (page, name) => page.getByRole('button', { name, exact: true });
/** The library's Bedtime or Daytime filter. */
const timeOfDay = (page, name) => option(page, name).or(button(page, name)).first();

/** Presses every one of these, so that their pictures are loaded, then the last one stays. */
async function tryAll(page, find, names) {
  for (const name of names) {
    await find(page, name).click();
    await page.waitForTimeout(250);
  }
}

/** Opens a book past its cover, and turns this many pages once the narrator lets it. */
async function openBook(page, turns = 0) {
  await button(page, '📖 Open the book').click();
  for (let i = 0; i < turns; i++) {
    await button(page, 'Next page').click({ timeout: 45_000 });
    await page.waitForTimeout(900);
  }
}

const inBook = (id, turns) => ({
  scene: 'styles',
  screen: 'phone',
  path: `read?book=${id}`,
  saved: { 'hero-look': hero },
  before: (page) => openBook(page, turns),
  act: async ({ until }) => until(99),
});

export const clips = {
  home: {
    scene: 'home',
    path: '',
    saved: { avatar: girl },
    // Until the picture show has just changed its picture, so that it holds still.
    before: (page) => page.waitForTimeout(1500),
    act: async ({ until }) => until(99),
  },
  hair: {
    scene: 'hair',
    path: 'avatar?kid=girl',
    async before(page) {
      await tryAll(page, option, ['Spiral curls', 'Box braids', 'Curly puffs', 'Long waves']);
      await tab(page, 'Hair').hover();
    },
    async act({ page, tap, until }) {
      await until(0.5);
      await tap(option(page, 'Space buns'));
      await until(1.4);
      await tap(option(page, 'Spiral curls'));
      await until(2.3);
      await tap(option(page, 'Curly puffs'));
      await until(3.2);
      await tap(tab(page, 'Skin'), 0.35);
      await tap(option(page, 'Tan'), 0.3);
      await until(4.4);
      await tap(option(page, 'Cinnamon'), 0.25);
      await until(5.1);
      await tap(tab(page, 'Face'), 0.35);
      await tap(option(page, 'Big grin'), 0.3);
      await until(6.2);
      await tap(option(page, 'Happy'), 0.25);
    },
  },
  outfits: {
    scene: 'outfits',
    path: 'avatar?kid=girl',
    saved: { avatar: girl },
    async before(page) {
      await button(page, '★ Next ★').click();
      await page.waitForTimeout(600);
      await tab(page, 'Magic').click();
      // On, to load it, and off again.
      await tryAll(page, extra, ['Fire hair', 'Fire hair']);
      await tab(page, 'Outfit').click();
      await page.getByRole('button', { name: /^Outfit sets/ }).click();
      await tryAll(page, option, ['Pink princess gown', 'Pirate outfit']);
      await page.getByRole('button', { name: /^Tops/ }).click();
      await tryAll(page, option, ['Moon hoodie', 'Cable knit sweater', 'Star blouse']);
    },
    async act({ page, tap, show, until }) {
      await until(0.2);
      await tap(option(page, 'Cable knit sweater'));
      await until(1.4);
      await tap(option(page, 'Moon hoodie'));
      await until(2.3);
      await tap(page.getByRole('button', { name: /^Outfit sets/ }), 0.25);
      await show(option(page, 'Pirate outfit'));
      await tap(option(page, 'Pirate outfit'), 0.25);
      await until(4.4);
      await tap(option(page, 'Pink princess gown'), 0.3);
      await until(5.6);
      await tap(tab(page, 'Magic'), 0.3);
      await tap(extra(page, 'Fire hair'), 0.3);
    },
  },
  boy: {
    scene: 'boy',
    path: 'avatar?kid=boy',
    before: (page) => button(page, 'Surprise me').hover(),
    async act({ page, tap, until }) {
      const surprise = async (...times) => {
        for (const at of times) {
          await until(at);
          await tap(button(page, 'Surprise me'), 0.15);
        }
      };
      await surprise(0.05, 0.65, 1.25);
      await until(1.8);
      await tap(button(page, '★ Next ★'), 0.3);
      await surprise(2.4, 3.2);
    },
  },
  friend: {
    scene: 'friend',
    path: 'avatar?kid=girl',
    saved: { avatar: { ...girl, outfit: 'Moon hoodie' } },
    async before(page) {
      await button(page, '★ Next ★').click();
      await page.waitForTimeout(600);
      await tab(page, 'Friend').click();
    },
    async act({ page, tap, until }) {
      await until(0.4);
      await tap(page.getByRole('checkbox', { name: /^Luna/ }), 0.5);
      await until(1.9);
      await tap(option(page, 'Moon cape'), 0.4);
      await until(2.9);
      await tap(option(page, 'Flower crown'), 0.3);
    },
  },
  cover: {
    scene: 'cover',
    path: 'read?book=great-galaxy-bubble',
    async before(page) {
      await tryAll(page, option, ['Long', 'Puffs', 'Short curls']);
    },
    async act({ page, tap, until }) {
      await until(1.1);
      await tap(option(page, 'Long'));
      await until(1.9);
      await tap(option(page, 'Puffs'));
      await until(2.7);
      await tap(option(page, 'Brown').last());
      await until(3.6);
      await tap(extra(page, 'Wears glasses'));
    },
  },
  dinosaur: inBook('dinosaur-who-ate-the-homework', 1),
  school: inBook('hero-school-test-day', 1),
  bubblegum: inBook('bubblegum-bubble-ride', 1),
  raindrop: inBook('journey-of-a-raindrop', 1),
  words: {
    scene: 'words',
    screen: 'phone',
    path: 'read?book=great-galaxy-bubble',
    saved: { 'hero-look': hero },
    before: (page) => openBook(page, 1),
    async act({ page, tap, until }) {
      await until(2.2);
      await tap(button(page, 'Hear the word shimmering'), 0.6);
    },
  },
  choice: {
    scene: 'choice',
    screen: 'phone',
    path: 'read?book=great-galaxy-bubble',
    saved: { 'hero-look': hero },
    before: (page) => openBook(page, 4),
    async act({ page, tap, until }) {
      await until(1.2);
      await tap(option(page, 'Somersault'), 0.6);
    },
  },
  make: {
    scene: 'make',
    path: '',
    // Luck that makes a book called "The Melting Moon" from this idea.
    seed: 1,
    time: '2026-12-27T19:00:00-08:00',
    async before(page) {
      const idea = page.getByRole('textbox');
      await idea.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      // Fetches the maker's word lists.
      await idea.fill('A');
      await page.waitForTimeout(2500);
      await idea.fill('');
    },
    async act({ page, tap, type, until }) {
      await tap(page.getByRole('textbox'), 0.3);
      await type('A bunny who wants to touch the moon', 1.9);
      await tap(page.getByRole('button', { name: /Make my story/ }), 0.4);
      await until(99);
    },
  },
  stickers: {
    scene: 'stickers',
    path: 'stickers',
    saved: {
      stickers: {
        stickers: [
          ['lumi', 14, 74],
          ['luna', 33, 66],
          ['moonmoths', 24, 28],
          ['nova', 47, 78],
          ['cheddar', 62, 60],
          ['pip', 41, 36],
          ['tiny', 75, 80],
          ['dream', 88, 64],
          ['hazel', 72, 32],
          ['mochi'],
        ].map(([friend, x, y], i) => ({ friend, gold: i % 3 === 0, ...(x && { at: { x, y } }) })),
        reads: {},
      },
    },
    async act({ page, size, point, drag, until }) {
      await until(0.3);
      await point(button(page, 'Gold Mochi sticker'), 0.5);
      await drag(size.width * 0.56, size.height * 0.22, 0.9);
    },
  },
  prize: {
    scene: 'prize',
    path: '',
    saved: { avatar: girl, prizes: { books: 10, themes: [], waiting: ['books'], won: [] } },
    async before(page) {
      await button(page, 'Mystery box 3').evaluate((el) =>
        el.scrollIntoView({ block: 'center', behavior: 'instant' }),
      );
    },
    async act({ page, tap, until }) {
      await until(0.4);
      await tap(button(page, 'Mystery box 3'), 0.6);
    },
  },
  games: {
    scene: 'games',
    path: 'play?game=picture-match',
    saved: { avatar: girl },
    async before(page) {
      await button(page, 'Animals').click();
    },
    async act({ page, tap, until }) {
      await until(0.5);
      const picture = await page.getByLabel('Which word is this?').textContent();
      if (picture !== '🐷') throw new Error(`the first picture is now ${picture}: tap its word`);
      await tap(button(page, 'pig'), 0.6);
    },
  },
  library: {
    scene: 'library',
    path: 'library',
    saved: { avatar: girl },
    async before(page) {
      await timeOfDay(page, '☀️ Daytime').click();
      await page.waitForTimeout(1500);
      await timeOfDay(page, '🌙 Bedtime').click();
      await page.mouse.move(640, 400);
      await page.mouse.wheel(0, 150);
      await page.waitForTimeout(500);
    },
    async act({ page, tap, until }) {
      await until(1.7);
      await tap(timeOfDay(page, '☀️ Daytime'), 0.45);
    },
  },
};
