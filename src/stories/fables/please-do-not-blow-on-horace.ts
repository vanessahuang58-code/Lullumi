import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello! Not stuck!',
  'Jam, jam… slip!',
  'Grab! Ouch! Rude bush!',
  '“You grabbed ME.”',
  'Shake the book!',
  'Bzzz! Gnats!',
  'Oh. Hello, {name}.',
  'Wafty! A fan!',
  '“No! Don’t shoo!”',
  'Don’t blow. Don’t!',
  'You blew! Bzzzzz!',
  'Tug! Prickle!',
  '“Please?” asks {name}.',
  'Plop! Free!',
  'Splash! Jam for all.',
  'Sorry, bush.',
  'Small bother. Okay.',
  'Shh. Close the book!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Oh! You’re reading my book! I’m Horace. I’m a fox. I’m in a bush, but I’m NOT stuck!”',
  'I was eating jam while I walked. Drip, drip! It fell on the ground. Then I slipped on it!',
  'I fell down the hill, and I grabbed this bush. Ouch! It’s full of prickles! “You bad bush!” I said.',
  '“I didn’t grab you,” says the bush. “You grabbed ME!” Don’t listen to the bush. You’re on my side!',
  'Can you help me? Shake the book, and I might fall out. Shake it harder! Oops! My hat fell off.',
  'Bzzz! Here come some gnats. They’re tiny flies. They lick the jam on my nose. It tickles!',
  'Here comes {name}. Don’t look at me, {name}! Oh, all right. I’m stuck. Please help me.',
  'Here’s Wafty the hedgehog. She has a big fan. “I’ll blow those gnats away for you!” she says.',
  '“NO!” I say. “These gnats are full and sleepy. If they go, new ones will come. And they’ll be hungry!”',
  'So don’t blow on my nose. Did you hear me? Whatever you do, do NOT blow on it!',
  'Oh no! You blew! The sleepy gnats are gone. And here come lots of hungry ones. Bzzzzz! I told you so!',
  '“Let’s get you out of the bush,” says Wafty. She pulls, and I pull. The bush won’t let go. Ouch!',
  '{name} looks closely. The bush is holding my shoelace! “Please, bush,” says {name}. “May we have our fox back?”',
  '“Nobody ever says please to me,” says the bush. And it lets go! Plop! I land on something soft.',
  'I wash the jam off my nose. I leave the jam jar for the gnats. Now they’re happy.',
  '“I’m sorry, bush,” I say. “I grabbed you. Then I said it was your fault.” “Hmph,” says the bush.',
  'Now I know something. A small problem can be better than a big new one. Those sleepy gnats weren’t so bad!',
  'I’m going home now. Shh! One sleepy gnat is still on me. Don’t wake it up. Close the book!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Oh! A reader! Hello. I am Horace Fiddlestone-Plum, the fox. I am NOT stuck in this bush. I am resting.',
  'Here is what happened. I was walking and eating gooseberry jam, as usual. Drip, drip. Then I slipped on my own jam!',
  'I rolled down the bank and grabbed this bush. OUCH! Prickles! “You rude, scratchy bush!” I shouted.',
  '“You grabbed ME,” says the bramble. “Grabbing is what brambles do.” Please don’t nod. You are on my side.',
  'Maybe you can help. Shake the book to wiggle me loose. Harder! Oh no. My hat fell off.',
  'Bzzz! Here come the jam-gnats. They land on my jammy nose and whiskers and lick. It tickles! Don’t laugh.',
  'Someone is coming down Thimbleberry Hollow. It is {name}. Don’t look at me, {name}! Oh, all right. Help, please.',
  'Wafty Snoot the hedgehog trots up with a big bag and a bigger fan. “Forty-two gnats,” she counts. “I’ll shoo them!”',
  '“NO!” I say. “These gnats are full now. They are slow and sleepy. Shoo them, and hungry new ones will come!”',
  'Wafty frowns. I can see you frowning too. So listen. Whatever you do, do NOT blow on my nose.',
  'You blew! Three sleepy gnats roll off. Over the hill zooms a hungry gang in tiny napkins. Bzzzzz! See?',
  '“Fine,” says Wafty. “Let’s get you out of the bush instead.” She tugs. I tug. The bramble holds on. Ouch!',
  '{name} looks closely. The bramble is only holding my bootlace. “Excuse me, bramble,” says {name}. “Please may we have our fox back?”',
  '“Nobody ever says please to a bramble,” it says, and lets go. I plop onto the soft moss. I meant to do that.',
  'I wash the jam off in the stream. I leave the jam jar on a stump, and the gnats share it happily.',
  '“Sorry, bramble,” I say. “I grabbed you, and then I blamed you.” “Hmph,” says the bramble. “Mind your feet.”',
  'So here is what I know. Sometimes a small bother you already have is better than a big new bother.',
  'Now I walk home with a new jam sandwich. Don’t look at my whisker. A sleepy gnat is in it. Shh! Close the book.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Oh! A reader! Hello. My name is Horace Fiddlestone-Plum, and I am a fox of great dignity. I am NOT stuck upside down in this bush. I am resting. On purpose.',
  'Here is what happened. I was strolling along, eating gooseberry jam straight from the jar, which I always do. Drip, drip, drip. Then I stepped in my own drip and slipped!',
  'I rolled down the bank and grabbed this bush to stop myself. OUCH! Prickles everywhere! “You rude, scratchy, grabby bush!” I shouted. I was very cross.',
  '“Excuse me,” says the bramble, whose name is Old Snagwort. “You grabbed ME. Grabbing is what brambles do.” Please don’t nod. You are supposed to be on my side.',
  'Maybe you can help. Shake the book, hard, to wiggle me loose. Harder! HARDER! Oh no. My hat fell off. And my waistcoat button. Stop shaking, please.',
  'Then I hear it. Bzzz. Here come the jam-gnats. They land on my jammy nose and my jammy whiskers, and they lick, and lick. It tickles terribly! Don’t laugh.',
  'Someone is coming down Thimbleberry Hollow. Oh, no. It is {name}. Please don’t look at me, {name}. I am fine. I am… Oh, all right. Help, please.',
  'Wafty Snoot the hedgehog trots up, wearing a nurse’s cap and a bag bigger than she is. She pulls out a huge fan. “Forty-two gnats,” she counts. “I’ll shoo them away!”',
  '“NO!” I shout. “These gnats are full of jam. They are slow and sleepy, and they hardly lick at all now. Shoo them away, and a hungry new bunch will come!”',
  'Wafty frowns. I can see you frowning too. You think I am being silly. So listen very carefully. Whatever you do, do NOT blow on my nose. Not even a little puff.',
  'You blew! I KNEW you would. Three sleepy gnats roll off my nose. And over the hill zooms a hungry gang in tiny napkins, licking their lips. Bzzzzz! See? SEE?',
  '“All right,” says Wafty. “Let’s leave the gnats and get you out of the bush instead.” She tugs my paw. I tug my tail. The bramble holds on tight. Ouch!',
  '{name} looks closely and notices something. The bramble is only holding my bootlace! “Excuse me, Old Snagwort,” says {name} politely. “Please may we have our fox back?”',
  '“Nobody ever says please to a bramble,” says Old Snagwort, sounding pleased. It lets go of my bootlace. I plop down onto the soft green moss. Ta-da. I meant to do that.',
  'I wash the jam off in the stream. No jam, no gnats. Then I leave my jam jar open on a stump, and all the gnats, full and hungry, share it nicely.',
  '“Sorry, Old Snagwort,” I say. “I grabbed you, and then I blamed you for it.” “Hmph,” says the bramble. “Apology accepted. Mind your feet next time.”',
  'So here is what I have learned, reader. Sometimes a small bother you already have is better than a big new bother. Wafty writes that down in her little notebook.',
  'Now I am walking home with a brand-new jam sandwich. Please don’t look at my whisker. There is a full, sleepy gnat snoring in it. Shh! Close the book. Gently. Don’t blow.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Oh! A reader! Hello. My name is Horace Fiddlestone-Plum, and I am a fox of great dignity and a rather round tummy. I am NOT stuck upside down in this bush. I am resting. On purpose.',
  'Here is what happened. I was strolling along, eating gooseberry jam straight from the jar, which I always do. Drip, drip, drip. Then I stepped right in my own drip and slipped!',
  'I rolled down the bank, bumpity-bump, and grabbed this bush to stop myself. OUCH! Prickles everywhere! “You rude, scratchy, grabby bush!” I shouted at it. I was very, very cross.',
  '“Excuse me,” says the bramble, whose name is Old Snagwort. “You grabbed ME. Grabbing is simply what brambles do.” Please stop nodding, reader. You are supposed to be on my side.',
  'Maybe you can help. Shake the book, hard, to wiggle me loose. Harder! HARDER! Oh, no. My hat fell off. And my waistcoat button pinged into the ferns. Stop shaking, please.',
  'Then I hear it. Bzzz. Here come the jam-gnats, tiny as freckles. They land on my jammy nose and my jammy whiskers, and they lick, and lick. It tickles terribly! Don’t laugh.',
  'Someone is coming down Thimbleberry Hollow. Oh, no. It is {name}. Please don’t look at me, {name}. I am perfectly fine. I am completely… Oh, all right. Help, please. Quickly.',
  'Wafty Snoot the hedgehog trots up, wearing a crooked nurse’s cap and a bag bigger than she is. She pulls out an enormous fan. “Forty-two gnats,” she counts. “I’ll shoo them away!”',
  '“NO!” I shout. “These gnats are full of jam. They are slow and sleepy, and they hardly lick now. Shoo them away, and a hungry new bunch will come and lick twice as fast!”',
  'Wafty frowns. I can see you frowning too. You think I am being ridiculous. So listen very carefully. Whatever you do, do NOT blow on my nose. Not one puff.',
  'You blew! I KNEW you would. Three sleepy gnats roll off my nose like crumbs. And over the hill zooms a hungry gang in tiny napkins, licking their lips. Bzzzzz! See? SEE?',
  '“All right,” says Wafty. “We’ll leave the gnats and get you out of the bush instead.” She tugs my paw. I wriggle my tail. The bramble holds on even tighter. Ouch!',
  '{name} looks closely and notices something. The bramble isn’t holding me at all. It is only holding my bootlace! “Excuse me, Old Snagwort,” says {name} politely. “Please may we have our fox back?”',
  '“Well! Nobody ever says please to a bramble,” says Old Snagwort, sounding very pleased. It lets go of my bootlace. I plop down onto the soft green moss. Ta-da. I meant to do that.',
  'I wash the jam off in the stream. No jam, no gnats. Then I leave my jam jar open on a stump, and all the gnats, the full ones and the hungry ones, share it nicely.',
  '“Sorry, Old Snagwort,” I say. “I grabbed you, and then I blamed you for being a bramble.” “Hmph,” says the bramble. “Apology accepted. Mind where you put your feet next time.”',
  'So here is what I have learned, reader. Sometimes a small bother you already have is better than a big new bother you go looking for. Wafty writes that down in her little notebook.',
  'Now I am walking home with a brand-new jam sandwich. Please don’t look at my whisker. There is one full, sleepy gnat snoring in it. Shh! Close the book. Gently. And don’t blow.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Oh! A reader! Hello there. My name is Horace Fiddlestone-Plum, and I am a fox of great dignity, with a fine striped waistcoat and a rather round tummy. I am NOT stuck upside down in this bush. I am resting. On purpose.',
  'Here is what happened. I was strolling along Thimbleberry Hollow, eating gooseberry jam straight from the jar with my paw, which I always do, because spoons are fussy. Drip, drip, drip. Then I stepped right in my own drip and slipped!',
  'I rolled down the bank, bumpity-bump, and grabbed this bush to stop myself. OUCH! Prickles in my paws, prickles in my tail! “You rude, scratchy, grabby bush!” I shouted at it. I was extremely cross.',
  '“Excuse me,” says the bramble, whose name is Old Snagwort. “You grabbed ME. Grabbing is simply what brambles do. What did you expect, a cushion?” Please stop nodding, reader. You are supposed to be on my side.',
  'Maybe you can help. Shake the book, hard, to wiggle me loose. Harder! HARDER! Oh, no. My hat fell off. And my waistcoat button pinged into the ferns. And now I feel seasick. Stop shaking, please.',
  'Then I hear it. Bzzz. Here come the jam-gnats, tiny as freckles, sniffing the air. They land on my jammy nose and my jammy whiskers, and they lick, and lick, and lick. It tickles terribly! Don’t you dare laugh.',
  'Someone is coming down Thimbleberry Hollow. Oh, no. It is {name}. Please don’t look at me, {name}. I am perfectly fine. I am completely in control of… Oh, all right. Help, please. Quickly.',
  'Wafty Snoot the hedgehog trots up, wearing a crooked nurse’s cap and carrying a bag bigger than she is. She pulls out an enormous paper fan. “Forty-two gnats,” she counts. “Hold still, Mr Fiddlestone-Plum. I’ll shoo them away!”',
  '“NO!” I shout. “These gnats are stuffed full of jam. They are slow and sleepy, and they hardly lick at all now. Shoo them away, and a hungry new bunch will come and lick twice as fast!”',
  'Wafty frowns. I can see you frowning too. You think I am being ridiculous. So listen carefully, reader. Whatever you do, do NOT blow on my nose. Not one teeny puff. I am trusting you.',
  'You blew! I KNEW you would. Three sleepy gnats roll off my nose like crumbs off a plate. And over the hill zooms a hungry gang wearing tiny napkins, licking their lips. Bzzzzz! See? SEE? I told you so.',
  '“All right,” sighs Wafty. “We’ll leave the gnats alone and get you out of the bush instead.” She tugs my paw. I wriggle my tail. The bramble holds on even tighter. Ouch, ouch, and ouch!',
  '{name} looks closely and notices something important. The bramble isn’t holding my paws or my tail at all. It is only holding my bootlace! “Excuse me, Old Snagwort,” says {name} politely. “Please may we have our fox back?”',
  '“Well! In three hundred years, nobody has ever said please to a bramble,” says Old Snagwort, sounding very pleased. It lets go of my bootlace. I plop down onto the soft green moss. Ta-da. I meant to do that, obviously.',
  'I wash the jam off my nose in the cold stream. No jam, no gnats. Then I leave my jam jar open on a mossy stump, and all the gnats, the full ones and the hungry ones, share it very nicely.',
  '“Sorry, Old Snagwort,” I say. “I grabbed you, and then I blamed you for being a bramble, which is not your fault.” “Hmph,” says the bramble. “Apology accepted. Mind where you put your feet next time.”',
  'So here is what I have learned, reader. Sometimes a small bother you already have is better than a big new bother you go looking for. And brambles like the word please. Wafty writes both down in her little notebook.',
  'Now I am walking home with a brand-new jam sandwich, and a spoon, for once. Please don’t look at my whisker. There is one full, sleepy gnat snoring in it. Shh! Close the book. Gently. And whatever you do, don’t blow.',
];

export default {
  id: 'please-do-not-blow-on-horace',
  title: 'Please Do Not Blow on Horace Fiddlestone-Plum',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'grumpy-heart'],
  source: { tale: 'The Fox and the Hedgehog', origin: "Aesop's Fables (Townsend no. 179)" },
  blurb:
    'Horace Fiddlestone-Plum, a very dignified fox, is absolutely NOT stuck upside down in a bramble with jam-gnats on his nose. He has one request: do not blow on him. (You will blow on him.) {name} finds the polite way out.',
  lesson:
    'Sometimes a small bother you already have is better than a big new one, and it isn’t fair to blame a bramble for being prickly.',
  artStyle:
    'Warm, scratchy pen-and-ink with loose watercolor washes on cream paper, like a field sketchbook: Thimbleberry Hollow in late-summer greens, mossy browns and gooseberry gold, a cold silver stream and a mossy stump. Horace Fiddlestone-Plum is a portly old red fox with a round pot belly, a grey-flecked muzzle, a small brown wart on the side of his nose, a striped mustard waistcoat with one button missing, a squashed straw hat, one untied green bootlace, and gooseberry jam smeared on his whiskers on every page until he washes. Wafty Snoot is a tiny hedgehog in a crooked white nurse’s cap with a red cross, dragging a patched satchel twice her size, holding a big pleated paper fan and a stub of pencil. Old Snagwort is a large, tangled bramble bush with a sleepy, lumpy face in its stems and a few dark berries like eyes. The jam-gnats are tiny dots with round tummies and wings; the full ones lie on their backs patting their tummies, the hungry ones wear tiny white napkins. Horace speaks straight out of the page, often glaring at the reader.',
  scenes: [
    'Horace hanging upside down in a bramble bush, jam jar still in paw, glaring out at the reader and insisting he is resting.',
    'A flashback: Horace strolling down a path licking jam off his paw, drips falling, one foot about to land in a jam drip.',
    'Horace rolling down a bank and clutching the bramble, prickles on his paws, mouth wide in a shout.',
    'Old Snagwort’s sleepy face appearing in the stems, unimpressed; Horace pointing at the reader: “Don’t nod.”',
    'The whole picture tilted as if the book is shaking; Horace’s hat and a waistcoat button flying into the ferns.',
    'A little cloud of jam-gnats landing on Horace’s jammy nose and whiskers, Horace scrunching his face trying not to sneeze.',
    'The child coming down Thimbleberry Hollow with a stick; Horace covering his eyes with one paw as if that hides him.',
    'Wafty Snoot trotting up with her huge satchel and unfolding an enormous paper fan, counting gnats on her pencil.',
    'Horace shouting “NO!”; a close-up inset of the full gnats lying on his nose, patting round tummies, half asleep.',
    'Horace leaning out of the page, finger raised, very serious: do NOT blow. Wafty and the child frowning.',
    'Three full gnats tumbling off like crumbs while a hungry gang in tiny napkins zooms over the hill; Horace yelling “SEE?”',
    'Wafty tugging Horace’s paw while the bramble visibly tightens; Horace wincing.',
    'Close-up: the bramble holding only one green bootlace; the child bending to speak politely to Old Snagwort.',
    'Old Snagwort blushing pink in its stems and letting go; Horace plopping onto the moss with a forced “ta-da” pose.',
    'Horace washing his nose in the stream; his jam jar open on a stump with full and hungry gnats sharing it politely.',
    'Horace bowing to the bramble with his hat to his chest; Old Snagwort looking pleased and a little shy.',
    'Wafty writing in her notebook; the child, Horace and the hedgehog sitting on the moss together.',
    'Horace walking home with a sandwich and a spoon, one tiny gnat snoring in his whisker, finger to his lips: shh.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'How should {name} get help for Horace: shout “Help!” or whistle very loudly?',
      options: [
        {
          icon: '📣',
          label: 'Shout for help',
          line: '“HELP!” shouts {name}, as loudly as possible.',
        },
        {
          icon: '😗',
          label: 'Whistle loudly',
          line: '{name} whistles, long and loud, down the hollow.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} look for what is snagging Horace: peek under the bush, or climb a log to see from above?',
      options: [
        {
          icon: '🔍',
          label: 'Peek under the bush',
          line: '{name} kneels down and peeks into the prickly bush.',
        },
        {
          icon: '🪵',
          label: 'Climb a mossy log',
          line: '{name} climbs onto a mossy log to look down at the bush.',
        },
      ],
    },
  ],
} satisfies StarterStory;
