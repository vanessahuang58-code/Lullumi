import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'DING-DING! Go, crew!',
  'Hello, Chief {name}!',
  'Emergency! Emergency!',
  'A grinning stone gnome.',
  'Gold! Wink, wink.',
  'Clunk-clunk-wobble.',
  'STOP! Hats off!',
  '{name} sees dust.',
  'Then why sell it?',
  'It’s too slow.',
  'Ask a question first!',
  'Fix the roof!',
  'Smooth whirr!',
  'A doorstop!',
  'No job too small!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'DING-DING! There’s a team at the market. They help everyone! They say, “No job too small! Tinker Lane helps all!”',
  'Here they are! A loud mole is the Captain. Then a tortoise, and a hummingbird. And {name}, the Chief Noticer!',
  '“Help! Come quick!” says the hummingbird. “Brisa is going to spend all her money!” Brisa is a little hedgehog.',
  'Florin is a weasel. He sells things. Today he has a little stone man with a big smile.',
  '“This is a lucky gnome!” he tells Brisa. “He’ll bring you gold every Tuesday!” Wink, wink.',
  'Brisa was saving for a new wheel. The old one on her wagon goes clunk-clunk. But gold would be nice! She opens her jar.',
  '“STOP!” yells the Captain. He’s so loud that all the hats blow off! But Brisa still wants the gnome.',
  '{name} looks at the gnome. It has so much dust on it! So nobody has wanted it for a long time.',
  '“If it brings you gold,” asks {name}, “why do you want to sell it?” Now Florin stops winking.',
  '“It doesn’t bring gold,” he says. “My roof has a hole in it. I need money to fix it.”',
  'Brisa shuts her jar. “If it sounds too good to be true,” says the Captain, “ask a question first!”',
  '“No job too small!” they all say. So they fix Florin’s roof.',
  'Now Brisa buys a new wheel for her wagon. It’s so smooth! Then she sells berries next to Florin.',
  'Florin makes a new sign for the gnome. NOT LUCKY. BUT IT CAN HOLD A DOOR OPEN! Now that’s true.',
  'Someone buys the gnome! And Brisa sells all her berries. “No job too small!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'DING-DING! The bell rings over Tinker Lane Market. Out tumbles the crew. “No job too small, Tinker Lane helps all!”',
  'Roll call! Loud Captain Boomsworth the mole. Inchley the measuring tortoise. Whirra the fast-talking hummingbird. And {name}, Chief Noticer!',
  'Whirra zips in. “Emergency! Brisa-is-spending-all-her-savings!” Brisa is a little hedgehog. “To the cart!” booms the Captain.',
  'At a striped stall stands Florin Glibwhistle, a weasel in a shiny waistcoat. He holds up a grinning stone gnome.',
  '“The Lucky Pocketgnome!” cries Florin. “Gold every Tuesday!” Wink. “Sweeter berries!” Wink, wink. Bigger promises, faster winks.',
  'Brisa holds out her jar of coins. She saved them for a new wagon wheel. Clunk-clunk-wobble goes her old one.',
  '“STOP!” bellows the Captain. Every hat blows off. Inchley slowly measures the gnome. Brisa unscrews her jar.',
  'Then {name} notices dust on the gnome’s hat. Lots of dust. Nobody has wanted this gnome for ages.',
  '{name} asks, “If it brings gold every Tuesday, why are you selling it?” Florin stops, halfway through a wink.',
  '“Because it’s slow,” Florin sighs. “Eleven Tuesdays, not one penny. My roof leaks. I need money today.”',
  'Brisa closes her jar. The Captain whispers, for once: “If it sounds too good to be true, ask a question first.”',
  '“No job too small!” The crew fixes Florin’s leaky roof. The Captain holds the ladder, very quietly.',
  'Brisa buys a real wheel. Smooth whirr! She sells berries under Florin’s dry awning, for free.',
  'Florin’s new sign says: NOT LUCKY. VERY GOOD DOORSTOP. A baker buys it. The smell of buns brings a crowd to Brisa’s berries.',
  'Every berry is sold! “Maybe it was a bit lucky,” says {name}. Florin smiles, no wink. “No job too small!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'DING-DING! The alarm bell rings over Tinker Lane Market, with its moon-pears and star-shaped pretzels. Out tumbles the Tinker Lane Crew. “No job too small, Tinker Lane helps all!”',
  'Roll call! Captain Boomsworth, a mole with a megaphone, always too loud. Inchley, a tortoise who measures everything first. Whirra, a hummingbird who talks super fast. And {name}: Chief Noticer!',
  'Whirra zips in. “Emergency-Brisa-is-spending-all-her-savings!” Nobody understands, so Whirra says it again, slower. Brisa is a little hedgehog who saved for a whole year. “Crew,” booms the Captain, “to the cart!”',
  'The crew pedals the wobbly rescue cart to a stall with a striped awning. There stands Florin Glibwhistle, a weasel in a shiny waistcoat, holding a grinning stone gnome.',
  '“The Lucky Pocketgnome!” cries Florin. “Brings a sack of gold every Tuesday!” Wink. “Makes berries sweeter!” Wink, wink. The bigger the promise, the faster he winks.',
  'Brisa Spinkle holds out her jam jar of coins. She saved them for a new wheel for her berry wagon, which goes clunk-clunk-wobble. “Gold every Tuesday!” she whispers.',
  '“STOP!” bellows Captain Boomsworth. Every hat on Tinker Lane blows off. Inchley measures the gnome, slowly. “Seven inches.” Brisa doesn’t notice. She unscrews her jar.',
  'Then {name} notices something. The gnome has dust on its hat. Lots of dust. And the price tag is crossed out again and again. Nobody has wanted it for ages.',
  'So {name} asks one small question: “If the gnome brings gold every Tuesday, why are you selling it?” The lane goes quiet. Florin stops, halfway through a wink.',
  'Florin’s whiskers droop. “Because it’s slow,” he says. “I’ve waited eleven Tuesdays and not one penny. My roof leaks, and I need money today.”',
  'Brisa screws the lid back on her jar. Captain Boomsworth whispers, for once: “When something sounds too good to be true, ask a question first.”',
  'Florin looks so soggy and sorry. “No job too small!” says the Captain. Inchley measures the roof. Whirra fetches nails. The Captain holds the ladder, very quietly.',
  'Brisa buys a real wheel from Mrs Spokesby the wheelwright. Clunk-clunk-wobble becomes a smooth whirr. And she sells berries under Florin’s dry awning, for free.',
  'Florin paints an honest sign: STONE GNOME. NOT LUCKY. VERY GOOD DOORSTOP. A baker buys it for the bakery door. The smell of buns brings a crowd to Brisa’s berries.',
  'By sunset, every berry is sold. “Maybe that gnome was a bit lucky after all,” says {name}. Florin smiles, no wink. “No job too small, Tinker Lane helps all!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'DING-DING! The alarm bell rings over Tinker Lane Market, where the stalls sell moon-pears and star-shaped pretzels. Out of a blue shed tumbles the Tinker Lane Crew. “No job too small, Tinker Lane helps all!”',
  'Roll call! Captain Boomsworth, a mole with a megaphone, always too loud. Inchley, a tortoise with a tape measure, who measures everything first. Whirra, a hummingbird lookout who talks super fast. And {name}: Chief Noticer!',
  'Whirra zips in. “Emergency-emergency-Brisa-is-about-to-spend-her-whole-jar-of-savings!” Nobody understands, so Whirra says it again, slower. Brisa is a little hedgehog who saved for a whole year. “Crew,” booms the Captain, “to the cart!”',
  'The crew pedals their wobbly rescue cart down the lane to a stall with a striped awning. There stands Florin Glibwhistle, a weasel in a shiny waistcoat, holding up a grinning stone gnome.',
  '“The Lucky Pocketgnome!” cries Florin. “Brings a sack of gold every Tuesday!” Wink. “Makes your berries sweeter!” Wink. “Stops holes in your socks!” Wink, wink. The bigger the promise, the faster he winks.',
  'In front of the stall stands Brisa Spinkle with her jam jar of coins, saved for a new wheel for her berry wagon, which goes clunk-clunk-wobble. “A sack of gold,” she whispers. “Every Tuesday!”',
  '“STOP!” bellows Captain Boomsworth. It is so loud that every hat on Tinker Lane blows off. Inchley measures the gnome. “Seven inches,” says Inchley, slowly. Brisa doesn’t notice. She unscrews her jar.',
  'Then {name} notices something. The gnome has dust on its hat. Lots of dust. And the price tag has been crossed out, and crossed out, and crossed out again. Nobody has wanted it for ages.',
  'So {name} asks one small question: “If the gnome brings gold every Tuesday, why are you selling it?” The whole lane goes quiet. Florin’s eye stops, halfway through a wink.',
  'Florin’s whiskers droop. “Because it’s slow,” he says. “Very slow. I’ve waited eleven Tuesdays and not one penny. My stall roof leaks, and I need money today.”',
  'Brisa screws the lid back on her jar. “So it isn’t lucky at all.” Captain Boomsworth whispers, for once: “When something sounds too good to be true, ask a question first.”',
  'But Florin looks so soggy and sorry. “Roof leaking?” says Inchley. “No job too small!” says the Captain. Inchley measures. Whirra fetches nails. The Captain holds the ladder, very quietly.',
  'With her coins, Brisa buys a real wheel from Mrs Spokesby the wheelwright. Clunk-clunk-wobble becomes a smooth whirr. And she sells her berries under Florin’s dry awning, for free.',
  'Florin paints an honest sign: STONE GNOME. NOT LUCKY. VERY GOOD DOORSTOP. A baker buys it to hold open the bakery door. The smell of warm buns drifts out, and a crowd follows it to Brisa’s berries.',
  'By sunset, every berry is sold. “Maybe that gnome was a little bit lucky after all,” says {name}. Florin doesn’t wink. Florin just smiles. “No job too small,” cheers the crew, “Tinker Lane helps all!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'DING-DING-DING! The alarm bell rings over Tinker Lane Market, where the stalls sell moon-pears and star-shaped pretzels. Out of a little blue shed tumbles the Tinker Lane Crew. “No job too small,” they cry, “Tinker Lane helps all!”',
  'Roll call! Captain Boomsworth, a mole with a megaphone, who is always far too loud. Inchley, a tortoise with a tape measure, who measures everything first. Whirra, a hummingbird lookout, who talks very, very fast. And {name}, the newest member: Chief Noticer!',
  'Whirra zips in, wings a blur. “Emergency-emergency-Brisa-Spinkle-is-about-to-spend-her-whole-jar-of-savings!” Nobody understands, so Whirra says it again, slower. Brisa is a little hedgehog who has saved for a whole year. “Crew,” booms the Captain, “to the cart!”',
  'The crew pedals their wobbly rescue cart down the lane, past the pretzels and the pears, to a stall with a striped awning. There stands Florin Glibwhistle, a weasel in a shiny waistcoat, holding up a grinning stone gnome.',
  '“The Lucky Pocketgnome!” cries Florin. “Brings a sack of gold every Tuesday!” Wink. “Makes your berries sweeter!” Wink. “Stops holes in your socks!” Wink, wink. The bigger his promises, the faster he winks. His eye is getting very tired.',
  'In front of the stall stands Brisa Spinkle with her jam jar of coins. She saved them for a new wheel for her berry wagon, which goes clunk-clunk-wobble. “A sack of gold,” she whispers. “I could buy a hundred wheels!”',
  '“STOP!” bellows Captain Boomsworth into the megaphone. It is so loud that every hat on Tinker Lane blows off. Inchley starts measuring the gnome. “Seven inches,” says Inchley, slowly. “Nearly eight.” Brisa doesn’t even notice. She unscrews her jar.',
  'Then {name} notices something. The gnome has dust on its hat. Lots of dust. And the price tag has been crossed out, and crossed out, and crossed out again. Nobody has wanted this gnome for a very long time.',
  'So {name} asks one small question: “If the gnome brings gold every Tuesday, why are you selling it?” The whole lane goes quiet. Inchley stops measuring. Florin’s winking eye stops winking, halfway through a wink.',
  'Florin’s whiskers droop. “Well,” he says, “because it’s slow. Very slow. I’ve waited eleven Tuesdays and it hasn’t brought a single penny. And my stall roof leaks, and I need money today.”',
  'Brisa screws the lid back on her jar. “So it isn’t lucky at all,” she says. Captain Boomsworth whispers, for once: “When something sounds too good to be true, ask a question first.”',
  'But Florin looks so soggy and sorry that the crew looks at each other. “Roof leaking?” says Inchley. “No job too small,” says the Captain. Inchley measures the roof. Whirra fetches nails. The Captain holds the ladder, very quietly.',
  'With her coins, Brisa buys a real wheel from Mrs Spokesby the wheelwright. Clunk-clunk-wobble becomes a smooth whirr. And she sells her berries under Florin’s nice, dry awning, because Florin says she can, for free.',
  'Florin paints an honest new sign: STONE GNOME. NOT LUCKY. VERY GOOD DOORSTOP. A baker buys it at once, to hold open the bakery door. The warm smell of buns drifts out, and a big crowd follows it straight to Brisa’s berries.',
  'By sunset, Brisa has sold every last berry. “Maybe that gnome was a little bit lucky after all,” says {name}. Florin does not wink. Florin just smiles. And the Tinker Lane Crew cheers: “No job too small, Tinker Lane helps all!”',
];

export default {
  id: 'why-sell-it-florin-glibwhistle',
  title: 'Why Sell It, Florin Glibwhistle? (Wink, Wink)',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes'],
  source: { tale: 'The Seller of Images', origin: "Aesop's Fables (Townsend no. 213)" },
  blurb:
    'Florin Glibwhistle swears his stone gnome brings gold every Tuesday (wink, wink), and a little hedgehog is about to spend her whole jar of savings. The loud mole shouts, the slow tortoise measures, and Chief Noticer {name} asks the one small question that saves the day.',
  lesson: 'If something sounds too good to be true, ask a question before you spend.',
  artStyle:
    'Punchy two-colour-plus risograph look with slightly misaligned layers and grainy dots, in tomato red, teal, sunflower yellow and soft pink on cream paper. Tinker Lane Market is a cobbled lane of striped awnings under a pale daytime moon, with crates of moon-pears and star-shaped pretzels and a little blue crew shed with a big brass alarm bell. Captain Boomsworth is a stout velvet-black mole with tiny pink hands, a red neckerchief and a dented red megaphone. Inchley is a calm olive-green tortoise with a yellow tape measure that winds out of a pouch on the side of the shell. Whirra is a tiny teal hummingbird whose wings are always a blur and whose speech bubbles are crammed with words. The crew rides a wobbly red pedal-cart with a bell. Florin Glibwhistle is a slim, shiny-eyed brown weasel in a gold-and-red striped waistcoat; one eye is always mid-wink and looks tireder as the story goes on, and his whiskers droop when he tells the truth. The Lucky Pocketgnome is a grey stone gnome with a big grin and a dusty pointed hat, with a price tag crossed out many times. Brisa Spinkle is a small hedgehog with a flowery headscarf, a jam jar of coins and a little berry wagon with one wonky wheel. Bright, busy and funny, nothing scary.',
  scenes: [
    'The blue crew shed on Tinker Lane, the brass bell clanging; the crew tumbling out under striped awnings and a pale daytime moon.',
    'Roll call line-up: the mole with a megaphone, the tortoise with a tape measure, the blur of a hummingbird, and the child as Chief Noticer.',
    'Whirra zipping in with an overstuffed speech bubble; everyone squinting; the crew jumping onto the red pedal-cart.',
    'The striped stall: Florin Glibwhistle in his shiny waistcoat holding up the grinning stone gnome.',
    'Florin mid-wink, promises written in bigger and bigger letters around him: GOLD! SWEETER BERRIES! NO SOCK HOLES!',
    'Brisa the hedgehog holding out her jam jar of coins beside her wonky berry wagon.',
    'The Captain bellowing STOP; hats flying off all down the lane; Inchley slowly measuring the gnome; Brisa unscrewing her jar.',
    'Close-up: dust thick on the gnome’s hat and a price tag crossed out again and again; the child noticing.',
    'The child asking the question; the whole lane frozen; Florin stuck halfway through a wink.',
    'Florin with drooping whiskers under his leaky striped roof, drips plinking into a teacup.',
    'Brisa screwing the lid back on her jar; the Captain whispering for once, megaphone lowered.',
    'The crew fixing the roof: Inchley measuring, Whirra carrying nails, the Captain quietly holding the ladder; Florin handing up a hammer.',
    'Brisa’s wagon with a shiny new wheel; Brisa selling berries under Florin’s dry striped awning.',
    'The gnome holding open the bakery door with its honest sign; a curly trail of bun smell leading a crowd to Brisa’s berries.',
    'Sunset over Tinker Lane: an empty berry basket, Florin smiling with both eyes open, and the whole crew cheering.',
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
      ask: 'What should Chief Noticer {name} carry: a magnifying glass, or a spyglass?',
      options: [
        {
          icon: '🔍',
          label: 'Magnifying glass',
          line: '{name} clips on a shiny magnifying glass, ready to notice.',
        },
        {
          icon: '🔭',
          label: 'Spyglass',
          line: '{name} tucks a little spyglass under one arm, ready to notice.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'How should {name} get everyone to listen: raise a hand, or ring the crew bell?',
      options: [
        {
          icon: '✋',
          label: 'Raise a hand',
          line: '{name} raises a hand, high and still.',
        },
        {
          icon: '🔔',
          label: 'Ring the crew bell',
          line: '{name} rings the crew bell. Ting!',
        },
      ],
    },
  ],
} satisfies StarterStory;
