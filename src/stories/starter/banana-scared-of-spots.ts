import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am a banana.',
  'I hate spots.',
  'A spot! AAAH!',
  'Brrr. Hiding.',
  'Uh-oh. Brown!',
  'Don’t look!',
  '{name} says, “Breathe.”',
  'Spots mean sweet?',
  'Me? Sweet!',
  'I’m a cake!',
  'Ooooh!',
  'More spots, please.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hello. I am Bernadette, a banana. Perfectly yellow. You’re welcome.',
  'I live in {name}’s fruit bowl. I am scared of one thing. Brown spots! I don’t want any on me.',
  'Then I looked at myself in a shiny spoon. I saw a brown spot. It was on ME. AAAH!',
  'In the fridge, it was cold and dark. “No more spots can find me here,” I said. “I will stay yellow forever!”',
  'That was a bad idea. The cold makes a banana’s skin turn brown faster. Soon I was brown all over!',
  '{name} opened the fridge to get some milk, and there I was. “Don’t look at me!” I cried.',
  'I was so upset. {name} said, “Let’s take a big banana breath. Breathe in… and breathe out.” That helped.',
  '“Brown spots are sugar spots,” said {name}. “They mean a banana is getting sweet.”',
  '“Bakers love spotty bananas the most,” said {name}. “They make the best banana bread.” Me? Loved?',
  '{name} made banana bread with some other bananas. I got to sit on the very top, like a cake decoration!',
  'We took it to Gran’s party. Everyone cheered for the banana bread. And they cheered for me!',
  'Now I like my spots. I count them in the spoon every day. Forty-seven! I can’t wait for forty-eight.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hello. My name is Bernadette, and I am a banana. Perfectly yellow. Perfectly curved. I check in the shiny spoon every morning, just to be sure.',
  'I live in {name}’s fruit bowl with two apples and a very quiet pear. I have one fear. Spots. Brown ones.',
  'Then this morning, the spoon showed me. A brown spot, right on my elbow. (Bananas don’t have elbows. I do.) AAAH!',
  'In the fridge, it was cold and dark and quiet. Perfect. Nothing could find me here. I would stay yellow forever!',
  'Bad idea. Very bad idea. In the cold, a banana skin turns brown faster. By lunch, I was brown all over.',
  '{name} opened the fridge to get the milk and found me hiding behind the pickles. “Don’t look at me!” I wailed.',
  'My peel drooped. My lip wobbled. {name} said, “Let’s take a big banana breath. In through your nose… and out, long and curvy.”',
  'So I did. Then {name} told me something. “Brown spots are called sugar spots. They mean a banana is getting sweeter.”',
  'Sweeter? Me? “Bakers love spotty bananas best,” said {name}. “And Gran’s birthday party needs a banana bread.”',
  'When the banana bread came out of the oven, {name} lifted me on top, right in the middle. The other bananas went into the batter. Not me. I’ve always wanted to be a cake. Close enough!',
  'At Gran’s party, everyone said it was the best banana bread they had ever seen. Then they looked at me and said, “Ooooh.”',
  'So now I count my spots in the spoon every morning. Forty-seven! I’m waiting for forty-eight. The apples think I’ve gone bananas.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hello. My name is Bernadette, and I am a banana. Perfectly yellow. Perfectly curved. Every morning I check myself in the shiny soup spoon, just to be sure. Yep. Still the best banana in the world.',
  'I live in {name}’s fruit bowl with two apples and a very quiet pear. I’m not scared of anything. Except one thing. Spots. Brown ones. Shudder.',
  'Then this morning, the spoon showed me. A brown spot, right on my elbow. (Bananas don’t have elbows. I do. Don’t ask.) I screamed so loud the pear rolled over. AAAH!',
  'In the fridge, it was cold and dark and quiet. Perfect. No spot could find me behind the yogurt. I would stay yellow forever and ever!',
  'Bad idea. Very bad idea. Nobody told me that in the cold, a banana skin turns brown faster. By lunchtime, I was brown all over. Like a giraffe. A sad giraffe.',
  '{name} opened the fridge to get the milk and found me hiding behind the pickles, shivering. “Don’t look at me!” I wailed. “I’m ruined!”',
  'My peel drooped. My lip wobbled. {name} sat right down on the kitchen floor. “Let’s take a big banana breath,” said {name}. “In through your nose… and out, long and curvy.”',
  'So I did. Twice. Then {name} told me something nobody had ever told me. “Brown spots are called sugar spots. They mean a banana is getting sweeter.”',
  'Sweeter? Me? I had never been sweet in my life. “Bakers love spotty bananas the very best,” said {name}. “And it’s Gran’s birthday party today.”',
  'When the banana bread came out of the oven, warm and golden, {name} lifted me on top, right in the middle, like a crown. The other bananas went into the batter. Not me. I have always wanted to be a cake. Close enough!',
  'At Gran’s party, everyone said it was the best banana bread they had ever seen. Then they looked at me, spots and all, and said, “Ooooh.” I let them.',
  'So now I count my spots in the spoon every morning. Forty-seven! I’m waiting for forty-eight. The apples think I’ve gone completely bananas. The pear still says nothing.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hello. My name is Bernadette, and I am a banana. Perfectly yellow. Perfectly curved. Every morning I check myself in the shiny soup spoon, just to be sure. Yep. Not one bump. Still the best banana in the world.',
  'I live in {name}’s fruit bowl with two shiny apples and a very quiet pear. I am not scared of anything. Except one thing. Spots. Brown ones. Just saying it makes me shudder.',
  'Then this morning, the spoon showed me. A brown spot, right on my elbow. (Bananas don’t have elbows. I do. Don’t ask.) I screamed so loudly that the pear rolled over. AAAH!',
  'In the fridge, it was cold and dark and wonderfully quiet. Perfect. No spot could ever find me behind the strawberry yogurt. I would stay yellow forever and ever and ever!',
  'Bad idea. Very bad idea. Nobody told me that in the cold, a banana’s skin turns brown even faster. By lunchtime, I was brown all over. Like a giraffe. A very sad giraffe.',
  '{name} opened the fridge to get the milk and found me hiding behind the pickles, shivering. “Don’t look at me!” I wailed, covering my face. “I’m ruined! Completely ruined!”',
  'My peel drooped. My lip wobbled. {name} sat right down on the kitchen floor beside me. “Let’s take a big banana breath,” said {name}. “In through your nose… and out, long and curvy, like you.”',
  'So I did. Twice. It helped a little. Then {name} told me something nobody had ever told me. “Brown spots are called sugar spots. They mean a banana is getting sweeter.”',
  'Sweeter? Me? I had never been sweet a day in my life. “Bakers love spotty bananas the very best,” said {name}. “And guess what? It’s Gran’s birthday party today.”',
  'When the banana bread came out of the oven, warm and golden and smelling like heaven, {name} lifted me on top, right in the middle, like a crown. The other bananas went into the batter. Not me. I have always wanted to be a cake. Close enough!',
  'At Gran’s party, everyone said it was the best banana bread they had ever seen. Then they looked at me, spots and all, and said, “Ooooh.” I let them look as long as they liked.',
  'So now I count my spots in the spoon every morning. Forty-seven! I’m waiting for forty-eight. The apples think I’ve gone completely bananas. The pear still says nothing, but I think it’s impressed.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Hello. My name is Bernadette, and I am a banana. Perfectly yellow. Perfectly curved. Every morning I check myself in the shiny soup spoon, just to be sure. Yep. Not one bump, not one bruise, not one freckle. Still the best banana in the world.',
  'I live in {name}’s fruit bowl with two shiny apples and a very quiet pear who never says a word. I am not scared of anything. Except one thing. Spots. Brown ones. Just saying it makes my peel shudder.',
  'Then this morning, the spoon showed me. A brown spot, right on my elbow. (Bananas don’t have elbows. I do. Don’t ask.) I screamed so loudly that the pear rolled over and the apples hid behind each other. AAAH!',
  'In the fridge, it was cold and dark and wonderfully quiet. Perfect. No spot could ever find me back here, behind the strawberry yogurt and the leftover peas. I would stay yellow forever and ever and ever!',
  'Bad idea. Very bad idea. Nobody had told me that in the cold, a banana’s skin turns brown even faster. By lunchtime, I was brown all over. I looked like a giraffe. A very sad, very chilly giraffe.',
  '{name} opened the fridge to get the milk and found me hiding behind the pickles, shivering like a jelly. “Don’t look at me!” I wailed, covering my face with both hands. “I’m ruined! Completely and utterly ruined!”',
  'My peel drooped. My lip wobbled. {name} sat right down on the cold kitchen floor beside me. “Let’s take a big banana breath,” said {name}. “In through your nose… and out, long and curvy, just like you.”',
  'So I did. Twice. It helped a little, which was annoying, because I was enjoying being dramatic. Then {name} told me something nobody had ever told me. “Brown spots are called sugar spots. They mean a banana is getting sweeter.”',
  'Sweeter? Me? I had never been sweet a single day in my life. Ask the pear. “Bakers love spotty bananas the very best,” said {name}. “And guess what? It’s Gran’s birthday party today.”',
  'When the banana bread came out of the oven, warm and golden and smelling like a hug, {name} lifted me on top, right in the middle, like a crown on a king. The other bananas went into the batter. Not me. I have always wanted to be a cake. Close enough!',
  'At Gran’s party, everyone said it was the best banana bread they had ever seen in their whole lives. Then they looked at me, spots and all, and said, “Ooooh.” I let them look for as long as they liked. I’m generous like that.',
  'So now I count my spots in the spoon every morning. Forty-seven! I’m waiting for forty-eight. The apples think I’ve gone completely bananas, which is rude but technically true. The pear still says nothing, but I think it’s impressed.',
];

export default {
  id: 'banana-scared-of-spots',
  title: 'The Banana Who Was Scared of Spots',
  mood: 'daytime',
  genre: 'funny',
  voice: 'wry-first-person',
  touches: ['feelings-strategy', 'silly-food'],
  blurb:
    'Bernadette the banana is perfectly yellow and terrified of brown spots, so she hides in the fridge. Bad idea! {name} teaches her a big banana breath and a sweet secret about spots.',
  lesson: 'Changing is not being ruined; sometimes it means you are getting sweeter.',
  artStyle:
    'Funny, expressive picture-book art in thick crayon outlines over flat gouache color, with lots of white space and big comic faces, like a kitchen-counter sitcom. Bernadette is a slim, glossy yellow banana with long eyelashes, a tiny dramatic mouth and skinny arms she flings about; as the story goes on she gets brown sugar spots, drawn as cheerful freckles. She is always checking herself in a big shiny soup spoon. Her fruit-bowl neighbors are two round red apples who always huddle together and a silent green pear with a calm half-smile. A pale mint kitchen with a big humming fridge, a pickle jar and strawberry yogurt inside. Gran has silver curls and a party hat. Palette: lemon yellow, mint, cherry red and toasty brown. Silly, warm and never scary.',
  scenes: [
    'Bernadette admiring herself in a shiny soup spoon like a movie star.',
    'The fruit bowl: two huddled apples, a quiet pear, and Bernadette shuddering at the word “spots.”',
    'Bernadette screaming at a tiny brown spot in the spoon; the pear rolled over in shock.',
    'Bernadette tucked behind the yogurt in the cold, dark fridge, looking smug.',
    'Bernadette now brown all over, horrified at her reflection.',
    'The fridge door open; the child holding milk, Bernadette behind the pickles.',
    'The child sitting on the floor, breathing in and out with Bernadette.',
    'The child explaining; little sugar-cube twinkles drawn around the brown spots.',
    'Bernadette with stars in her eyes; a party invitation for Gran on the fridge.',
    'Bernadette sitting on top of a golden banana bread like a crown.',
    'Gran’s party: everyone gasping “Ooooh” at the banana bread and its spotty crown.',
    'Bernadette counting her spots in the spoon; the apples rolling their eyes.',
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
      ask: 'Where should Bernadette hide from the spots? What does {name} say: the fridge or the cookie jar?',
      options: [
        {
          icon: '🧊',
          label: 'The fridge',
          line: 'The fridge, said {name}. In I went.',
        },
        {
          icon: '🍪',
          label: 'The cookie jar',
          line: 'The cookie jar was full of cookies. So: the fridge. In I went.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} stir into the banana bread: chocolate chips or crunchy walnuts?',
      options: [
        {
          icon: '🍫',
          label: 'Chocolate chips',
          line: '{name} stirred in chocolate chips, like tiny brown spots. I approved.',
        },
        {
          icon: '🌰',
          label: 'Crunchy walnuts',
          line: '{name} stirred in walnuts, bumpy and brown. I approved.',
        },
      ],
    },
  ],
} satisfies StarterStory;
