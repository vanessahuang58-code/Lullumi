import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Chip-chop, {name}!',
  'MINE!',
  'HONK! Uh-oh!',
  'Sorry, goose.',
  'Clap! Stomp!',
  'SPLOOSH! FREEZE!',
  'Chip… chop…',
  'Blub, blub!',
  'Gold? NO!',
  'Silver? NO!',
  'Bernice? YES!',
  'Plop!',
  'Fib! Uh-oh.',
  'FREEZE! No axe.',
  'WE found it!',
  'Sorry, Granny.',
  'Tell it true! FREEZE!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clap, stomp! Cosimo the beaver, Hogarth the pig and {name} say, “Chip-chop, tell it true!”',
  'Hogarth finds a basket of plums. “They’re MINE!” he says. “Don’t you mean OURS?” asks Cosimo. “No! MINE!”',
  'HONK! Here comes Mrs. Honkwell the goose! Those are her plums. She’s mad. “WE are in trouble!” says Hogarth. “We?” says Cosimo.',
  '{name} sees the goose’s name on the basket. “Sorry,” says Hogarth. He gives it back. She gives them all a plum.',
  'Cosimo calls out as he cuts wood with his old axe. “Chop, clap! Chop, stomp!”',
  'SPLOOSH! The axe flies out of his hand. It falls in the river! Everybody FREEZE!',
  'Now Cosimo can’t cut any wood. He’s sad. “Chip… chop…” Say it softly.',
  'Blub, blub! Up comes a giant old fish! Her name is Granny Murkmorrow. “Did you lose something, dear?” she asks.',
  'She has a gold axe! “Is this your axe?” Cosimo tells the truth. “NO, it’s not!”',
  'Now she has a silver axe! “Is this your axe?” Say it with him! “NO, it’s not!”',
  'Now she has his old axe. “YES, that’s mine!” “You told the truth,” says Granny. “So you can keep all three!”',
  'Now Hogarth wants a gold axe. So he throws his axe in the river. Plop! “Oh no!” he says.',
  'Granny has a gold axe. “Is this yours?” “YES! It’s MINE!” That’s not true! So Granny goes away.',
  'FREEZE! Look at Hogarth. “I didn’t tell the truth,” he says. “Now I have no axe.”',
  '“Here,” says Cosimo. He gives Hogarth the silver axe. “You’re my friend. So WE found three axes.”',
  '“Granny, I didn’t tell the truth,” says Hogarth. “I’m sorry.” So she gives him back his own axe!',
  'Now they eat plum cake. “Chip-chop, tell it true!” Clap and stomp! FREEZE!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clap, stomp! Cosimo the beaver, Hogarth the hog and {name} say: “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!”',
  'Hogarth finds a basket of plums. Slap! A sticker. “MINE!” “Don’t you mean WE?” asks Cosimo. “Nope. MINE!”',
  'HONK! HONK! The plums belong to Mrs. Honkwell the goose! “WE are in trouble!” says Hogarth. “We?” says Cosimo.',
  '{name} spots HONKWELL PLUMS on the basket. Hogarth gives it back. “Sorry.” Everyone gets a plum. Even Hogarth.',
  'By the river, Cosimo swings his old axe, Bernice. “Chop (clap!), chop (stomp!), swing it high!” Bernice wobbles.',
  'WHIZZ! SPLOOSH! Bernice falls in the river. Everybody FREEZE! One leg up! Hold it… And unfreeze.',
  'Cosimo sits down, sad. “No axe, no firewood.” He says slowly: “Chip… chop… tell it true…” Say it softly too.',
  'Blub, blub! Up rises Granny Murkmorrow, a giant catfish with a lantern. “Lost something, dearie?”',
  'She brings up a GOLD axe. Shout the answer! “Is this your axe?” “NO, it’s not!” “Say yes!” hisses Hogarth.',
  'Up comes a SILVER axe. “Is this your axe?” Everybody: “NO, it’s not!” Hogarth groans.',
  'Up comes old Bernice. “Is this your axe?” “YES, it is!” “An honest beaver,” says Granny. “Take all three!”',
  'Hogarth throws his own axe in the river. Plop. “Oh no,” he says loudly. “I dropped it!”',
  '“Is this your axe?” Granny holds up gold. “YES! MINE!” says Hogarth. Granny sinks, with both axes.',
  'FREEZE! Look at Hogarth’s face. Unfreeze. “I fibbed,” he mumbles, “and now I have no axe at all.”',
  'Cosimo gives Hogarth the silver axe. “You’re my friend. So WE found three axes.” “We?” “We.”',
  '“Granny, I fibbed,” says Hogarth. “My axe is plain.” Up it comes. “Honest asking gets honest answers.”',
  'Plum crumble! Stickers that say OURS! Last time: “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!” FREEZE!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clap, clap! Stomp, stomp! Cosimo the beaver carries his old axe, Bernice. Hogarth the hog carries MINE stickers. {name} leads the rhyme: “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!”',
  'On the road sits a basket of plums. “I found it!” says Hogarth. Slap! A sticker. “MINE!” “Don’t you mean WE found it?” asks Cosimo. “Nope. MINE.” You say it: “MINE!”',
  'HONK! HONK! Mrs. Honkwell the goose flaps after them. Her plum cart has a basket missing! “Uh-oh,” says Hogarth. “WE are in trouble!” “We?” says Cosimo. “You said I found it.”',
  'Then {name} spots the words on the basket: HONKWELL PLUMS. Hogarth peels off his sticker and hands it back. “Sorry.” Mrs. Honkwell gives everyone a plum. Even Hogarth.',
  'By the Wiggly River, Cosimo swings Bernice and calls out. (He can’t chew trees with braces on.) “Chop (clap!), chop (stomp!), swing it high! Bernice, my darling, touch the sky!”',
  'WHIZZ! Bernice slips from his paws. SPLOOSH! Into the deepest pool. Everybody FREEZE! Hands up, one leg in the air. Hold it… hold it… And unfreeze.',
  'Cosimo sits on the bank, chin in paws. “No axe, no firewood for winter.” The rhyme comes out slow and sad: “Chip… chop… tell it true…” Say it softly with him.',
  'Blub, blub, BLUBBLUBBLUB! Up rises a huge whiskery catfish with a lantern. “Granny Murkmorrow, Keeper of Things That Fall In,” she says. “Lost something, dearie?”',
  'Up she pops with a GOLD axe. You shout the answer! “Is this your axe?” “NO, it’s not!” says Cosimo. Hogarth jiggles on the spot. “Say yes!” he hisses.',
  'Up comes a SILVER axe, shining like the moon. “Is this your axe?” Everybody now: “NO, it’s not!” “Gold AND silver,” moans Hogarth, “and he keeps saying no!”',
  'Up comes a chipped old axe with a heart on the handle. “Is this your axe?” “YES, it is! Bernice!” Granny smiles. “An honest beaver. Take all three.”',
  'Hogarth’s eyes go round as plums. He tosses his own plain axe into the river. Plop. “Oh no,” he says loudly. “I dropped my axe. Accidentally.”',
  'Up rises Granny with a GOLD axe. “Is this your axe?” “YES! MINE!” Slap! A sticker. Granny frowns. Then she sinks, gold axe and all, and his plain one too.',
  'Everybody FREEZE! Look at Hogarth’s face. And unfreeze. Hogarth flops on a stump. “I fibbed to get the gold,” he mumbles, “and now I’ve got no axe at all.”',
  'Cosimo thinks about the plums. Then he holds out his silver axe. “You’re my friend, Hogarth. So WE found three axes today.” “We?” sniffs Hogarth. “We.”',
  'Hogarth leans over the pool. “Granny, I fibbed. My axe is plain, with a chip in the handle.” Up it comes. “Honest asking,” says Granny, “gets honest answers.”',
  'They chop together, and Mrs. Honkwell brings plum crumble. Hogarth’s stickers now say OURS. Last time! “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!” FREEZE!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clap, clap! Stomp, stomp! It’s chopping day! Cosimo Chipperfield, a beaver with braces, carries his old axe, Bernice. Hogarth Grabbleton, a ginger hog, carries MINE stickers. {name} leads the rhyme: “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!”',
  'On the road sits a basket of plums. Hogarth pounces. “I found a basket!” Slap! On goes a sticker. “MINE!” “Don’t you mean WE found it?” asks Cosimo. “Nope. I found it. All mine.” You say it: “MINE!”',
  'HONK! HONK! Mrs. Beatrix Honkwell, a goose in a polka-dot apron, flaps after them. Her plum cart has a basket missing! “Uh-oh,” says Hogarth. “WE are in trouble!” “We?” says Cosimo. “You said I found it.”',
  'Then {name} spots the words on the basket: HONKWELL PLUMS. Hogarth peels off his sticker and hands it back. “Sorry. I thought finding it made it mine.” Mrs. Honkwell gives everyone one plum. Even Hogarth.',
  'Into Fiddlewood they go, by the Wiggly River. Cosimo can’t chew trees with braces, so he swings Bernice and calls: “Chop (clap!), chop (stomp!), swing it high! Bernice, my darling, touch the sky!” Bernice wobbles.',
  'Higher! WHIZZ! Bernice slips from his paws and SPLOOSH, into the deepest pool. Everybody FREEZE! Hands up, one leg in the air, mouths wide open. Hold it… hold it… And unfreeze.',
  'Cosimo sits on the bank, chin in paws. “No axe, no chopping. No chopping, no firewood for winter.” Even the rhyme comes out slow and sad: “Chip… chop… tell it true…” Say it softly with him.',
  'Blub. Blub. BLUBBLUBBLUB! Up rises an enormous whiskery catfish with a lantern on one whisker. “Granny Murkmorrow, Keeper of Things That Fall In,” she says. “Lost something, dearie?”',
  'She dives and pops up with a gleaming GOLD axe. You shout the answer! “Is this your axe?” “NO, it’s not!” says Cosimo. Hogarth jiggles. “Say yes,” he hisses. “Say YES!”',
  'Down she goes, and up comes a SILVER axe, shining like the moon. “Is this your axe?” Everybody now: “NO, it’s not!” “Gold AND silver,” moans Hogarth, “and he keeps saying no!”',
  'Down once more, and up comes a chipped old axe with a heart scratched on the handle. “Is this your axe?” “YES, it is! Bernice!” Granny smiles a wide catfish smile. “An honest beaver. Take all three.”',
  'Hogarth’s eyes go round as plums. He trots upstream and tosses his own plain axe into the river. Plop. “Oh no,” he says loudly. “I have dropped my axe. Accidentally.”',
  'Up rises Granny with a GOLD axe. “Is this your axe?” “YES! MINE!” Slap! On goes a sticker. Granny looks at Hogarth for a long moment. Then she sinks, gold axe and all, and his plain one too.',
  'Everybody FREEZE! Look at Hogarth’s face. And unfreeze. Hogarth flops onto a stump. “I fibbed to get the gold,” he mumbles, “and now I’ve got no axe at all.”',
  'Cosimo looks at his three axes. He thinks about the plums. Then he holds out the silver one. “You’re my friend, Hogarth. So WE found three axes today.” “We?” sniffs Hogarth. “We.”',
  'So Hogarth leans over the pool. “Granny, I fibbed. My axe is plain, with a chip in the handle. Please may I have it back?” Up it comes. “Honest asking,” says Granny, “gets honest answers.”',
  'They chop together, and Mrs. Honkwell brings plum crumble. Hogarth writes OURS on his stickers. Last time, everybody! “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!” FREEZE!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clap, clap! Stomp, stomp! It’s chopping day! Cosimo Chipperfield, a beaver with shiny braces, carries his old axe, Bernice. Hogarth Grabbleton, a big ginger hog, carries a roll of MINE stickers. {name} leads the rhyme: “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!”',
  'On Plumbramble Road sits a basket of purple plums. Hogarth pounces. “I found a basket!” Slap! On goes a sticker. “MINE!” “Don’t you mean WE found it?” asks Cosimo. “Nope,” says Hogarth. “I found it. All mine.” Now you say it, like Hogarth: “MINE!”',
  'HONK! HONK! Down the road flaps a goose in a polka-dot apron: Mrs. Beatrix Honkwell, whose plum cart has a basket missing. Hogarth goes pale. “Uh-oh, Cosimo. WE are in trouble!” Cosimo blinks. “We? You said I found it. So I think it’s YOU in trouble.”',
  'Then {name} spots the words painted on the side of the basket: HONKWELL PLUMS. Hogarth peels off his sticker, very slowly, and hands the basket back. “Sorry. I thought finding it made it mine.” Mrs. Honkwell sniffs, then gives everyone one plum each. Even Hogarth.',
  'Into Fiddlewood they go, beside the Wiggly River. Cosimo can’t chew trees, because of his braces, so he swings Bernice and says to her: “Chop (clap!), chop (stomp!), swing it high! Bernice, my darling, touch the sky!” Bernice’s head wobbles. Bernice is very old.',
  'Higher, Bernice! Higher! WHIZZ! Bernice slips from his paws, spins over the bank, and SPLOOSH, into the deepest pool of the Wiggly River. Everybody FREEZE! Hands up, one leg in the air, mouths wide open. Hold it… hold it… And unfreeze.',
  'Cosimo sits on the bank with his chin in his paws. “No axe, no chopping. No chopping, no firewood for winter.” Even the rhyme comes out sad and slow: “Chip… chop… chip… chop… tell it true…” Let’s say it softly with him. Clap… stomp…',
  'Blub. Blub. BLUBBLUBBLUB! Up from the pool rises an enormous whiskery catfish, with a lantern dangling from one whisker and a soggy notebook under her fin. “Granny Murkmorrow,” she says, “Keeper of Things That Fall In. Lost something, dearie?”',
  'She dives, and pops up holding a gleaming GOLD axe. Here’s the call, and you shout the answer! “Is this your axe?” “NO, it’s not!” says Cosimo. Hogarth jiggles on the spot. “Say yes,” he hisses. “Say yes, say YES!” Cosimo shakes his head.',
  'Down she goes, and up comes a SILVER axe, shining like the moon. “Is this your axe?” Everybody now: “NO, it’s not!” Hogarth clutches his ears. “Gold AND silver,” he moans, “and he keeps saying no!”',
  'Down once more, and up comes a chipped old axe with a wobbly head and a heart scratched on the handle. “Is this your axe?” “YES, it is!” cries Cosimo. “Bernice!” Granny Murkmorrow smiles a very wide catfish smile. “An honest beaver. Take all three.”',
  'Hogarth’s eyes go as round as plums. He trots upstream, hums a casual little hum, and tosses his own plain axe into the river. Plop. “Oh no,” he says loudly. “Whatever shall I do? I have dropped my axe. Accidentally.”',
  'Up rises Granny with a GOLD axe. “Is this your axe?” “YES! MINE!” Slap! Hogarth sticks a sticker on it. Granny looks at the sticker. She looks at Hogarth. Then she sinks, gold axe and all. And she takes his plain one with her.',
  'Everybody FREEZE! Look at Hogarth’s face. Hold it… And unfreeze. Hogarth flops onto a stump. “I told a fib to get the gold,” he mumbles, “and now I’ve got no axe at all.” His last MINE sticker droops off his waistcoat.',
  'Cosimo looks at his three axes. He thinks about the plums. Then he holds out the silver one. “Here, Hogarth. I found three axes today, but you’re my friend. So WE found three axes.” Hogarth sniffs. “We?” he says. “We,” says Cosimo.',
  'So Hogarth leans over the pool. “Granny Murkmorrow, I fibbed. The gold axe isn’t mine. Mine is plain, with a chip in the handle. Please may I have it back?” Blub, blub. Up it comes. “That’s the one,” says Granny. “Honest asking gets honest answers.”',
  'Now they chop together, with gold, silver, Bernice and plain, and Mrs. Honkwell brings a warm plum crumble. Hogarth writes OURS on all his stickers. Last time, everybody! “Chip-chop, chip-chop, tell it true! Clap your hands and stomp your shoe!” And… FREEZE!',
];

export default {
  id: 'is-this-your-axe-cosimo-chipperfield',
  title: 'Is This Your Axe, Cosimo Chipperfield?',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'sing-along',
  touches: ['shout-along', 'dance-break', 'grumpy-heart'],
  source: {
    tale: 'Mercury and the Workmen + The Two Travelers and the Axe',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Clap, stomp and shout “NO, it’s not!” as a giant catfish offers Cosimo the beaver a gold axe, then a silver one. His pal Hogarth, who sticks MINE on everything, has a much less honest plan. {name} leads the rhyme and spots the clue that sends a basket of plums home.',
  lesson:
    'Telling the truth brings good things back to you, and true friends share the good luck as well as the trouble.',
  artStyle:
    'Bright, bouncy crayon-and-gouache illustrations with thick waxy outlines and lots of movement lines, like a music-class songbook: musical notes float through every page, little clap and stomp icons sit in the corners, and the chorus words curl along a ribbon whenever it is sung; FREEZE pages show everyone stopped mid-pose with tiny ice-cube sparkles. Palette of forest green, river teal, plum purple, sunny orange and gleaming gold and silver. Setting: dusty Plumbramble Road, the leafy Fiddlewood, and the Wiggly River with one deep, dark-green pool, under a daytime sky with a small pale crescent moon. Cosimo Chipperfield is a small, round brown beaver with a flat paddle tail and shiny silver braces on his big front teeth, wearing a red-and-black checked shirt; he carries Bernice, a chipped old axe with a wobbly head and a heart scratched on the wooden handle. Hogarth Grabbleton is a big, bristly ginger hog in a mustard waistcoat, with a roll of square white MINE stickers on his belt and stickers stuck on everything he touches (later they say OURS). Mrs. Beatrix Honkwell is a tall white goose in a red polka-dot apron with a wooden plum cart. Granny Murkmorrow is an enormous, friendly olive-green catfish with long drooping whiskers, a little brass lantern dangling from one whisker and a soggy notebook under her fin. Joyful, musical and kind; nothing scary, and the axes are only ever shown as woodcutting tools.',
  scenes: [
    'Cosimo the beaver with old Bernice, Hogarth the hog with his MINE stickers, and the child leading the song down Plumbramble Road; clap and stomp icons; the chorus on a ribbon.',
    'Hogarth slapping a MINE sticker on a basket of purple plums; Cosimo raising an eyebrow.',
    'Mrs. Honkwell the goose flapping down the road in her polka-dot apron; Hogarth going pale; Cosimo pointing out “You said I”.',
    'The child pointing at HONKWELL PLUMS painted on the basket; Hogarth peeling off his sticker; everyone getting one plum.',
    'Fiddlewood by the Wiggly River: Cosimo swinging Bernice and singing, musical notes everywhere, the axe head wobbling.',
    'Bernice spinning into the deep pool, SPLOOSH; everyone frozen mid-pose with one leg up and ice-cube sparkles.',
    'Cosimo sitting sadly on the bank, chin in paws, slow drooping music notes.',
    'Bubbles bursting as huge Granny Murkmorrow the catfish rises with a lantern on her whisker and a soggy notebook.',
    'Granny holding up a gleaming gold axe; Cosimo singing NO; Hogarth jiggling and hissing “Say yes!”.',
    'Granny holding up a moon-bright silver axe; Hogarth clutching his ears.',
    'Granny holding up chipped old Bernice with the heart on the handle; Cosimo hugging it; three axes now at his feet.',
    'Hogarth upstream, whistling innocently, tossing his own plain axe into the river with a tiny plop.',
    'Hogarth slapping a MINE sticker on the gold axe; Granny giving him a long look before sinking.',
    'Everyone frozen again around Hogarth’s sorry face; then Hogarth slumped on a stump, his last sticker drooping.',
    'Cosimo holding out the silver axe to Hogarth; Hogarth sniffling “We?”.',
    'Hogarth leaning over the pool, paws together, telling the truth; Granny rising with his plain chipped axe.',
    'Everyone chopping and dancing, Mrs. Honkwell bringing warm plum crumble, Hogarth’s stickers now saying OURS; a final big FREEZE pose.',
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
      ask: 'Here comes the goose! What should {name} do: wave to Mrs. Honkwell, or look closely at the basket?',
      options: [
        {
          icon: '👋',
          label: 'Wave to the goose',
          line: '{name} waves to Mrs. Honkwell.',
        },
        {
          icon: '🔍',
          label: 'Look at the basket',
          line: '{name} looks closely at the basket.',
        },
      ],
    },
    {
      afterPage: 15,
      ask: 'What should {name} whisper to Hogarth: “Tell Granny the truth,” or “Ask Granny nicely”?',
      options: [
        {
          icon: '🗣️',
          label: 'Tell the truth',
          line: '“Tell Granny the truth,” whispers {name}.',
        },
        {
          icon: '🙏',
          label: 'Ask nicely',
          line: '“Ask Granny nicely,” whispers {name}.',
        },
      ],
    },
  ],
} satisfies StarterStory;
