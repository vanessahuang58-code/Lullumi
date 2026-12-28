import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Bristle!',
  'Step 1: Balloons. POP!',
  'Pop! Pop! Pop-pop!',
  'Step 2: Hugs. OUCH!',
  'Step 3: Cake. Stuck!',
  'Step 4: Streamers. Tangle!',
  'Oh, Bristle.',
  '{name} writes new steps!',
  'Marshmallows! Squish!',
  'Pillow hugs!',
  'Cactus cake! Bubbles!',
  'Best party! No pops!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Bristle. She’s a porcupine. She has sharp spikes called quills. Let’s give her a birthday party! This book tells you how.',
  'Step 1: Balloons. Bristle is so happy that her quills stand up. They’re sharp! POP!',
  'Pop! Pop! Pop-pop-pop! Now there are no more balloons. Oh dear. Let’s try Step 2.',
  'Step 2: Hugs. Otis the beaver gives Bristle a big hug. But her quills poke him. OUCH! Let’s try Step 3. It’s a chocolate cake!',
  'Step 3: Cake. Bristle leans in to blow out the candle. The cake gets stuck on her quills like a hat!',
  'Step 4: Paper ribbons. They get all tangled up in her quills. What a mess!',
  'Bristle sits down. She is sad. “Maybe porcupines can’t have parties,” she says.',
  '“These steps are not good for porcupines,” says {name}. “Let’s make up new ones! Together!”',
  'New Step 1: Put a soft marshmallow on every quill. Squish! Now they can’t poke anyone!',
  'New Step 2: Hug with a pillow in the middle. Now Otis can hug her for a long time!',
  'New Step 3: Have a cake that looks spiky, just like Bristle. And blow bubbles! Bubbles are fun to pop!',
  'That’s how to have a party for a porcupine. {name} and Bristle did it their own way!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'So you want to throw a party for a porcupine. Good news: you found the right book. Bad news: porcupines are pointy. This is Bristle!',
  'Step 1: Balloons. Every party needs balloons. Bristle gets so excited that her quills puff up. POP!',
  'Pop! Pop! Pop-pop-pop! Every time Bristle gets excited, her quills puff up. Step 1 did not go well. Turn the page quickly.',
  'Step 2: Hugs. Birthday hugs make everyone feel special. Otis the beaver loves hugs. He opens his arms wide… OUCH. Short hug.',
  'Step 3: The cake. Chocolate, three layers. Bristle leans in to blow out the candle, and the whole cake sticks to her quills like a hat.',
  'Step 4: Streamers. A dance line! But streamers tangle in quills. Now Bristle wears balloon bits, a cake hat and twenty streamers.',
  'Bristle sits down in the mess. “Maybe,” she says in a small voice, “porcupines aren’t party animals.”',
  'Stop! Put the guide down. This is where {name} comes in. {name} picks up a crayon. “Let’s write new steps, with Bristle.”',
  'New Step 1: Marshmallows! {name} and Bristle put a soft marshmallow on the tip of every quill. Now when she puffs up, nothing pops.',
  'New Step 2: Pillow hugs. Everyone holds a pillow between them. Squish! Otis hugs Bristle as long as he likes.',
  'New Step 3: A cactus cake, green and spiky on purpose. “It looks like me!” And instead of balloons: bubbles, which are meant to pop.',
  'And that’s how to throw a party for a porcupine. Not the first way. The second way. The one {name} wrote. Zero pops. Well, bubble pops.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'So you want to throw a party for a porcupine. Good news: you have found the right book. Bad news: porcupines are pointy. Very pointy. This is Bristle, and it’s her birthday!',
  'Step 1: Balloons. Every party needs balloons. Blow one up. Go on, puff your cheeks! Hand it to Bristle. Now, here’s the thing: when Bristle gets excited, her quills puff up. POP!',
  'Pop! Pop! Pop-pop-pop! Bristle is very excited about balloons, so her quills keep puffing. Bits of balloon stick all over her. Step 1 did not go well. Turn the page quickly.',
  'Step 2: Hugs. Birthday hugs make everyone feel special. Otis the beaver loves hugs more than anything. He opens his arms wide and squeezes… OUCH! Otis hugs very quickly.',
  'Step 3: The cake. Chocolate, three layers, one candle. Bristle is SO excited. Puff go the quills. She leans in to blow, and the whole cake sticks to her quills like a hat.',
  'Step 4: Streamers and a dance line! But streamers tangle in quills. Now Bristle is wearing balloon bits, a chocolate cake hat and twenty-two streamers. She looks like a parade float.',
  'Bristle sits down in the middle of the mess. Her quills droop. “Maybe,” she says in a small voice, “porcupines just aren’t party animals.” Otis pats her, very carefully.',
  'Stop. Put the guide down. This is where {name} comes in. {name} picks up a crayon and turns to a clean page. “Let’s write new steps,” says {name}. “With Bristle this time.”',
  'New Step 1: Marshmallows! {name} and Bristle put one soft marshmallow on the tip of every single quill. It takes ages. Now when she gets excited and puffs up, nothing pops at all.',
  'New Step 2: Pillow hugs. Everyone holds a fluffy pillow between them, then squeezes. Squish! Otis hugs Bristle as long as he likes, which is a very, very long time.',
  'New Step 3: A cactus cake, green and spiky on purpose, with candles poking out like quills. “It looks like me!” laughs Bristle. And instead of balloons: bubbles, which are supposed to pop.',
  'And that’s how to throw a party for a porcupine. Not the first way. The second way. The one {name} wrote with Bristle. Best party ever. Zero pops. Okay, lots of bubble pops. Those don’t count.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'So you want to throw a party for a porcupine. Good news: you have found exactly the right book. Bad news: porcupines are pointy. Very, very pointy. This is Bristle, and today is her birthday!',
  'Step 1: Balloons. Every party needs balloons. Blow one up. Go on, puff your cheeks out! Hand it to Bristle. Now, here’s the thing about Bristle: when she gets excited, her quills puff up. POP!',
  'Pop! Pop! Pop-pop-pop! Bristle is very excited about balloons, so her quills keep puffing, and the balloons keep popping. Bits of balloon stick all over her. Step 1 did not go well. Turn the page quickly.',
  'Step 2: Hugs. Birthday hugs make everyone feel special. Otis the beaver loves hugs more than anything, even more than sticks. He opens his arms wide and squeezes… OUCH! Otis hugs very quickly.',
  'Step 3: The cake. Chocolate, three layers, one candle. Bristle is SO excited. Puff go the quills. She leans in to blow out the candle, and the whole cake sticks to her quills like a wobbly brown hat.',
  'Step 4: Streamers and a dance line! But streamers tangle in quills. Now Bristle is wearing balloon bits, a chocolate cake hat and twenty-two streamers. She looks like a parade float that got lost.',
  'Bristle sits down in the middle of the mess. Her quills droop. “Maybe,” she says in a very small voice, “porcupines just aren’t party animals.” Otis pats her, very carefully, with one finger.',
  'Stop. Put the guide down. This is where {name} comes in. {name} picks up a purple crayon and turns to a clean page. “Let’s write new steps,” says {name}. “With Bristle this time, not just for her.”',
  'New Step 1: Marshmallows! {name} and Bristle put one soft marshmallow on the tip of every single quill. It takes ages. Porcupines have a lot of quills. Now when she gets excited and puffs up, nothing pops at all.',
  'New Step 2: Pillow hugs. Everyone holds a big fluffy pillow between them, then squeezes. Squish! Otis hugs Bristle as long as he likes, which turns out to be a very, very, very long time.',
  'New Step 3: A cactus cake, green and spiky on purpose, with candles poking out like quills. “It looks just like me!” laughs Bristle. And instead of balloons: bubbles, which are supposed to pop. That’s their whole job.',
  'And that’s how to throw a party for a porcupine. Not the first way. The second way. The one {name} wrote with Bristle. Best party ever. Zero pops. Okay, lots of bubble pops. Bubble pops don’t count. Check the rules.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'So you want to throw a party for a porcupine. Good news: you have found exactly the right book. Bad news: porcupines are pointy. Very, very pointy. (They can’t shoot their quills, by the way. That’s just a story.) This is Bristle, and today is her birthday!',
  'Step 1: Balloons. Every party needs balloons. Blow one up. Go on, puff your cheeks out! Hand it to Bristle. Now, here’s the thing about Bristle you should know before you start: when she gets excited, her quills puff up. POP!',
  'Pop! Pop! Pop-pop-pop! Bristle is very, very excited about balloons, so her quills keep puffing, and the balloons keep popping. Bits of rubber balloon stick all over her like confetti. Step 1 did not go well. Turn the page quickly.',
  'Step 2: Hugs. Birthday hugs make everyone feel special. Otis the beaver loves hugs more than anything, even more than sticks, and that is a lot. He opens his arms wide and squeezes… OUCH! Otis hugs very, very quickly.',
  'Step 3: The cake. Chocolate, three tall layers, one candle. Bristle is SO excited. Puff go the quills. She leans in to blow out the candle, and the whole cake sticks to her quills like a wobbly brown hat. The candle is still lit. She blows it out anyway.',
  'Step 4: Streamers and a dance line! But streamers tangle in quills. Now Bristle is wearing balloon bits, a chocolate cake hat and twenty-two streamers in six colors. She looks like a parade float that took a wrong turn.',
  'Bristle sits down in the middle of the mess. Her quills droop, which is the saddest thing a porcupine can do. “Maybe,” she says in a very small voice, “porcupines just aren’t party animals.” Otis pats her, very carefully, with one finger.',
  'Stop. Put the guide down. This is where {name} comes in. {name} picks up a purple crayon and turns to a clean page at the back. “Let’s write new steps,” says {name}. “With Bristle this time, not just for her. She knows porcupines best.”',
  'New Step 1: Marshmallows! {name} and Bristle put one soft marshmallow on the tip of every single quill. It takes ages. Porcupines have a lot of quills, thousands of them. Now when she gets excited and puffs up, nothing pops. She just looks extra fluffy.',
  'New Step 2: Pillow hugs. Everyone holds a big fluffy pillow between them, then squeezes. Squish! Otis hugs Bristle for as long as he likes, which turns out to be a very, very, very long time. Someone has to bring him a snack.',
  'New Step 3: A cactus cake, green and spiky on purpose, with candles poking out like quills. “It looks just like me!” laughs Bristle, puffing up with joy. And instead of balloons: bubbles, which are supposed to pop. That is their entire job.',
  'And that’s how to throw a party for a porcupine. Not the first way. The second way. The one {name} wrote with Bristle, in purple crayon. Best party ever. Zero pops. Okay, lots of bubble pops. Bubble pops don’t count. We checked the rules. We wrote the rules.',
];

export default {
  id: 'how-to-throw-a-porcupine-party',
  title: 'How to Throw a Party for a Porcupine',
  mood: 'daytime',
  genre: 'funny',
  voice: 'how-to',
  touches: ['talks-to-reader', 'pile-up'],
  blurb:
    'Step 1: balloons (POP). Step 2: hugs (OUCH). Every step of the party guide goes wrong for Bristle the porcupine, until {name} rewrites the steps with her.',
  lesson: 'The best way to help someone is to plan it with them.',
  artStyle:
    'Lively ink line and bright watercolor with a handmade how-to-guide look: numbered step boxes, tick boxes, dotted arrows and little diagrams drawn in the margins, later scribbled over and rewritten in purple crayon. A woodland party under a big oak with bunting, a picnic table and a stump for a stage. Bristle is a round, cheerful brown porcupine with a pale face, pink nose and a halo of quills that puff out when she is excited; later every quill wears a white marshmallow. Otis is a big, soft, huggable beaver with buck teeth and a flat tail. Funny and warm, with a pile-up of party things stuck on Bristle, nothing scary.',
  scenes: [
    'A how-to guide cover page; Bristle the porcupine waving under party bunting.',
    'Step 1 box: Bristle, quills puffing up with excitement, popping a balloon.',
    'Balloons popping everywhere; balloon bits stuck on Bristle’s quills.',
    'Step 2 box: Otis the beaver hugging Bristle. Ouch!',
    'Step 3 box: a chocolate cake stuck on Bristle’s quills like a hat.',
    'Step 4 box: Bristle tangled in streamers, wearing cake and balloon bits.',
    'Bristle sitting sadly in the mess; Otis patting her with one finger.',
    '{name} with a purple crayon, writing new steps on a clean page.',
    '{name} and Bristle putting marshmallows on every quill.',
    'Otis hugging Bristle through a big fluffy pillow.',
    'A green spiky cactus cake with candles; bubbles floating everywhere.',
    'A happy party: marshmallow-tipped Bristle, bubbles, the new guide in purple.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'What should {name} put on top of Bristle’s chocolate cake: rainbow sprinkles or a big cherry?',
      options: [
        {
          icon: '🌈',
          label: 'Rainbow sprinkles',
          line: '{name} carries in the cake, covered in sprinkles. What could go wrong?',
        },
        {
          icon: '🍒',
          label: 'A big cherry',
          line: '{name} carries in the cake, with a cherry on top. What could go wrong?',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Which marshmallows should {name} and Bristle use: big fluffy ones or tiny ones?',
      options: [
        {
          icon: '☁️',
          label: 'Big fluffy ones',
          line: '{name} opens a bag of big fluffy marshmallows.',
        },
        {
          icon: '🤏',
          label: 'Tiny ones',
          line: '{name} opens a bag of tiny marshmallows.',
        },
      ],
    },
  ],
} satisfies StarterStory;
