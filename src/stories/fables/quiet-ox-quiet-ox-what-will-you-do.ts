import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hot, hot! One bucket.',
  '“Mm,” says Tolliver.',
  '“Thirsty wasps, what will you do?”',
  'Bzz! Onto the pile.',
  '“Thirsty partridges, what will you do?”',
  'Peck! Onto the pile.',
  '“Quiet ox?” asks {name}. “Mm.”',
  '“Show me!”',
  '“We made a chart!”',
  '“We found a worm!”',
  '“Mm.” All done!',
  '“Tolliver did it!” says {name}.',
  'Dig, dig, dig.',
  'Everybody digs!',
  'Splosh! Water!',
  'Paper boats!',
  '“Mm… thank you.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at the farm. It’s so hot! There are two suns in the sky. The farmer has just one bucket of water left.',
  'Tolliver is a big old ox. He digs and digs for the farmer. He doesn’t talk much. He just says, “Mm.”',
  'Some wasps fly in. “Thirsty wasps, what will you do?” “Give us the water, and we’ll take care of your grapes!”',
  'The farmer writes it down. She puts it on her Promise Pile. But the wasps just go and play!',
  'Two partridges walk in. They’re round brown birds. “Thirsty partridges, what will you do?” “We’ll dig for you!”',
  'The farmer puts that on her Promise Pile too. But the partridges just lie down in the dust!',
  '“Quiet ox, quiet ox, what will you do?” asks {name}. “Mm,” he says. “He never promises me anything,” says the farmer.',
  '“Now do what you said,” she tells them all. “Then I’ll see who gets the water.”',
  'Now one sun is down. “Busy wasps, what did you do?” “We made a plan!” They only made a plan. They didn’t help. And Nibbleby the vole is eating the grapes!',
  '“Busy partridges, what did you do?” “We found a worm!” They didn’t dig at all.',
  '“Quiet ox, quiet ox, what did you do?” “Mm.” But look at the grape vines! Somebody did all the digging. Somebody fixed the fence too!',
  '“Who did the work, and who just talked?” asks {name}. The farmer smiles. She gives the bucket to Tolliver!',
  'He takes three sips. Then he walks to a dry stream. There may be water under it! Dig, dig, dig.',
  'The others look at him. This time, they don’t promise anything. They just help! {name} digs too.',
  'Splosh! Cool water comes up out of the ground! Now there’s a pond, and everybody can drink.',
  'The farmer doesn’t need all those promises now. So she folds the paper into little boats. They float!',
  '“Quiet ox, quiet ox, what do you say?” “Mm,” he says. “Thank you.” Wow! He said something new!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Sizzlebrook Farm, two suns blaze in the sky. Grumpy Farmer Crumpsworth has one bucket of cool water left.',
  'Behind her, Old Tolliver the ox is digging round the vines. He is enormous, and he only ever says one thing. “Mm.”',
  'Three wasps buzz in. “Thirsty wasps, thirsty wasps, what will you do?” “Give us that water. We’ll guard your grapes!”',
  'The farmer sniffs. She spikes their promise on her Promise Pile, which is taller than her. Behind her, the wasps chase a butterfly.',
  'Two partridges waddle in. “Thirsty partridges, thirsty partridges, what will you do?” “We’ll dig round your vines!”',
  'Spike! Onto the Promise Pile. Behind her, the partridges flop down for a dust bath, wings out.',
  '{name} looks at the ox. “Quiet ox, quiet ox, what will you do?” “Mm,” says Tolliver. “Never promises a thing, that one,” says the farmer.',
  '“Right,” says Farmer Crumpsworth. “Show me by the second sunset. Then I’ll decide who gets the bucket.”',
  'The first sun sets. “Busy wasps, busy wasps, what did you do?” “We made… a plan! With a chart!” Nibbleby the vole nibbles the grapes.',
  '“Busy partridges, busy partridges, what did you do?” “We found… a worm! His name is Norville.” The vines are still dry.',
  '“Quiet ox, quiet ox, what did you do?” “Mm.” But {name} looks around. The vines are dug. Nibbleby has gone. The fence is mended.',
  '{name} sees Tolliver’s dry tongue. “Who did the work, and who only said so?” The farmer’s grumpy face cracks. Tolliver gets the bucket.',
  'Tolliver takes three sips. Then he walks to the dry stream bed and starts to dig. He says nothing. The others stare.',
  'This time, nobody promises. The wasps zip about, sniffing for damp. The partridges scratch. {name} grabs a spade.',
  'The wasps find a cool, damp spot. Everyone digs there. SPLOSH! A spring bubbles up into a brand-new pond!',
  'The farmer pulls the promises off her pile and folds them into paper boats. “Busy wasps, what did you do?” “We found the water!”',
  '“Quiet ox, quiet ox, what do you say?” “Mm.” A long pause. “…Thank you.” Everybody gasps. Even the farmer smiles.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Sizzlebrook Farm, two suns blaze in the sky at once. The grapes are wrinkly. The well is nearly empty. Grumpy Farmer Crumpsworth has just one bucket of cool water left.',
  'Behind her, Old Tolliver the ox is quietly digging round the vines. He is as big as a shed, and he only ever says one thing. “Mm.” {name} waves hello. “Mm,” he says.',
  'Three wasps in stripy waistcoats buzz in and hand out cards. “Thirsty wasps, thirsty wasps, what will you do?” “Give us that water, and we’ll guard your grapes from every grape-nibbler in the galaxy!”',
  'The farmer sniffs. She spikes their card on her Promise Pile, a tall spike of promises that nobody ever kept. It is taller than her. Behind her, the wasps are chasing a butterfly.',
  'Two plump partridges waddle in, talking at once. “Thirsty partridges, thirsty partridges, what will you do?” “We’ll dig—” “—round your vines—” “—so the grapes grow big!”',
  'Spike! Onto the Promise Pile it goes. “Hmph,” says the farmer. Behind her, the partridges have flopped down in the dust for a lovely dust bath, wings spread wide.',
  '{name} looks up at the ox. “Quiet ox, quiet ox, what will you do?” “Mm,” says Tolliver. The farmer rolls her eyes. “Never promises a thing, that one. Not one single thing.”',
  '“Right,” says Farmer Crumpsworth. “Here on Sizzlebrook, the suns set one after the other. Show me what you’ve done by the second sunset. Then I’ll decide who gets this bucket.”',
  'The first sun sets. “Busy wasps, busy wasps, what did you do?” “We made… a plan! With a chart! And badges!” Behind them, a cheeky vole called Nibbleby is munching grapes.',
  '“Busy partridges, busy partridges, what did you do?” “We found—” “—a worm! His name is Norville.” Norville waves. The vines are still as dry as toast.',
  '“Quiet ox, quiet ox, what did you do?” “Mm.” But {name} looks around. The vines are dug. Nibbleby has gone home. The fence is mended, and the cart is pulled into the shade.',
  'Then {name} sees Tolliver’s tongue. It’s the driest of all. “Who did the work, and who only said so?” The farmer’s grumpy face cracks. She gives Tolliver the bucket.',
  'Tolliver takes three slow sips, then stops. He walks to the dry stream bed and starts to dig with his big hooves. He doesn’t say a word. The wasps and partridges look at each other.',
  'This time, nobody makes a promise. The wasps zip low, sniffing for damp ground. The partridges scratch and scratch. {name} grabs a spade. Even the farmer rolls up her sleeves.',
  '“Here!” buzz the wasps. “It’s cool here!” Everybody digs in that spot. Dig, dig, dig… SPLOSH! A spring bubbles up and fills a brand-new pond. Everybody drinks and drinks.',
  'The farmer pulls every promise off her pile and folds them into paper boats. “Busy wasps, what did you do?” “We FOUND the water!” “Busy partridges?” “We DUG!”',
  '“Quiet ox, quiet ox, what do you say?” “Mm,” says Tolliver. There is a long pause. “…Thank you.” Everybody gasps. Even grumpy Farmer Crumpsworth smiles as both suns go down.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Sizzlebrook Farm, two suns blaze in the sky at once. The grapes are wrinkly, the hens are panting and the well is nearly empty. Grumpy Farmer Crumpsworth has just one bucket of cool water left.',
  'Behind her, Old Tolliver the ox is quietly digging round the vines. He is as big as a garden shed, and he only ever says one thing. “Mm.” {name} waves hello. “Mm,” he says, and keeps digging.',
  'Three wasps in stripy waistcoats buzz in and hand out shiny cards. “Thirsty wasps, thirsty wasps, what will you do?” “Give us that water, and we’ll guard your grapes from every grape-nibbler in the galaxy!”',
  'The farmer sniffs. She spikes their card on her Promise Pile, a wobbly tower of promises that nobody ever kept. It is taller than her hat. Behind her, the wasps are busy chasing a butterfly.',
  'Two plump partridges waddle in, both talking at once. “Thirsty partridges, thirsty partridges, what will you do?” “We’ll dig—” “—all round your vines—” “—so your grapes grow big as plums!”',
  'Spike! Onto the Promise Pile it goes. “Hmph,” says the farmer. Behind her, the partridges have already flopped down in the warm dust for a lovely dust bath, wings spread wide and eyes closed.',
  '{name} looks up at the ox. “Quiet ox, quiet ox, what will you do?” “Mm,” says Tolliver. The farmer rolls her eyes. “Never promises a thing, that one. Not one single thing. Never has.”',
  '“Right,” says Farmer Crumpsworth. “Here on Sizzlebrook, the two suns set one after the other. Show me what you’ve done by the second sunset. Then I’ll decide who gets this bucket.”',
  'The first sun sets. “Busy wasps, busy wasps, what did you do?” “We made… a plan! With a chart! And matching badges!” Behind them, a cheeky vole called Nibbleby is munching the grapes.',
  '“Busy partridges, busy partridges, what did you do?” “We found—” “—a worm! His name is Norville!” Norville waves politely. The vines behind them are still as dry as burnt toast.',
  '“Quiet ox, quiet ox, what did you do?” “Mm.” But {name} looks carefully around. The vines are dug. Nibbleby has scampered home. The fence is mended, and the cart is pulled into the shade.',
  'Then {name} notices Tolliver’s tongue. It’s the driest on the farm. “Who did the work, and who only said they would?” The farmer’s grumpy face slowly cracks. She gives Tolliver the bucket.',
  'Tolliver takes three slow sips, then stops. He walks to the dry stream bed and starts to dig with his big hooves. He doesn’t say a single word. The wasps and the partridges look at each other.',
  'This time, nobody makes a promise. The wasps zip low, sniffing for damp ground. The partridges scratch and scratch with their strong feet. {name} grabs a spade. Even the farmer rolls up her sleeves.',
  '“Here!” buzz the wasps. “It’s cool down here!” Everybody digs in that spot. Dig, dig, dig… SPLOSH! A spring bubbles up and fills a brand-new pond. Everybody drinks and drinks and drinks.',
  'The farmer pulls every old promise off her pile and folds them into paper boats. “Busy wasps, busy wasps, what did you do?” “We FOUND the water!” “Busy partridges?” “We DUG and DUG!”',
  '“Quiet ox, quiet ox, what do you say?” “Mm,” says Tolliver. There is a long, long pause. “…Thank you.” Everybody gasps. Even grumpy Farmer Crumpsworth smiles as both suns go down.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Sizzlebrook Farm, two suns blaze in the sky at once. The grapes are wrinkly, the hens are panting and the well is nearly empty. Grumpy Farmer Crumpsworth peers into her very last bucket of cool water and scowls at it.',
  'Behind her, Old Tolliver the ox is quietly digging round the vines. He is as big as a garden shed, with a straw tuft between his horns, and he only ever says one thing. “Mm.” {name} waves. “Mm,” he says, and keeps digging.',
  'Three wasps in stripy waistcoats buzz in and hand out shiny cards. “Thirsty wasps, thirsty wasps, what will you do?” “Give us that water, and we’ll guard your grapes from every single grape-nibbler in the whole galaxy!”',
  'The farmer sniffs. She spikes their card on her Promise Pile, a wobbly tower of promises that nobody ever kept. It is even taller than her hat. Behind her, the three wasps are already busy chasing a butterfly.',
  'Two plump partridges waddle in, both talking at once. “Thirsty partridges, thirsty partridges, what will you do?” “We’ll dig—” “—all round your vines—” “—so your grapes grow as big as plums!” “Bigger!” “Much bigger!”',
  'Spike! Onto the Promise Pile it goes. “Hmph,” says the farmer. Behind her, the partridges have already flopped down in the warm dust for a lovely dust bath, wings spread wide, eyes closed, humming.',
  '{name} looks up at the ox. “Quiet ox, quiet ox, what will you do?” “Mm,” says Tolliver. The farmer rolls her eyes. “Never promises a thing, that one. Not one single thing. Never has, never will.”',
  '“Right,” says Farmer Crumpsworth. “Here on Sizzlebrook, the two suns set one after the other. Show me what you’ve done by the second sunset. Then, and only then, I’ll decide who gets this bucket.”',
  'The first sun sets in a pink blaze. “Busy wasps, busy wasps, what did you do?” “We made… a plan! With a chart! And matching badges!” Behind them, a cheeky vole called Nibbleby is munching the grapes.',
  '“Busy partridges, busy partridges, what did you do?” “We found—” “—a worm! His name is Norville!” Norville waves politely. The vines behind them are still as dry as burnt toast, and drooping.',
  '“Quiet ox, quiet ox, what did you do?” “Mm.” But {name} looks carefully around. The vines are dug. Nibbleby has scampered home. The fence is mended, and the heavy cart is pulled into the shade.',
  'Then {name} notices Tolliver’s tongue. It’s the driest on the whole farm, but he never once asked. “Who did the work, and who only said they would?” The farmer’s grumpy face slowly cracks. She gives Tolliver the bucket.',
  'Tolliver takes three slow, grateful sips, then stops. He walks to the dry stream bed and starts to dig with his big hooves. He doesn’t say a single word. The wasps and the partridges look at each other, and then at the ground.',
  'This time, nobody makes a promise. Nobody hands out cards. The wasps zip low, sniffing for damp ground. The partridges scratch and scratch with their strong little feet. {name} grabs a spade. Even the farmer rolls up her sleeves.',
  '“Here!” buzz the wasps. “It’s cool down here!” Everybody digs in that exact spot. Dig, dig, dig… SPLOSH! A spring bubbles up and fills a brand-new pond. Everybody drinks and drinks and drinks.',
  'The farmer pulls every old promise off her pile and folds them, one by one, into paper boats. “Busy wasps, busy wasps, what did you do?” “We FOUND the water!” “Busy partridges, busy partridges?” “We DUG and DUG!”',
  '“Quiet ox, quiet ox, what do you say?” “Mm,” says Tolliver. There is a long, long pause. “…Thank you.” Everybody gasps. The paper boats bob. Even grumpy Farmer Crumpsworth smiles as both suns go down.',
];

export default {
  id: 'quiet-ox-quiet-ox-what-will-you-do',
  title: 'Quiet Ox, Quiet Ox, What Will You Do? (Mm.)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'repeat-predict',
  touches: ['shout-along', 'grumpy-heart', 'kind-heroes'],
  source: {
    tale: 'The Wasps, the Partridges, and the Farmer',
    origin: 'Aesop’s Fables (Townsend no. 231)',
  },
  blurb:
    'Under two blazing suns, the wasps promise everything, the partridges promise even more, and Old Tolliver the ox just says “Mm.” Guess who gets the last bucket of water? {name} does the looking.',
  lesson: 'What you do counts much more than what you promise.',
  artStyle:
    'Bold, sun-baked risograph-print style with slightly misregistered layers, grainy halftone shading and big flat shapes, in hot tangerine, sunflower yellow, grape purple, dusty terracotta and a cool turquoise reserved only for water, which makes the final pond glow. Sizzlebrook Farm sits under two suns, one big and orange, one small and white, with rows of droopy grape vines, a stone well, a wooden cart, a mended fence and a wobbly spike of paper notes called the Promise Pile, taller than the farmer’s hat. Farmer Crumpsworth is a short, square woman with sun-browned cheeks, a fierce frown, rolled-up dungarees and a wide straw hat. Old Tolliver is a huge, calm, cream-and-brown ox with sleepy eyes, curved horns and a straw tuft between them; he is always quietly doing a job in the background of every picture. The three wasps wear tiny stripy waistcoats and carry stacks of business cards. The two partridges are plump and speckled, with matching orange cheeks, always talking at once. Nibbleby is a pink-nosed vole with purple grape juice on his whiskers. Norville is a small cheerful worm.',
  scenes: [
    'Sizzlebrook Farm under two blazing suns: the child and Farmer Crumpsworth peering into the last bucket of water; wrinkly grapes; the Promise Pile looming.',
    'Old Tolliver the ox quietly digging round the vines in the background; the child waving; Tolliver saying Mm.',
    'Three wasps in stripy waistcoats buzzing in and handing out business cards.',
    'The farmer spiking a card on the tall Promise Pile while, behind her, the wasps chase a butterfly.',
    'Two plump partridges waddling in, both talking at once, wings waving.',
    'The farmer spiking another promise while the partridges flop in the dust for a dust bath.',
    'The child looking up at huge Tolliver and asking; the farmer rolling her eyes.',
    'The farmer pointing at the two suns low in the sky, holding the bucket close.',
    'First sunset: the wasps proudly showing a chart and badges, while Nibbleby the vole munches grapes behind them.',
    'The partridges presenting Norville the worm, who waves; droopy dry vines behind.',
    'Tolliver standing calmly; all around him the dug vines, mended fence and cart in the shade; the child noticing each one.',
    'The child pointing at Tolliver’s dry tongue; the farmer’s frown cracking as she hands him the bucket.',
    'Tolliver taking a sip, then digging in the dry stream bed; the wasps and partridges staring.',
    'Everyone working together: wasps sniffing low, partridges scratching, the child with a spade, the farmer rolling up her sleeves.',
    'SPLOSH: a turquoise spring bubbling up into a new pond; everyone drinking happily.',
    'The farmer folding promise notes into paper boats on the pond; wasps and partridges cheering.',
    'Both suns setting: Tolliver saying thank you, everyone gasping, paper boats bobbing, the farmer smiling at last.',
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
      ask: 'How should {name} say hello to the big quiet ox: a pat on the nose, or a little “Mm” back?',
      options: [
        { icon: '🐂', label: 'Pat his nose', line: '{name} pats the soft nose.' },
        { icon: '😌', label: 'Say “Mm” back', line: '“Mm,” says {name}.' },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} check who did the work: look at the vines, or ask Nibbleby the vole?',
      options: [
        { icon: '🍇', label: 'Look at the vines', line: '{name} looks at the dug vines.' },
        { icon: '🐭', label: 'Ask Nibbleby', line: 'Nibbleby squeaks, “The ox did it!”' },
      ],
    },
  ],
} satisfies StarterStory;
