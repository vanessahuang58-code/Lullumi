import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Loop-de-loop!” “Hoo. Hi, {name}.”',
  '“A sprout!” “Hmm… hoo.”',
  '“It gets st—” “Later!”',
  '“Owl worries!” Ha ha!',
  'A sign! A perch!',
  '“Shiny!” “Don’t—” Gone!',
  '“Uh-oh. Stuck!”',
  'Plop! Plop! All stuck!',
  '“Quick!” “Not quick.”',
  'Wiggle… stickier!',
  '{name} sees a slow snail.',
  'Slow… slow… free!',
  '“You told us.” “Hoo.”',
  '“Not later. NOW!”',
  '“I’m listening.” “Hoo.”',
  '“Goodnight.” “Fast!” Shh.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Look at me! Loop-de-loop!” says Swoopsy. He’s a little bird, and he’s very fast. Owl is very slow. “Hoo,” she says. “Hi, {name}.”',
  'They all live in a big old tree. Owl sees something small by the roots. “Hmm… hoo. Look, Swoopsy. It’s a tiny plant.”',
  '“It’s gluevine,” says Owl. “When it gets big, it gets very st—” “Tell me later!” says Swoopsy. And off he goes!',
  '“Pull it up while it’s small,” Owl tells the birds. They laugh. “You worry too much, Owl!” they say.',
  'So Owl makes a sign. It says PULL UP THE VINE. But the birds just sit on it. “What a nice place to sit!”',
  'Now it’s summer. The vine is big! It has shiny berries. “Ooh!” says Swoopsy. “Don’t…” says Owl. But he’s gone again.',
  'It’s bedtime. Swoopsy lands on the vine. Squelch! It’s as sticky as glue! “Uh-oh. Owl? I’m stuck!”',
  'Two birds try to pull him off. Plop! Plop! Now they’re stuck too!',
  '“Owl, help! Quick!” they say. “Hmm… hoo,” says Owl. “Not quick.” “NOT QUICK?” says Swoopsy.',
  'Swoopsy wiggles fast. “Now it’s worse!” “If you pull fast, it sticks more,” says Owl.',
  '{name} sees a snail on the vine. He goes so slowly that he doesn’t get stuck! “Look! We have to go slow!”',
  'So Owl pulls off one feather at a time. Slowly, slowly… Swoopsy is free! Then she helps the other birds.',
  '“You told us when it was tiny,” says Swoopsy. “I should have listened.” “Hoo,” says Owl. “Yes.”',
  'They all pull up the big, sticky vine. Then Swoopsy sees a tiny new one. He doesn’t say later. “NOW!” Pop! He pulls it up.',
  'Swoopsy sits still next to Owl. “Tell me something,” he says. “I’m listening.” “Hoo,” says Owl. “The moon is up.”',
  '“Goodnight,” says Owl. She says it fast this time! “Wow!” says Swoopsy. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Loop-de-loop!” Swoopsy the finch lands upside down, as always. “Hi, {name}!” Granny Hootle the owl blinks. “Hmm… hmm… hoo. Hello.”',
  'Owl looks down at the roots of the Nest Oak. “Hmm… hmm… hoo. Swoopsy. See that sprout?” “Tiny!” says Swoopsy. “Cute!”',
  '“It’s gluevine. When it grows, it gets very st—” “Tell me later!” says Swoopsy, and loops away.',
  'Swoopsy tells the other birds. They laugh. “Owl worries about pebbles!” “Hmm… hoo. Pull it up while it’s small.” “Later!”',
  'So Owl paints a sign: PULL UP THE GLUEVINE. The birds sit on it. “What a great perch!” says Swoopsy.',
  'All summer the vine climbs the tree. Shiny silver berries! “Ooh!” says Swoopsy. “Hmm… hmm… don’t—” But Swoopsy is gone.',
  'At bedtime, Swoopsy loops into the tree and lands upside down, right on the gluevine. “Uh-oh. Owl? I’m stuck.”',
  'Chirpkin and Dottle the sparrows pull him. Plop! Plop! “Now WE’RE stuck!” A robin helps. Plop! “We’re ALL stuck!”',
  '“Granny Hootle! Help! Quick!” Owl flaps down. “Hmm… hmm… hoo. Not quick.” “NOT QUICK?!”',
  'Swoopsy wiggles fast. Squelch. “It’s worse!” “Hoo. Sticky things don’t like fast. The faster you pull, the more they stick.”',
  '{name} spots a snail sliding slowly over the vine, not stuck at all. “Look! The snail goes slow!” “Hmm. Yes. Clever.”',
  'So, slowly, slowly, Owl peels one feather at a time. “One… two… three…” Swoopsy is free. Then Chirpkin. Then Dottle.',
  '“You told us,” says Swoopsy quietly. “Back when it was tiny.” “Hoo. I did.” “And I said later.” “You did.”',
  'Everyone tugs out the big, sticky vine and rolls it far away. Then Swoopsy sees a new tiny sprout. “Not later. NOW!” Pop!',
  'Swoopsy sits still beside Owl. No loops. “Tell me something, Granny Hootle. All of it. I’m listening.” “Hmm… hoo. The moon is up.”',
  'Swoopsy lands in his nest the right way up. “Goodnight,” says Owl, fast for once. “Wow!” whispers Swoopsy. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Up in the Nest Oak, “Loop-de-loop!” Swoopsy the finch lands upside down, as always, his red head feathers sticking up. “Hi, {name}!” Granny Hootle the owl blinks slowly. “Hmm… hmm… hoo. Hello.”',
  'Owl peers down at the roots. She always thinks for a long time before she speaks. “Hmm… hmm… hoo. Swoopsy. Do you see that sprout?” “That tiny thing?” says Swoopsy. “It’s cute!”',
  '“It’s gluevine,” says Owl. “When it grows, its berries get very st—” “Tell me later!” says Swoopsy, and he loops away before she can finish. Owl’s warnings are much too slow for him.',
  'Swoopsy tells the other birds. They all laugh. “Owl worries about pebbles!” “And puddles!” Owl sighs. “Hmm… hoo. Pull it up while it’s small. One little tug.” “Later!” they sing.',
  'So Owl paints a big sign: PULL UP THE GLUEVINE. It takes her three days. The birds love it. They sit on it in a row. “What a great perch!” says Swoopsy.',
  'All summer long, the gluevine climbs up and up the tree. It grows shiny silver berries. “Ooh, shiny!” says Swoopsy. “Hmm… hmm… don’t—” says Owl. But Swoopsy is already gone.',
  'At bedtime, Swoopsy does his best loop-de-loop into the tree and lands upside down, right on the gluevine. Squish. He tugs. Nothing. “Um. Granny Hootle? I think I’m stuck.”',
  'Chirpkin and Dottle the sparrows fly over to pull him free. Plop! Plop! “Oh no, now WE’RE stuck!” A robin tries to help. Plop! “We’re ALL stuck!” they wail.',
  '“Granny Hootle! Help! Quick!” Owl flaps down and lands softly. “Hmm… hmm… hoo. Not quick.” Swoopsy’s beak drops open. “NOT QUICK?! What do you mean, NOT QUICK?!”',
  'Swoopsy wiggles as fast as he can. Squelch. “It’s worse!” “Hoo. Sticky things don’t like fast,” says Owl. “The faster you pull, the more they hold on.”',
  '{name} watches closely and spots a snail sliding slowly over the gluevine, not stuck at all. “Look! The snail goes slow, and it doesn’t stick!” Owl nods. “Hmm. Yes. Very clever.”',
  'So Owl does what Owl does best. Slowly, slowly, she peels one feather at a time. “One… two… three…” Swoopsy is free. Then Chirpkin. Then Dottle. Then the robin.',
  '“You told us,” says Swoopsy quietly. “Back when it was tiny. One little tug.” “Hoo. I did.” Swoopsy hangs his head. “And I said later.” Owl pats him. “You did.”',
  'Now everyone has to tug together to pull out the great big vine. They roll it far away to the rocks. Then Swoopsy spots a brand-new tiny sprout. “Not later. NOW!” Pop!',
  'Swoopsy sits very still beside Owl. No loops. “Tell me something, Granny Hootle. All of it. Take as long as you like. I’m listening.” Owl thinks. “Hmm… hmm… hoo. The moon is up.”',
  'For the first time ever, Swoopsy lands in his nest the right way up. “Goodnight,” says Owl, fast for once. “Wow!” whispers Swoopsy. “That was quick!” “Hoo.” Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Up in the Nest Oak, on a little moon called Glimmerdell, “Loop-de-loop!” Swoopsy the finch lands upside down, as always, his red feathers sticking up. “Hi, {name}!” Granny Hootle the owl blinks slowly. “Hmm… hmm… hoo. Hello.”',
  'Owl peers down at the roots. She always thinks for a long, long time before she speaks. “Hmm… hmm… hoo. Swoopsy. Do you see that sprout down there?” “That teeny thing?” says Swoopsy. “It’s cute!”',
  '“It’s gluevine,” says Owl. “When it grows, its berries get very, very st—” “Tell me later!” says Swoopsy, and he loops away before she can finish. Owl’s warnings are always much too slow for him.',
  'Swoopsy tells the other birds. They all laugh. “Owl worries about pebbles!” “And puddles!” “And clouds!” Owl sighs. “Hmm… hoo. Pull it up while it’s small. One little tug, that’s all.” “Later!” they sing.',
  'So Owl paints a big, careful sign: PULL UP THE GLUEVINE. It takes her three whole days. The birds love it. They sit on it in a neat row and sing. “What a great perch!” says Swoopsy.',
  'All summer long, the gluevine climbs up and up the old tree, curling round every branch. It grows fat, shiny silver berries. “Ooh, shiny!” says Swoopsy. “Hmm… hmm… don’t—” says Owl. But Swoopsy is already gone.',
  'At bedtime, Swoopsy does his very best loop-de-loop into the tree and lands upside down, right on the gluevine. Squish. He tugs. Nothing. He tugs harder. Nothing. “Um. Granny Hootle? I think I’m stuck.”',
  'Chirpkin and Dottle the sparrows fly over to pull him free. Plop! Plop! “Oh no, now WE’RE stuck!” A kind robin tries to help them. Plop! “We’re ALL stuck!” they wail, in a sticky, feathery heap.',
  '“Granny Hootle! Help! Quick!” Owl flaps down and lands softly on a branch. “Hmm… hmm… hoo. Not quick.” Swoopsy’s beak drops open. “NOT QUICK?! What do you mean, NOT QUICK?!”',
  'Swoopsy wiggles as fast as he possibly can. Squelch. Squelch. “It’s getting worse!” “Hoo. Sticky things don’t like fast,” says Owl calmly. “The faster you pull, the tighter they hold on.”',
  '{name} watches very closely and spots a snail sliding slowly over the gluevine, not stuck at all, not even a little. “Look! The snail goes slow, and it doesn’t stick!” Owl nods. “Hmm. Yes. Very clever indeed.”',
  'So Owl does what Owl does best. Slowly, slowly, she peels one feather at a time, the way the snail slides. “One… two… three…” Swoopsy is free. Then Chirpkin. Then Dottle. Then the kind robin.',
  '“You told us,” says Swoopsy quietly. “Back when it was tiny. One little tug.” “Hoo. I did.” Swoopsy hangs his head. “And I said later.” Owl tucks him under her soft wing. “You did.”',
  'Now it takes every bird in the wood, tugging together, to pull out the great big vine. They roll it far away to the rocks, where nobody nests. Then Swoopsy spots a brand-new tiny sprout. “Not later. NOW!” Pop!',
  'Swoopsy sits very still beside Owl. No loops at all. “Tell me something, Granny Hootle. All of it. Take as long as you like. I’m listening.” Owl thinks and thinks. “Hmm… hmm… hoo. The moon is up.”',
  'For the first time ever, Swoopsy lands in his nest the right way up. “Goodnight,” says Owl, fast for once. “Wow!” whispers Swoopsy. “That was really quick!” “Hoo.” The Nest Oak goes still. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Up in the Nest Oak, on a little moon called Glimmerdell, “Loop-de-loop!” Swoopsy the finch lands upside down, as always, his red head feathers sticking up like a brush. “Hi, {name}!” Granny Hootle the owl, big and grey and round as a teapot, blinks slowly. “Hmm… hmm… hoo. Hello.”',
  'Owl peers down at the roots. She always thinks for a long, long time before she speaks, and she never wastes a word. “Hmm… hmm… hoo. Swoopsy. Do you see that sprout down there?” “That teeny thing?” says Swoopsy. “It’s cute!”',
  '“It’s gluevine,” says Owl. “When it grows, its berries get very, very st—” “Tell me later!” says Swoopsy, and he loops away before she can finish her sentence. Owl’s warnings are always much, much too slow for him.',
  'Swoopsy tells the other birds about the sprout. They all laugh. “Owl worries about pebbles!” “And puddles!” “And clouds!” Owl sighs a long owl sigh. “Hmm… hoo. Pull it up while it’s small. One little tug, that’s all.” “Later!” they sing.',
  'So Owl paints a big, careful sign in her very neatest letters: PULL UP THE GLUEVINE. It takes her three whole days. The birds love it. They sit on it in a neat row and sing their evening songs. “What a great perch!” says Swoopsy.',
  'All summer long, the gluevine climbs up and up the old tree, curling round every branch like a ribbon. It grows fat, shiny silver berries that wink in the moonlight. “Ooh, shiny!” says Swoopsy. “Hmm… hmm… don’t—” says Owl. But Swoopsy is already gone.',
  'At bedtime, Swoopsy does his very best loop-de-loop into the tree and lands upside down, as usual, right on the gluevine. Squish. He tugs. Nothing. He tugs harder. Still nothing. “Um. Granny Hootle? I think I might be a little bit stuck.”',
  'Chirpkin and Dottle the sparrows fly over to pull him free. Plop! Plop! “Oh no, now WE’RE stuck!” A kind robin hurries to help them. Plop! “We’re ALL stuck!” they wail together, in one sticky, feathery, upside-down heap.',
  '“Granny Hootle! Help! Quick!” Owl flaps down through the dark and lands softly on a branch. “Hmm… hmm… hoo. Not quick.” Swoopsy’s beak drops wide open. “NOT QUICK?! What do you mean, NOT QUICK?! Quick is the best thing!”',
  'Swoopsy wiggles and wriggles as fast as he possibly can. Squelch. Squelch. Squelch. “It’s getting worse!” “Hoo. Sticky things don’t like fast,” says Owl, calm as a pond. “The faster you pull, the tighter they hold on to you.”',
  '{name} watches very closely and spots a little snail sliding slowly over the gluevine, not stuck at all, not even one tiny bit. “Look! The snail goes slow, and it doesn’t stick!” Owl nods her big round head. “Hmm. Yes. Very clever indeed.”',
  'So Owl does what Owl does best: she takes her time. Slowly, slowly, she peels one feather at a time, gentle as the snail. “One… two… three…” Swoopsy is free. Then Chirpkin. Then Dottle. Then the kind robin, who says thank you twice.',
  '“You told us,” says Swoopsy quietly. “Back when it was tiny. One little tug.” “Hoo. I did.” Swoopsy hangs his head so low his red feathers droop. “And I said later.” Owl tucks him under her soft grey wing. “You did. And now you know.”',
  'Now it takes every single bird in the wood, tugging together, to pull out the great big vine. They roll it far away to the rocks, where nobody nests. Then Swoopsy spots a brand-new tiny sprout by the roots. “Not later. NOW!” Pop! One little tug.',
  'Swoopsy sits very still beside Owl on the high branch. No loops at all. “Tell me something, Granny Hootle. All of it. Take as long as you like. I’m listening.” Owl thinks and thinks and thinks. “Hmm… hmm… hoo. The moon is up.”',
  'For the very first time ever, Swoopsy lands in his nest the right way up. “Goodnight,” says Owl, fast for once. “Wow!” whispers Swoopsy. “That was really, really quick!” “Hoo.” The Nest Oak goes still and silver. Goodnight, {name}.',
];

export default {
  id: 'granny-hootle-says-hmm',
  title: 'Granny Hootle Says Hmm (and Swoopsy Says Later)',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'slow-down', 'pile-up'],
  source: { tale: 'The Owl and the Birds', origin: "Aesop's Fables (Townsend no. 250)" },
  blurb:
    'Granny Hootle thinks before she speaks. For a long time. Swoopsy the finch can’t wait that long, so nobody hears her warning about the tiny gluevine sprout… until bedtime, when the whole tree is stuck and slow turns out to be exactly the right speed.',
  lesson: 'Listen to a wise warning while the problem is still small.',
  artStyle:
    'Soft watercolor and colored pencil on warm cream paper, with gentle moonlit washes that grow darker and quieter toward the end. Glimmerdell is a little moon with a lilac sky, two faraway ringed planets and one enormous old oak, the Nest Oak, full of tiny round nests. Palette: dusky violet, moss green, owl grey, finch red and pale silver for the gluevine berries and the moon. Granny Hootle is a big, round, grey owl shaped like a teapot, with half-closed sleepy amber eyes and a small white feather bib; she always sits very still. Swoopsy is a tiny brown finch with a bright red head whose feathers stick up like a brush, drawn mid-loop or upside down on nearly every page, with little curly motion lines. Chirpkin and Dottle are plump brown sparrows, the robin has an orange chest. The gluevine is a curly green vine with fat, shiny silver berries and gleaming sticky strands. The snail has a striped lemon shell. Tender, funny and calm.',
  scenes: [
    'Dusk on the Nest Oak: Swoopsy looping and landing upside down beside Granny Hootle, who blinks slowly; the child on a low branch waving.',
    'Granny Hootle peering down at a tiny curly sprout at the roots; Swoopsy hanging upside down looking at it, delighted.',
    'Owl mid-sentence with her beak open; Swoopsy already looping away, curly motion lines trailing.',
    'A row of birds laughing on a branch; Swoopsy flapping his wings dramatically; Owl sighing.',
    'Owl’s big careful sign PULL UP THE GLUEVINE stuck in the ground, with birds sitting along its top edge singing.',
    'Summer: the gluevine curling up the trunk with fat silver berries; Swoopsy zooming toward them; Owl reaching out one wing.',
    'Moonlight: Swoopsy upside down on the gluevine, tail and feet stuck, looking sheepish.',
    'A sticky, feathery heap: Swoopsy, Chirpkin, Dottle and the robin all stuck on the vine, wailing.',
    'Owl landing softly in the dark; Swoopsy’s beak wide open in disbelief.',
    'Swoopsy wiggling hard with squelch lines; the sticky strands stretching tighter; Owl calm.',
    'The child crouching, pointing at a striped snail sliding slowly over the vine, not stuck.',
    'Owl gently peeling one feather at a time, counting; birds popping free one by one.',
    'Swoopsy tucked under Owl’s soft grey wing, head hanging, red feathers drooping.',
    'All the birds tugging the big vine together and rolling it to the rocks; Swoopsy popping out a new tiny sprout.',
    'Swoopsy sitting perfectly still beside Owl on a high branch, both looking up at the rising moon.',
    'Night: Swoopsy asleep the right way up in his round nest; Owl’s eyes closing; the oak silver and still; the child yawning below.',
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
      ask: 'Swoopsy zoomed off! Should {name} call him back, or fly after him?',
      options: [
        {
          icon: '📣',
          label: 'Call him back',
          line: '“Come back, Swoopsy!” calls {name}. But Swoopsy is already gone.',
        },
        {
          icon: '🪽',
          label: 'Fly after him',
          line: '{name} hurries after Swoopsy, all the way to the top branches.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Where should Owl start, {name}: one tail feather, or one wing feather?',
      options: [
        {
          icon: '🪶',
          label: 'A tail feather',
          line: '“A tail feather first,” says {name}. Owl nods.',
        },
        {
          icon: '🕊️',
          label: 'A wing feather',
          line: '“A wing feather first,” says {name}. Owl nods.',
        },
      ],
    },
  ],
} satisfies StarterStory;
