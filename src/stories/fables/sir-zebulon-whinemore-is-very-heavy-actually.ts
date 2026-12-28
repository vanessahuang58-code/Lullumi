import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Sir Zebulon!',
  'Very important gnat.',
  'Big bull! Bzzz.',
  'I land! Heavy me!',
  'Slow bull. My fault.',
  'Big sigh. My fault.',
  '{name} isn’t sure.',
  '“I shall leave!”',
  '“Sorry… who?”',
  '{name}: “Be helpful!”',
  'Shoo, flies! Bzzz!',
  'Useful me. Bzzz!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Sir Zebulon! I’m a gnat, a very tiny fly. Do you see that dot on the page? That’s me! I’m very important.',
  'I get up, and I do push-ups on a flower. Then I write in my book, “I’m so important.”',
  'Look, {name}! There’s a huge bull. His name is Barnstaple. I think he needs me to help him.',
  'I land on his horn, and he wobbles! I must be so heavy! (He just stepped around a snail.)',
  'Now he walks very slowly. It’s because I’m so heavy. (No, he just stops to smell the flowers.)',
  'Now he sighs. Poor bull! I’m too heavy for him. (No, he just saw some cake.)',
  'I write in my book, “I’m much too heavy for this poor bull.” {name} doesn’t think so.',
  '“Dear bull,” I say, “I’ll get off you now. Then you can rest.” I’m so kind!',
  'The bull looks up. “Who said that?” he asks. “I didn’t know you were there!” Oh. I’m not heavy at all.',
  'Now I feel very small. “You don’t have to be important,” whispers {name}. “You can be helpful!”',
  'Some flies bother the bull’s flowers. So I chase them all away! Bzzz! Now his flowers win first prize!',
  'I write in my book, “I’m not so important. But I helped a friend. It was the best day ever!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello, {name}. I am Sir Zebulon Whinemore, Gnat of Great Importance. You may bow. I am the dot on this page.',
  'Every morning I do twelve push-ups on a daisy. Then I write in my Very Important Diary. Today: be important.',
  'At the Daisybank Show, I spot Barnstaple the bull, carrying a teacup of buttercups. He is huge. He clearly needs me.',
  'I land on the tip of his horn. He wobbles! My goodness, I must be heavy. (He is stepping round a snail.)',
  'Barnstaple walks very slowly. It must be my weight. Poor bull. (He is stopping to smell every rose.)',
  'Then he sighs an enormous sigh. That’s because of me, of course. (He has just seen the cake stall.)',
  'I write in my diary: “I am a terrible burden.” {name} looks at me. {name} does not look sure.',
  'I clear my throat. “Dear Bull, I shall now leave your horn, so you may carry on with your life.”',
  'Barnstaple blinks. “Hm? Sorry, little… who? I didn’t notice you’d come. I won’t notice you go.”',
  'I feel very small. (I am very small.) {name} whispers, “Maybe don’t try to be important. Try to be helpful.”',
  'Flies are buzzing round Barnstaple’s buttercups. I zoom at them. BZZZ! Off they go. His flowers win first prize!',
  'Diary: “Today, not important. Very useful. Best day ever.” Now Barnstaple says, “Morning, small friend.” I like that better.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello, {name}. I am Sir Zebulon Whinemore, Gnat of Great Importance, Duke of the Daisy Patch. You may bow. Can’t see me? I am the tiny dot on this page.',
  'Every morning I do twelve push-ups on a daisy, very loudly. Then I write in my Very Important Diary, which is the size of a crumb. Today’s plan: be important.',
  'At the Daisybank Show, I spot Barnstaple the bull. He is enormous, and he is carrying a teacup full of buttercups for the flower contest. He clearly needs me.',
  'I land on the very tip of his left horn. He wobbles! My goodness, I must be terribly heavy. (In the picture, he is stepping round a snail.)',
  'Barnstaple walks very, very slowly. It must be my weight, squashing him down. Poor, poor bull. (In the picture, he is stopping to smell every single rose.)',
  'Then he lets out an enormous sigh, like a sad trombone. That’s because of me, obviously. (In the picture, the cake stall has just sold out.)',
  'I write in my crumb-sized diary: “I am a terrible burden. Must be brave.” {name} looks at me for a long moment. {name} does not look sure at all.',
  'I stand tall, which is not very tall, and clear my throat. “Dear Bull, I shall now leave your horn, so you may carry on with your life. Be strong.”',
  'Barnstaple blinks his huge brown eyes. “Hm? Sorry, little… who? I didn’t notice you’d come. I don’t suppose I’ll notice you go, either.”',
  'I feel very small. (I am very small.) {name} crouches down and whispers, “Maybe being important isn’t the thing. What if you tried being helpful instead?”',
  'Just then, flies come buzzing round Barnstaple’s buttercups. I zoom right at them. BZZZ! Off they go! His teacup of flowers wins first prize, and nobody saw me.',
  'Diary: “Today, not important. Very useful. Best day ever.” Now, every morning, Barnstaple says, “Morning, small friend.” I like that much better than bowing.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello, {name}. I am Sir Zebulon Whinemore, Gnat of Great Importance, Duke of the Daisy Patch, Lord of the Puddle. You may bow. Can’t see me? I am the tiny dot on this page.',
  'Every morning I do twelve push-ups on a daisy, counting very loudly. Then I write in my Very Important Diary, which is the size of a crumb. Today’s plan, underlined twice: be important.',
  'At the Daisybank Show, I spot Barnstaple the bull. He is enormous, and he is carefully carrying a teacup full of buttercups for the flower contest. Clearly, he needs me.',
  'I land on the very tip of his left horn. He wobbles! My goodness, I must be terribly, tremendously heavy. (In the picture, he is just stepping politely round a snail.)',
  'Barnstaple walks very, very slowly. It must be my weight, squashing him down like a sack of turnips. Poor, poor bull. (In the picture, he is stopping to smell every single rose.)',
  'Then he lets out an enormous sigh, like a sad trombone. That’s because of me, obviously. Who else? (In the picture, the cake stall has just sold its last lemon bun.)',
  'I write in my crumb-sized diary: “I am a terrible burden. Must be brave. Must do the right thing.” {name} looks at me for a long moment. {name} does not look sure at all.',
  'I stand tall, which is not very tall, and clear my throat. “Dear Bull, I shall now leave your horn, so you may carry on with your life. Be strong. Try not to miss me.”',
  'Barnstaple blinks his huge brown eyes. “Hm? Sorry, little… who? I didn’t notice you’d come. I don’t suppose I’ll notice you go, either. Lovely weather, though.”',
  'I feel very small. (I am very small.) {name} crouches down and whispers, “Maybe being important isn’t the thing. What if you tried being helpful instead?” Hmm. I had not written that in my diary.',
  'Just then, a cloud of flies comes buzzing round Barnstaple’s buttercups. I zoom right at them. BZZZ! Off they go! His teacup of flowers wins first prize, and nobody saw me do it.',
  'Diary: “Today, not important. Very useful. Best day ever.” Now, every morning, Barnstaple says, “Morning, small friend,” and holds still while I land. I like that much better than bowing.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hello, {name}. I am Sir Zebulon Whinemore, Gnat of Great Importance, Duke of the Daisy Patch, Lord of the Puddle, Keeper of the Buzz. You may bow. Can’t see me? I am the tiny dot on this page.',
  'Every morning I do twelve push-ups on a daisy, counting very loudly so the beetles can admire me. Then I write in my Very Important Diary, which is the size of a crumb. Today’s plan, underlined twice: be important.',
  'At the Daisybank Show, under two pale moons, I spot Barnstaple the bull. He is enormous, and he is carefully carrying a teacup full of buttercups for the flower contest. Clearly, he needs me.',
  'I land on the very tip of his left horn. He wobbles! My goodness, I must be terribly, tremendously, staggeringly heavy. (In the picture, he is just stepping politely round a snail.)',
  'Barnstaple walks very, very slowly. It must be my weight, squashing him down like a sack of turnips. Poor, poor bull. How does he bear it? (In the picture, he is stopping to smell every single rose.)',
  'Then he lets out an enormous sigh, like a sad trombone at the end of a parade. That’s because of me, obviously. Who else could it be? (In the picture, the cake stall has just sold its last lemon bun.)',
  'I write in my crumb-sized diary: “I am a terrible burden. Must be brave. Must do the noble thing.” {name} looks at me for a long, quiet moment. {name} does not look sure at all.',
  'I stand tall, which is not very tall, and clear my throat. “Dear Bull, I shall now leave your horn, so you may carry on with your life. Be strong. Try not to miss me too much. I know it will be hard.”',
  'Barnstaple blinks his huge, gentle brown eyes. “Hm? Sorry, little… who? I didn’t notice you’d come. I don’t suppose I’ll notice you go, either. Lovely weather for buttercups, though.”',
  'I feel very small. (I am very small.) {name} crouches down in the grass and whispers, “Maybe being important isn’t the thing. What if you tried being helpful instead?” Hmm. I had not written that in my diary.',
  'Just then, a cloud of greedy flies comes buzzing round Barnstaple’s buttercups. I zoom right at them, whining my fiercest whine. BZZZ! Off they go! His teacup of flowers wins first prize, and nobody saw me do it.',
  'Diary: “Today, not important. Very useful. Best day ever.” Now, every morning, Barnstaple says, “Morning, small friend,” and holds perfectly still while I land. I like that much, much better than bowing.',
];

export default {
  id: 'sir-zebulon-whinemore-is-very-heavy-actually',
  title: 'Sir Zebulon Whinemore Is Very Heavy, Actually',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'wry-first-person',
  touches: ['small-outsmarts-big', 'opposite-pals'],
  source: { tale: 'The Gnat and the Bull', origin: 'Aesop’s Fables (Townsend no. 265)' },
  blurb:
    'Sir Zebulon Whinemore is a gnat of great importance, and he is quite sure the huge bull he’s sitting on can barely carry him. The bull has not noticed him at all.',
  lesson:
    'You might matter less to others than you think, and being helpful is better than being important.',
  artStyle:
    'Bright, sunny risograph-style print with grainy layered inks in tomato red, buttercup yellow, sky blue and grass green, at a country show with bunting, prize tents, a cake stall and two pale moons in the afternoon sky. The joke lives in the pictures: the narrator says one thing, the picture shows another. Sir Zebulon Whinemore is a speck-sized gnat with a proud puffed chest, a tiny red sash, see-through wings and a crumb-sized diary, always drawn inside a little circle with an arrow so readers can find him. Barnstaple is a vast, gentle, chestnut-and-white bull with soft brown eyes and curved cream horns, carefully carrying a dainty china teacup of buttercups, who stops to smell roses, steps round snails and sighs at the empty cake stall. Funny, warm, playful.',
  scenes: [
    'A daisy patch with a tiny circled dot and an arrow labelled ME; the child peering close with a hand on the knees.',
    'A gnat doing push-ups on a daisy while beetles ignore him; a crumb-sized diary open beside him.',
    'The Daisybank Show: an enormous chestnut-and-white bull carefully carrying a teacup of buttercups through the bunting.',
    'The circled gnat landing on the tip of the bull’s horn, while the bull lifts one hoof to step politely round a snail.',
    'The bull bending to smell a rose bush; the gnat on his horn, hand on brow, looking tragic.',
    'The bull sighing at a cake stall with a SOLD OUT sign; the gnat certain the sigh is about him.',
    'The gnat writing in his diary on the bull’s horn; the child below, looking doubtful.',
    'The gnat standing tall on the horn, making a grand speech with one arm raised; the bull chewing grass.',
    'The bull blinking enormous, kind eyes at the tiny gnat, completely surprised; a hen nearby also looking for him.',
    'The child crouching in the grass, whispering to the gnat on a buttercup.',
    'The gnat zooming at a cloud of flies around the teacup of buttercups; a judge pinning a first-prize rosette on the teacup.',
    'Morning on the farm: the bull holding perfectly still while the gnat lands on his horn; both looking pleased.',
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
      ask: 'How should {name} watch Sir Zebulon’s big landing: through a magnifying glass or from on top of a hay bale?',
      options: [
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} holds up a magnifying glass, just in time to see the landing.',
        },
        {
          icon: '🌾',
          label: 'On a hay bale',
          line: '{name} climbs onto a hay bale, just in time to see the landing.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} cheer Sir Zebulon on: with a tiny wave or a big thumbs-up?',
      options: [
        {
          icon: '👋',
          label: 'A tiny wave',
          line: '{name} gives a tiny wave, gnat-sized, and I feel braver.',
        },
        {
          icon: '👍',
          label: 'A big thumbs-up',
          line: '{name} gives a big thumbs-up, and I feel braver.',
        },
      ],
    },
  ],
} satisfies StarterStory;
