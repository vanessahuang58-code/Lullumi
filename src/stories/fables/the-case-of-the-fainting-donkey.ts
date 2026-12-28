import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Case file! Hi, {name}!',
  'The salt shrinks! Hmm.',
  'Clue: wet donkey!',
  'Fish? No!',
  '“I feel faint!” FLOP!',
  'Salty! Clue!',
  'Case closed!',
  'Sponges! Light!',
  'FLOP! Heavy! Oops.',
  '“Carry them!” “Yes!”',
  '“Ride her!” “Yes!”',
  '“Carry HER!” “Yes?”',
  'Wobble… SPLOOSH!',
  '“What do YOU think?”',
  '“No, thank you!”',
  'Sponges! All sold!',
  'Case closed, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Inspector Crabbe is a little crab who solves mysteries. {name} is his helper. Today they have a new mystery: The Shrinking Salt!',
  'Hettie sells salt at the market. Her donkey carries two big sacks of it. But when they get there, the sacks are half empty! Where does the salt go?',
  'Here is the first clue. Duchess the donkey is wet, all the way up to her ears! How did she get so wet?',
  'Crabbe looks in the pond. “The fish ate the salt!” he says. That’s wrong. Fish don’t eat sacks of salt!',
  'So they hide by the brook and watch. Duchess steps into the water. “Oh! I feel faint!” she says. FLOP! She falls down. Splash! But she looks happy!',
  '{name} tastes the water. It’s salty! That’s the next clue. When salt gets wet, it melts into the water. So the salt went into the brook!',
  'Now they know! Salt is very heavy. Duchess isn’t sick. She flops in the water on purpose, so the salt melts and her sacks get light!',
  '“I want something light to carry,” says Duchess. “Yes!” says Hettie. So the next week, Duchess carries sponges. Sponges are very light.',
  'But Duchess still likes to flop. FLOP! Uh-oh! Sponges don’t melt. They soak up water! Now her sacks are SO heavy that she can’t get up!',
  'They help her out. Then a goose says, “Poor donkey! Hettie, you should carry the sponges!” “Yes!” says Hettie. So she does.',
  'Next, a beaver says, “That’s silly! You have a donkey. You should ride her!” “Yes!” says Hettie. So she does.',
  'Then two hedgehogs say, “Poor donkey! You should carry her!” “Yes…?” says Hettie. So she picks up the donkey!',
  'Hettie walks over a wobbly bridge with Duchess in her arms. Wobble, wobble… SPLOOSH! They all fall in the brook!',
  '“You keep doing what everyone else says,” says {name}. “And now nobody is happy. What do YOU think, Hettie?”',
  'Hettie thinks. “Duchess and I can each carry some,” she says. That’s fair! Then a frog says, “You should…” “No, thank you!” says Hettie.',
  'At the market, everyone wants to buy the sponges. Soon they are all gone! “I won’t flop anymore,” says Duchess.',
  'The mystery is solved! You can’t make everybody happy, so think for yourself. Good job, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'CASE FILE: The Shrinking Salt. Detectives: Inspector Pinchley Crabbe, a small crab with a big monocle, and {name}, Assistant Detective.',
  'Our client, Hettie Brinewhistle, says yes to everybody. Every Saturday her donkey carries two full sacks of salt to market. They arrive half empty! Where does the salt go?',
  'Clue one: Duchess the donkey is wet up to her ears. Real fact: donkeys do not like getting wet. Hmm!',
  'Crabbe scuttles sideways to the duck pond. “The fish ate the salt!” Wrong guess! Fish don’t eat sacks of salt.',
  'We hide by Wobbly Brook. Duchess steps onto the stones. “Oh! I feel faint!” FLOP! She sits in the water, humming.',
  'Clue two: {name} tastes the brook water. Salty! Real fact: salt melts into water. You can’t see it, but you can taste it.',
  'Case closed! Salt is heavy. Duchess isn’t sick at all. She flops on purpose, so the salt melts and her load gets lighter. “Clever, darling, isn’t it?” says Duchess.',
  '“Give me something light,” says Duchess. Hettie says, “Yes!” Next Saturday: sponges. Real fact: sponges are full of tiny holes.',
  'At the brook, Duchess flops again. FLOP! But sponges don’t melt. Their holes soak up water! Now they are as heavy as a piano! “Oh, bother.”',
  'Duchess gets out, dripping. Mrs. Honkerton the goose honks, “Poor donkey! Carry those yourself, Hettie!” “Yes, of course!” says Hettie.',
  'Mr. Plankworth the beaver laughs. “Silly! Why walk when you have a donkey? Ride her!” “Yes, of course!” Hettie climbs on.',
  'Two hedgehogs gasp. “Poor donkey, carrying a capybara AND sponges! Carry HER!” “Yes… of course?” says Hettie, and picks Duchess up.',
  'Clue three: everybody wants something different. On Wobbly Bridge, Hettie wobbles. Duchess wobbles. The seagulls flap. SPLOOSH! Everyone is in the brook.',
  'Sitting in the brook, {name} solves the last clue. “You keep doing what everyone else says, and now nobody is happy. What do YOU think, Hettie?”',
  'Hettie thinks. “We each carry a little and walk together.” Duchess nods. “No more flopping.” A frog starts, “You should…” “No, thank you!”',
  'At the Moon Market, Hettie squeezes the sponges and sells them as Brook-Fresh Sponges. All gone by lunch! Duchess carries her share proudly.',
  'Case closed! Crabbe’s notes: Tricks can leave you soggy. You can’t please everybody, so decide for yourself. Good work, {name}! Crabbe scuttles off sideways.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'CASE FILE: The Shrinking Salt. Detectives: Inspector Pinchley Crabbe, a small red crab with a monocle as big as a saucer, and {name}, Assistant Detective, with notebook and pencil.',
  'Our client is Hettie Brinewhistle, a capybara salt farmer with three seagulls living on her hat. She says yes to everybody. Every Saturday, her donkey carries two fat sacks of salt to market. They arrive half empty!',
  'Clue one: Duchess Frizzlewit, the donkey, wears pearls and faints whenever there is work. When she gets to market, she is wet up to her ears. Real fact: donkeys do not like getting wet. Hmm!',
  'Crabbe walks sideways, as all crabs do, so he arrives at the wrong place first: the duck pond. “The fish ate the salt!” he cries. The fish look offended. Wrong pond. Wrong guess.',
  'So we hide in a bush by Wobbly Brook. Duchess steps onto the stepping stones, sniffs, and says, “Oh! I feel faint!” FLOP! She sits down in the water, humming happily.',
  'Clue two: {name} dips a finger in the brook and tastes it. Salty! Real fact: salt melts into water. You can’t see it anymore, but you can still taste it.',
  'Case closed! Duchess flops on purpose, so the salt melts away and her load gets lighter. “Salt is simply too heavy, darling,” says Duchess, fluttering her eyelashes.',
  '“Give me something light to carry,” says Duchess. Hettie, of course, says, “Yes!” So next Saturday, Duchess carries sponges. Real fact: a sponge is full of tiny holes. It’s as light as a cloud.',
  'At the brook, Duchess flops again, just for fun. FLOP! But all those tiny holes soak up the water. Now the sponges are as heavy as a piano, and Duchess can’t get up. “Oh, bother.”',
  'At last Duchess wobbles out, dripping. Along comes Mrs. Honkerton the goose. “Poor donkey! Carry those sponges yourself, Hettie!” “Yes, of course!” says Hettie, and staggers along, squelching.',
  'Along comes Mr. Plankworth the beaver. “Silly! Why walk when you have a donkey? Ride her!” “Yes, of course!” says Hettie, and climbs on, sponges and seagulls and all.',
  'Along come two hedgehogs. “Shocking! That poor donkey, carrying a capybara AND sponges! You should carry HER!” “Yes… of course?” says Hettie, and picks Duchess up.',
  'Clue three: everybody wants something different. On Wobbly Bridge, Hettie wobbles. Duchess wobbles. The seagulls flap. Crabbe gets stepped on, sideways. SPLOOSH! Everyone is in the brook.',
  'Sitting in the brook, {name} solves the last clue. “Everybody told you something different, Hettie, and now nobody is happy. Not even the goose. What do YOU think? And what does Duchess think?”',
  'Hettie thinks hard. “I think we each carry a little and walk side by side.” Duchess nods. “No more flopping. Flopping made me soggy.” A frog begins, “You should…” “No, thank you!” says Hettie.',
  'At the Moon Market, Hettie squeezes out the sponges and sells them as Brook-Fresh Sponges. All gone by lunch! Duchess carries her share home proudly, and only faints once, at the price of carrots.',
  'Case closed! Crabbe’s notes: 1. Salt melts. 2. Sponges soak. 3. Sneaky tricks can leave you soggy. 4. You can’t please everybody, so decide for yourself. Good work, {name}! Crabbe scuttles off. Sideways.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'CASE FILE: The Shrinking Salt. Detectives on the case: Inspector Pinchley Crabbe, a small red crab with a monocle as big as a saucer, and {name}, Assistant Detective, with a notebook, a pencil and very sharp eyes.',
  'Our client is Hettie Brinewhistle, a capybara salt farmer with three seagulls living on her straw hat. Hettie says yes to absolutely everybody. Every Saturday, her donkey carries two fat sacks of salt to the Moon Market. They arrive half empty!',
  'Clue one: Duchess Frizzlewit, the donkey, wears pearls and faints whenever there is work to do. When she reaches the market, she is wet right up to her ears. Real fact: donkeys do not like getting wet. Very suspicious!',
  'Crabbe walks sideways, as all crabs do, so he always arrives at the wrong place first. Today it’s the duck pond. “Aha! The fish ate the salt!” he cries. The fish look deeply offended. Wrong pond. Wrong guess.',
  'So we hide in a prickly bush beside Wobbly Brook. Duchess steps onto the stepping stones, sniffs the air, and says, “Oh! I feel faint!” FLOP! She sits down in the water and hums a happy little tune.',
  'Clue two: {name} dips one finger in the brook, just downstream, and tastes it. Salty! Real fact: salt dissolves, which means it melts right into water. You can’t see it anymore, but you can still taste it.',
  'Case closed! Duchess flops on purpose, so the salt melts away and her load gets lighter and lighter. “Salt is simply too heavy, darling,” says Duchess, fluttering her very long eyelashes. She does not look sorry.',
  '“Give me something light to carry,” says Duchess. Hettie, of course, says, “Yes!” So the next Saturday, Duchess carries sponges. Real fact: a sponge is full of tiny holes, so it’s as light as a cloud. Duchess smirks.',
  'At the brook, Duchess flops again, just for fun. FLOP! But all those tiny holes soak up the water, gulp, gulp, gulp. Now the sponges are as heavy as a piano, and Duchess can’t get up. “Oh, bother.”',
  'At last Duchess wobbles out, dripping everywhere. Along waddles Mrs. Honkerton the goose. “Poor donkey! Carry those sponges yourself, Hettie!” “Yes, of course!” says Hettie, and staggers along, squelching at every step.',
  'Along comes Mr. Plankworth the beaver, with a tape measure. “Silly! Why walk when you have a perfectly good donkey? Ride her!” “Yes, of course!” says Hettie, and climbs on, sponges and seagulls and all.',
  'Along come two hedgehogs with opera glasses. “Shocking! That poor donkey, carrying a capybara AND sponges! You should carry HER!” “Yes… of course?” says Hettie, and heaves Duchess up into her arms.',
  'Clue three: everybody wants something different. On Wobbly Bridge, Hettie wobbles. Duchess wobbles. The seagulls flap and squawk. Crabbe gets stepped on, sideways. SPLOOSH! Everyone is sitting in the brook.',
  'Sitting in the cold brook, {name} solves the last clue. “Everybody told you something different, Hettie, and now nobody is happy. Not even the goose. So what do YOU think? And what does Duchess think?”',
  'Hettie thinks very hard. “I think we each carry a little bit and walk side by side.” Duchess nods. “And no more flopping. Flopping made me soggy.” A frog begins, “You know what you should…” “No, thank you!” says Hettie.',
  'At the Moon Market, Hettie squeezes out the sponges and sells them as Brook-Fresh Sponges. They are all gone by lunch! Duchess carries her share home proudly, and only faints once, at the price of carrots.',
  'Case closed! Crabbe’s notes: 1. Salt dissolves. 2. Sponges soak. 3. Sneaky tricks can leave you soggy. 4. You can’t please everybody, so listen kindly, then decide for yourself. Excellent work, {name}! Crabbe scuttles off. Sideways.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'CASE FILE: The Shrinking Salt. Detectives on the case: Inspector Pinchley Crabbe, a small red crab with a monocle as big as a saucer, and {name}, Assistant Detective, with a notebook, a well-chewed pencil and the sharpest eyes on the whole Silver Coast.',
  'Our client is Hettie Brinewhistle, a capybara salt farmer with three seagulls living on her enormous straw hat. Hettie says yes to absolutely everybody, about absolutely everything. Every Saturday, her donkey carries two fat sacks of salt to the Moon Market. They arrive half empty!',
  'Clue one: Duchess Frizzlewit, the donkey, wears a string of pearls and faints dramatically whenever there is work to do. When she reaches the market, she is wet right up to her ears. Real fact: donkeys do not like getting wet. Extremely suspicious!',
  'Crabbe walks sideways, as all crabs do, so he always arrives at the wrong place first. Today, it’s the duck pond. “Aha! The fish ate the salt!” he cries, waving a claw. The fish blow bubbles and look deeply offended. Wrong pond. Wrong guess.',
  'So we hide in a prickly bush beside Wobbly Brook and wait. Duchess steps onto the stepping stones, sniffs the air, puts a hoof to her forehead and says, “Oh! I feel faint!” FLOP! She sits down in the water and hums a happy little tune.',
  'Clue two: {name} dips one finger into the brook, just downstream, and tastes it. Salty! Real fact: salt dissolves, which means it melts right into water and spreads out. You can’t see it anymore, but you can still taste it. Crabbe writes that down twice.',
  'Case closed! Duchess flops on purpose, so the salt melts away and her load gets lighter and lighter. “Salt is simply far too heavy, darling,” says Duchess, fluttering her very long eyelashes and adjusting her damp pearls. She does not look sorry at all.',
  '“Give me something light to carry,” says Duchess. Hettie, of course, says, “Yes!” So the next Saturday, Duchess carries sponges. Real fact: a sponge is full of tiny holes, which makes it as light as a cloud. Duchess smirks. She has a plan.',
  'At the brook, Duchess flops again, just for fun. FLOP! But all those tiny holes soak up the water, gulp, gulp, gulp. Now the sponges are as heavy as a grand piano, and Duchess can’t get up at all. “Oh,” she says. “Oh, bother.”',
  'At last Duchess wobbles out, dripping like a rain cloud. Along waddles Mrs. Honkerton the goose, under a frilly parasol. “Poor donkey! Carry those sponges yourself, Hettie!” “Yes, of course!” says Hettie, and staggers along, squelching at every single step.',
  'Along comes Mr. Plankworth the beaver, measuring things with his tape measure. “Silly! Why walk when you have a perfectly good donkey? Ride her!” “Yes, of course!” says Hettie, and climbs on top, sponges and seagulls and all. Duchess groans.',
  'Along come two hedgehog sisters with opera glasses. “Shocking! That poor donkey, carrying a capybara AND sponges! You should carry HER!” “Yes… of course?” says Hettie, and heaves Duchess, pearls and all, up into her arms.',
  'Clue three: everybody wants something different. On Wobbly Bridge, which is named that for a reason, Hettie wobbles. Duchess wobbles. The seagulls flap and squawk. Crabbe gets stepped on, sideways. SPLOOSH! Everyone is sitting in the brook, soaked to the whiskers.',
  'Sitting in the chilly brook, {name} solves the last clue. “Hettie, everybody told you something different, and you said yes to all of them. Now nobody is happy. Not even the goose. So what do YOU think? And what does Duchess think?”',
  'Hettie thinks very hard, which takes a while. “I think we each carry a little bit and walk side by side.” Duchess nods. “And no more flopping. Flopping made me soggy.” A frog on a lily pad begins, “You know what you should…” “No, thank you!” says Hettie.',
  'At the Moon Market, Hettie squeezes out the sponges and sells them as Brook-Fresh Sponges, Slightly Pre-Soaked. They are all gone by lunch! Duchess carries her share home proudly, and only faints once, at the price of carrots.',
  'Case closed! Crabbe’s final notes: 1. Salt dissolves. 2. Sponges soak. 3. A sneaky trick can work once, then leave you soggy. 4. You can’t please everybody, so listen kindly, then decide for yourself. Excellent detective work, {name}! Crabbe scuttles off. Sideways, naturally.',
];

export default {
  id: 'the-case-of-the-fainting-donkey',
  title: 'The Case of the Fainting Donkey',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'case-file',
  touches: ['animal-detectives', 'ask-why'],
  source: {
    tale: 'The Miller, His Son, and Their Ass + The Salt Merchant and His Ass',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Every Saturday, Hettie’s salt goes in a sack and comes out half missing. Detective {name} and a crab who can only walk sideways crack the case of a pearl-wearing donkey who faints into brooks. Then come the sponges, a goose, a beaver, two very shocked hedgehogs and one enormous SPLOOSH.',
  lesson:
    'You can’t please everybody, so listen kindly and then decide for yourself, and a sneaky trick can leave you soggy.',
  artStyle:
    'Bold risograph-style prints in three inks (sea teal, coral red and mustard yellow) with grainy textures, slightly off-register overlaps and lots of white paper, laid out like a detective’s case file: stamped CASE FILE and CLUE labels, paper-clipped notes, arrows and the child’s notebook doodles in the margins. The Silver Coast is a sunny seaside countryside with white salt pans, a winding road, Wobbly Brook with five stepping stones, a rickety plank bridge, and the Moon Market under striped awnings with a pale daytime moon above. Inspector Pinchley Crabbe is a small coral-red crab with a round brass monocle as big as his face and a tiny notebook held in one claw; he always moves sideways, with dotted motion lines. Hettie Brinewhistle is a stout, cheerful, tan capybara salt farmer in blue dungarees and an enormous straw hat with three white seagulls nesting on the brim. Duchess Frizzlewit is a grey donkey with very long curled eyelashes, a pink pearl necklace and a dramatic hoof-to-forehead fainting pose. Mrs. Honkerton is a white goose with a frilly lilac parasol; Mr. Plankworth is a beaver with a yellow tape measure; the two hedgehog sisters wear matching bonnets and hold opera glasses. The sponges are round, yellow and full of holes, and grow fat and drippy when wet. The child is the Assistant Detective with a notebook and pencil. Funny, bright and clue-filled.',
  scenes: [
    'A case file cover stamped THE SHRINKING SALT, with paper-clipped portraits of Inspector Crabbe in his huge monocle and the child with notebook and pencil.',
    'Hettie the capybara, seagulls on her straw hat, nodding yes to everyone around her, holding up a sad, half-empty salt sack; a map of the road to the Moon Market.',
    'Duchess the donkey arriving at market soaked to the ears, pearls dripping, fluttering her eyelashes; a CLUE ONE label with an arrow to her wet ears.',
    'Crabbe scuttling sideways the wrong way to the duck pond, pointing a claw at three offended fish blowing bubbles; a big WRONG GUESS stamp.',
    'The child and Crabbe peeking out of a prickly bush as Duchess, hoof to forehead, flops into Wobbly Brook with a giant splash and sits there humming.',
    'The child tasting a fingertip of brook water downstream, face puckered: SALTY! A little diagram of salt melting into water.',
    'Duchess, dripping, admitting it with a shrug and fluttering eyelashes; a CASE CLOSED stamp; Crabbe triumphant on a rock.',
    'The next Saturday: Duchess loaded with two puffy sacks of light yellow sponges, smirking; a diagram of a sponge full of tiny holes.',
    'Duchess flopped in the brook again, now stuck under sponges swollen huge and heavy, water pouring out of them, her ears drooping: “Oh, bother.”',
    'Hettie staggering along under giant dripping sponges, squelch lines everywhere, while Mrs. Honkerton the goose points with her frilly parasol.',
    'Hettie riding Duchess, sponges and seagulls piled on top; Mr. Plankworth the beaver measuring the donkey with his tape measure; Duchess groaning.',
    'Two hedgehog sisters in bonnets peering through opera glasses, horrified; Hettie lifting Duchess, pearls and all, into her arms with a wobbly grin.',
    'On the rickety Wobbly Bridge: Hettie, Duchess, flapping seagulls and a sideways-squashed Crabbe all tipping over into the brook in one enormous SPLOOSH.',
    'Everyone sitting in the brook, soggy; the child, still holding the notebook up out of the water, asking Hettie and Duchess what they think.',
    'Hettie and Duchess walking side by side, each carrying one sack; Hettie saying a cheerful “No, thank you!” to a frog on a lily pad; seagulls cheering.',
    'The Moon Market: a stall sign reading BROOK-FRESH SPONGES, a happy queue, Hettie squeezing sponges into a bucket; Duchess fainting at a carrot price tag.',
    'The final case file page: Crabbe’s four numbered notes, a CASE CLOSED stamp, and Crabbe scuttling sideways off the edge of the page, waving.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'Duchess is sitting in the brook! What should {name} do: shout “Caught you!” or keep watching quietly?',
      options: [
        {
          icon: '📣',
          label: 'Shout “Caught you!”',
          line: '“Caught you!” calls {name}, but Duchess just keeps sitting there, humming.',
        },
        {
          icon: '🤫',
          label: 'Watch quietly',
          line: '{name} and Crabbe stay hidden in the bush and keep watching.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'Duchess is stuck in the brook under the heavy sponges! How should {name} help: squeeze the sponges or offer a carrot?',
      options: [
        {
          icon: '🧽',
          label: 'Squeeze the sponges',
          line: '{name} squeezes the sponges, squish, squish, until Duchess can wobble up.',
        },
        {
          icon: '🥕',
          label: 'Offer a carrot',
          line: '{name} holds out a carrot, and Duchess heaves herself up to reach it.',
        },
      ],
    },
  ],
} satisfies StarterStory;
