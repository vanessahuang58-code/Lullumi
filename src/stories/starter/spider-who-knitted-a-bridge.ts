import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Tiny Sasha knits.',
  'Ha-ha! Too tiny!',
  'Rain! Bridge gone!',
  'Stuck! Oh no!',
  'A long, long scarf.',
  'Spin it, knit it!',
  '{name} holds the light.',
  'One more line!',
  'Spin it, knit it!',
  'A lace bridge!',
  'Step, step, across!',
  'Small and strong!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Sasha the spider is tiny and small. She knits little hats for the snails, one and all.',
  '“You’re too tiny to help!” laugh Moose, Goose and Hare. Sasha is sad, so she knits in her chair. Click-click!',
  'Then down comes the rain, and the river gets high. It washes the bridge away. Bridge, goodbye!',
  'Now Moose, Goose and Hare are on the far side. They can’t get back home. The river’s too wide!',
  'But Sasha’s long scarf is as long as can be! “I can make you a bridge!” she says. “Just you wait and see!”',
  'The wind blows the scarf across to a pine. It sticks there! “Spin it, knit it, one more line!”',
  'It’s dark, so {name} holds a light. Now Sasha can see. She runs on the scarf and knits one, two, three!',
  'She knits more and more by the lantern’s bright shine. “Spin it, knit it, one more line!”',
  'Sasha gets sleepy. Her legs are all sore. But {name} says the chant, so she knits a bit more.',
  'The sun comes up, golden and new. There’s a bridge made of yarn, all shiny with dew!',
  'First Hare comes across, and then Goose, and then Moose. It holds them all up! Not one knot is loose!',
  '“I’m sorry,” says Moose. “You are small, but you’re strong!” She knits him warm socks for his antlers, so long!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'By Willow River lives Sasha, so small. She knits tiny hats for the snails, one and all, and socks for a beetle with cold little feet.',
  '“Too tiny to matter!” laughs Moose with a snort. Goose honks, “Hee-hee!” Hare chuckles, “Too short!” When Sasha feels nervous, she knits. Knit, knit, knit!',
  'Then down comes the rain, and up comes the river, splash after splash. The old wooden bridge floats away with a creak and a crash!',
  'Now Moose, Goose and Hare are stuck on the far side, by the blackberry hill. The water is fast and the river is wide, and the night is getting chill.',
  'But all of that nervous knitting, you see, made one long scarf, as long as can be. “I can help,” Sasha squeaks. Moose laughs, “You? Not likely!”',
  'Sasha holds up the scarf, and whoo! goes the breeze. It sails over the water and catches a pine. “Spin it, knit it, one more line!”',
  '{name} holds up a lantern so Sasha can see. Along the scarf she scurries, knitting rope after rope, steady as can be.',
  'Thread over thread, by the lantern’s warm shine, she knits all the night. “Spin it, knit it, one more line!”',
  'Sasha gets sleepy, and her eight legs are sore. So {name} whispers the chant, soft and low, and Sasha knits just a little bit more.',
  'Then morning comes up, all golden and new, and there across Willow River is a bridge made of lace, shining with dew!',
  'Hare hops across, then Goose waddles too. Then Moose, very gently, comes slowly through. Not one stitch slips, and not one knot is loose!',
  '“Sorry,” says Moose. “You’re small, but you’re strong!” So Sasha knits Moose some antler warmers to wear all winter long.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'By Willow River lives Sasha, so small, the tiniest spider of anyone at all. She knits little hats for the snails, one and all, and socks for a beetle with six chilly feet.',
  '“Too tiny to matter!” laughs Moose with a snort. Goose honks, “Hee-hee!” and Hare chuckles, “Too short!” Now, when Sasha feels nervous, she knits, and she knits, and she knits. Click-click-click!',
  'Then down comes the rain, and up comes the river, splash after splash after splash. The old wooden bridge gives a groan, and it floats away with a creak and a crash!',
  'Now Moose, Goose and Hare are stuck on the far side, by the blackberry hill. The water is fast, and the river is wide, and the evening is getting chill. “How will we get home?”',
  'But all of that nervous knitting, you see, made one long scarf, as long as can be. “I can help,” Sasha squeaks. Moose laughs, “You? A speck like you? Not likely!”',
  'Sasha holds up the end of the scarf, and whoo! goes the breeze. It sails over the water, between the tall trees, and catches a pine. “Spin it, knit it, one more line!”',
  '{name} holds up a lantern so Sasha can see. Along the scarf she scurries, knitting rope over rope, steady and careful, as neat as can be.',
  'Thread over thread, by the lantern’s warm shine, she knits all through the night, line after line. The animals watch and stop laughing. “Spin it, knit it, one more line!”',
  'Sasha gets sleepy, and her eight legs are sore. So {name} whispers the chant, soft and low, from the shore, and Moose and Goose and Hare join in too. Sasha knits a little bit more.',
  'Then morning comes up, all golden and new, and there across Willow River, from pine tree to willow, is a bridge made of lace, all shining with dew!',
  'Hare hops across, and then Goose waddles too. Then Moose, very gently, comes slowly through, one hoof, then two. Not one stitch slips, and not one knot is loose!',
  '“Sorry,” says Moose. “You are small, but so strong!” So Sasha knits Moose some striped antler warmers, and Moose wears them proudly, all winter long.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'By Willow River lives Sasha, so small, the tiniest spider of anyone at all. She knits little hats for the snails, one and all, and socks for a beetle with six chilly feet, and a scarf for a worm, which is very hard to fit.',
  '“Too tiny to matter!” laughs Moose with a snort. Goose honks, “Hee-hee!” and Hare chuckles, “Too short!” Now, when Sasha feels nervous, she knits, and she knits, and she knits, and she knits. Click-click-click!',
  'Then down comes the rain, and up comes the river, splash after splash after splash. The old wooden bridge gives a long, sad groan, and it floats away downstream with a creak and a crash!',
  'Now Moose, Goose and Hare are stuck on the far side, by the blackberry hill. The water is fast, and the river is wide, and the evening is getting chill. “However will we get home?” honks Goose.',
  'But all of that nervous knitting, you see, made one long scarf, as long as can be, from the tip of her web to the foot of a tree. “I can help,” Sasha squeaks. Moose laughs, “You? A speck like you? Not likely!”',
  'Sasha holds up the end of the scarf, and whoo! goes the breeze. Spiders really do send threads out on the wind. It sails over the water, between the tall trees, and catches a pine. “Spin it, knit it, one more line!”',
  '{name} holds up a lantern so Sasha can see. Along the scarf she scurries, knitting rope over rope, steady and careful, as neat as can be, while the river roars by underneath.',
  'Thread over thread, by the lantern’s warm shine, she knits all through the night, line after line after line. The animals watch, and nobody laughs anymore. “Spin it, knit it, one more line!”',
  'Sasha gets sleepy, and her eight legs are sore. So {name} whispers the chant, soft and low, from the shore. Then Moose and Goose and Hare join in too, a little off-key. And Sasha knits a little bit more.',
  'Then morning comes up, all golden and new, and there across Willow River, from pine tree to willow, is a bridge made of lace, every thread shining with dew!',
  'Hare hops across, and then Goose waddles too. Then Moose, very gently, comes slowly through, one hoof, then two, then three, then four. Not one stitch slips, and not one knot is loose!',
  '“Sorry,” says Moose. “You are small, but so strong!” So Sasha knits Moose some striped antler warmers, with pom-poms on top, and Moose wears them proudly, all winter long.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'By Willow River lives Sasha, so small, the tiniest spider of anyone at all. She knits little hats for the snails, one and all, and socks for a beetle with six chilly feet, and a scarf for a worm, which is tricky, because where does a worm’s neck even start?',
  '“Too tiny to matter!” laughs Moose with a snort. Goose honks, “Hee-hee!” and Hare chuckles, “Too short!” Now, when Sasha feels nervous, she knits, and she knits, and she knits, and she knits, and that afternoon she is very nervous indeed. Click-click-click!',
  'Then down comes the rain, and up comes the river, splash after splash after splash, gray and brown and loud. The old wooden bridge gives a long, sad groan, and it floats away downstream with a creak and a crash!',
  'Now Moose, Goose and Hare are stuck on the far side, by the blackberry hill, with purple-stained paws. The water is fast, and the river is wide, and the evening is getting chill. “However will we get home?” honks Goose.',
  'But all of that nervous knitting, you see, made one long scarf, as long as can be, from the tip of her web to the foot of a tree and back round again. “I can help,” Sasha squeaks. Moose laughs, “You? A speck like you? Not likely!”',
  'Sasha holds up the end of the scarf, and whoo! goes the breeze. Spiders really do let their threads float out on the wind to cross a gap. It sails over the water, between the tall trees, and catches a pine. “Spin it, knit it, one more line!”',
  '{name} holds up a lantern so Sasha can see. Along the scarf she scurries, knitting rope over rope, steady and careful, as neat as can be, while the river roars by underneath and the rain drips off every leaf.',
  'Thread over thread, by the lantern’s warm shine, she knits all through the night, line after line after line, weaving and tying and pulling them tight. The animals watch, and nobody laughs anymore. “Spin it, knit it, one more line!”',
  'Sasha gets sleepy, and her eight legs are sore, and her eight eyes keep closing. So {name} whispers the chant, soft and low, from the shore. Then Moose and Goose and Hare join in too, rather off-key. And Sasha knits a little bit more.',
  'Then morning comes up, all golden and new, and the river goes quiet and calm. And there across Willow River, from pine tree to willow, is a bridge made of lace, every single thread shining with dew!',
  'Hare hops across, and then Goose waddles too, with a flap and a wobble. Then Moose, very gently, comes slowly through, one hoof, then two, then three, then four, holding his breath. Not one stitch slips, and not one knot is loose!',
  '“Sorry,” says Moose, with his head bowed low. “You are small, but so strong!” So Sasha knits Moose some striped antler warmers, with pom-poms on top, and Moose wears them proudly, even in summer, all year long.',
];

export default {
  id: 'spider-who-knitted-a-bridge',
  title: 'The Spider Who Knitted a Bridge',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'rhyme-chant',
  touches: ['small-outsmarts-big', 'kind-heroes'],
  blurb:
    'Tiny Sasha the spider knits whenever she’s nervous. When the river floods and the bridge washes away, all that knitting turns out to be just what everyone needs, and {name} holds the lantern all night.',
  lesson: 'Small can be strong, and kindness answers teasing.',
  artStyle:
    'Cozy, textured folk-tale art in gouache and colored pencil with real yarn-like stitch patterns, warm mustard, berry red, moss green and river blue: Willow River with a weeping willow on one bank and a tall pine on the other, a blackberry hill, rain in long silver strokes, then a soft gold sunrise. Sasha is a tiny round spider with eight bright eyes, tiny knitting needles and a pom-pom hat; her long striped scarf becomes the first strand of the bridge. Moose is big and gangly, Goose is plump and white, Hare is long-eared and brown. {name} holds a round paper lantern. The finished bridge looks like delicate lace strung with dewdrops. Funny, warm, never scary, even in the storm.',
  scenes: [
    'Tiny Sasha knitting hats for snails by Willow River.',
    'Moose, Goose and Hare laughing; Sasha knitting fast and nervous.',
    'Rain pouring; the old wooden bridge floating away.',
    'Moose, Goose and Hare stuck on the far bank by a blackberry hill.',
    'Sasha holding up a very long striped scarf; Moose laughing.',
    'The breeze carrying the scarf across the river to a pine tree.',
    '{name} holding a lantern while Sasha knits along the scarf.',
    'Thread over thread in lantern light, the animals watching quietly.',
    '{name} singing softly; the animals joining in; Sasha yawning.',
    'Sunrise over a lace bridge shining with dew.',
    'Hare, Goose and then Moose crossing the bridge carefully.',
    'Moose wearing striped antler warmers with pom-poms; Sasha beaming.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'How should {name} light Sasha’s work: with a lantern, or by asking the fireflies?',
      options: [
        {
          icon: '🏮',
          label: 'A lantern',
          line: '{name} lights a lantern, warm and bright.',
        },
        {
          icon: '✨',
          label: 'Ask the fireflies',
          line: 'Fireflies come and blink beside the lantern {name} lights.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} cheer Sasha on: say the chant, or clap the beat?',
      options: [
        {
          icon: '🎤',
          label: 'Say the chant',
          line: '“Spin it, knit it!” says {name}.',
        },
        {
          icon: '👏',
          label: 'Clap the beat',
          line: 'Clap, clap, clap! goes {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
