import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bow, bow, Sir Algernon!',
  'Oops! Hide!',
  'Wig backwards! Hide!',
  'After you! No, you!',
  'Bow… BONK!',
  'SPLASH! Wig flies!',
  'Pink cheeks. Hot ears.',
  '{name} asks, “The rhyme?”',
  'Laugh, why not! Ho ho!',
  'Ha ha! Take turns!',
  'Curly sheep wins!',
  'Shiny head. Laugh, why not!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Sir Algernon is a knight. He has no fur on his head, so he wears a big, curly wig. That’s pretend hair! He bows to everyone.',
  'He bows to the baker, and his wig slips down! His face goes pink. He says his granny’s rhyme. “Have a little… HIDE!” So he hides in a barrel.',
  'He bows again. Now his wig is on backwards! So he hides again. “I don’t think that’s how the rhyme ends,” says {name}.',
  'He comes to a tiny bridge. Dame Honoria the goat is on it too. She’s a knight. “You go first!” “No, YOU go first!” So nobody goes!',
  'Then they both step up, and they both bow at the same time. BONK! They bump heads!',
  'KER-SPLASH! They both fall in the water. It’s not deep. The wind blows his wig away!',
  'Now everyone can see his head. It’s so shiny! His face is pink, and his ears are hot. He wants to hide.',
  '“Wait!” says {name}. “How does Granny’s rhyme REALLY end?” Sir Algernon thinks and thinks.',
  '“Now I know! It’s ‘Have a little LAUGH, why not!’” So he laughs. He doesn’t have to hide. Now everyone laughs with him.',
  'Dame Honoria laughs too. “Next time, you can go first!” she says. “No, YOU can go first!” he says. Ha!',
  'Where did the wig go? It landed on a sheep! She wins a prize for the best curls. “You can keep it,” says Sir Algernon.',
  'Sir Algernon bows to {name}, very low. Nothing falls off! And if he feels silly, he says, “Have a little laugh, why not!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Sir Algernon Smoothington is a very polite knight with no fur at all. He bows to everyone, even cabbages, and wears a huge curly wig.',
  'He bows to the baker. The wig slips over his eyes. Bump! Pink cheeks, hot ears. “Have a little… HIDE, why not!” Into a barrel.',
  'He bows to the Mayor. The wig spins backwards. Hide again! “I think Granny’s rhyme ends differently,” says {name}.',
  'On the narrow plank bridge, Dame Honoria the goat comes the other way. “After you!” “No, after YOU!” Nobody steps back.',
  'So they both step forward, and both bow low at exactly the same time. BONK! Two heads meet in the middle.',
  'KER-SPLASH! Both knights tumble into the shallow brook. And the curly wig sails up, up, up into the breeze.',
  'The whole fair turns to look. Sir Algernon’s head shines like a polished spoon. Pink cheeks, hot ears. “Have a little… hide…”',
  '{name} kneels by the brook. “Wait. What does Granny’s rhyme REALLY say at the end?” Sir Algernon stops. He thinks hard.',
  '“Cheeks all pink and ears all hot? Have a little LAUGH, why not!” He laughs. “My own fur left long ago. Why would borrowed curls stay?”',
  'Now everyone laughs WITH him. Dame Honoria laughs too. “Next time, I’ll step back first.” “No, after YOU!” “Ha!”',
  'Where did the wig land? On Big Hephzibah the prize sheep, who wins a rosette for Finest Curls. Sir Algernon bows. “Keep it.”',
  'Sir Algernon bows to {name}, low as low. Nothing falls off at all! “Cheeks all pink and ears all hot? Have a little laugh, why not!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Sir Algernon Smoothington is a very polite knight, and a skinny pig with no fur at all. He bows to everyone, even lampposts and cabbages. On his head sits a towering orange wig called Lady Frizzleby.',
  'Today is the Thimblepeak Turnip Fair, with {name} as squire. Sir Algernon bows to the baker, and the wig slips over his eyes. Bump! Pink cheeks, hot ears. “Have a little… HIDE, why not!” Into a barrel.',
  'He bows to the Mayor, and Lady Frizzleby spins around backwards. Hide again, under a tablecloth! “I think Granny’s rhyme ends differently,” says {name}. But Sir Algernon can’t remember how.',
  'On the narrow plank bridge over the brook, Dame Honoria Bleatworth, a goat knight with a shiny bell, comes the other way. “After you!” “No, after YOU!” Both are far too proud to step back.',
  'So they both step forward, and they both bow very low at exactly the same moment. BONK! Two polite heads meet in the middle of the bridge. The bridge wobbles.',
  'KER-SPLASH! Both knights tumble into the shallow brook, and the ducks quack crossly. And Lady Frizzleby sails up, up, up into the breeze, twirling over the fair like a curly orange kite.',
  'The whole fair turns to look. Sir Algernon stands in the brook, his smooth head shining in the sun like a polished spoon. Pink cheeks, hot ears. “Have a little… hide…” he whispers.',
  '{name} kneels by the water. “Wait, Sir Algernon. What does Granny’s rhyme REALLY say at the end?” Sir Algernon stops halfway under the bridge. He thinks very, very hard.',
  '“Cheeks all pink and ears all hot… have a little LAUGH, why not!” And he laughs, a big honking laugh. “My own fur left me years ago. Why would borrowed curls stay?”',
  'Now the whole fair laughs WITH him, kindly. Dame Honoria laughs so hard her bell jingles. “Next time, I’ll step back first.” “No, after YOU!” “Ha! Let’s take turns.”',
  'And where did Lady Frizzleby land? Right on Big Hephzibah the prize sheep, who wins a rosette for Finest Curls. Sir Algernon bows to her. “Keep it, madam. It suits you.”',
  'Sir Algernon bows to {name}, low as low can be, and nothing falls off at all. Then everyone says it together: “Cheeks all pink and ears all hot? Have a little laugh, why not!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Sir Algernon Smoothington is a very polite knight, and a skinny pig with no fur at all, smooth and pink as a peach. He bows to everyone, even lampposts and cabbages. On his head sits a towering orange wig called Lady Frizzleby.',
  'Today is the Thimblepeak Turnip Fair, with {name} as squire. Sir Algernon bows to the baker, and the wig slips over his eyes. Bump! Pink cheeks, hot ears. He says, “Have a little… HIDE, why not!” and dives into a barrel.',
  'He bows to the Mayor, and Lady Frizzleby spins around backwards. Hide again, this time under a tablecloth! “I think Granny’s rhyme ends differently,” says {name}. But Sir Algernon cannot remember how it goes.',
  'On the narrow plank bridge over Fizzbridge Brook, Dame Honoria Bleatworth, a goat knight with a shiny silver bell, comes the other way. “After you!” “No, after YOU!” Both are much too proud to step back.',
  'So they both step forward, and they both bow very low at exactly the same moment. BONK! Two polite heads meet in the middle of the bridge. The planks wobble. The knights wobble. Oh dear.',
  'KER-SPLASH! Both knights tumble into the shallow brook, and the ducks quack crossly. And Lady Frizzleby sails up, up, up into the breeze, twirling over the whole fair like a curly orange kite.',
  'The whole fair turns to look. Sir Algernon stands in the brook, his smooth head shining in the sun like a polished spoon. Pink cheeks, hot ears, wobbly knees. “Have a little… hide…” he whispers.',
  '{name} kneels by the water. “Wait, Sir Algernon. What does Granny’s rhyme REALLY say at the end?” Sir Algernon stops, halfway under the bridge, dripping. He thinks very, very hard. The brook gurgles.',
  '“Cheeks all pink and ears all hot… have a little LAUGH, why not!” And he laughs, a big, honking, splashy laugh. “My own fur left me years ago. Why would borrowed curls stay?”',
  'Now the whole fair laughs WITH him, the kind way. Dame Honoria laughs so hard her bell jingles. “Next time, I’ll step back first.” “No, after YOU!” “Ha! All right. Let’s take turns.”',
  'And where did Lady Frizzleby land? Right on top of Big Hephzibah the prize sheep, who wins a shiny rosette for Finest Curls. Sir Algernon bows to her. “Keep it, madam. It suits you better.”',
  'Sir Algernon bows to {name}, low as low can be, and nothing falls off at all. His head shines. Then everyone says it together: “Cheeks all pink and ears all hot? Have a little laugh, why not!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Sir Algernon Smoothington is the most polite knight in Thimblepeak, and a skinny pig with no fur at all, smooth and pink as a peach. He bows to everyone he meets, even lampposts and cabbages. On his head sits a towering orange wig he calls Lady Frizzleby, and he chats to her all day.',
  'Today is the Thimblepeak Turnip Fair, with {name} as squire. Sir Algernon bows to the baker, and Lady Frizzleby slips right over his eyes. Bump! Into the turnips! Pink cheeks, hot ears. He says Granny’s rhyme, “Have a little… HIDE, why not!” and dives into a barrel.',
  'Next he bows to the Mayor, and Lady Frizzleby spins around backwards, curls dangling over his nose. Hide again, this time under a tablecloth! “I think Granny’s rhyme ends differently,” says {name}. But Sir Algernon simply cannot remember how it goes.',
  'On the narrow plank bridge over Fizzbridge Brook, Dame Honoria Bleatworth, a goat knight with a shiny silver bell, comes clopping the other way. “After you!” “No, after YOU!” Both are terribly polite, and both are much too proud to step back.',
  'So they both step forward, and they both bow very, very low at exactly the same moment. BONK! Two polite heads meet in the middle of the bridge. The planks wobble. The knights wobble. Even the ducks underneath look worried. Oh dear.',
  'KER-SPLASH! Both knights tumble into the shallow brook, and the ducks quack crossly and paddle away. And Lady Frizzleby sails up, up, up into the breeze, twirling over the whole fair like a curly orange kite with no string at all.',
  'The whole fair turns to look. Sir Algernon stands knee-deep in the brook, his smooth head shining in the sun like a polished spoon. Pink cheeks, hot ears, wobbly knees. “Have a little… hide…” he whispers, and starts to tiptoe under the bridge.',
  '{name} kneels by the water. “Wait, Sir Algernon. What does Granny’s rhyme REALLY say at the end?” Sir Algernon stops, halfway under the bridge, dripping from every whisker. He thinks very, very hard. The brook gurgles. A duck waits.',
  '“Cheeks all pink and ears all hot… have a little LAUGH, why not!” And Sir Algernon laughs, a big, honking, splashy laugh that echoes over the fair. “My own fur left me years ago. Why ever would borrowed curls stay?”',
  'Now the whole fair laughs WITH him, the kind and cheerful way. Dame Honoria laughs so hard her bell jingles. “Next time, I shall step back first.” “No, no, after YOU!” “Ha! All right, old friend. Let’s take turns, and keep our feet dry.”',
  'And where did Lady Frizzleby land? Right on top of Big Hephzibah the prize sheep, who trots off with a shiny rosette for Finest Curls in the Fair. Sir Algernon bows to her. “Keep it, madam. It truly suits you better than me.”',
  'Sir Algernon bows to {name}, low as low can be, and nothing falls off at all. His head shines so brightly that Dame Honoria uses it to straighten her bell. Then everyone says it together: “Cheeks all pink and ears all hot? Have a little laugh, why not!”',
];

export default {
  id: 'sir-algernon-smoothington-bows-too-low',
  title: 'Sir Algernon Smoothington Bows Too Low',
  mood: 'daytime',
  genre: 'fablesYourself',
  voice: 'feelings-song',
  touches: ['feelings-strategy', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Bald Knight', origin: "Aesop's Fables (Townsend no. 161)" },
  blurb:
    'Sir Algernon is the politest knight at the Turnip Fair, but every bow sends his enormous orange wig somewhere new. When a bridge, a goat and a very low bow end in a splash, {name} helps him remember the real last line of Granny’s rhyme.',
  lesson: 'It’s okay to laugh at yourself, and you don’t need borrowed curls to be wonderful.',
  artStyle:
    'Bright cut-paper collage with patterned papers (gingham, polka dots, old maps) and crisp shadows, like a lively medieval fair built from paper scraps. Thimblepeak is a hilltop village of tall striped tents, bunting, turnip stalls and a narrow wooden plank bridge over a shallow, duck-filled brook. Sir Algernon Smoothington is a round, completely hairless skinny pig, smooth and peachy-pink with a shiny head, in a dented little tin breastplate over a blue checked tunic; on his head sits Lady Frizzleby, a towering orange wig of tight curls, twice as tall as he is, until page 6. Dame Honoria Bleatworth is a tall, cream-colored goat knight in a lavender tabard with a shiny silver bell on a ribbon round her neck. Big Hephzibah is a fluffy prize sheep with a blue rosette. The child wears a squire’s tabard. Palette: turnip purple, sunny yellow, grass green, wig orange. The pictures show his face going pink every time he sings the song.',
  scenes: [
    'Sir Algernon bowing deeply to a cabbage and a lamppost, his towering orange wig wobbling, at the gate of the Turnip Fair.',
    'Sir Algernon bowing to the baker, the wig slipped over his eyes, toppling into turnips; then diving into a barrel while the child watches.',
    'The Mayor (a stout hen in a chain of office) staring as the wig sits backwards on Sir Algernon; his feet sticking out from under a tablecloth.',
    'A narrow plank bridge: Sir Algernon on one end, Dame Honoria the goat on the other, both bowing and gesturing “after you”.',
    'Both knights stepping forward and bowing at once in the middle; their heads bonking, stars and a little wobble lines.',
    'A big splash in the shallow brook, ducks scattering, the orange wig sailing high over the tents like a kite.',
    'The fair crowd turning to look; Sir Algernon knee-deep, shiny-headed, pink-cheeked, tiptoeing toward the shadow under the bridge.',
    'The child kneeling at the brook’s edge, asking; Sir Algernon dripping, thinking hard; one duck waiting.',
    'Sir Algernon throwing back his head in a huge splashy laugh, water drops flying like confetti.',
    'The whole fair laughing along kindly; Dame Honoria laughing so hard her bell jingles, both knights shaking hooves and paws.',
    'Big Hephzibah the prize sheep wearing the orange wig with a blue rosette; Sir Algernon bowing to her.',
    'Sir Algernon bowing low to the child with nothing falling off; Dame Honoria checking her bell in his shiny head; everyone singing.',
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
      ask: 'What should {name} call out to the two stuck knights: “One of you step back!” or “Take turns!”?',
      options: [
        {
          icon: '🔙',
          label: 'Step back!',
          line: '“One of you step back!” calls {name}. But both knights are far too proud to listen.',
        },
        {
          icon: '🔁',
          label: 'Take turns!',
          line: '“Take turns!” calls {name}. But both knights are far too proud to listen.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} cheer for Sir Algernon: clap and cheer, or say the rhyme along?',
      options: [
        {
          icon: '👏',
          label: 'Clap and cheer',
          line: '{name} claps and cheers, as loud as a trumpet.',
        },
        {
          icon: '🎵',
          label: 'Join in',
          line: '{name} joins in, as loud as a trumpet.',
        },
      ],
    },
  ],
} satisfies StarterStory;
