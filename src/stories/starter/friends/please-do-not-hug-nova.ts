import type { PageTexts, StarterStory } from '../types';

// Told by a narrator who talks straight to the reader, with rules and
// warnings ("Please do not hug Nova"), the way a funny modern picture book
// leans out of the page.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Nova. Soft! Do not hug Nova.',
  'You want to. No hugs!',
  'Rule one: ask first!',
  'Barnaby: BIG HUG! Oh no.',
  'Squeeze! Nova runs away.',
  'Gumdrop: HUG! Oh no.',
  'Nova sits alone. Sad.',
  'Friends are sad too.',
  '“Can I sit here?” asks {name}.',
  '“Thank you for asking!”',
  'A sign: ASK FIRST.',
  '“Hug?” “Not now.” “Okay!”',
  'Slow blink. Love you!',
  'No is okay.',
  'Nova picks {name}. Cuddle!',
  'Shh. Nova is purring.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Nova. Nova is a cat. She’s very soft and fluffy. But please don’t hug Nova!',
  'I know you want to! Look how soft she is. Everybody wants to hug Nova. But please don’t.',
  'Here are the rules. One: no surprise hugs! Two: don’t pick Nova up! Nova likes these rules.',
  'Barnaby the bear didn’t know the rules. He gave Nova a BIG HUG! Nova didn’t like it. Her whole body went stiff.',
  'Nova wiggled away. There was a tiny hole in the fence. Could she fit? She checked it with her whiskers. Yes! She went right through!',
  'Then Gumdrop the koala gave her a hug too. He wanted to make her feel better. But it didn’t help! Nova ran all the way up to the roof.',
  'Now Nova sits on the roof all by herself. She likes her friends. She likes them a lot! But she doesn’t like it when they grab her.',
  'Barnaby and Gumdrop are sad. “Nova doesn’t like us,” they say. But that isn’t true!',
  '{name} climbs up the ladder and stops at the top. “Nova, can I sit next to you?” {name} asks first!',
  'Nova is surprised. “Nobody ever asked me before,” she says. “Thank you! I like it when I can pick.”',
  '{name} has an idea. They can make a sign, so everyone will know what to do. It says ASK FIRST!',
  'Barnaby reads the sign. “Nova, can I hug you?” he asks. “Not now,” says Nova. “But you can sit with me.” “Okay!” says Barnaby.',
  'Nova shows Gumdrop how to say “I like you” to a cat. Close your eyes slowly. Then open them. Now they both do it!',
  'Here are the new rules. Always ask first! And it’s okay to say “no.” It’s okay to say “not now.” Everyone likes these rules.',
  'Now the day is over. Nova walks over to {name}. She climbs up and curls into a ball on {name}’s lap. Nobody grabbed her. She wanted to!',
  'So please don’t hug Nova, unless she says yes. Then she’s the best friend ever. Shh. She’s purring!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Nova. Nova is a cat. She is soft and fluffy and very, very cuddly-looking. Please do not hug Nova.',
  'I know. You really want to. Look at that fur! Everybody wants to hug Nova. But still. Please do not hug Nova.',
  'Here are the rules. Rule one: no surprise hugs. Rule two: no picking Nova up. Rule three: no squishing her cheeks. Nova nods. Those are good rules.',
  'Uh-oh. Barnaby the bear did not read the rules. (He was asleep.) Barnaby gives Nova a GREAT BIG HUG. Nova goes as stiff as a broom.',
  'Nova wiggles free and squeezes through a tiny gap in the fence. “My whiskers are about as wide as I am,” she says. “If my whiskers fit, I fit!”',
  'Then Gumdrop the koala gives Nova his special hug, the one that fixes everything. It does not fix this. Nova zooms up onto the roof.',
  'Nova sits on the roof, all alone. You might think Nova doesn’t like her friends. You would be wrong. She likes them a lot. She just needs her space.',
  'Down below, Barnaby and Gumdrop are sad. “Nova doesn’t like us,” sniffs Barnaby. Gumdrop hugs his blanket.',
  '{name} climbs up the ladder, stops at the top, and asks something nobody has asked before. “Nova, can I sit next to you?”',
  'Nova blinks. “You asked,” she says. “Thank you. Hugs I don’t choose feel like being squeezed by a cloud, much too tight. I like to choose.”',
  '{name} has an idea. Together they make a sign, with a big paw print on it. It says: ASK FIRST.',
  'Back down below, Barnaby reads the sign. “Nova, may I hug you?” “Not right now,” says Nova. “But you can sit with me.” “Okay!” says Barnaby, and sits.',
  'Nova teaches Gumdrop a cat secret. If you blink very slowly at a cat, it means “I like you.” Gumdrop slow-blinks. Nova slow-blinks right back.',
  'So here are the new rules. Rule four: always ask first. Rule five: “No” is okay. “Not now” is okay too. Everyone nods. Those are very good rules.',
  'At the end of the day, something surprising happens. Nova walks over, all by herself, and curls up in {name}’s lap. Nova chose to.',
  'So, please do not hug Nova. Unless she asks you. Then she is the warmest, purriest friend in the world. Shh. She’s asleep.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Nova. Nova is a cat who lives on the rooftops of Lantern Town. She is soft and fluffy and very, very cuddly-looking. Please do not hug Nova.',
  'I know. You really, really want to. Look at that fur! It’s like a cloud that purrs. Everybody wants to hug Nova. But still. Please do not hug Nova.',
  'Here are the rules. Rule one: no surprise hugs. Rule two: no picking Nova up. Rule three: no squishing her cheeks, not even a little bit. Nova nods. Those are good rules.',
  'Uh-oh. Barnaby the bear did not read the rules. (He was asleep at the time.) Barnaby gives Nova a GREAT BIG BEAR HUG. Nova goes as stiff as a broom, with her ears flat back.',
  'Nova wiggles free and squeezes through a tiny gap in the garden fence. “My whiskers are about as wide as I am,” she says. “If my whiskers fit, I fit!”',
  'Then Gumdrop the koala gives Nova his very special hug, the one that fixes everything. It does not fix this. Nova zooms all the way up onto the roof.',
  'Nova sits on the roof, all alone, with her tail wrapped round her paws. You might think Nova doesn’t like her friends. You would be wrong. She likes them very much. She just needs her space.',
  'Down below, Barnaby and Gumdrop are sad too. “I think Nova doesn’t like us,” sniffs Barnaby. Gumdrop hugs his comfort blanket very tight.',
  '{name} climbs up the ladder to the roof, stops at the very top, and asks something that nobody has ever asked before. “Nova, can I sit next to you?”',
  'Nova blinks in surprise. “You asked,” she says. “Thank you. Hugs I don’t choose feel like being squeezed by a cloud, much too tight. I like hugs sometimes. I just like to choose.”',
  '{name} has an idea. Together they make a sign out of a piece of wood, with a big paw print at the bottom. It says, in very large letters: ASK FIRST.',
  'Back down below, Barnaby reads the sign. He thinks. “Nova, may I hug you?” “Not right now,” says Nova. “But you can sit next to me.” “Okay!” says Barnaby happily, and sits.',
  'Nova teaches Gumdrop a secret cat trick. If you blink very slowly at a cat, it means “I like you.” Gumdrop blinks, very slowly. And Nova slow-blinks right back.',
  'So here are the new rules. Rule four: always ask first. Rule five: “No” is okay, and “not now” is okay too, and nobody gets cross. Everyone nods. Those are very good rules.',
  'At the end of the day, something surprising happens. Nova walks over, all by herself, and curls up in {name}’s lap, purring like a little motor. Nobody asked her. She chose to.',
  'So, please do not hug Nova. Unless she asks you. Then she is the warmest, purriest friend in the whole wide world. Shh. Turn the page quietly. She’s asleep.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Nova. Nova is a cat who lives on the rooftops of Lantern Town, where she can see everything and nobody can reach her. She is soft and fluffy and very, very cuddly-looking. Please do not hug Nova.',
  'I know. You really, really want to. Look at that fur! It’s like a cloud that purrs. Everybody in the whole meadow wants to hug Nova. But still. Please, please do not hug Nova.',
  'Here are the rules. Rule one: no surprise hugs. Rule two: no picking Nova up, not even to show her something. Rule three: no squishing her cheeks, not even a little bit. Nova nods. Those are good rules.',
  'Uh-oh. Barnaby the bear did not read the rules. (In his defense, he was asleep at the time.) Barnaby gives Nova a GREAT BIG BEAR HUG, the biggest kind. Nova goes as stiff as a broom, with her ears flat back.',
  'Nova wiggles free and squeezes through a tiny gap in the garden fence, the kind of gap you’d think only a mouse could fit through. “My whiskers are about as wide as I am,” she says. “If my whiskers fit, I fit!”',
  'Then Gumdrop the koala gives Nova his very special hug, the one that fixes everything. It does not fix this. Nova zooms all the way up the drainpipe and onto the roof.',
  'Nova sits on the roof, all alone, with her tail wrapped around her paws. You might think Nova doesn’t like her friends. You would be wrong. She likes them very, very much. She just needs her space.',
  'Down below, Barnaby and Gumdrop are sad too. “I think Nova doesn’t like us,” sniffs Barnaby. Gumdrop holds his comfort blanket very tight and doesn’t say anything at all.',
  '{name} climbs up the ladder to the roof, stops politely at the very top, and asks something that nobody has ever asked before. “Nova, can I sit next to you?”',
  'Nova blinks in surprise. “You asked,” she says. “Thank you. Hugs I don’t choose feel like being squeezed by a cloud, much too tight, and I can’t get out. I like hugs sometimes. I just like to choose.”',
  '{name} has an idea. Together they make a sign out of an old piece of wood, with a big paw print at the bottom for a signature. It says, in very large letters: ASK FIRST.',
  'Back down below, Barnaby reads the sign. He thinks about it for a long time. “Nova, may I hug you?” “Not right now,” says Nova. “But you can sit next to me.” “Okay!” says Barnaby happily, and sits.',
  'Nova teaches Gumdrop a secret cat trick. If you blink very, very slowly at a cat, it means “I like you, and I trust you.” Gumdrop blinks, very slowly. And Nova slow-blinks right back at him.',
  'So here are the new rules, for everybody. Rule four: always ask first. Rule five: “No” is okay, and “not now” is okay too, and nobody gets cross or sad about it. Everyone nods. Those are very good rules.',
  'At the end of the day, something surprising happens. Nova walks over, all by herself, and curls up in {name}’s lap, purring like a little motor. Nobody asked her to. She chose to.',
  'So, please do not hug Nova. Unless she asks you. Then she is the warmest, purriest friend in the whole wide world. Shh. Turn the page very quietly. She’s asleep.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is Nova. Nova is a cat who lives on the rooftops of Lantern Town, where she can see everything that happens and nobody can quite reach her. She is soft and fluffy and very, very cuddly-looking. Please do not hug Nova.',
  'I know. You really, really want to. Look at that fur! It’s like a cloud that purrs. Everybody in the whole meadow wants to hug Nova, and some of them have tried. But still. Please, please do not hug Nova.',
  'Here are the rules. Rule one: no surprise hugs. Rule two: no picking Nova up, not even to show her something interesting. Rule three: no squishing her cheeks, not even a little bit, not even if they are the squishiest cheeks you have ever seen. Nova nods. Those are good rules.',
  'Uh-oh. Barnaby the bear did not read the rules. (In his defense, he was asleep at the time.) Barnaby gives Nova a GREAT BIG BEAR HUG, the biggest kind, the kind that lifts your feet off the ground. Nova goes as stiff as a broom, with her ears flat back.',
  'Nova wiggles free and squeezes through a tiny gap in the garden fence, the kind of gap you would think only a mouse could fit through. “My whiskers are about as wide as I am,” she says from the other side. “If my whiskers fit, I fit!”',
  'Then Gumdrop the koala, who means well, gives Nova his very special hug, the one that fixes everything. It does not fix this. Nova zooms all the way up the drainpipe and onto the highest roof in Lantern Town.',
  'Nova sits on the roof, all alone, with her tail wrapped neatly around her paws. You might think Nova doesn’t like her friends. You would be wrong. She likes them very, very much. She just needs her space, the way some people need their own blanket.',
  'Down below, Barnaby and Gumdrop are sad too. “I think Nova doesn’t like us,” sniffs Barnaby. Gumdrop holds his comfort blanket very tight and doesn’t say anything at all, which is how you know he’s really sad.',
  '{name} climbs up the ladder to the roof, stops politely at the very top rung, and asks something that nobody in the whole meadow has ever asked before. “Nova, can I sit next to you?”',
  'Nova blinks in surprise. “You asked,” she says slowly. “Thank you. Hugs I don’t choose feel like being squeezed by a cloud, much too tight, and I can’t get out. I like hugs sometimes. Really. I just like to choose.”',
  '{name} has an idea. Together they make a sign out of an old piece of wood and a pot of blue paint, with a big paw print at the bottom for a signature. It says, in very large letters: ASK FIRST.',
  'Back down below, Barnaby reads the sign. He thinks about it for a long time, which for Barnaby is a very long time. “Nova, may I hug you?” “Not right now,” says Nova. “But you can sit next to me.” “Okay!” says Barnaby happily, and sits.',
  'Nova teaches Gumdrop a secret cat trick. If you blink very, very slowly at a cat, it means “I like you, and I trust you.” Gumdrop blinks, very slowly, so slowly he almost falls asleep. And Nova slow-blinks right back at him.',
  'So here are the new rules, for everybody, not just for cats. Rule four: always ask first. Rule five: “No” is okay, and “not now” is okay too, and nobody gets cross or sad about it. Everyone nods. Those are very good rules.',
  'At the end of the day, something surprising happens. Nova walks over, all by herself, and curls up in {name}’s lap, purring like a little motor. Nobody asked her to. Nobody grabbed her. She chose to.',
  'So, please do not hug Nova. Unless she asks you. Then she is the warmest, purriest, most comfortable friend in the whole wide world. Shh. Turn the page very quietly. She’s asleep.',
];

export default {
  id: 'please-do-not-hug-nova',
  title: 'Please Do Not Hug Nova',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'Nova the cat is soft and fluffy and VERY huggable. Please do not hug Nova. Barnaby didn’t read the rules. Neither did Gumdrop. Can {name} find out what Nova really wants?',
  lesson:
    'Always ask first. “No” and “not now” are okay, and everyone gets to choose how they’re touched.',
  artStyle:
    'Playful, clean comic picture-book art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with big hand-lettered rule signs and arrows that point out of the page at the reader. Lantern Town rooftops with chimneys and strings of paper lanterns, a garden fence with a tiny gap, a ladder to the roof. Nova is a sleek, very fluffy blue-gray cat with big amber eyes and expressive ears (flat when squeezed, relaxed when happy). Barnaby is a big brown bear wearing only a striped nightcap; Gumdrop is a small gray koala clutching a little comfort blanket. The ASK FIRST sign is blue paint on old wood with a paw print.',
  scenes: [
    'Nova sitting neatly, very fluffy; a hand-lettered sign: PLEASE DO NOT HUG NOVA.',
    'Nova looking straight out at the reader, unimpressed; arrows pointing at her fur.',
    'Three rule signs with little pictures; Nova nodding.',
    'Barnaby bear-hugging Nova, who is stiff as a broom with flat ears.',
    'Nova squeezing through a tiny fence gap, whiskers first.',
    'Gumdrop hugging Nova; Nova zooming up a drainpipe.',
    'Nova alone on the roof with her tail around her paws.',
    'Barnaby and Gumdrop sad on the ground.',
    'The child at the top of a ladder, asking politely.',
    'Nova blinking in surprise, talking to the child.',
    'The child and Nova painting the ASK FIRST sign.',
    'Barnaby asking; Nova saying not now; Barnaby sitting beside her happily.',
    'Gumdrop and Nova slow-blinking at each other.',
    'Everyone around the sign, nodding.',
    'Nova curled up purring in the child’s lap.',
    'A quiet close-up of sleeping Nova; a tiny sign: SHH.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 9,
      ask: 'Where should {name} sit on the roof: right next to Nova, or a little way away?',
      options: [
        {
          icon: '🤝',
          label: 'Right next to her',
          line: '{name} sits down close, but not touching.',
        },
        {
          icon: '↔️',
          label: 'A little way away',
          line: '{name} sits down a little way away, and waits.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What could {name} give Nova instead of a surprise hug: a gentle wave, or a slow blink?',
      options: [
        {
          icon: '👋',
          label: 'A gentle wave',
          line: '{name} gives Nova a gentle wave. Nova’s tail curls happily.',
        },
        {
          icon: '😌',
          label: 'A slow blink',
          line: '{name} tries a slow blink. Nova looks very pleased.',
        },
      ],
    },
  ],
} satisfies StarterStory;
