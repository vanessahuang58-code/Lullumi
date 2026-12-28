import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Monday! One song! Ba-dum!',
  'Shh! Owl sleeps.',
  'Tuesday! Two songs! CRASH!',
  'Wednesday! Three! Too loud!',
  'Thursday. “Lovely voice!”',
  'Teapot hall. Bonk-tinkle.',
  'Nobody there. Oh.',
  'Friday night! LOUD!',
  'Hello, upside-down bat!',
  'Too late, Hopwell.',
  'Saturday. Hmm.',
  'In-between time, {name}!',
  'Sorry. Quiet mittens!',
  'Sunday. One soft song.',
  'Night-night. Good morning!',
  'One, two, three… zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s Monday. Hopwell is a grasshopper. He has a drum, and he plays one LOUD song. {name} claps!',
  'An owl is trying to sleep up in the tree. Owls sleep in the day. “Stop that noise!” she says.',
  'It’s Tuesday. He plays two loud songs. He even has cymbals on his knees! CRASH! The owl pulls a hat down over her ears.',
  'It’s Wednesday. Hopwell plays three loud songs! “Can you play softly?” asks {name}. He tries. But it’s still too LOUD.',
  'It’s Thursday. The owl smiles at him. “You’re so good! Go and play at the Grand Golden Hall. It’s far away.”',
  'Hopwell goes there. But it’s not a hall at all. It’s just an old teapot! Nobody is there. The owl tricked him!',
  '“She was too nice,” says {name}. “She just wanted you to go away.” Hopwell feels silly.',
  'It’s Friday. “Now I’ll only play at night!” says Hopwell. “Nobody can trick me then!” But he wakes up all the rabbits!',
  'A little bat hangs upside down. “Why are you playing at night?” she asks. “So nobody can trick me,” he says.',
  '“You should think BEFORE someone tricks you,” says the bat. “It’s too late now. And you woke everyone up!”',
  'It’s Saturday. Hopwell can’t play in the day, because the owl is asleep. He can’t play at night, because the rabbits are asleep. Hmm.',
  'The sun goes down. {name} sees the rabbits get sleepy. And the owl is just waking up! “This is a good time to play!”',
  '“I’m sorry I tricked you,” says the owl. She made him some soft mittens. They will make his drum quiet!',
  'It’s Sunday. The sun goes down. Hopwell plays one soft song. One, two, three, four.',
  'The rabbits fall asleep to the song. The owl wakes up to it. They both like it!',
  '“One, two, three…” counts {name}. But {name} falls asleep before four!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Monday, Hopwell Jangles, a one-bug band with a drum on his back, plays one big song. “One, two, three, FOUR!” {name} claps.',
  'Up in the old elm, Dame Hootalia Hushwing the owl is trying to sleep. Owls sleep by day. “AHEM. Stop that.”',
  'On Tuesday, Hopwell plays two songs, with cymbals on his knees. CRASH! Dame Hootalia pulls a tea cosy over her head.',
  'On Wednesday, three songs and a kazoo! {name} asks for a soft song. Hopwell tries. It still comes out LOUD.',
  'On Thursday, Dame Hootalia smiles sweetly. “What a voice! You must play at the Grand Golden Hall, far down the lane!”',
  'Hopwell hops off proudly. But the Grand Golden Hall is an old yellow teapot. Inside, his songs go bonk-tinkle. Nobody listens.',
  'By evening, nobody has clapped. “Her words were too sweet,” says {name}, “like ten spoons of sugar in one cup.”',
  'On Friday, Hopwell says, “No more daytime! Nobody can trick me at night!” ONE, TWO, THREE, FOUR! The whole hollow wakes up.',
  'A tiny bat called Dorcas Flitterby hangs upside down, with her glasses upside down too. “Why are you playing at night?”',
  '“Being careful now is a bit late,” says Dorcas. “Be careful BEFORE you believe sugar words. And now everyone’s awake!”',
  'On Saturday, Hopwell sits and counts. Day is no good. Night is no good. Hmm. The drum gives a sad little bonk.',
  'At sunset, {name} spots something: the rabbits are yawning, and Dame Hootalia is waking up. “It’s the in-between time!”',
  'Dame Hootalia clears her throat. “I fibbed sweetly. That wasn’t kind. Sorry.” She has knitted Hopwell some soft quiet mittens.',
  'On Sunday at sunset, Hopwell plays one soft song. One, two, three, four. The day folk yawn, and the night folk stretch.',
  'It’s a lullaby AND a good-morning song! The rabbits snuggle down. Dame Hootalia and Dorcas fly out into the stars.',
  '{name} counts with Hopwell: Monday one, Tuesday two, Wednesday three, Sunday one soft song. One, two, three… asleep before four.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Monday morning in Dandelion Hollow, Hopwell Jangles, a one-bug band with a drum on his back and bells on his feelers, plays one big song. “One, two, three, FOUR!” {name} claps along.',
  'Up in the old elm, Dame Hootalia Hushwing, a grey owl in a frilly nightcap and a pink sleep mask, is trying to sleep. Owls sleep by day. “AHEM. One song is one too many.”',
  'On Tuesday, Hopwell plays two songs, with cymbals on his knees. CRASH-TINKLE! Dame Hootalia pulls a tea cosy over her head and writes “cymbals” on her List of Complaints.',
  'On Wednesday, three songs and a kazoo! “Could you play softly?” asks {name}. Hopwell tries very hard. It still comes out LOUD. “Sorry,” Hopwell says. “I don’t have a quiet button.”',
  'On Thursday, Dame Hootalia smiles a very sweet smile. “Mr Jangles, your voice is like honey on toast! A star like you must play at the Grand Golden Hall, far, far down the lane!”',
  'Hopwell hops off, proud as a peacock. But the Grand Golden Hall is an old yellow teapot in the long grass. Inside, his big songs go bonk-tinkle. Nobody is there to hear.',
  'By Thursday evening, nobody has clapped, and there are no honey cakes. “Her words were too sweet,” says {name} kindly, “like ten spoons of sugar in one cup of tea.”',
  'On Friday, Hopwell says, “No more daytime! Nobody can trick me at night!” And at midnight: ONE, TWO, THREE, FOUR! The rabbits wake. The ducks wake. The whole hollow wakes.',
  'Down swoops Dorcas Flitterby, a tiny night-post bat with a satchel of letters, hanging upside down with her glasses on upside down too. “Why on earth are you playing at night?”',
  'Hopwell explains about the teapot. “Hmm,” says Dorcas. “Being careful now is a bit late. The time to be careful was BEFORE you believed the sugar words. And now everyone is awake!”',
  'On Saturday, Hopwell sits on a mushroom and counts. Day is no good: the owl sleeps. Night is no good: everyone else sleeps. The drum gives a sad little bonk.',
  'At sunset, {name} spots something. The rabbits are yawning and getting sleepy. Dame Hootalia is stretching and waking up. “Hopwell! It’s the in-between time! Everyone is half awake!”',
  'Dame Hootalia flutters down and clears her throat. “I fibbed sweetly to send you away. That wasn’t kind. I’m sorry.” Hopwell says sorry for the loud. Then she hands him soft knitted quiet mittens.',
  'On Sunday at sunset, Hopwell plays one soft song in his mittens. One, two, three, four. Pmm, tsss, la-la. The day folk yawn, and the night folk stretch their wings.',
  'And here is the surprise: it’s a lullaby AND a good-morning song! The rabbits snuggle down. The ducks tuck in. Dame Hootalia and Dorcas fly out into the stars.',
  '{name} counts the week with Hopwell: Monday one song, Tuesday two, Wednesday three, and Sunday one soft one. One, two, three… And {name} is asleep before four.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Monday morning in Dandelion Hollow, under a sky with one sleepy moon still showing, Hopwell Jangles, a one-bug band with a drum on his back and bells on his feelers, plays one big song. “One, two, three, FOUR!” {name} claps along.',
  'Up in the old elm, Dame Hootalia Hushwing, a grey owl in a frilly nightcap, a pink sleep mask and curlers in her ear tufts, is trying to sleep. Owls sleep by day. “AHEM,” she calls. “One song is one too many.”',
  'On Tuesday, Hopwell plays two songs, and adds cymbals on his knees. CRASH-TINKLE! Dame Hootalia pulls a tea cosy over her head and writes “cymbals” on her List of Complaints, which is getting rather long.',
  'On Wednesday, it’s three songs and a kazoo solo! “Could you play softly?” asks {name}. Hopwell tries with all his might. It still comes out LOUD. “Sorry,” Hopwell says. “I only have loud and louder. There’s no quiet button.”',
  'On Thursday, Dame Hootalia smiles a very sweet, very wide smile. “Mr Jangles, your voice is like honey on toast! A star like you must play at the Grand Golden Hall, far, far down the lane. There will be honey cakes!”',
  'Hopwell hops off, proud as a peacock. But the Grand Golden Hall turns out to be an old yellow teapot lying in the long grass. Inside, his big songs go bonk-tinkle against the walls. Nobody is there to hear.',
  'By Thursday evening, nobody has clapped, and there isn’t a single honey cake. Hopwell peeks out of the spout. “Her words were too sweet,” says {name} kindly, “like ten spoons of sugar in one cup of tea.”',
  'On Friday, Hopwell declares, “No more daytime! Nobody can trick me in the dark!” And at midnight: ONE, TWO, THREE, FOUR! The rabbits wake. The ducks wake. The snails poke out. The whole hollow sits up in bed.',
  'Down swoops Dorcas Flitterby, a tiny night-post bat with a satchel of letters. She hangs upside down from a twig, with her round glasses on upside down too. “Excuse me. Why on earth are you playing at night?”',
  'Hopwell explains all about the teapot. “Hmm,” says Dorcas. “Being careful now is a bit late. The time to be careful was BEFORE you believed the sugar words. And look, now the whole hollow is awake!”',
  'On Saturday, Hopwell sits on a mushroom and counts on his feet. Day is no good: the owl is sleeping. Night is no good: everybody else is sleeping. The drum on his back gives a sad little bonk.',
  'At sunset, {name} spots something. The rabbits are yawning and rubbing their eyes. Up in the elm, Dame Hootalia is stretching and waking up. “Hopwell! It’s the in-between time! Everybody is half awake at once!”',
  'Dame Hootalia flutters down and clears her throat. “I fibbed sweetly to send you far away. That wasn’t kind. I’m sorry.” Hopwell says sorry for all the loud. Then she hands him a gift: soft knitted quiet mittens.',
  'On Sunday at sunset, Hopwell pulls on the mittens and plays one soft song. One, two, three, four. Pmm, tsss, la-la-la. The day folk yawn big yawns, and the night folk stretch their wings.',
  'And here is the big surprise: it’s a lullaby AND a good-morning song, both at once! The rabbits snuggle down. The ducks tuck their heads in. Dame Hootalia and Dorcas fly out into the stars, humming.',
  '{name} counts the whole week with Hopwell: Monday one song, Tuesday two, Wednesday three, and Sunday one soft one. Then Hopwell starts the softest song of all. One, two, three… And {name} is asleep before four.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On Monday morning in Dandelion Hollow, under a pale sky with one sleepy moon still showing, Hopwell Jangles warms up. He is a one-bug band, with a drum on his back, cymbals on his knees and bells on his feelers. “One, two, three, FOUR!” {name} claps along to one big song.',
  'Up in the old elm, Dame Hootalia Hushwing, a grey owl in a frilly nightcap, a pink sleep mask and curlers in her ear tufts, is trying very hard to sleep. Owls sleep by day. “AHEM,” she calls down. “One song is precisely one too many.”',
  'On Tuesday, Hopwell plays two songs, and this time the knee cymbals join in. CRASH-TINKLE! Dame Hootalia pulls a knitted tea cosy over her head and writes “cymbals” on her List of Complaints, which is now longer than her tail.',
  'On Wednesday, it’s three songs and a kazoo solo! “Could you play softly?” asks {name}. Hopwell scrunches up his face and tries with all his might. It still comes out LOUD. “Sorry,” Hopwell says. “I only have loud and louder. I don’t have a quiet button.”',
  'On Thursday, Dame Hootalia tries something new. She smiles a very sweet, very wide smile. “Mr Jangles, your voice is like honey on hot toast! A star like you must play at the Grand Golden Hall, far, far down the lane. There will be honey cakes!”',
  'Hopwell hops off, as proud as a peacock with a new tail. But the Grand Golden Hall turns out to be an old yellow teapot, lying on its side in the long grass. Inside, his big songs go bonk-tinkle against the walls. Nobody is there to hear.',
  'By Thursday evening, nobody has clapped, and there isn’t one single honey cake. Hopwell peeks sadly out of the spout. “Her words were too sweet,” says {name} kindly. “Like ten spoons of sugar in one cup of tea. Sweet words that big usually want something.”',
  'On Friday, Hopwell makes a grand announcement. “No more daytime! Nobody can trick me in the dark!” And at midnight: ONE, TWO, THREE, FOUR! The rabbits wake. The ducks wake. The snails poke their heads out. The whole hollow sits up in bed, blinking.',
  'Down swoops Dorcas Flitterby, a tiny night-post bat with a satchel full of letters. She hangs upside down from a twig, wearing round glasses that are also upside down, and peers at Hopwell. “Excuse me. Why on earth are you playing in the middle of the night?”',
  'Hopwell explains all about the sweet words and the teapot. “Hmm,” says Dorcas. “Being careful now is a little bit late. The time to be careful was BEFORE you believed the sugar words. And look: now you’ve woken up the whole hollow!”',
  'On Saturday, Hopwell sits on a spotted mushroom and counts on his feet. Daytime is no good: the owl is sleeping. Nighttime is no good: everybody else is sleeping. There is nowhere left to play. The drum on his back gives a sad little bonk.',
  'At sunset, {name} spots something important. Down below, the rabbits are yawning and rubbing their eyes. Up in the elm, Dame Hootalia is stretching and fluffing up, wide awake. “Hopwell! It’s the in-between time! Everybody is half asleep and half awake at once!”',
  'Dame Hootalia flutters down and clears her throat. “I fibbed sweetly to send you far away. That wasn’t kind, and I’m sorry.” Hopwell says sorry for all the loud. Then she hands him a gift she knitted from her old nightcap: soft, stripy quiet mittens.',
  'On Sunday at sunset, Hopwell pulls on the quiet mittens and plays one soft song. One, two, three, four. Pmm, tsss, la-la-la. Down in the burrows, the day folk yawn enormous yawns, and up in the branches, the night folk stretch their wings.',
  'And here is the big surprise nobody counted on: it’s a lullaby AND a good-morning song, both at once! The rabbits snuggle down. The ducks tuck their heads under their wings. Dame Hootalia and Dorcas fly out into the first stars, humming along.',
  '{name} counts the whole week with Hopwell: Monday one song, Tuesday two, Wednesday three, Friday far too loud, and Sunday one soft one. Then Hopwell begins the softest song of all, just for {name}. One, two, three… And {name} is fast asleep before four.',
];

export default {
  id: 'hopwell-jangles-has-no-quiet-button',
  title: 'Hopwell Jangles Has No Quiet Button',
  mood: 'bedtime',
  genre: 'fablesClever',
  voice: 'counting-days',
  touches: ['counting-along', 'grumpy-heart', 'star-on-stage'],
  source: {
    tale: 'The Grasshopper and the Owl + The Nightingale and the Bat',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Monday: one loud song. Tuesday: two, with cymbals. By Thursday the sleepy owl upstairs is saying very sweet things about a Grand Golden Hall (it’s a teapot). {name} helps a one-bug band find the one time of day when loud can be lovely.',
  lesson: 'Watch out for words that are too sweet, and be careful before trouble comes, not after.',
  artStyle:
    'Warm risograph-style print in layered inks with a gentle grain: marigold yellow, dusky pink, teal and deep plum, getting darker and bluer page by page toward the starry end. Each page has a little hand-lettered day of the week in the top corner. Dandelion Hollow is a grassy dip with burrows, a duck pond, spotted mushrooms and an old elm with a round owl hole; the sky shows one sleepy moon. Hopwell Jangles is a lanky lime-green grasshopper with long knees and a big grin, a red drum strapped to his back, two small brass cymbals on his knees, a kazoo on a string round his neck and tiny bells on the tips of his feelers. Dame Hootalia Hushwing is a large, round grey owl in a frilly white nightcap, a pink sleep mask pushed up on her forehead and pink curlers in her ear tufts, holding a long paper List of Complaints; later she wears no mask and is wide-eyed and kind. Dorcas Flitterby is a tiny brown bat with a blue satchel of letters and round glasses worn upside down, always hanging upside down. The Grand Golden Hall is an old yellow teapot lying on its side in long grass. The quiet mittens are stripy pink-and-white knitted mitts, the same frills as the nightcap.',
  scenes: [
    'Monday: Dandelion Hollow in morning light; Hopwell the green grasshopper with his drum, knee cymbals and belled feelers playing; the child clapping.',
    'Monday: up in the elm hole, Dame Hootalia the owl in nightcap, sleep mask and curlers, one eye open and furious.',
    'Tuesday: Hopwell crashing his knee cymbals; Dame Hootalia with a tea cosy pulled over her head, writing on a long List of Complaints.',
    'Wednesday: Hopwell blowing a kazoo solo, cheeks puffed; the child making a gentle “softly” gesture; sound lines still enormous.',
    'Thursday: Dame Hootalia leaning out of her hole with a huge sweet smile, pointing far down the lane to a sign that says GRAND GOLDEN HALL.',
    'Thursday: an old yellow teapot on its side in long grass, little notes leaking from the spout; a lone beetle walking past not listening.',
    'Thursday evening: Hopwell peeking sadly out of the teapot spout; the child holding up a teacup with ten spoons standing in it.',
    'Friday midnight: Hopwell playing under the stars; rabbits, ducks and snails all sitting up in bed with their eyes wide.',
    'Friday night: Dorcas the tiny bat hanging upside down from a twig, upside-down glasses, satchel of letters, peering at Hopwell.',
    'Dorcas wagging a wing like a teacher; the whole hollow in pyjamas behind her, yawning crossly.',
    'Saturday: Hopwell slumped on a spotted mushroom counting on his feet, the drum on his back drooping.',
    'Saturday sunset: half the picture golden with rabbits yawning, half deep blue with the owl stretching awake; the child pointing between them.',
    'Dame Hootalia, no sleep mask now, handing Hopwell a pair of stripy pink knitted mittens; both looking a little shy.',
    'Sunday sunset: Hopwell in the mittens playing softly; soft round notes floating; day animals yawning on one side, night animals waking on the other.',
    'Rabbits and ducks tucked in, eyes closed; Dame Hootalia and Dorcas flying out among the first stars, humming.',
    'The child tucked up in bed under a window full of stars; Hopwell outside on the sill, playing in his mittens; a week-calendar on the wall with Sunday circled.',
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
      ask: 'What should Hopwell take to the Grand Golden Hall, {name}: a shiny bow tie, or a lucky kazoo?',
      options: [
        {
          icon: '🎀',
          label: 'A shiny bow tie',
          line: 'Hopwell puts on a shiny bow tie, the shiniest one in the hollow.',
        },
        {
          icon: '🎺',
          label: 'A lucky kazoo',
          line: 'Hopwell packs a lucky kazoo, polished until it shines.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'What should Hopwell try first in the quiet mittens, {name}: the big drum, or the knee cymbals?',
      options: [
        {
          icon: '🥁',
          label: 'The big drum',
          line: 'Hopwell taps the big drum in the quiet mittens. Pmm. Soft as a pillow.',
        },
        {
          icon: '🔔',
          label: 'The knee cymbals',
          line: 'Hopwell taps the knee cymbals in the quiet mittens. Tsss. Soft as a whisper.',
        },
      ],
    },
  ],
} satisfies StarterStory;
