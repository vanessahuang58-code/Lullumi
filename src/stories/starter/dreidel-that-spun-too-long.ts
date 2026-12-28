import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Candles glow.',
  'Sizzle! Latkes!',
  'A little dreidel.',
  '{name} spins it!',
  'Spin, spin, spin!',
  'Latkes flip!',
  'Dizzy, dizzy!',
  'Hum, hum. Slower.',
  'Sing, sing!',
  'Gimel! Share!',
  'Yum. Glow.',
  'Happy Hanukkah!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Hanukkah! Grandma Miriam lights the candles. They glow.',
  'She makes potato pancakes called latkes. There are jelly doughnuts, too!',
  'Now it’s time for a game. {name} holds a little wooden top. It’s called a dreidel. The prize is chocolate coins!',
  '{name} spins it. Round and round it goes. But it doesn’t stop!',
  'It spins off the table and across the floor! The cat runs after it.',
  'It spins into the kitchen and bumps the pan. Flip! The latkes jump onto the plates!',
  'It spins round and round everyone. Now they are all dizzy!',
  'Grandma hums a song. The dreidel slows down! {name} sees it.',
  '“It wants to hear its song!” says {name}. So everyone sings the dreidel song, slowly and softly.',
  'The dreidel stops! {name} wins all the chocolate coins, and shares them with everyone.',
  'They eat latkes and watch the candles glow.',
  'Now when someone hums, the dreidel wiggles a little. Happy Hanukkah!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Hanukkah! Grandma Miriam lights the helper candle, then uses it to light the others. They glow.',
  'Latkes sizzle in the pan. There are jelly doughnuts too. {name}, Lumi and Dream sniff happily.',
  'Then it’s time for dreidel! {name} holds the little wooden top. Everyone has chocolate coins.',
  '{name} gives it a spin. Round and round it goes… and it doesn’t stop!',
  'It spins off the table, across the floor and under a chair. The cat chases it!',
  'It spins into the kitchen. Flip! Flip! The latkes jump up and land on the plates.',
  'It spins round and round everyone, faster and faster. Dream’s ears go whirly. So dizzy!',
  'Then {name} notices something. When Grandma hums the dreidel song, it slows down a little.',
  '“It wants a song!” says {name}. Everyone sings the dreidel song together, slowly and softly.',
  'The dreidel slows, wobbles and stops on the letter gimel. That means “take all!” {name} shares the chocolate coins with everyone.',
  'They eat latkes with applesauce and watch the candles glow in the window.',
  'Now, whenever anyone hums, the dreidel gives a little wobble. Happy Hanukkah, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Hanukkah, the Festival of Lights! Grandma Miriam lights the shamash, the helper candle, and uses it to light the others on the menorah. They glow, warm and golden.',
  'In the kitchen, potato latkes are sizzling in the pan, and there’s a plate of sugary jelly doughnuts. {name}, Lumi the fox and Dream the bunny sniff the air happily.',
  'Then it’s time to play dreidel! {name} holds the little wooden spinning top, with a different Hebrew letter on each side. Everyone has a pile of chocolate coins called gelt.',
  '{name} takes a breath and gives it a spin. Round and round and round it goes… and round and round… and round. It doesn’t stop!',
  'The dreidel spins right off the edge of the table, across the floor and under a chair. The cat leaps after it, but it twirls away!',
  'It spins into the kitchen. As it whizzes past the pan, the latkes flip high into the air, flip, flip, flip, and land neatly on the plates!',
  'Then it spins round and round everyone in a circle, faster and faster. Lumi spins after it. Dream’s long ears go whirly. Everyone gets dizzy!',
  'Then {name} notices something small. Whenever Grandma Miriam hums the dreidel song, the dreidel slows down, just a little bit.',
  '“It wants us to sing!” says {name}. So everyone sings the dreidel song together, nice and slowly, nice and softly. “I have a little dreidel…”',
  'The dreidel slows… wobbles… and lands on gimel. That means take all the coins! But {name} shares the chocolate gelt with everyone instead.',
  'Then they eat crispy latkes with applesauce and jelly doughnuts, and watch the candles of the menorah glowing in the window.',
  'Now, whenever anyone hums, the little dreidel gives a tiny wobble, just to join in. Happy Hanukkah, Grandma Miriam. Happy Hanukkah, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Hanukkah, the Festival of Lights! Grandma Miriam lights the shamash, the special helper candle, and uses it to light the other candles on the menorah, one by one. They glow, warm and golden.',
  'In the kitchen, potato latkes are sizzling in the pan, crispy and brown, and there’s a big plate of sugary jelly doughnuts. {name}, Lumi the fox and Dream the bunny sniff the air happily.',
  'Then it’s time to play dreidel! {name} holds the little wooden spinning top, with a different Hebrew letter on each of its four sides. Everyone has a pile of chocolate coins called gelt.',
  '{name} takes a breath and gives it a good spin. Round and round and round it goes… and round and round… and round and round. It doesn’t stop!',
  'The dreidel spins right off the edge of the table, across the floor and under a chair. The cat leaps after it, paws out, but it twirls away from her!',
  'Then it spins into the kitchen. As it whizzes past the pan, the latkes flip high into the air, flip, flip, flip, and land neatly on the plates, all in a row!',
  'Then it spins round and round everyone in a big circle, faster and faster. Lumi spins after it. Dream’s long ears go whirly. Soon everyone is giggly and dizzy!',
  'Then {name} notices something small. Whenever Grandma Miriam hums the dreidel song under her breath, the dreidel slows down, just a little bit.',
  '“It wants us to sing!” says {name}. So everyone sings the dreidel song together, nice and slowly, nice and softly. “I have a little dreidel, I made it out of clay…”',
  'The dreidel slows… wobbles… and lands on gimel. Gimel means take all the coins! But {name} shares the chocolate gelt out equally, so that everyone gets some.',
  'Then they all sit down and eat crispy latkes with applesauce, and jelly doughnuts with sugar on their noses, and watch the candles of the menorah glowing in the window.',
  'Now, whenever anyone hums, the little dreidel gives a tiny wobble on the shelf, just to join in. Happy Hanukkah, Grandma Miriam. Happy Hanukkah, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Hanukkah, the Festival of Lights! As the sky gets dark, Grandma Miriam lights the shamash, the special helper candle, and uses it to light the other candles on the menorah, one by one. They glow in the window, warm and golden.',
  'In the kitchen, potato latkes are sizzling in the pan, turning crispy and brown at the edges, and there’s a big plate of sugary jelly doughnuts waiting. {name}, Lumi the fox and Dream the bunny sniff the air very happily.',
  'Then it’s time to play dreidel! {name} holds the little wooden spinning top, which has a different Hebrew letter on each of its four sides: nun, gimel, hei and shin. Everyone has a pile of chocolate coins called gelt.',
  '{name} takes a breath, pinches the handle and gives it a good, strong spin. Round and round and round it goes… and round and round… and round and round and round. It doesn’t stop! It doesn’t even slow down!',
  'The dreidel spins right off the edge of the table, bounces onto the rug, whizzes across the floor and disappears under a chair. The cat leaps after it, paws out, but it twirls neatly away from her and keeps going!',
  'Then it spins into the kitchen. As it whizzes past the stove, the latkes flip high into the air, flip, flip, flip, like little pancakes doing somersaults, and land perfectly on the plates, all in a neat row!',
  'Then it spins round and round everyone in a big circle, faster and faster, like a tiny tornado. Lumi spins after it. Dream’s long ears go whirly. Soon everyone is giggly and dizzy and bumping into each other!',
  'Then {name} notices something small. Whenever Grandma Miriam hums the dreidel song quietly under her breath, the dreidel slows down, just a little bit, and seems to listen.',
  '“It wants us to sing!” says {name}. So everyone sits down in a circle and sings the dreidel song together, nice and slowly, nice and softly. “I have a little dreidel, I made it out of clay…”',
  'The dreidel slows… and wobbles… and wobbles… and lands on gimel. Gimel means take all the coins in the middle! But {name} doesn’t keep them. {name} shares the chocolate gelt out equally, so that everyone gets some.',
  'Then they all sit down together and eat crispy latkes with applesauce, and jelly doughnuts that leave sugar on their noses, and watch the candles of the menorah glowing in the dark window, bright and warm.',
  'And now, whenever anyone in the house hums a tune, the little dreidel on the shelf gives a tiny wobble, just to join in. Happy Hanukkah, Grandma Miriam. Happy Hanukkah, {name}.',
];

export default {
  id: 'dreidel-that-spun-too-long',
  title: 'The Dreidel That Spun Too Long',
  mood: 'daytime',
  genre: 'seasons',
  blurb:
    'For Hanukkah. Grandma Miriam lights the menorah, latkes sizzle and it’s time to play dreidel. You give the little wooden top a spin, and it spins, and spins, and doesn’t stop!',
  lesson:
    'Sharing makes celebrations sweeter, and singing together can calm even the wildest spin.',
  artStyle:
    'Warm, joyful Hanukkah picture-book art in glowing watercolor and gouache with playful motion: a cozy home at dusk with a menorah glowing in the window, a kind grandmother lighting the shamash, crispy latkes sizzling in a pan and a plate of sugary jelly doughnuts, a little wooden dreidel with Hebrew letters (nun, gimel, hei, shin) spinning wildly with swirly motion lines, latkes flipping through the air, a cat chasing, a bunny’s ears whirling, a pile of gold chocolate coins. Deep blue, silver, warm candle gold and cozy browns. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Festive, funny and warm.',
  scenes: [
    'Dusk; Grandma Miriam lighting the menorah with the shamash, candles glowing in the window.',
    'Latkes sizzling in a pan and a plate of jelly doughnuts; the child, Lumi the orange fox and Dream the white bunny sniffing happily.',
    'The child holding a little wooden dreidel; piles of chocolate gelt on the table.',
    'The child spinning the dreidel; it keeps spinning and spinning.',
    'The dreidel twirling off the table and under a chair; the cat leaping after it.',
    'The dreidel whizzing past the stove; latkes flipping into the air and landing on plates.',
    'The dreidel spinning round everyone; Lumi chasing, Dream’s ears whirling, everyone dizzy.',
    'Grandma Miriam humming; the dreidel slowing slightly; the child noticing.',
    'Everyone in a circle singing the dreidel song softly.',
    'The dreidel landing on gimel; the child sharing gold coins with everyone.',
    'Eating latkes with applesauce by the glowing menorah.',
    'The little dreidel on a shelf giving a tiny wobble as someone hums.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 2,
      ask: 'What should {name} sneak a taste of first: a crispy latke, or a jelly doughnut?',
      options: [
        {
          icon: '🥔',
          label: 'A crispy latke',
          line: '{name} sneaks a little bite of crispy latke. Crunch! Delicious.',
        },
        {
          icon: '🍩',
          label: 'A jelly doughnut',
          line: '{name} sneaks a bite of jelly doughnut. Now there’s sugar on {name}’s nose!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to catch the dreidel: with a cozy mitten, or with an upside-down cup?',
      options: [
        {
          icon: '🧤',
          label: 'A cozy mitten',
          line: '{name} swoops with a cozy mitten. Whoosh! The dreidel twirls away.',
        },
        {
          icon: '🥤',
          label: 'An upside-down cup',
          line: '{name} plops a cup down. Clunk! But the dreidel has already spun away.',
        },
      ],
    },
  ],
} satisfies StarterStory;
