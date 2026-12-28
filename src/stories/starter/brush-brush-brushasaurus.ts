import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, Rexford! Fifty teeth!',
  'Never brushed. Too chatty!',
  '{name} has a brush!',
  'Brush-a-saurus! Tops!',
  'Bottoms! Scrub, scrub!',
  'Fronts! Round and round!',
  'Backs! Ah… ah… CHOO!',
  '“Done yet?” Not yet!',
  'Sing! Rexford hums!',
  'Spit! SPLOOSH!',
  'Shiny smile! Ding!',
  'Your turn! Tops!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Rexford. He’s a big green dinosaur. He has fifty teeth! But they’re yellow and yucky.',
  'Rexford loves to talk. He talks all day! “I never brush my teeth,” he says. “I’m too busy talking!”',
  '{name} brings him a toothbrush. It’s as big as a broom! And {name} brings a lot of toothpaste.',
  'Say it with {name}! “Brush, brush, brush-a-saurus!” First they brush the tops of his teeth. Scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now they brush the bottoms. Scrub, scrub! All the sticky stuff comes off.',
  '“Brush, brush, brush-a-saurus!” Now they brush the fronts. Go in little circles. Round and round!',
  'Now they brush way in the back. That tickles! Ah… ah… CHOO! Rexford sneezes, and toothpaste foam goes everywhere!',
  '“Can I stop now?” asks Rexford. More foam flies out! “Not yet,” says {name}. “You have to brush for two minutes.”',
  'That’s a long time for Rexford! So {name} has an idea. “I’ll sing the song two times. You brush until I’m done!”',
  'They did it! Now it’s time to spit. SPLOOSH! All the foam comes out, like a big fountain!',
  'Rexford smiles. Ding! Now all fifty teeth are clean and white and shiny!',
  'Rexford is so happy that he wants to brush everything! He brushes the rocks. He brushes the trees! Now it’s your turn to brush!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Way down in the valley of giant ferns lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow.',
  'Rexford talks and talks and talks. “I’ve never brushed, not once,” he says. “My mouth is always busy chatting! Did I tell you about my pinecone?”',
  'So {name} brings one: a toothbrush as big as a broom, and a tube of toothpaste as long as a canoe.',
  'Ready? Everybody shout: “Brush, brush, brush-a-saurus!” First, the tops, where food likes to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why brush? Sticky stuff called plaque grows on teeth, and brushing sweeps it away.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, round and round, like little wheels.',
  'Now the backs, way, way in. That tickles! Rexford’s nose twitches. Ah… ah… CHOO! Foam lands on every fern in the valley.',
  '“Is that enough? Can I talk now?” asks Rexford, and foam flies out with every word. Not yet! Dentists say brush for two whole minutes, two times a day.',
  'But Rexford can’t stop chatting for two whole minutes! Then {name} has an idea. “Our song takes one minute. I’ll sing it twice, and you hum along!”',
  'They sing it twice, all the way through. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up over the ferns.',
  'Rexford smiles. Ding! Fifty shiny teeth. And here’s a true fact: lots of dinosaurs grew new teeth when old ones fell out.',
  'Rexford is so proud that he brushes everything: the rocks, the logs, even the tops of the trees. Now it’s your turn. Tops!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Way down in the valley of giant ferns, by the old smoky volcano, lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow, with bits of leaf stuck in them.',
  'Rexford talks and talks and talks, about clouds, about rocks, about his pinecone. “I’ve never brushed, not once,” he says. “My mouth is always busy chatting! When would I brush?”',
  'So {name} brings one: a toothbrush as big as a broom, with bristles like a hedge, and a tube of toothpaste as long as a canoe. Squeeeeze!',
  'Ready? Everybody shout: “Brush, brush, brush-a-saurus!” First, the tops of the teeth, the bumpy chewing parts, where food likes to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why do we brush? Sticky stuff called plaque grows on our teeth every day, and brushing sweeps it away.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, like little wheels. True fact: the outside of your teeth is the hardest thing in your whole body!',
  'Now the backs, way, way in, where it’s dark. That tickles! Rexford’s nose twitches. Ah… ah… ah… CHOO! Foam lands on every fern in the valley.',
  '“Is that enough? Can I talk now? I have so much to say!” asks Rexford, and minty foam flies out with every word. Not yet! Dentists say to brush for two whole minutes, two times every day.',
  'But two minutes without chatting feels so, so long to Rexford. Then {name} has an idea. “Our brushing song takes one minute. I’ll sing it twice, and you can hum along. Humming is almost talking!”',
  'They sing it twice, all the way through, tops, bottoms, fronts and backs. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up over the ferns.',
  'Rexford smiles. Ding! Fifty shiny teeth, clean as snow. And here’s a true fact: lots of dinosaurs grew brand-new teeth whenever old ones wore out or fell out.',
  'Rexford is so proud that he brushes everything: the rocks, the logs, a surprised turtle, even the tops of the trees. Now it’s your turn. Ready? Tops!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Way down in the valley of giant ferns, by the old smoky volcano, lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow, with bits of leaf and one whole pinecone stuck in them.',
  'Rexford talks and talks and talks, about clouds, about rocks, and mostly about his pinecone. “I’ve never brushed, not once,” he says. “My mouth is always busy chatting! When would I even brush?”',
  'So {name} brings one: a toothbrush as big as a broom, with bristles like a hedge, and a tube of toothpaste as long as a canoe. Squeeeeze! Out comes a blob the size of a beach ball.',
  'Ready? Everybody shout: “Brush, brush, brush-a-saurus!” First, the tops of the teeth, the bumpy chewing parts, where crumbs and bits of food like to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why do we brush? Because a sticky, invisible stuff called plaque grows on our teeth every single day, and brushing sweeps it away.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, like little wheels. True fact: the shiny outside of your teeth is the hardest thing in your whole body!',
  'Now the backs, way, way in, where it’s dark and nobody looks. That tickles! Rexford’s nose twitches. Ah… ah… ah… CHOO! Minty foam lands on every fern in the valley.',
  '“Is that enough? Can I talk now? I have so much to tell you!” asks Rexford, and minty foam flies out with every single word. Not yet! Dentists say to brush for two whole minutes, two times every day: morning and night.',
  'But two whole minutes without chatting feels so, so long to Rexford. Then {name} has an idea. “Our brushing song takes exactly one minute. I’ll sing it twice, and you can hum along. Humming is almost like talking!”',
  'They sing it twice, all the way through: tops, bottoms, fronts and backs. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up high over the ferns.',
  'Rexford smiles. Ding! Fifty shiny teeth, clean as fresh snow. And here’s a true fact: lots of dinosaurs kept growing brand-new teeth whenever their old ones wore out or fell out.',
  'Rexford is so proud that he brushes everything in sight: the rocks, the logs, one very surprised turtle, even the tops of the tallest trees. Now it’s your turn, {name}. Ready? Tops!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Way down in the valley of giant ferns, by the old smoky volcano, lives Rexford, a big green dinosaur with fifty teeth. Fifty! But they’re fuzzy and yellow, with bits of leaf, a twig and one whole pinecone stuck in them.',
  'Rexford talks and talks and talks, about clouds, about rocks, and mostly about the pinecone that has been stuck in his teeth since Tuesday. “I’ve never brushed, not once,” he says. “My mouth is always far too busy chatting! When would I even brush?”',
  'So {name} brings one: a toothbrush as big as a broom, with bristles like a garden hedge, and a tube of toothpaste as long as a canoe. Squeeeeze! Out comes a minty blob the size of a beach ball.',
  'Ready? Everybody shout it with me: “Brush, brush, brush-a-saurus!” First, the tops of the teeth, the bumpy chewing parts, where crumbs and sneaky bits of food like to hide. Scrub, scrub, scrub!',
  '“Brush, brush, brush-a-saurus!” Now the bottoms. Why do we brush at all? Because a sticky, invisible stuff called plaque grows on our teeth every single day, and brushing sweeps it away before it can cause trouble.',
  '“Brush, brush, brush-a-saurus!” Now the fronts, in tiny circles. Round and round, like little wheels on a toy train. True fact: the shiny outside layer of your teeth, called enamel, is the hardest thing in your whole body!',
  'Now the backs, way, way in, where it’s dark and nobody ever looks. That tickles! Rexford’s nose starts to twitch. Ah… ah… ah… CHOO! Minty foam lands on every single fern in the valley, like snow.',
  '“Is that enough? Can I talk now? I have so much to tell you, mostly about the pinecone!” asks Rexford, and minty foam flies out with every single word. Not yet! Dentists say to brush for two whole minutes, two times every day: morning and night.',
  'But two whole minutes without chatting feels so, so, so long to Rexford. Then {name} has an idea, a simple one. “Our brushing song takes exactly one minute to sing. I’ll sing it twice, and you can hum along. Humming is almost like talking!”',
  'They sing it twice, all the way through, loud and proud: tops, bottoms, fronts and backs. Then, spit out the foam! SPLOOSH! A big minty fountain sprays up high over the tops of the ferns.',
  'Rexford smiles the biggest smile in the valley. Ding! Fifty shiny teeth, clean as fresh snow. And here’s a true fact: lots of dinosaurs kept growing brand-new teeth their whole lives, whenever the old ones wore out.',
  'Rexford is so proud that he brushes everything in sight: the rocks, the logs, one very surprised turtle, even the leafy tops of the tallest trees. Now it’s your turn, {name}. Get your brush. Ready? Tops!',
];

export default {
  id: 'brush-brush-brushasaurus',
  title: 'Brush, Brush, Brush-a-Saurus',
  mood: 'daytime',
  genre: 'learn',
  voice: 'sing-along',
  touches: ['shout-along', 'ask-why'],
  blurb:
    'Rexford the dinosaur has fifty teeth and has never brushed a single one. {name} brings a giant toothbrush and a song to shout: tops, bottoms, fronts, backs, and SPIT!',
  lesson: 'Brushing for two minutes, twice a day, keeps a smile strong and bright.',
  artStyle:
    'Loud, happy picture-book art in thick acrylic paint and bold black brush outlines, with big shout-along lettering that bounces across the pages: a prehistoric valley of giant curly ferns, a gently smoking volcano, mossy logs and round boulders. Rexford is a huge, gentle lime-green dinosaur with a cream belly, tiny arms, a long wriggly tail and fifty big square teeth, first fuzzy and yellow with a pinecone stuck in them, then gleaming white. A toothbrush as big as a broom with a hedge of blue bristles, a canoe-long toothpaste tube and clouds of minty foam everywhere. Bright, cheerful palette of lime, sky blue, mint and sunny yellow.',
  scenes: [
    'Rexford grinning with fifty fuzzy yellow teeth, a pinecone stuck in them.',
    'Rexford talking and talking, waving tiny arms.',
    '{name} arriving with a broom-sized toothbrush and a canoe-long toothpaste.',
    '{name} scrubbing the tops of Rexford’s teeth; big shout-along letters.',
    'Scrubbing the bottom teeth, with tiny plaque blobs being swept away.',
    'Brushing the front teeth in little circles like wheels.',
    'Rexford sneezing minty foam over the whole valley.',
    'Rexford chattering, minty foam flying with every word.',
    '{name} with a bright idea, holding up two fingers.',
    'A huge minty SPLOOSH fountain over the ferns.',
    'Rexford’s gleaming white smile with a sparkle.',
    'Rexford brushing the tops of the trees and a surprised turtle.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'What flavor of toothpaste should {name} pick for Rexford: cool mint or pink strawberry?',
      options: [
        {
          icon: '🌿',
          label: 'Cool mint',
          line: '{name} picks cool mint. Rexford says, “Ooh, tingly!”',
        },
        {
          icon: '🍓',
          label: 'Pink strawberry',
          line: '{name} picks pink strawberry. Rexford says, “Ooh, yummy!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How can {name} help Rexford keep brushing: march in place, or count his teeth?',
      options: [
        {
          icon: '🥁',
          label: 'March in place',
          line: '{name} and Rexford march in place. Ten seconds later, Rexford stops.',
        },
        {
          icon: '🔢',
          label: 'Count his teeth',
          line: '{name} counts teeth: one, two, three… Rexford yawns and stops.',
        },
      ],
    },
  ],
} satisfies StarterStory;
