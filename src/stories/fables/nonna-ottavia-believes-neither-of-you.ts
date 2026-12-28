import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Moose GONE!',
  '“Fox took him!” “I never!”',
  'Judge Nonna. Order, order!',
  '“Big! Gold! Sings!”',
  '“Never ever!”',
  'Book of Fibs. Hmm.',
  'Bang! “Neither of you!”',
  '“Look, {name}!”',
  'Pillow… Mooseby!',
  'Small. Brown. Found.',
  '“Sorry,” says Kit.',
  '“He doesn’t sing.”',
  'True words. Easy!',
  'One true thing.',
  'Court closed. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and the cousins are sleeping over at Nonna’s house. Mister Mooseby is Jem’s toy moose. “He’s GONE!” shouts Jem. “Someone took him!”',
  'Cousin Kit has a fox tail on. “The Fox took him!” says Jem. “I did not!” says Kit. But Kit’s pillow looks so lumpy.',
  '“Let’s find out what’s true,” says Nonna. She puts a towel on her head. “This is a court, and I’m the judge! {name} will help me.”',
  'Jem goes first. “Mister Mooseby is as big as a fridge,” says Jem. “He’s made of gold, and he can sing!” That’s not true!',
  'Kit goes next. “I never took anything, not even once!” That’s not true! Nonna sees her own slipper in Kit’s pillow.',
  'A fib is when you say something that’s not true. Nonna writes down all their fibs in a book. It’s a very big book!',
  'Bang! Nonna hits the table with a spoon. “I can’t believe Jem, and I can’t believe Kit!”',
  '“But he really IS gone!” says Jem. “How can I tell?” says Nonna. “You tell so many fibs. {name}, please go and look.”',
  '{name} looks under Kit’s lumpy pillow. There’s a slipper. There are three cookies. And there’s Mister Mooseby!',
  'He’s small and brown. He’s not as big as a fridge. He’s not gold, and he can’t sing! So they BOTH told fibs.',
  '“I took him,” says Kit. “It’s so dark here at night, and I was scared. I wanted something to hug. I’m sorry.”',
  '“And he’s not gold,” says Jem. “He’s just small. But he’s the best moose. We can share him, Kit.”',
  '“Now I believe you both!” says Nonna. “It’s easy to believe you when you tell the truth.” She writes that in her book too.',
  'Before bed, they all say one true thing. “I’m scared of the dark too,” says Jem. “I took your slipper,” says Kit. “I know,” says Nonna.',
  '“Now it’s time to sleep,” whispers Nonna. Jem and Kit hug the moose. Goodnight, cousins. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s a sleepover at Nonna Ottavia’s. Then cousin Jem shouts, “DISASTER! Mister Mooseby has been STOLEN!”',
  'Jem points at cousin Kit, who is wearing a fox tail. “The Fox took him!” “I never!” says Kit. Her pillow looks very lumpy.',
  '“Then we’ll have a proper court,” says Nonna. She puts a tea towel on her head. “I’m the judge, a wise old ape. Order, order!”',
  'The Wolf speaks first. “Mooseby is as big as a fridge,” says Jem. “He’s golden, and he sings. Kit stole him at seven o’clock exactly.”',
  'The Fox speaks next. “I never took anything, ever,” says Kit. “Not even once. Cross my tail.” A slipper peeks out of her pillowcase.',
  'Nonna opens her Big Book of Fibs. “Jem: a slug as long as a bus. Kit: ‘I never took the biscuit,’ with crumbs on her nose.”',
  'Bang goes the pasta spoon. “Jem, I don’t believe you lost what you say. Kit, I don’t believe you took nothing. Too many fibs!”',
  '“But this time it’s TRUE!” says Jem. “How can a judge tell?” sighs Nonna. “That’s the trouble with fibs. {name}, please investigate.”',
  '{name} lifts Kit’s lumpy pillow. Underneath: Nonna’s slipper, the remote, three biscuits, one sock… and Mister Mooseby!',
  'Mooseby is small and brown, with one floppy antler. Not gigantic. Not golden. He does not sing. The judge was right twice!',
  'Kit looks at the floor. “I took him,” she says. “The dark is extra dark here, and he looked cuddly. I’m sorry.”',
  'Jem goes pink. “And he doesn’t sing,” he says. “He’s just small. But he’s the best moose. You can hold one antler, Kit.”',
  '“Now THOSE words I believe,” says Nonna softly. “True words are easy to believe.” She writes in her book: “Today: two truths.”',
  'One true thing each, before sleep. Jem: “I’m scared of the dark too.” Kit: “I borrowed your slipper.” Nonna: “I know.”',
  '{name} whispers, “Best court ever.” Nonna taps her spoon, very softly. “Court is closed. Lights out.” Goodnight, everyone.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s a sleepover at Nonna Ottavia’s, and everyone is in pyjamas. Then cousin Jem bursts out of the bathroom. “DISASTER! Mister Mooseby has been STOLEN! This is the worst night in the history of the universe!”',
  'Jem, in his wolf-ears headband, points at cousin Kit, who has a fox tail pinned to her pyjamas. “The Fox took him!” “I never!” says Kit. Behind her, her pillow looks very lumpy.',
  '“Then we’ll have a proper court,” says Nonna. She pops a tea towel on her head like a judge’s wig and pulls up her fuzzy brown hood. “I am the judge, a wise old ape. Order, order!”',
  'The Wolf speaks first. “Mister Mooseby is as big as a fridge,” says Jem. “He’s solid gold, he’s worth a million pounds, and he sings. Kit stole him at exactly seven o’clock.”',
  'The Fox speaks next. “I never took anything, ever,” says Kit, folding her arms. “Not even once. Cross my tail.” Behind her, one of Nonna’s slippers peeks out of the pillowcase.',
  'Nonna opens her Big Book of Fibs. “Jem, Monday: ‘a slug as long as a bus.’ Kit, Wednesday: ‘I never took the last biscuit,’ said with crumbs on her nose. Hmm.”',
  'Bang goes the pasta spoon. “Jem, I don’t believe you lost what you say you lost. Kit, I don’t believe you took nothing. When you fib a lot, nobody can tell when you’re telling the truth.”',
  '“But this time it’s TRUE!” wails Jem. “And how is a judge to know?” sighs Nonna. “That’s the trouble with fibs. Court Helper {name}, please investigate.”',
  '{name} searches carefully and lifts Kit’s lumpy pillow. Underneath is a secret pile: Nonna’s slipper, the TV remote, three biscuits, one odd sock… and Mister Mooseby!',
  'Mister Mooseby is small and brown, with one floppy antler and a worn-out nose. Not as big as a fridge. Not golden. He definitely does not sing. The judge was right about both of them!',
  'Kit looks at the floor. “I took him,” she says in a small voice. “The dark is extra dark at Nonna’s, and he looked so cuddly. I’m sorry.” Everyone believes her straight away.',
  'Jem goes pink. “And he doesn’t really sing,” he admits. “He’s just small and brown. But he’s the best moose in the world. You can hold one antler, Kit, and I’ll hold the other.”',
  '“Now THOSE words I believe,” says Nonna softly. “True words are easy to believe, and they help people trust you.” She writes in her book, on a fresh page: “Today: two truths.”',
  'Before sleep, everyone says one true thing, very quietly. Jem: “I’m a bit scared of the dark too.” Kit: “I also borrowed your slipper, Nonna.” Nonna: “I know, cara. It’s in the book.”',
  '{name} whispers, “That was the best court ever.” Nonna taps her pasta spoon, very gently. “Court is closed. Lights out.” Mister Mooseby sleeps between the cousins. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s a sleepover at Nonna Ottavia’s, and everyone is in pyjamas with their teeth brushed. Then cousin Jem bursts out of the bathroom. “DISASTER! Mister Mooseby has been STOLEN! This is the worst night in the history of the whole universe!”',
  'Jem, in his grey wolf-ears headband, points a finger at cousin Kit, who has a fluffy fox tail pinned to her pyjamas. “The Fox took him!” “I never!” says Kit. Behind her, her pillow looks extremely lumpy.',
  '“Then we’ll have a proper court,” says Nonna. She pops a tea towel on her head like a judge’s wig and pulls up the fuzzy brown hood of her dressing gown. “I am the judge, a wise old ape. Order, order!”',
  'The Wolf speaks first. “Mister Mooseby is as big as a fridge,” says Jem. “He’s solid gold, he’s worth a million pounds, and he sings opera every night. Kit stole him at exactly seven o’clock.”',
  'The Fox speaks next. “I never took anything, ever,” says Kit, folding her arms tightly. “Not even once. Not in my whole life. Cross my tail.” Behind her, one of Nonna’s slippers peeks out of the pillowcase.',
  'Nonna opens her Big Book of Fibs, where she writes down every fib in the family. “Jem, Monday: ‘a slug as long as a bus.’ Kit, Wednesday: ‘I never took the last biscuit,’ said with crumbs on her nose. Hmm.”',
  'Bang goes the pasta spoon. “Jem, I don’t believe you lost what you say you lost. Kit, I don’t believe you took nothing at all. When you fib a lot, nobody can tell when you’re telling the truth.”',
  '“But this time it’s TRUE!” wails Jem. “And how is a judge supposed to know?” sighs Nonna. “That is the trouble with fibs. They get in the way of the truth. Court Helper {name}, please investigate.”',
  '{name} searches the room carefully, then lifts Kit’s lumpy pillow. Underneath is a secret pile: Nonna’s slipper, the TV remote, three biscuits, one odd sock, a hairbrush… and Mister Mooseby!',
  'Mister Mooseby is small and brown, with one floppy antler and a worn-out, much-loved nose. Not as big as a fridge. Not golden. He definitely does not sing. The wise old judge was right about both of them!',
  'Kit looks down at the floor. “I took him,” she says in a very small voice. “The dark is extra dark at Nonna’s, and he looked so cuddly. I’m sorry.” And everyone believes her, straight away.',
  'Jem goes pink. “And he doesn’t really sing,” he admits. “He’s just small and brown and a bit squashed. But he’s the best moose in the world. You can hold one antler, Kit, and I’ll hold the other.”',
  '“Now THOSE words I believe,” says Nonna softly. “True words are easy to believe, and the more you say them, the more people trust you.” She writes in her book, on a fresh page: “Today: two truths.”',
  'Before sleep, everyone says one true thing, very quietly. Jem: “I’m a bit scared of the dark too.” Kit: “I also borrowed your slipper, Nonna.” Nonna smiles. “I know, cara. It’s in the book.”',
  '{name} whispers, “That was the best court ever.” Nonna taps her pasta spoon on the bedpost, very gently. “Court is closed. Lights out.” Mister Mooseby sleeps between the cousins, one antler each. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s a sleepover at Nonna Ottavia’s, and everyone is in pyjamas with their teeth brushed and their hair sticking up. Then cousin Jem bursts out of the bathroom. “DISASTER! Mister Mooseby has been STOLEN! This is the worst night in the history of the whole universe!”',
  'Jem, in his grey wolf-ears headband, points a dramatic finger at cousin Kit, who has a fluffy fox tail pinned to her pyjamas. “The Fox took him!” “I never!” says Kit, much too quickly. Behind her, her pillow looks extremely lumpy.',
  '“Then we’ll have a proper court,” says Nonna. She pops a tea towel on her head like a judge’s wig, pulls up the fuzzy brown hood of her dressing gown, and picks up a wooden pasta spoon. “I am the judge, a wise old ape. Order, order!”',
  'The Wolf speaks first. “Mister Mooseby is as big as a fridge,” says Jem. “He’s made of solid gold, he’s worth a million pounds, and he sings opera every single night. Kit stole him at exactly seven o’clock and four seconds.”',
  'The Fox speaks next. “I never took anything, ever,” says Kit, folding her arms tightly. “Not even once. Not in my whole entire life. Cross my tail.” Behind her, one of Nonna’s fluffy slippers peeks out of the pillowcase.',
  'Nonna opens her Big Book of Fibs, where she writes down every fib in the family. “Jem, Monday: ‘a slug as long as a bus.’ Kit, Wednesday: ‘I never took the last biscuit,’ said with crumbs all over her nose. Hmm. Hmmm.”',
  'Bang goes the pasta spoon. “Jem, I don’t believe you lost what you say you lost. Kit, I don’t believe you took nothing at all. When you fib a lot, nobody can tell when you’re telling the truth, not even a very wise old ape.”',
  '“But this time it’s TRUE!” wails Jem. “And how exactly is a judge supposed to know?” sighs Nonna. “That is the trouble with fibs. They get in the way of the truth, like fog. Court Helper {name}, please investigate.”',
  '{name} searches the room carefully, under the bed, behind the curtain, then lifts Kit’s lumpy pillow. Underneath is a secret pile: Nonna’s slipper, the TV remote, three biscuits, one odd sock, a hairbrush… and Mister Mooseby!',
  'Mister Mooseby is small and brown, with one floppy antler and a worn-out, much-loved nose. Not as big as a fridge. Not golden. He definitely does not sing opera. The wise old judge was right about both of them, all along!',
  'Kit looks down at the floor. “I took him,” she says in a very small voice. “The dark is extra dark at Nonna’s, and he looked so cuddly, and I didn’t want to ask. I’m sorry.” And everyone believes her, straight away.',
  'Jem goes pink right up to his wolf ears. “And he doesn’t really sing,” he admits. “He’s just small and brown and a bit squashed. But he’s the best moose in the world. You can hold one antler, Kit, and I’ll hold the other.”',
  '“Now THOSE words I believe,” says Nonna softly, taking off her tea towel. “True words are easy to believe, and the more you say them, the more people trust you.” She writes in her book, on a fresh new page: “Today: two truths.”',
  'Before sleep, everyone says one true thing, very quietly, into the dark. Jem: “I’m a bit scared of the dark too.” Kit: “I also borrowed your slipper, Nonna.” Nonna smiles. “I know, cara. It’s already in the book.”',
  '{name} whispers, “That was the best court ever.” Nonna taps her pasta spoon on the bedpost, very gently, just once. “Court is closed. Lights out.” Mister Mooseby sleeps between the cousins, one antler each. Goodnight.',
];

export default {
  id: 'nonna-ottavia-believes-neither-of-you',
  title: 'Nonna Ottavia Believes Neither of You (Order, Order!)',
  mood: 'bedtime',
  genre: 'fablesTruth',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'lost-lovey', 'big-little-moments'],
  source: { tale: 'The Wolf, the Fox, and the Ape', origin: "Aesop's Fables (Townsend no. 230)" },
  blurb:
    'At a sleepover, Jem the Wolf says his gigantic golden singing moose has been stolen, and Kit the Fox says she never ever took anything. Judge Nonna, a wise old ape in a tea-towel wig, believes neither of them, and Court Helper {name} finds out why.',
  lesson:
    'If you fib a lot, people can’t believe you even when it’s true, so tell the truth and you’ll be trusted.',
  artStyle:
    'Soft chalk pastel on dark blue-grey paper for a cosy bedtime glow: warm lamp yellow, plum, rosy pink, moss green and creamy white, with fuzzy edges and a little night-light shaped like a crescent moon throwing a soft circle on the ceiling. The setting is Nonna Ottavia’s small, crowded spare bedroom: two low beds, a patterned rug, a wardrobe with a long mirror, framed family photos (one shows Mister Mooseby clearly small and brown), and a basket of knitting. Nonna Ottavia is a short, round, grandly expressive grandmother with silver hair in a bun, red cheeks, a fuzzy brown dressing gown whose hood has two round ears sewn on (her wise old ape costume), a striped tea towel draped on her head like a judge’s wig, a wooden pasta spoon as her gavel, and a fat floral notebook labelled The Big Book of Fibs. Cousin Jem is a lanky boy of about eight in grey pyjamas and a grey wolf-ears headband, always mid-gesture with arms flung wide. Cousin Kit is a small girl of about five in orange pyjamas with a fluffy fox tail pinned on, an innocent face and a very lumpy pillow that gets lumpier in every picture. Mister Mooseby is a small, squashed brown cuddly moose with one floppy antler and a rubbed nose. The child is the Court Helper in star pyjamas. Funny and gentle; the court is clearly a game.',
  scenes: [
    'The cosy spare bedroom at night; Jem bursting out of the bathroom with arms flung wide, toothbrush still in his mouth; Kit and the child in bed looking up.',
    'Jem in the wolf-ears headband pointing at Kit in her fox tail; Kit’s pillow suspiciously lumpy, a slipper toe poking out.',
    'Nonna transforming into Judge Ape: tea towel wig going on, fuzzy hood with round ears pulled up, pasta spoon raised; the child standing by as Court Helper.',
    'Jem acting out a moose as big as a fridge, with a dreamy thought bubble of a giant golden singing moose; on the wall behind, a photo of the real small brown moose.',
    'Kit with arms folded and nose in the air, saying never; behind her, a fluffy slipper peeking clearly out of the pillowcase.',
    'Nonna reading from the floral Big Book of Fibs; little doodles on its pages of a bus-sized slug and Kit with crumbs on her nose.',
    'Nonna banging the pasta spoon on the bedside table; Jem and Kit both open-mouthed.',
    'Jem flopping dramatically onto the bed; Nonna sighing and gesturing to the child to investigate.',
    'The child lifting Kit’s pillow to reveal a treasure pile: slipper, TV remote, three biscuits, an odd sock, a hairbrush and Mister Mooseby on top.',
    'Mister Mooseby held up in the lamplight, small and brown with a floppy antler; everyone looking from the moose to Jem’s fridge-sized gesture.',
    'Kit looking at the floor, small and sorry, glancing at the dark window; Nonna’s face softening.',
    'Jem going pink, holding out one antler of Mooseby to Kit.',
    'Nonna writing on a fresh page of her book, Today: two truths, with a little heart; her tea towel wig now off.',
    'Lights low; the two cousins in bed whispering truths; Nonna sitting on the end of a bed, smiling.',
    'Dark, peaceful room with the crescent-moon night-light; the cousins asleep with Mooseby between them, one antler each; Nonna in the doorway with her pasta spoon; the child snug and smiling.',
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
      ask: 'Every court needs a helper. What should Court Helper {name} hold: a big torch, or Nonna’s magnifying glass?',
      options: [
        {
          icon: '🔦',
          label: 'A big torch',
          line: '{name} holds up a big torch. “Court Helper, ready!”',
        },
        {
          icon: '🔍',
          label: 'A magnifying glass',
          line: '{name} holds up Nonna’s magnifying glass. “Court Helper, ready!”',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'Where should {name} look for Mister Mooseby first: under the bed, or behind the curtain?',
      options: [
        {
          icon: '🛏️',
          label: 'Under the bed',
          line: '{name} peeks under the bed. Only fluff. Hmm. Then that lumpy pillow…',
        },
        {
          icon: '🪟',
          label: 'Behind the curtain',
          line: '{name} peeks behind the curtain. Only a moth. Hmm. Then that lumpy pillow…',
        },
      ],
    },
  ],
} satisfies StarterStory;
