import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Judges, {name}!',
  'Twirl! TEN!',
  'Hic-HAW!',
  'Five, six, seven…',
  '“Uh-oh,” says Granny.',
  'Jump! SPLASH!',
  'Spin! Tangle!',
  'Sad corner.',
  'Where’s Pompadoodle?',
  'Look, Cordelia!',
  'Splish! Got her!',
  'This way home.',
  'Hooray!',
  'Ten, ten, ten!',
  'My ten?',
  'Goodnight, barn.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is at a farm with Granny. All the animals are having a dance! “Granny, let’s give them points!” says {name}.',
  'First comes Pompadoodle, a tiny dog. She spins and spins. Then she jumps on the farmer’s lap. He hugs her! {name} gives her a TEN!',
  '“Hic-HAW!” That’s Dunmore the donkey. “Granny, why does he have the hiccups?” “He’s jealous,” says Granny. “He wants a hug too.”',
  'Cordelia is a camel with long, long legs. She wants to spin like Pompadoodle. Wobble, wobble! It’s not so easy.',
  'Dunmore looks at the farmer’s lap. He wants to jump on it too! But he’s a big donkey. “Uh-oh,” says Granny.',
  'Dunmore runs and JUMPS! CREAK! The chair falls over. SPLASH! The farmer gets milk all over him!',
  'Now Cordelia spins and spins. Her long legs get all mixed up. Oh no! She’s all tangled in the party lights!',
  'Dunmore and Cordelia feel bad. They sit in the corner. “It’s hard to be just like someone else,” says Granny.',
  '“Where’s Pompadoodle?” shouts the farmer. She ran after a moth! Now she’s out in the dark all alone!',
  '“Who can see far away?” asks {name}. Cordelia can! She’s so tall. She stretches up. “There she is! By the water!”',
  'Pompadoodle is stuck on a rock in the water. Her legs are too short to get back. But Dunmore is big and strong! He carries her out.',
  'It’s so dark. But Cordelia has long legs, and she never trips. She shows them all the way home.',
  'Everybody claps! The farmer gives Dunmore a big hug. He’s standing up this time! “Good job, Dunmore!”',
  '{name} gives out new points. Dunmore gets a TEN for carrying. Cordelia gets a TEN for seeing far away!',
  '“Granny, what do I get a ten for?” asks {name}. “For being you,” says Granny.',
  'The lights go out in the barn. Hic! Dunmore has one last tiny hiccup. Goodnight, barn. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It’s Barn Dance night at Moonacre Farm. “Granny, let’s be the judges!” says {name}, waving paper scorecards. “Ooh, yes,” says Granny Uppleby.',
  'Pompadoodle the tiny poodle twirls on her back legs, then hops into Farmer Tibbs’s lap. Cuddles! Biscuits! {name} holds up TEN.',
  '“Hic-HAW!” “Granny, why is Dunmore hiccuping?” “Those are jealous hiccups. He carried all the hay, and nobody clapped.”',
  'Behind the barn, Cordelia the camel is copying the twirl. “And a five, six, seven, eight!” Wobble. “Granny, is she dancing?” “She’s trying.”',
  'Dunmore has a plan. If he hops into a lap, he’ll get biscuits too. “Uh-oh,” says Granny. “Should we stop him?” asks {name}.',
  'Dunmore trots, hiccups and LEAPS into Farmer Tibbs’s lap. CREAK! The chair tips. Farmer Tibbs lands in the hay. SPLASH! A milk bucket!',
  'Now Cordelia twirls. “Five, six, seven…” Her long legs knot. She spins like a top and gets wrapped up in the party lights.',
  'Dunmore and Cordelia sit in the corner, droopy. Granny sits down with them. “Copying is tricky, isn’t it?” They sigh.',
  'Then Farmer Tibbs shouts, “Where’s Pompadoodle?” She twirled out the door after a moth, into the dark meadow!',
  '“Who can see far?” asks {name}. Everyone looks at Cordelia. She stretches up tall. “There! A white pom-pom, by the stream!”',
  'Pompadoodle is stuck on a stepping stone. Her legs are too short! Dunmore wades in, strong and steady. Splish. He carries her out.',
  'In the dark, Cordelia leads the way home. Her long legs never trip. {name} and Granny follow with a lantern.',
  'Back in the barn, everyone cheers. Farmer Tibbs gives Dunmore a hug, standing up. “A donkey by my side is better than in my lap!”',
  '{name} makes new scorecards. Best Carrier: Dunmore, TEN. Best Looker-Outer: Cordelia, TEN. Best Twirler: Pompadoodle, TEN.',
  'Walking to the farmhouse, {name} asks, “Granny, what’s my ten?” Granny smiles. “Being exactly you. Ten out of ten.”',
  'In the barn, the lanterns go out. Cordelia chews slowly. Dunmore gives one last tiny hiccup. Hic. Goodnight, barn. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It’s Barn Dance night at Moonacre Farm, under the big round moon. “Granny, let’s be the judges!” says {name}, waving paper scorecards. “Ooh, yes,” says Granny Uppleby. “I’ll do the serious face.”',
  'Pompadoodle, a tiny fluffy poodle with a pink bow, twirls on her back legs, then hops into Farmer Tibbs’s lap. Cuddles! Biscuits! Everyone claps. {name} holds up a TEN. Granny holds up her ten upside down.',
  '“Hic-HAW!” “Granny, why is Dunmore hiccuping?” “Those are jealous hiccups, love. He carried every hay bale and hung every lantern, and nobody clapped once.” “Hic-HAW,” says Dunmore, very sadly.',
  'Behind the barn, Cordelia the camel is copying the twirl. “And a five, six, seven, eight!” Wobble. Wobble. Crash. “Granny, is Cordelia dancing?” “She’s trying very hard to be a poodle.”',
  'Dunmore has a plan. If he hops into Farmer Tibbs’s lap, he’ll get cuddles and biscuits too. “Oh dear,” says Granny. “Should we stop him?” asks {name}. “Some things a donkey has to find out.”',
  'Dunmore trots, hiccups and LEAPS into Farmer Tibbs’s lap. CREAK! The rocking chair rocks right over. Farmer Tibbs lands softly in the hay. SPLASH! A milk bucket lands on Dunmore’s head. “What’s his score, Granny?” “A splash.”',
  'Now it’s Cordelia’s turn. “Five, six, seven…” Her long legs knot like spaghetti. She spins like a top, round and round, and gets wrapped up in the party lights like a present. “Eight,” she says, upside down.',
  'Dunmore and Cordelia sit in the corner, droopy and dripping and tangled. Granny sits down with them on a hay bale. “Copying is tricky, isn’t it?” Dunmore sighs. Cordelia sighs. Their sighs blow the straw about.',
  'Then Farmer Tibbs shouts, “Where’s Pompadoodle?” Everyone looks. The barn door is open. She twirled out after a moth, into the dark meadow, where the grass is taller than she is.',
  '“Who can see really far?” asks {name}. Everyone turns to look at Cordelia. She stops chewing and stretches up, up, taller than the barn roof. “There! A little white pom-pom, down by the stream!”',
  'Pompadoodle is stuck on a stepping stone in the middle of the stream. Her legs are much too short to jump back. Dunmore wades straight in, strong and steady. Splish, splosh. He carries her out on his back.',
  'It’s very dark now. Cordelia leads the way home with her long, slow, careful steps. Her legs never trip, not once. {name} and Granny follow behind with a lantern, holding hands.',
  'Back in the barn, everyone cheers. Farmer Tibbs gives Dunmore a big hug, standing up this time. “A donkey by my side,” he laughs, “is much better than a donkey in my lap.” Pompadoodle licks Dunmore’s nose.',
  '{name} and Granny make brand-new scorecards. Best Carrier: Dunmore, TEN. Best Looker-Outer: Cordelia, TEN. Best Twirler: Pompadoodle, TEN. Cordelia says, “And a five, six… actually, I’ll just sit.”',
  'Walking back to the farmhouse under the moon, {name} asks, “Granny, what’s my ten?” Granny thinks. “Being exactly you,” she says. “Nobody else can do that one. Ten out of ten.”',
  'In the barn, the lanterns go out one by one. Cordelia chews slowly. Pompadoodle curls up on a hay bale. Dunmore gives one last tiny hiccup. Hic. Goodnight, barn. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It’s Barn Dance night at Moonacre Farm, under the big round moon, and the fiddles are tuning up. “Granny, let’s be the judges!” says {name}, waving paper scorecards. “Ooh, yes,” says Granny Uppleby. “I’ll do the serious face.”',
  'Pompadoodle, a tiny fluffy poodle with a pink bow and a pom-pom tail, twirls on her back legs, then hops into Farmer Tibbs’s lap. Cuddles! Biscuits! Everyone claps. {name} holds up a TEN. Granny holds up her ten upside down.',
  '“Hic-HAW!” “Granny, why is Dunmore hiccuping?” “Those are jealous hiccups, love. He carried every hay bale and hung every lantern tonight, and nobody clapped once.” “Hic-HAW,” says Dunmore, very sadly, from the doorway.',
  'Behind the barn, Cordelia the camel is copying the twirl, counting out loud like a dance teacher. “And a five, six, seven, eight!” Wobble. Wobble. Crash. “Granny, is Cordelia dancing?” “She’s trying very hard to be a poodle.”',
  'Dunmore has a plan. If he hops into Farmer Tibbs’s lap like Pompadoodle, he’ll get cuddles and biscuits too. “Oh dear,” says Granny. “Should we stop him?” asks {name}. “Some things a donkey has to find out for himself.”',
  'Dunmore trots, hiccups and LEAPS into Farmer Tibbs’s lap. CREAK! The rocking chair rocks right over backwards. Farmer Tibbs lands softly in the hay. SPLASH! A milk bucket lands on Dunmore’s head. “What’s his score, Granny?” “A splash.”',
  'Now it’s Cordelia’s turn. “Five, six, seven…” Her long knobbly legs knot like spaghetti. She spins like a top, round and round and round, and gets wrapped up in the party lights like a birthday present. “Eight,” she says, upside down.',
  'Dunmore and Cordelia sit in the corner, droopy and dripping and tangled. Granny sits down with them on a hay bale. “Copying is tricky, isn’t it? It never quite fits.” Dunmore sighs. Cordelia sighs. Their sighs blow the straw about.',
  'Then Farmer Tibbs shouts, “Where’s Pompadoodle?” Everyone looks. The barn door is wide open. She twirled out after a moth, into the dark meadow, where the grass is much taller than she is. Nobody can see her anywhere.',
  '“Who can see really far?” asks {name}. Slowly, everyone turns to look at Cordelia. She stops chewing and stretches up, up, up, taller than the barn roof. “There! A little white pom-pom, down by the stream!”',
  'Pompadoodle is stuck on a stepping stone in the middle of the stream. Her legs are much too short to jump back. Dunmore wades straight in, strong and steady, and not one bit afraid of getting wet. Splish, splosh. He carries her out on his back.',
  'It’s very dark now, with only the moon. Cordelia leads the way home with her long, slow, careful steps. Her legs never trip, not once, not even on the bumpy bits. {name} and Granny follow behind with a lantern, holding hands.',
  'Back in the barn, everyone cheers. Farmer Tibbs gives Dunmore a big hug, standing up this time. “A donkey by my side,” he laughs, “is much better than a donkey in my lap.” Pompadoodle licks Dunmore’s nose, and his hiccups stop.',
  '{name} and Granny make brand-new scorecards with a fat crayon. Best Carrier: Dunmore, TEN. Best Looker-Outer: Cordelia, TEN. Best Twirler: Pompadoodle, TEN. Cordelia says, “And a five, six… actually, I think I’ll just sit.”',
  'Walking back to the farmhouse under the moon, {name} asks, “Granny, what’s my ten?” Granny thinks about it properly. “Being exactly you,” she says. “Nobody else in the whole world can do that one. Ten out of ten.”',
  'In the barn, the lanterns go out one by one. Cordelia chews slowly, slowly. Pompadoodle curls up on a hay bale. Dunmore gives one last, tiny, sleepy hiccup. Hic. Goodnight, barn. Goodnight, moon. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It’s Barn Dance night at Moonacre Farm, under the big round moon, and the cricket fiddlers are tuning up. “Granny, let’s be the judges!” says {name}, waving a stack of paper scorecards. “Ooh, yes,” says Granny Uppleby. “I’ll do my very serious face.”',
  'Pompadoodle, a tiny fluffy poodle with a pink bow and a pom-pom tail, twirls on her back legs, then hops neatly into Farmer Tibbs’s lap. Cuddles! Biscuits! Everyone claps. {name} holds up a TEN. Granny holds up her ten upside down, on purpose.',
  '“Hic-HAW!” “Granny, why is Dunmore hiccuping?” “Those are jealous hiccups, love. He carried every hay bale and hung every lantern tonight, and nobody clapped for him once.” “Hic-HAW,” says Dunmore, very sadly, from the doorway, with straw in his tuft.',
  'Behind the barn, Cordelia the camel is copying the twirl, counting out loud like a strict dance teacher. “And a five, six, seven, eight!” Wobble. Wobble. Crash. “Granny, is Cordelia dancing?” “I think she’s trying very hard to be a poodle.”',
  'Dunmore has a plan. If he hops into Farmer Tibbs’s lap like Pompadoodle does, he’ll get cuddles and biscuits too. “Oh dear,” says Granny. “Should we stop him?” asks {name}. “Some things,” says Granny, “a donkey has to find out for himself.”',
  'Dunmore trots, hiccups and LEAPS into Farmer Tibbs’s lap. CREAK! The rocking chair rocks right over backwards. Farmer Tibbs lands softly in a pile of hay, boots in the air. SPLASH! A milk bucket lands on Dunmore’s head. “What’s his score, Granny?” “A splash.”',
  'Now it’s Cordelia’s turn. “Five, six, seven…” Her long, knobbly legs knot like spaghetti. She spins like a top, round and round and round, and gets wrapped up in the party lights like an enormous, blinking birthday present. “Eight,” she says, upside down.',
  'Dunmore and Cordelia sit in the corner, droopy and dripping and tangled. Granny sits down with them on a hay bale and picks the lights off Cordelia, one by one. “Copying is tricky, isn’t it? It never quite fits.” They sigh so hard the straw blows about.',
  'Then Farmer Tibbs shouts, “Where’s Pompadoodle?” Everyone looks round. The barn door is wide open. She twirled out after a moth, into the dark meadow, where the grass is much taller than she is. Nobody can see her anywhere, not even her bow.',
  '“Who can see really far?” asks {name}. Slowly, everyone turns to look at Cordelia. She stops chewing and stretches up, up, up, taller than the barn roof, taller than the weathervane. “There! A little white pom-pom, down by the stream!”',
  'Pompadoodle is stuck on a slippery stepping stone in the middle of the stream. Her legs are much too short to jump back. Dunmore wades straight in, strong and steady and not one bit afraid of getting wet. Splish, splosh. He carries her out on his broad back.',
  'It’s very dark now, with only the moon to see by. Cordelia leads the way home with her long, slow, careful steps. Her legs never trip, not once, not even on the bumpy, molehilly bits. {name} and Granny follow behind with a swinging lantern, holding hands.',
  'Back in the barn, everyone cheers. Farmer Tibbs gives Dunmore a great big hug, standing up this time. “A donkey by my side,” he laughs, “is much better than a donkey in my lap.” Pompadoodle licks Dunmore’s nose, and his hiccups stop completely.',
  '{name} and Granny make brand-new scorecards with a fat purple crayon. Best Carrier: Dunmore, TEN. Best Looker-Outer: Cordelia, TEN. Best Twirler: Pompadoodle, TEN. Cordelia says, “And a five, six, seven… actually, I think I’ll just sit down.”',
  'Walking back to the farmhouse under the moon, swinging the lantern, {name} asks, “Granny, what’s my ten?” Granny thinks about it properly. “Being exactly you,” she says. “Nobody else in the whole wide world can do that one. Ten out of ten.”',
  'In the barn, the lanterns go out one by one. Cordelia chews slowly, slowly, slower. Pompadoodle curls up in a fluffy ball on a hay bale. Dunmore gives one last, tiny, sleepy hiccup. Hic. Goodnight, barn. Goodnight, moon. Goodnight, {name}.',
];

export default {
  id: 'dunmore-haybottom-has-the-jealous-hiccups',
  title: 'Dunmore Haybottom Has the Jealous Hiccups',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'family-talk',
  touches: ['pretend-turns-real', 'big-little-moments', 'oops-to-wow'],
  source: {
    tale: 'The Ass and the Lapdog + The Camel Who Danced',
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    '{name} and Granny Uppleby are playing judges at the Barn Dance, and the tiny poodle gets a ten for twirling into laps. So Dunmore the donkey tries the lap (SPLASH) and Cordelia the camel tries the twirl (tangle). Then the poodle goes missing in the dark, and it turns out the farm needs exactly what Dunmore and Cordelia already are.',
  lesson:
    'Copying someone else doesn’t fit. The things you are already good at are your very own ten out of ten.',
  artStyle:
    'Soft watercolor and colored-pencil illustrations with warm lamplight glows, gentle wobbly outlines and visible paper grain, moving from a golden, busy Barn Dance to a deep blue moonlit meadow and finally to a dim, cosy, sleepy barn. Moonacre Farm has a big red barn with a weathervane, strings of round party lights, hay bales, a rocking chair, a tall round moon and a little stream with stepping stones in a meadow of silvery tall grass. Palette of barn red, honey gold, hay yellow, moonlit blue and soft cream. Granny Uppleby is a small, round, twinkly grandmother with silver hair in a bun with a pencil stuck through it, a patchwork cardigan and red wellies. Farmer Tibbs is a tall, bony, cheerful farmer with a ginger beard and a checked shirt. Pompadoodle is a tiny white poodle with clipped pom-poms, a pink bow and a pom-pom tail, always mid-twirl. Dunmore Haybottom is a big, shaggy, chocolate-brown donkey with a mane tuft that sticks straight up like a paintbrush, kind droopy eyes, and little “hic” bubbles that pop out whenever he is jealous; after the splash he wears a dented milk bucket for a page. Cordelia Humpkins is a tall, knobbly-kneed, honey-colored camel with one hump, striped knitted legwarmers on all four legs, and a slow, steady chewing mouth; when she dances she counts out loud in speech bubbles. The child and Granny hold up paper scorecards with big numbers. Every tumble is soft: hay, water, lights; nobody is hurt.',
  scenes: [
    'Moonacre Farm on Barn Dance night: the child and Granny Uppleby on a hay bale holding paper scorecards, the red barn glowing with party lights under a huge moon.',
    'Pompadoodle the poodle mid-twirl, then curled in Farmer Tibbs’s lap with a biscuit; animals clapping; the child holding up TEN and Granny holding hers upside down.',
    'Dunmore the donkey in the doorway with straw in his tuft and “hic” bubbles popping, a stack of hay bales and lanterns he carried behind him; the child whispering to Granny.',
    'Behind the barn: Cordelia the camel in striped legwarmers trying to twirl on two legs, counting “five, six, seven, eight” in speech bubbles, wobbling; the child and Granny peeking round the corner.',
    'Dunmore eyeing Farmer Tibbs’s lap with a determined face and a hiccup; Granny with her hand over her eyes; the child half-standing to stop him.',
    'Dunmore mid-leap into the rocking chair, the chair tipping backwards, Farmer Tibbs’s boots in the air in the hay, a milk bucket landing on Dunmore’s head with a soft splash.',
    'Cordelia spinning like a top, legs knotted, wrapped in glowing party lights like a present, upside down.',
    'Dunmore, dripping, and Cordelia, tangled, sitting in a corner on a hay bale; Granny between them picking off the lights; straw blowing from their sighs.',
    'The open barn door, a moth fluttering out into the dark meadow, a pink bow just visible in tall silver grass; Farmer Tibbs calling with cupped hands.',
    'Cordelia stretching up taller than the barn roof and weathervane, looking far out over the moonlit meadow; the child pointing; tiny white pom-pom glowing by the stream.',
    'The moonlit stream: Pompadoodle on a stepping stone; Dunmore wading through the water with her riding on his back.',
    'A night procession across the meadow: Cordelia leading with long careful steps, Dunmore carrying Pompadoodle, the child and Granny behind with a lantern, holding hands.',
    'Inside the barn: everyone cheering; Farmer Tibbs hugging Dunmore standing up; Pompadoodle licking Dunmore’s nose; the last “hic” bubble popping.',
    'The child and Granny writing new scorecards with a fat purple crayon: Best Carrier, Best Looker-Outer, Best Twirler; Cordelia sitting down mid-count.',
    'The child and Granny walking hand in hand up the path to the farmhouse, lantern swinging, the barn glowing small behind them.',
    'The dim, sleepy barn: lanterns going out, Cordelia chewing slowly, Pompadoodle curled on a hay bale, Dunmore with one tiny “hic”; through the farmhouse window, the child tucked up with a TEN scorecard on the bedside table.',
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
      ask: 'Dunmore is about to jump! What should {name} do: hold up a hopeful scorecard or cover both eyes?',
      options: [
        {
          icon: '🔟',
          label: 'Hold up a scorecard',
          line: '{name} holds up a hopeful scorecard. Here he goes…',
        },
        {
          icon: '🙈',
          label: 'Cover both eyes',
          line: '{name} covers both eyes and peeks through the fingers. Here he goes…',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Everyone is home safe! How should {name} welcome Dunmore back: a big cheer or a crunchy carrot?',
      options: [
        {
          icon: '📣',
          label: 'A big cheer',
          line: '{name} leads the biggest cheer of the night.',
        },
        {
          icon: '🥕',
          label: 'A crunchy carrot',
          line: '{name} gives Dunmore a crunchy carrot, and the cheering starts.',
        },
      ],
    },
  ],
} satisfies StarterStory;
