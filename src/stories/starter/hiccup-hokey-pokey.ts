import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dance class! Ready?',
  'In, back, wiggle, ta-da!',
  'Can you say HIC? HIC!',
  'Paw in… HIC! Tail out!',
  'Foot in… HIC! BONG!',
  'Sip? Hold? Hop?',
  'Wobble, wobble…',
  'BIG BOO! Tumble!',
  '{name} listens. No hic!',
  'Upside down! Feet in!',
  'Hic-hee-hee! All gone.',
  'Miss Odette: HIC!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s time for dance class! The teacher is Miss Odette. She’s a hippo with a pink tutu. “Are you ready, dancers?”',
  'Today they will do the hokey-pokey! You put your paw in. You put your paw back. Then you wiggle it all around!',
  'But Lumi has the hiccups! HIC! Miss Odette is so surprised. She takes a big gulp of air. “A hiccup? In MY class?”',
  'Lumi puts a paw in. HIC! Lumi’s tail flies out and bumps Hamish the goose on the beak!',
  'Lumi puts a foot in. HIC! It’s such a big hiccup that Lumi hops up and lands in the drum. BONG!',
  'Everyone wants to help. “Drink some water!” says one. “Hold your breath!” says another. “Stand on one leg!”',
  'So Lumi does them all at the same time! Lumi drinks water AND holds a breath AND stands on one leg! Wobble, wobble…',
  '“Maybe we can scare the hiccups away,” says Miss Odette. She tries to say a little “boo.” But it’s so loud! BOO! Everyone falls down!',
  'Lumi lands upside down on the soft mat. Now everything is quiet. {name} listens. No hic!',
  '“Being upside down helps!” says {name}. “Let’s dance like this!” They all put their feet up. Feet in, feet out, wiggle, wiggle!',
  'Lumi laughs. Hic-hee-hee! The hiccups turn into giggles. And then they’re gone!',
  'Hooray! But Miss Odette took too many big gulps of air. Now SHE has the hiccups! HIC! Everybody, upside down!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Saturday dance class at Lemon Hall! Miss Odette the hippo twirls in her pink tutu and shakes her tambourine. “Ready, dancers?”',
  '“Today we’re doing the hokey-pokey!” Let’s practice. In goes the paw, back goes the paw, wiggle it, jiggle it, ta-da-da!',
  'But uh-oh. Lumi has the hiccups. HIC! Miss Odette gasps a giant gasp. “A hiccup? In MY class?” Can you say hic? HIC! Now say it small. hic.',
  'Lumi puts a paw in, and… HIC! Lumi’s tail flies out and boops Hamish the goose right on the beak!',
  'Lumi puts a foot in, and… HIC! Lumi hops so high that Lumi lands right inside the big bass drum. BONG!',
  'Everybody has a cure. “Sip some water!” honks Hamish. “Hold your breath!” squeaks Tuppence the hedgehog. “Stand on one leg!”',
  'So Lumi tries all of them at once. Sip the water, hold that breath, stand on one leg… wobble, wobble, wobble…',
  'Then Miss Odette tries a teeny “boo.” But Miss Odette doesn’t do teeny. “BOOOO!” The whole wobbly pile of cures tips over. Splash! Tumble!',
  'Lumi lands upside down on the squishy mat, feet in the air. {name} leans in close to listen. Nothing. No hic!',
  '“Let’s do the hokey-pokey upside down!” says {name}. So everyone flips over. Feet in, feet back, wiggle them, jiggle them!',
  'Lumi’s hiccups start to change. Hic… hic-hee… hic-hee-hee! The hiccups turn into giggles, and then the giggles float away.',
  '“Hooray!” cheers the class. Miss Odette gasps her happiest gasp yet, gulping up a big bubble of air, and out pops… HIC! Everybody, upside down!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Saturday dance class at Lemon Hall! Miss Odette the hippo twirls in her pink tutu and shakes her jingly tambourine. “Good morning, dancers! Are you ready? Let me see your ready faces!”',
  '“Today we’re doing the hokey-pokey!” Let’s practice together. In goes the paw, back goes the paw, wiggle it, jiggle it, ta-da-da! Can you do it too? Ta-da-da!',
  'But uh-oh. Lumi has the hiccups. HIC! Miss Odette gasps a giant gasp and clutches her tambourine. “A hiccup? In MY class?” Can you say hic? HIC! Now say it small, like a mouse. hic.',
  'Lumi puts a paw in, and… HIC! Lumi’s tail flies straight out and boops Hamish the goose right on the beak. “Honk!” says Hamish, surprised.',
  'Lumi puts a foot in, and… HIC! Lumi hops so high that Lumi lands right inside the big bass drum in the corner. BONG! The whole hall shakes.',
  'Everybody has a cure. “Sip some water slowly!” honks Hamish. “Hold your breath and count!” squeaks Tuppence the hedgehog. “Stand on one leg!” says someone at the back.',
  'So Lumi tries all of them at once. Sip the water, hold that breath, stand on one leg, count to ten… The pile of cures gets taller and wobblier. Wobble, wobble, wobble…',
  'Then Miss Odette tiptoes up to try a teeny, kind “boo.” But Miss Odette has never done anything teeny in her life. “BOOOOO!” The whole wobbly pile of cures tips over. Splash goes the water! Tumble goes Lumi!',
  'Lumi lands upside down on the squishy blue mat, feet up in the air. {name} leans in very close to listen. One second. Two seconds. Three. No hic!',
  '“Let’s do the hokey-pokey upside down!” says {name}. So everyone lies down and flips their feet up. Feet in, feet back, wiggle them, jiggle them, ta-da-da!',
  'Lumi’s hiccups start to change. Hic… hic-hee… hic-hee-hee! The hiccups turn into giggles, and then the giggles float up and away, like bubbles.',
  '“Hooray!” cheers the class. Miss Odette gasps her happiest, biggest gasp yet, gulping down a great bubble of air, and out pops… HIC! Her tutu jumps. Everybody, upside down again!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Saturday dance class at Lemon Hall, where the floor is shiny and the curtains are yellow! Miss Odette the hippo twirls in her pink tutu and shakes her jingly tambourine. “Good morning, dancers! Let me see your ready faces!”',
  '“Today we’re doing the hokey-pokey!” Let’s practice together. In goes the paw, back goes the paw, wiggle it, jiggle it, ta-da-da! Can you do it too? Good! One more time. Ta-da-da!',
  'But uh-oh. Lumi has the hiccups, big bouncy ones. HIC! Miss Odette gasps a giant gasp and clutches her tambourine. “A hiccup? In MY class?” Can you say hic? HIC! Now say it small, like a mouse in a teacup. hic. Lovely.',
  'Lumi puts a paw in, and… HIC! Lumi’s tail flies straight out sideways and boops Hamish the goose right on the beak. “Honk!” says Hamish, very surprised, and his feathers puff up.',
  'Lumi puts a foot in, and… HIC! Lumi hops so high that Lumi lands right inside the big bass drum in the corner. BONG! The whole hall shakes, and the curtains wobble.',
  'Everybody has a cure. “Sip some water slowly!” honks Hamish. “Hold your breath and count!” squeaks Tuppence the hedgehog. “Stand on one leg!” calls someone at the back. “Think about pickles!”',
  'So Lumi tries all of them at once. Sip the water, hold that breath, stand on one leg, think about pickles, count to ten… The pile of cures gets taller and wobblier. Wobble, wobble, wobble…',
  'Then Miss Odette tiptoes up behind to try a teeny, kind little “boo.” But Miss Odette has never done one teeny thing in her whole life. “BOOOOO!” The wobbly pile of cures tips right over. Splash goes the water! Tumble goes Lumi!',
  'Lumi lands upside down on the squishy blue mat, with both feet up in the air. {name} leans in very close and listens. One second. Two seconds. Three whole seconds. No hic!',
  '“Let’s do the hokey-pokey upside down!” says {name}. So everyone lies down on the mats and flips their feet up high. Feet in, feet back, wiggle them, jiggle them, ta-da-da!',
  'Lumi’s hiccups start to change. Hic… hic-hee… hic-hee-hee! The hiccups turn into giggles, and then the giggles float up and away, like bubbles from a bubble wand.',
  '“Hooray!” cheers the whole class. Miss Odette gasps her happiest, biggest gasp yet, gulping down a great bubble of air, and out pops… HIC! Her tutu jumps up like a flower. Everybody, upside down again!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'It’s Saturday dance class at Lemon Hall, where the floor is shiny enough to see your nose in and the curtains are the color of custard! Miss Odette the hippo twirls in her pink tutu and shakes her jingly tambourine. “Good morning, dancers! Let me see your ready faces!”',
  '“Today we’re doing the hokey-pokey!” Let’s practice together, nice and slow. In goes the paw, back goes the paw, wiggle it, jiggle it, ta-da-da! Can you do it too? Good! Now a little faster. Ta-da-da!',
  'But uh-oh. Lumi has the hiccups, big bouncy ones that come out of nowhere. HIC! Miss Odette gasps a giant gasp and clutches her tambourine to her chest. “A hiccup? In MY class?” Can you say hic? HIC! Now say it small, like a mouse in a teacup. hic. Lovely.',
  'Lumi puts a paw in, and… HIC! Lumi’s tail flies straight out sideways and boops Hamish the goose right on the beak. “Honk!” says Hamish, very surprised, and every one of his feathers puffs up at once.',
  'Lumi puts a foot in, and… HIC! Lumi hops so high that Lumi sails across the floor and lands right inside the big bass drum in the corner. BONG! The whole hall shakes, and the custard curtains wobble.',
  'Everybody has a cure. “Sip some water slowly!” honks Hamish. “Hold your breath and count!” squeaks Tuppence the hedgehog. “Stand on one leg!” calls someone at the back. “Think about pickles!” calls someone else.',
  'So Lumi tries all of them at once. Sip the water, hold that breath, stand on one leg, think very hard about pickles, count all the way to ten… The pile of cures gets taller and wobblier. Wobble, wobble, wobble…',
  'Then Miss Odette tiptoes up behind, quiet as a hippo can be, to try a teeny, kind little “boo.” But Miss Odette has never done one teeny thing in her whole life. “BOOOOO!” The wobbly pile of cures tips right over. Splash goes the water! Tumble goes Lumi!',
  'Lumi lands upside down on the squishy blue mat, with both feet up in the air like a table turned over. {name} leans in very close and listens. One second. Two seconds. Three whole seconds. No hic!',
  '“Let’s do the hokey-pokey upside down!” says {name}. So everyone lies down on the mats and flips their feet up high, even Miss Odette. Feet in, feet back, wiggle them, jiggle them, ta-da-da!',
  'Lumi’s hiccups start to change into something else. Hic… hic-hee… hic-hee-hee! The hiccups turn into giggles, and then the giggles float up and away toward the ceiling, like bubbles from a bubble wand.',
  '“Hooray!” cheers the whole class, rolling the right way up. Miss Odette gasps her happiest, biggest, most dramatic gasp yet, gulping down a great bubble of air, and out pops… HIC! Her tutu jumps up like a flower. Everybody, upside down again!',
];

export default {
  id: 'hiccup-hokey-pokey',
  title: 'The Hiccup Hokey-Pokey',
  mood: 'daytime',
  genre: 'funny',
  voice: 'sing-along',
  touches: ['dance-break', 'pile-up'],
  blurb:
    'Lumi gets the hiccups in the middle of dance class, and every HIC sends a dance move flying. The cures pile up and topple, and then {name} notices something upside down.',
  lesson: 'When something keeps going wrong, try looking at it a whole new way.',
  artStyle:
    'Soft, friendly picture-book art in chunky gouache and colored-pencil texture, round shapes and lots of white space, like a cozy preschool sing-along come to life: a sunny dance hall with a shiny wooden floor, custard-yellow curtains, squishy blue mats and a big red bass drum in the corner. Miss Odette is a round lavender hippo in a pink tutu with a jingly tambourine, forever gasping with a hoof pressed to her chest. Hamish is a white goose with a tidy orange beak; Tuppence is a tiny hedgehog in leg warmers. Lumi is a small orange fox with a white-tipped tail, drawn mid-hop with little “HIC!” bursts in bubble letters. Warm, cheerful palette of butter yellow, pink and sky blue.',
  scenes: [
    'Miss Odette the hippo in a tutu, shaking a tambourine in the dance hall.',
    'The class practicing paws in and paws back.',
    'Lumi with a big bubbly HIC over Lumi’s head.',
    'Lumi’s tail flying out and booping Hamish the goose.',
    'Lumi landing inside the big bass drum. BONG!',
    'Hamish, Tuppence and the class all shouting cures at once.',
    'Lumi sipping water on one leg, cheeks puffed, wobbling.',
    'Miss Odette’s enormous BOO, and the pile of cures toppling.',
    'Lumi upside down on the mat while {name} listens closely.',
    'Everyone on their backs, feet in the air, dancing.',
    'Hiccups turning into giggles floating up like bubbles.',
    'Miss Odette’s tutu popping up with a big HIC!',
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
      ask: 'What should {name} put in first: a hand or a foot?',
      options: [
        {
          icon: '✋',
          label: 'A hand',
          line: '{name} puts a hand in, then back. Ta-da-da!',
        },
        {
          icon: '🦶',
          label: 'A foot',
          line: '{name} puts a foot in, then back. Ta-da-da!',
        },
      ],
    },
    {
      afterPage: 5,
      ask: 'Lumi needs a cure! What should {name} try: a big yawn, or a funny face?',
      options: [
        {
          icon: '🥱',
          label: 'A big yawn',
          line: '{name} and Lumi do a giant yawn. Aaah… HIC!',
        },
        {
          icon: '😜',
          label: 'A funny face',
          line: '{name} pulls a funny face. Lumi smiles… HIC!',
        },
      ],
    },
  ],
} satisfies StarterStory;
