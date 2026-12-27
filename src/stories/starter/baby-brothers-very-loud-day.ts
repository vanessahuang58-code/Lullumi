import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'WAAAH! Breakfast.',
  'WAAAH! The shop.',
  'WAAAH! Nap time.',
  '{name} hides. Hmm-hmm.',
  'Squeeze. “I feel left out.”',
  '“Help me?” “Yes!”',
  'Try two. Hic! WAAAH!',
  'Try three. Chomp.',
  'Hmm-hmm-hmm…',
  'Heh-heh-HEH!',
  'Again! Again!',
  'Night-night, Arlo.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'WAAAH! Baby Arlo cries at breakfast. It’s so loud! When {name} doesn’t like something, {name} hums a little song. Hmm-hmm.',
  'WAAAH! Arlo cries at the store. Everybody looks at them. Mum has to hold Arlo the whole time. Hmm-hmm, hums {name}.',
  'WAAAH! Arlo cries at nap time. “Look at my tower, Mum!” says {name}. “Not now,” says Mum. “Shh.”',
  'Nobody has time for {name} today. {name} feels sad, and hides in the closet with the coats. Hmm-hmm.',
  'Mum finds {name}. “Squeeze my hand, and tell me how you feel,” she says. {name} squeezes. “I feel left out.”',
  '“Thank you for telling me,” says Mum. She gives {name} a big hug. “Will you help me? Let’s find out what Arlo wants.”',
  'Next, {name} sings a song. Arlo stops crying to listen! Hic! But then… WAAAH!',
  'Next, {name} gives him a soft toy giraffe. Arlo chews on its ear. But he’s still not happy.',
  '{name} is tired and sits down on the rug. {name} starts to hum. Hmm-hmm. And Arlo stops crying! He listens.',
  '“He loves your hum!” says Mum. So {name} hums some more and makes a funny face. And Arlo laughs! Heh-heh-HEH!',
  'It’s the first time that Arlo ever laughed! Dad runs in. “Did I miss it? Do it again!”',
  'At bedtime, Arlo holds on to {name}’s finger. {name} hums to him softly. Hmm-hmm. Goodnight, Arlo.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'WAAAH! Baby Arlo cries at breakfast. Porridge flies. “One minute, love,” says Mum. {name} hums a little hum, the way {name} always does when things feel wobbly.',
  'WAAAH! He cries at the shop, right by the bananas. Everybody looks. Mum carries Arlo. {name} pushes the trolley alone. Hmm-hmm-hmm.',
  'WAAAH! He cries at nap time. “Mum, look at my tower!” “Shh, not now.” Dad can’t find his glasses. They are on his head.',
  '{name}’s tummy feels heavy, like a stone. Nobody looks at the tower. {name} creeps into the coat cupboard and hums very quietly.',
  'Mum finds {name} in the dark. “When feelings get big, we squeeze and say.” {name} squeezes her hand. “I feel left out.”',
  '“Thank you for telling me,” says Mum, with a big hug. “I’m sorry. Will you help me work out what Arlo wants? You’re good at ideas.”',
  'Try number two: a song! {name} sings the Wobbly Toast Song. Arlo stops. Arlo hiccups. Hic! Then… WAAAH!',
  'Try number three: Longneck, {name}’s old soft giraffe. Arlo grabs him and chews his ear. Better. But still grumbly.',
  '{name} flops on the rug and sighs. Then, without thinking, {name} starts to hum. Hmm-hmm-hmm. Arlo goes very, very still.',
  '“He’s been listening to you hum all day,” whispers Mum. So {name} hums, pulls the funniest face and wiggles Longneck. And Arlo laughs! Heh-heh-HEH!',
  'It’s his first laugh, ever! Dad runs in, glasses still on his head. “Did I miss it?” “Again, {name}! Do it again!”',
  'At bedtime, Arlo falls asleep holding {name}’s finger. “His first laugh was just for you,” says Mum. {name} hums one last, soft hum.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'WAAAH! Baby Arlo cries at breakfast. Porridge flies off his spoon and lands on the cat. “One minute, love,” says Mum. {name} hums a little hum, the way {name} always does when things feel wobbly.',
  'WAAAH! He cries at the shop, right by the bananas. Everybody turns to look. Mum carries Arlo round and round, so {name} pushes the trolley alone. Hmm-hmm-hmm.',
  'WAAAH! He cries at nap time. “Mum, look! My tower is taller than me!” “Shh, love, not now.” Dad can’t find his glasses anywhere. They are on his head.',
  '{name}’s tummy feels heavy, like a stone in a pocket. Nobody looks at the tower. Nobody looks at {name}. So {name} creeps into the coat cupboard and hums, very quietly.',
  'Mum finds {name} between the wellies. “When feelings get big, we squeeze and say,” she says, holding out her hand. {name} squeezes it hard. “I feel left out.”',
  '“Thank you for telling me,” says Mum, with the biggest hug. “I’m sorry, love. Will you help me work out what Arlo wants? You’re the best at ideas in this house.”',
  'Try number two: a song! {name} sings the Wobbly Toast Song, with all the verses. Arlo stops. Arlo stares. Arlo hiccups. Hic! Then… WAAAH!',
  'Try number three: Longneck, {name}’s old soft giraffe, a bit bald on one ear. Arlo grabs him and chews the other ear. Better. But still grumbly.',
  '{name} flops on the rug and lets out a big sigh. Then, without even thinking, {name} starts to hum. Hmm-hmm-hmm. Arlo turns his head. He goes very, very still.',
  '“He’s been listening to you hum all day,” whispers Mum. So {name} hums, pulls the funniest face ever and wiggles Longneck. And Arlo laughs! Heh-heh-HEH!',
  'It’s his very first laugh, ever! Dad runs in, glasses still on his head. “Did I miss it? Did I miss it?” Arlo kicks his feet. “Again, {name}! Do it again!”',
  'At bedtime, Arlo falls asleep holding {name}’s finger tight. “His first laugh was just for you,” says Mum. {name} hums one last, soft hum. Night-night, Arlo.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'WAAAH! Baby Arlo cries at breakfast. Porridge flies off his spoon and lands on the cat, who leaves the room. “One minute, love,” says Mum. {name} hums a little hum, the way {name} always does when things feel wobbly.',
  'WAAAH! He cries at the shop, right by the bananas. Everybody turns to look. Mum carries Arlo round and round the aisles, so {name} pushes the big trolley all alone. Hmm-hmm-hmm.',
  'WAAAH! He cries at nap time. “Mum, look! My tower is taller than me!” “Shh, love, not now.” Dad is busy searching for his glasses everywhere. They are on his head.',
  '{name}’s tummy feels heavy, like a stone in a pocket. Nobody looks at the tower. Nobody looks at {name}. So {name} creeps into the coat cupboard, sits on the wellies and hums, very quietly.',
  'Mum finds {name} in the dark. “When feelings get really big, we squeeze and say,” she says, holding out her hand. {name} squeezes it hard, as hard as the feeling. “I feel left out.”',
  '“Thank you for telling me,” says Mum, with the biggest hug. “I’m sorry, love. It’s been a loud day. Will you help me work out what Arlo wants? You’re the best at ideas in this whole house.”',
  'Try number two: a song! {name} sings the Wobbly Toast Song, with all eleven verses. Arlo stops. Arlo stares. Arlo hiccups. Hic! Then, right on verse twelve, which doesn’t exist… WAAAH!',
  'Try number three: Longneck, {name}’s old soft giraffe, a bit bald on one ear from years of love. Arlo grabs him and chews the other ear. Better. But he’s still grumbly.',
  '{name} flops on the rug and lets out a big sigh. Then, without even thinking about it, {name} starts to hum. Hmm-hmm-hmm. Arlo turns his head. He goes very, very still.',
  '“He’s been listening to you hum all day long,” whispers Mum. So {name} hums, pulls the funniest face ever and wiggles Longneck all at once. And Arlo laughs! Heh-heh-HEH!',
  'It’s his very first laugh, ever! Dad runs in, glasses still on his head. “Did I miss it? Did I miss it?” Arlo kicks his chubby feet. “Again, {name}!” says Dad. “Do it again!”',
  'At bedtime, Arlo falls asleep holding {name}’s finger tight. “His first laugh was just for you,” says Mum softly. {name} hums one last, soft hum, the quietest one of the day. Night-night, Arlo.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'WAAAH! Baby Arlo cries at breakfast. Porridge flies off his spoon and lands on the cat, who leaves the room without a word. “One minute, love,” says Mum. {name} hums a little hum, the way {name} always does when things feel wobbly.',
  'WAAAH! He cries at the shop, right by the bananas. Everybody turns to look, even the man stacking tins. Mum carries Arlo round and round the aisles, so {name} pushes the big rattly trolley all alone. Hmm-hmm-hmm.',
  'WAAAH! He cries at nap time. “Mum, look! My tower is taller than me!” “Shh, love, not now.” Dad tiptoes about, searching under cushions for his glasses. They are on his head. They have been on his head all day.',
  '{name}’s tummy feels heavy, like a stone in a pocket. Nobody looks at the tower. Nobody looks at {name}. So {name} creeps into the coat cupboard, sits on the wellies among the scarves and hums, very quietly, to nobody.',
  'Mum finds {name} in the dark. “When feelings get really big, we squeeze and say,” she says, holding out her hand. {name} squeezes it hard, exactly as hard as the feeling, and says it. “I feel left out.”',
  '“Thank you for telling me,” says Mum, with the biggest, longest hug. “I’m sorry, love. It’s been a loud day for everyone. Will you help me work out what Arlo wants? You’re the best at ideas in this whole house.”',
  'Try number two: a song! {name} sings the Wobbly Toast Song, with all eleven verses and the actions. Arlo stops. Arlo stares. Arlo hiccups. Hic! Then, right on verse twelve, which doesn’t even exist… WAAAH!',
  'Try number three: Longneck, {name}’s old soft giraffe, a bit bald on one ear from years of being loved. Arlo grabs him and chews the other ear, very seriously. Better. But he’s still grumbly, like a small storm cloud.',
  '{name} flops on the rug and lets out an enormous sigh. Then, without even thinking about it, {name} starts to hum, the same little hum from breakfast and the shop and the cupboard. Hmm-hmm-hmm. Arlo turns his head. He goes very, very still.',
  '“He’s been listening to you hum all day long,” whispers Mum. “He knows that hum.” So {name} hums, pulls the funniest face ever and wiggles Longneck, all at once. And Arlo laughs! A real laugh! Heh-heh-HEH!',
  'It’s his very first laugh, ever! Dad runs in, glasses still on his head. “Did I miss it? Did I miss it?” Arlo kicks his chubby feet and waves his fists. “Again, {name}!” says Dad. “Please, do it again! I need to see!”',
  'At bedtime, Arlo falls asleep holding {name}’s finger tight. “His first laugh was just for you,” says Mum softly. “Nobody else.” {name} hums one last, soft hum, the quietest one of the whole loud day. Night-night, Arlo.',
];

export default {
  id: 'baby-brothers-very-loud-day',
  title: 'Baby Brother’s Very Loud Day',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'family-talk',
  touches: ['big-little-moments', 'feelings-strategy'],
  blurb:
    'Baby Arlo cries at breakfast, at the shop and at nap time, and nobody has time for {name}’s tower. When {name} feels left out, a squeeze-and-say helps, and so does the little hum {name} has been humming all day.',
  lesson: 'Saying a big feeling out loud helps, and your own small way of being you can be a gift.',
  artStyle:
    'Soft, loose ink-and-watercolor with gentle pencil lines, like a family sketchbook, lots of warm cream paper and small homey details: a lived-in kitchen with porridge on the high chair, a supermarket aisle of bright bananas, a coat cupboard full of wellies and scarves, a tall wobbly block tower, a well-loved soft yellow giraffe with one bald ear. Baby Arlo is round and pink-cheeked with one curl on top and a mouth that is either a huge open square or a delighted gummy grin; Mum has rolled-up sleeves and a kind tired face; Dad is tall with glasses always pushed up on his head. Little curly hum-notes float near the child on every page. Palette of peach, butter yellow, soft teal and warm grey. Honest, funny and tender.',
  scenes: [
    'Arlo wailing in his high chair; porridge landing on the cat.',
    'The supermarket: Mum jiggling Arlo; the child pushing the trolley alone.',
    'The child’s tall block tower; Mum shushing; Dad searching with glasses on his head.',
    'The child sitting on wellies in the dark coat cupboard, humming.',
    'Mum and the child squeezing hands in the cupboard doorway.',
    'Mum’s big hug; Arlo red-faced in the bouncer.',
    'The child singing with actions; Arlo hiccuping.',
    'Arlo chewing the ear of an old soft giraffe.',
    'The child flopped on the rug humming; Arlo suddenly still.',
    'Arlo laughing a huge gummy laugh at the child’s funny face.',
    'Dad rushing in with glasses on his head.',
    'Bedtime: Arlo asleep holding the child’s finger.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 1,
      ask: 'What should {name} bring to the shop: a toy car, or a picture book?',
      options: [
        {
          icon: '🚗',
          label: 'A toy car',
          line: '{name} grabs a little toy car for the trip to the shop.',
        },
        {
          icon: '📖',
          label: 'A picture book',
          line: '{name} grabs a picture book for the trip to the shop.',
        },
      ],
    },
    {
      afterPage: 6,
      ask: 'What should {name} try first to help Arlo: a funny face, or a silly dance?',
      options: [
        {
          icon: '😜',
          label: 'A funny face',
          line: 'Try number one: {name} pulls a funny fish face. Arlo stares… then WAAAH!',
        },
        {
          icon: '💃',
          label: 'A silly dance',
          line: 'Try number one: {name} does a wobbly jelly dance. Arlo stares… then WAAAH!',
        },
      ],
    },
  ],
} satisfies StarterStory;
