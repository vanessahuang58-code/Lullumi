import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Ginny, {name}.',
  'Ginny loves picnics!',
  'Ginny loves a chat!',
  'Thirsty! Hot, hot!',
  'Lap, lap, lap. Run!',
  'NEVER stop for Mortlake!',
  '“Stop, darling!” NEVER!',
  'SLOW DOWN? NEVER!',
  'Lemonade! Oh… nearly!',
  'NEVER stop! Zoom!',
  'A bench? NEVER!',
  'A prize? NEVER!',
  'Rumble, rumble.',
  '“Just ask!”',
  '“Please?”',
  'Catch! Chomp! Yum!',
  'New rule!',
  'Tart! Bun! Zoom!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Ginny. She’s a dog who brings the mail in the desert. She’s so fast! Here are the rules about her, {name}.',
  'Rule one! Ginny loves picnics. She always has a basket full of jam tarts.',
  'Rule two! Ginny loves to talk. She talks to everybody. She even talks to rocks!',
  'Rule three! It’s very hot in the desert, and Ginny gets thirsty. There’s just one river to drink from.',
  'Rule four! When Ginny drinks at the river, she keeps on running. Lap, lap, lap! She never stops.',
  'Rule five! NEVER stop for Mortlake. He’s a crocodile, and he wants to take her picnic!',
  '“Hello, Ginny!” calls Mortlake. “Stop and talk to me!” “I’d love to,” says Ginny. “But I know you love picnics!” She keeps running.',
  'The next day, there’s a sign. It says SLOW DOWN. Mortlake made it! It’s a trick. Ginny runs right by.',
  'The next day, there’s free lemonade! It’s a trick too. But Ginny loves to talk. She starts to slow down…',
  '“Rule five!” shouts {name}. Oh, right! Ginny runs away fast. Phew!',
  'The next day, there’s a nice bench. Wait! The bench has teeth! It’s Mortlake! Ginny runs right by.',
  'The next day, there’s a sign that says, “A prize for the best dog! Just stand still!” But Ginny doesn’t stand still.',
  'Mortlake sits down. He’s sad. RUMBLE! That’s his tummy. {name} looks in Mortlake’s basket. It’s empty! Mortlake doesn’t have any food.',
  '“You don’t have to play tricks,” says {name}. “You can just ask her!” Mortlake never thought of that.',
  'The next day, there are no tricks. “Please may I have a jam tart?” asks Mortlake.',
  'Ginny doesn’t stop. But she throws him a jam tart as she runs by! Chomp! Mortlake smiles a big smile.',
  'Rule six! If a crocodile asks nicely, throw him a tart. But keep on running, just to be safe!',
  'Now Mortlake makes buns. Every day, he throws one to Ginny, and she throws one to him. Zoom!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about Ginny Dashwhisker, {name}, the fastest post-dog in the Twin-Sun Desert.',
  'Rule one: Ginny LOVES picnics. Her basket holds six jam tarts, a pickle sandwich and one very round lemon.',
  'Rule two: Ginny LOVES a chat. She chats to rocks, to cactuses and to both of her own shadows.',
  'Rule three: under two suns, the desert gets hot, hot, hot. And the only water is the River Wobble.',
  'Rule four: at the River Wobble, desert dogs drink on the run. Lap, lap, lap, and never, ever stop.',
  'Rule five, the biggest rule: NEVER stop for a chat with Mortlake Snapplegrin, the crocodile. He loves picnics. Other people’s picnics.',
  '“Darling!” calls Mortlake, flashing his teeth. “Slow down! Stop for a chat!” “I’d love to,” calls Ginny, “but I know how much you love picnics!”',
  'The next day, Mortlake paints a sign: SLOW DOWN, DUCKS CROSSING. There are no ducks. Ginny reads it at full speed.',
  'The next day, there’s a table on the water. FREE LEMONADE. Ginny does love a chat… her paws slow down…',
  '“Rule five!” shouts {name}. Ginny zooms off. “I’d love to, but I know how much you love picnics!”',
  'The next day, there’s a comfy bench with a cushion. BENCH, it says. The bench has sixty-four teeth. Ginny runs on.',
  'The next day: BEST DRESSED DOG PRIZE! STAND STILL TO BE JUDGED! Ginny ties a bow on her ear and keeps running.',
  'Mortlake sulks on the bank. RUMBLE, goes his tummy. {name} notices Mortlake’s basket is empty. He has no picnic at all.',
  '“Mortlake,” calls {name}, “why don’t you just ask?” Mortlake blinks. Nobody ever told him that before.',
  'The next day, there are no signs and no tricks. Mortlake shuffles his feet. “Please,” he says, “may I have a jam tart?”',
  'Ginny keeps running, of course. But she throws a jam tart, high and twirly. Chomp! Mortlake catches it and beams.',
  'So now there is a rule six: if a crocodile asks nicely, throw him a tart. But still, never, ever stop.',
  'And now Mortlake bakes plum buns. Every day, Ginny zooms past, chatting, and treats fly both ways across the River Wobble.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about Ginny Dashwhisker, {name}. She is the fastest post-dog in the Twin-Sun Desert, with long spotty legs and ears that flap like pancakes.',
  'Rule one: Ginny LOVES picnics. Her basket goes everywhere, with six jam tarts, a pickle sandwich, and one very round lemon she has not decided what to do with yet.',
  'Rule two: Ginny LOVES a chat. She chats to rocks. She chats to cactuses. She chats to both of her shadows, because under two suns, everybody gets two.',
  'Rule three: under two suns, the desert gets hot, hot, hot. Ginny’s tongue hangs out like a pink sock. And the only water for miles is the River Wobble.',
  'Rule four: at the River Wobble, desert dogs drink on the run. Lap, lap, lap, splash, and away. They never, ever stop. Ginny chats to the river as she goes.',
  'Rule five, the biggest rule of all: NEVER stop for a chat with Mortlake Snapplegrin, the crocodile in the bow tie. He loves picnics. Other people’s picnics, mostly.',
  '“Darling!” calls Mortlake, flashing all his teeth. “Slow down, you’ll get hiccups! Stop for a lovely chat!” “I’d love to,” calls Ginny, “but I know how much you love picnics!”',
  'The next day, Mortlake paints a big sign: SLOW DOWN, DUCKS CROSSING. There are no ducks. There have never been ducks. Ginny reads it at full speed and waves.',
  'The next day, there’s a little table on the water, with a frilly cloth. FREE LEMONADE AND A NICE CHAT. Oh dear. Ginny does love a chat. Her paws slow down…',
  '“Rule five!” shouts {name}. Ginny blinks, and zooms off just in time. “I’d love to,” she calls, “but I know how much you love picnics!” Mortlake sighs a long sigh.',
  'The next day, there’s a comfy bench by the river, with a cushion on it. BENCH, says the sign. FOR SITTING. The bench has sixty-four teeth. Ginny runs straight on.',
  'The next day: BEST DRESSED DOG PRIZE! STAND VERY STILL TO BE JUDGED! Ginny ties a bow on one ear, does a twirl, and keeps on running. Rules are rules.',
  'Mortlake sulks on the bank. RUMBLE, goes his tummy, like far-off thunder. {name} notices something. His own picnic basket is empty, with a hole in the bottom.',
  '“Mortlake,” calls {name}, “if you want a jam tart, why don’t you just ask?” Mortlake blinks his yellow eyes. Nobody has ever told him that before. Not once.',
  'The next day, there are no signs and no tricks. Just Mortlake, shuffling his feet and fiddling with his bow tie. “Please,” he says, “may I have a jam tart?”',
  'Ginny keeps running, of course. But she reaches into her basket and throws a jam tart, high and twirly. Chomp! Mortlake catches it, and beams from ear to ear.',
  'So now there is a rule six: if a crocodile asks nicely, throw him a tart. But still, never, ever stop for his chats. Some rules are good rules.',
  'And now Mortlake bakes his own plum buns. Every day, Ginny zooms past, chatting, and treats fly both ways across the River Wobble. The round lemon is still a mystery.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about Ginny Dashwhisker, {name}. She is the fastest post-dog in the whole Twin-Sun Desert, with long spotty legs, a satchel of letters and ears that flap like pancakes.',
  'Rule one: Ginny LOVES picnics. Her basket goes everywhere she goes, with six jam tarts, a pickle sandwich, and one very round lemon that she has not decided what to do with yet.',
  'Rule two: Ginny LOVES a chat. She chats to rocks. She chats to cactuses. She chats to both of her own shadows, because under two suns, everybody gets two shadows, and they are excellent listeners.',
  'Rule three: under two suns, the desert gets hot, hot, hot. Ginny’s tongue hangs out like a pink sock on a line. And the only water for miles and miles is the River Wobble.',
  'Rule four: at the River Wobble, desert dogs drink on the run. Lap, lap, lap, splash, and away again. They never, ever stop. Ginny chats to the river as she goes, with her mouth full.',
  'Rule five, the biggest rule of all: NEVER stop for a chat with Mortlake Snapplegrin, the crocodile in the polka-dot bow tie. He loves picnics. Other people’s picnics, mostly, and especially jam tarts.',
  '“Darling!” calls Mortlake, flashing all his shiny teeth. “Slow down, you’ll get the hiccups! Stop for a lovely little chat!” “I’d love to,” calls Ginny, still running, “but I know how much you love picnics!”',
  'The next day, Mortlake paints a big wobbly sign: SLOW DOWN, DUCKS CROSSING. There are no ducks. There have never been any ducks. Ginny reads it at full speed and waves at the empty road.',
  'The next day, there’s a little table floating on the water, with a frilly cloth and two cups. FREE LEMONADE AND A NICE CHAT. Oh dear. Ginny does love a chat. Her paws slow down… and down…',
  '“Rule five!” shouts {name}. Ginny blinks, wakes up, and zooms off just in time. “I’d love to,” she calls over her shoulder, “but I know how much you love picnics!” Mortlake sighs a long, bubbly sigh.',
  'The next day, there’s a comfy bench by the river, with a squashy cushion on it. BENCH, says the sign. FOR SITTING. The bench has a tail, and sixty-four teeth. Ginny runs straight on past.',
  'The next day: BEST DRESSED DOG PRIZE! STAND VERY, VERY STILL TO BE JUDGED! Ginny ties a bow on one floppy ear, does a twirl at full speed, and keeps on running. Rules are rules.',
  'Mortlake sulks on the muddy bank. RUMBLE, goes his tummy, like far-off thunder. {name} notices something the others don’t. His own picnic basket is quite empty, with a big hole in the bottom.',
  '“Mortlake,” calls {name}, “if you want a jam tart, why don’t you just ask?” Mortlake blinks his yellow eyes, slowly. Nobody has ever told him that before. Not once, in all his crocodile years.',
  'The next day, there are no signs, no benches and no tricks. Just Mortlake, shuffling his big feet and fiddling with his bow tie. “Please,” he says, quite pink, “may I have a jam tart?”',
  'Ginny keeps running, of course. But she reaches into her basket and throws a jam tart, high and twirly, right across the river. Chomp! Mortlake catches it, and beams from ear to scaly ear.',
  'So now there is a rule six: if a crocodile asks you nicely, throw him a tart. But still, never, ever stop for his chats. Because some rules, {name}, are very good rules.',
  'And now Mortlake bakes his own plum buns. Every day, Ginny zooms past, chatting non-stop, and treats fly both ways across the River Wobble. The round lemon is still a complete mystery.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about Ginny Dashwhisker, {name}. She is the fastest post-dog in the whole Twin-Sun Desert, with long spotty legs, a satchel stuffed with letters and two enormous ears that flap behind her like pancakes.',
  'Rule one: Ginny LOVES picnics. Her wicker basket goes everywhere she goes, packed with six jam tarts, a pickle sandwich, and one very round lemon that she has not yet decided what to do with.',
  'Rule two: Ginny LOVES a chat. She chats to rocks. She chats to cactuses. She chats to both of her own shadows, because under two suns, everybody gets two shadows, and they are excellent listeners who never interrupt.',
  'Rule three: under two suns, the desert gets hot, hot, hot, and then hotter. Ginny’s tongue hangs out like a pink sock on a washing line. And the only water for miles and miles is the River Wobble.',
  'Rule four: at the River Wobble, desert dogs drink on the run. Lap, lap, lap, splash, and away again. They never, ever stop, not even for a second. Ginny chats to the river as she goes, with her mouth full.',
  'Rule five, the biggest rule of all: NEVER stop for a chat with Mortlake Snapplegrin, the crocodile in the polka-dot bow tie. He loves picnics. Other people’s picnics, mostly, and especially other people’s jam tarts.',
  '“Darling!” calls Mortlake, flashing all his polished teeth. “Do slow down, you’ll get the hiccups! Stop for a lovely little chat!” “I’d love to,” calls Ginny, still running, “but I know exactly how much you love picnics!”',
  'The next day, Mortlake paints a big, wobbly, dripping sign: SLOW DOWN, DUCKS CROSSING. There are no ducks. There have never been any ducks in the desert. Ginny reads it at full speed and waves politely at the empty road.',
  'The next day, there’s a little table floating on the water, with a frilly cloth, two cups and a jug. FREE LEMONADE AND A NICE CHAT. Oh dear. Ginny does love a chat more than almost anything. Her paws slow down… and down…',
  '“Rule five!” shouts {name}. Ginny blinks, wakes up, and zooms off just in time, spraying sand. “I’d love to,” she calls over her shoulder, “but I know how much you love picnics!” Mortlake sighs a long, bubbly sigh.',
  'The next day, there’s a comfy-looking bench by the river, with a squashy cushion on top. BENCH, says the sign. FOR SITTING ON. The bench has a long tail, two yellow eyes and sixty-four teeth. Ginny runs straight past.',
  'The next day: BEST DRESSED DOG PRIZE! STAND VERY, VERY, VERY STILL TO BE JUDGED! Ginny ties a bow on one floppy ear, does a dazzling twirl at full speed, and keeps on running. Rules are rules, after all.',
  'Mortlake sulks on the muddy bank. RUMBLE, goes his tummy, like far-off thunder. {name} notices something nobody else has spotted. Mortlake’s own picnic basket is completely empty, with a big hole worn right through the bottom.',
  '“Mortlake,” calls {name}, “if you want a jam tart, why don’t you just ask?” Mortlake blinks his yellow eyes, very slowly. Nobody has ever told him that before. Not once, in all his long crocodile years of tricks.',
  'The next day, there are no signs, no benches, no tables and no tricks. Just Mortlake, shuffling his big feet and fiddling nervously with his bow tie. “Please,” he says, turning quite pink, “may I have a jam tart?”',
  'Ginny keeps running, of course. But she reaches into her basket and throws a jam tart, high and twirly, right across the river. Chomp! Mortlake catches it in one snap, and beams from one scaly ear to the other.',
  'So now there is a rule six: if a crocodile asks you nicely, throw him a tart. But still, never, ever stop for his chats, or his benches, or his prizes. Because some rules, {name}, are very good rules indeed.',
  'And now Mortlake bakes his very own plum buns. Every day, Ginny zooms past, chatting non-stop, and treats fly both ways across the River Wobble, tarts one way, buns the other. The round lemon is still a complete mystery.',
];

export default {
  id: 'ginny-dashwhisker-must-never-stop-for-a-chat',
  title: 'Ginny Dashwhisker Must NEVER Stop for a Chat',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'silly-rules',
  touches: ['shout-along', 'silly-food'],
  source: { tale: 'The Dog and the Crocodile', origin: 'Phaedrus' },
  blurb:
    'Ginny the post-dog loves a chat more than anything, which is a problem, because the one rule she must never break is: never stop for a chat with the crocodile. {name} helps her keep running past signs, benches and very suspicious prizes.',
  lesson:
    'When someone’s advice would help them more than it helps you, think twice before you follow it, and if you want something, just ask.',
  artStyle:
    'Bold, bouncy risograph-style print in hot pink, sunflower yellow, teal and sandy orange, with a little grainy misregistration and big hand-lettered signs: the Twin-Sun Desert under two round suns, so every character casts two shadows, rolling dunes, lumpy cactuses, and the winding teal River Wobble with a muddy bank. Ginny Dashwhisker is a long-legged white post-dog with orange spots, huge floppy ears always flying out behind her like pancakes, a red letter satchel and a wicker picnic basket strapped on her back with a round yellow lemon poking out the top; she is always drawn mid-gallop with her mouth open, chatting. Mortlake Snapplegrin is a long green crocodile with a pink-and-white polka-dot bow tie, sixty-four very shiny teeth, yellow eyes and an empty basket with a hole in it; his homemade signs are wobbly and misspelled-looking but readable. The child cheers from a dune with a megaphone made of rolled paper.',
  scenes: [
    'Ginny galloping across the Twin-Sun Desert with two shadows, ears flapping, satchel and picnic basket on her back.',
    'A cutaway of Ginny’s basket: six jam tarts, a pickle sandwich and one very round lemon.',
    'Ginny chatting to a rock, a cactus and her two shadows, who all look politely bored.',
    'The two suns blazing; Ginny’s tongue hanging out like a pink sock; the River Wobble in the distance.',
    'Ginny lapping at the river mid-run, water splashing, never breaking stride.',
    'Mortlake Snapplegrin in his polka-dot bow tie lurking at the bank, eyeing the picnic basket, a big RULE FIVE banner above.',
    'Mortlake waving a claw invitingly; Ginny zooming past, shouting over her shoulder.',
    'A wobbly sign: SLOW DOWN, DUCKS CROSSING, on an empty road with not a single duck; Ginny waving at nobody.',
    'A frilly table floating on the river with lemonade; Ginny’s paws slowing, her ears drooping toward it.',
    'The child shouting through a paper megaphone; Ginny snapping awake and racing off in a spray of sand.',
    'A suspicious BENCH with a cushion, a tail and sixty-four teeth; Ginny sailing past.',
    'A BEST DRESSED DOG PRIZE sign and a cardboard trophy; Ginny twirling mid-run with a bow on one ear.',
    'Mortlake sulking on the bank, a thunder-cloud doodle over his rumbling tummy; the child spotting his empty, holey basket.',
    'The child calling across the river; Mortlake blinking slowly, a light bulb doodle above his head.',
    'Mortlake with no signs at all, shuffling, fiddling with his bow tie, very pink.',
    'A jam tart twirling through the air; Mortlake catching it in one snap, beaming.',
    'A big new sign: RULE SIX, with a drawing of a tart; Ginny and Mortlake both nodding.',
    'Ginny zooming past chatting; tarts and plum buns flying both ways across the river; the lemon still in her basket.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 6,
      ask: 'Here comes Ginny! How should {name} warn her about Mortlake?',
      options: [
        {
          icon: '📣',
          label: 'Shout a warning',
          line: '“Watch out for Mortlake!” shouts {name}.',
        },
        {
          icon: '🐊',
          label: 'Do crocodile snaps',
          line: '{name} snaps both arms like a crocodile. Snap, snap!',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Mortlake is sulking. What should {name} do?',
      options: [
        {
          icon: '👀',
          label: 'Look closer',
          line: '{name} creeps closer to have a good look.',
        },
        {
          icon: '👂',
          label: 'Listen hard',
          line: '{name} cups both ears and listens hard.',
        },
      ],
    },
  ],
} satisfies StarterStory;
