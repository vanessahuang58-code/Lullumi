import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Big news! A potty!',
  '“Go, go, go! Know, know, know!”',
  'Teddy first! Pretend!',
  'Duck tries. Lumi tries.',
  '{name} sits. Waits.',
  'Uh-oh. A puddle.',
  '“That’s okay!”',
  'Wipe, wipe. Dry pants!',
  'Wiggle-wiggle! Tell Nana!',
  'Tinkle! YES!',
  'Parade! Oops, the closet!',
  'Flush! Bye-bye!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Little {name} has something new at home. It’s a potty! It’s as yellow as a baby duck.',
  'Nana makes up a potty rhyme. She says, “When you need to go, go, go, let your grown-up know, know, know!”',
  'Teddy goes first. He sits on a flowerpot. He’s just pretending that it’s a potty. Hooray for Teddy!',
  'Duck sits on a bucket. Lumi sits on a cookie tin. They’re all pretending too!',
  'Now it’s {name}’s turn on the real potty. {name} sits and waits and looks at a book. Nothing comes out yet. That’s okay!',
  'Later, {name} is playing with blocks. {name}’s tummy feels funny. But {name} forgets to go! Uh-oh. There’s a puddle.',
  '“That’s okay,” says Nana. She gives {name} a hug. “It happens to everyone. That’s how we learn.”',
  'They wipe up the puddle. {name} puts on dry pants. Then they say the rhyme again. “Go, go, go! Know, know, know!”',
  'At snack time, {name}’s tummy feels funny again. This time, {name} remembers the rhyme! {name} runs to tell Nana.',
  '{name} sits and waits. Then… tinkle, tinkle! {name} did it! It’s in the potty! Hooray! It’s time for a parade!',
  'Here comes the Potty Party Parade! Teddy is in front. But he goes the wrong way! He walks into the closet. Bonk!',
  'So now {name} is in front! They all go to the bathroom. {name} pushes the handle. Flush! Bye-bye!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Big news at little {name}’s house! Boom-tiddy-boom! A brand-new potty has arrived, yellow as a duckling, with a little lid that goes clack.',
  'Nana turns everything into a rhyme, even “please pass the peas.” So of course she has a potty rhyme. Say it loud! “When you need to go, go, go, let your grown-up know, know, know!”',
  'Teddy always has to go first. He sits on an upside-down flowerpot and pretends very hard. “Hooray for Teddy!” Pretend clapping!',
  'Then Duck sits on a sand bucket, and Lumi sits on the cookie tin. Everybody is trying. Everybody is pretending.',
  'Now it’s {name}’s turn on the real potty. Sit. Wait. Read a book about trucks. Wait some more. Nothing yet. That’s okay.',
  'Later, while {name} is building a very tall tower of blocks, the tummy wiggle comes, but nobody notices. Uh-oh. A puddle.',
  '“That’s okay,” says Nana, kneeling down. “Accidents happen. That’s how everybody learns.” “I had one last Tuesday,” whispers Teddy.',
  'Wipe it up, dry pants on, all better. Then say the rhyme again, even louder: “Go, go, go! Know, know, know!”',
  'Then, at snack time, {name} feels it: a wiggle-wiggle in the tummy. The rhyme pops right into {name}’s head. {name} runs to tell Nana!',
  'Sit, wait… tinkle, tinkle, tinkle! {name} did it! In the real potty! Teddy, Duck and Lumi cheer so loud the cat runs away.',
  'Time for the Potty Party Parade! Paper crown, saucepan drum, kazoo! Teddy marches first, of course, straight into the broom closet. Bonk!',
  'So {name} leads the parade instead, all the way to the bathroom, and pushes the handle. Flush! Everybody waves: “Bye-bye! See you soon!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Big news at little {name}’s house! Boom-tiddy-boom! A brand-new potty has arrived in a big box, yellow as a duckling, with a little lid that goes clack.',
  'Nana turns everything into a rhyme, even “please pass the peas” and “where are my glasses?” So of course she has a potty rhyme. Say it loud and proud! “When you need to go, go, go, let your grown-up know, know, know!”',
  'Teddy always has to go first, at everything. He sits on an upside-down flowerpot and pretends very, very hard, with his eyes squeezed shut. “Hooray for Teddy!” Pretend clapping!',
  'Then Duck sits on a sand bucket, and Lumi sits on the cookie tin, tail curled around. Everybody is trying. Everybody is pretending. Nobody is in a hurry.',
  'Now it’s {name}’s turn on the real potty. Sit. Wait. Read a whole book about dump trucks. Wait some more. Nothing yet. That’s okay. Bodies take practice.',
  'Later, while {name} is building the tallest tower of blocks in the whole world, the tummy wiggle comes, but nobody is listening. Uh-oh. A puddle on the rug.',
  '“That’s okay,” says Nana, kneeling down with a hug. “Accidents happen. That’s how everybody learns, even me, a long time ago.” “I had one last Tuesday,” whispers Teddy.',
  'Wipe it up, dry pants on, all better, quick as that. Then everybody says the rhyme again, even louder than before: “Go, go, go! Know, know, know!”',
  'Then, right in the middle of apple-slice snack time, {name} feels it: a wiggle-wiggle in the tummy. Nana’s rhyme pops right into {name}’s head. {name} jumps up and runs to tell Nana!',
  'Sit, wait… tinkle, tinkle, tinkle! {name} did it! In the real potty, all by {name}’s own self! Teddy, Duck and Lumi cheer so loudly that the cat runs under the sofa.',
  'Time for the Potty Party Parade! Gold paper crown, saucepan drum, kazoo! Teddy marches first, of course, and leads everybody straight into the broom closet. Bonk! Mop on head.',
  'So {name} leads the parade instead, down the hall, all the way to the bathroom, and pushes the shiny handle. Flush! And everybody waves: “Bye-bye! See you soon!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Big news at little {name}’s house! Boom-tiddy-boom! A brand-new potty has arrived in a big cardboard box, yellow as a duckling, with a little lid that goes clack and a seat that’s just the right size.',
  'Nana turns everything into a rhyme, even “please pass the peas” and “where did I put my glasses?” So of course she has a potty rhyme. Say it loud, and clap on every go! “When you need to go, go, go, let your grown-up know, know, know!”',
  'Teddy always has to go first, at absolutely everything. He sits on an upside-down flowerpot and pretends very, very hard, with his eyes squeezed shut and his paws on his knees. “Hooray for Teddy!” Pretend clapping!',
  'Then Duck sits on a sand bucket, and Lumi sits on the cookie tin, tail curled neatly around. Everybody is trying. Everybody is pretending. And nobody, not one single friend, is in a hurry.',
  'Now it’s {name}’s turn on the real potty. Sit. Wait. Read a whole book about dump trucks. Wait some more. Nothing yet. That’s okay. Bodies take practice, like hopping or whistling.',
  'Later, while {name} is building the tallest tower of blocks in the whole wide world, the tummy wiggle comes, but nobody is listening for it. Uh-oh. A puddle on the rug.',
  '“That’s okay,” says Nana, kneeling down with a big hug. “Accidents happen. That’s how everybody learns, even me, a very long time ago.” “I had one last Tuesday,” whispers Teddy, helpfully.',
  'Wipe it up, dry pants on, all better, quick as that. Then everybody says the rhyme again, even louder than before, with stomping this time: “Go, go, go! Know, know, know!”',
  'Then, right in the middle of apple-slice snack time, {name} feels it: a wiggle-wiggle in the tummy, the little signal that says now. Nana’s rhyme pops right into {name}’s head, and {name} runs to tell Nana!',
  'Sit, wait… tinkle, tinkle, tinkle! {name} did it! In the real potty, all on {name}’s own! Teddy, Duck and Lumi cheer so loudly that the cat runs and hides under the sofa.',
  'Time for the Potty Party Parade! Gold paper crown, saucepan drum, kazoo and a dish-towel flag! Teddy marches first, of course, and leads everybody straight into the broom closet. Bonk! A mop lands on his head.',
  'So {name} leads the parade instead, down the hall, all the way to the bathroom, very proud. {name} pushes the shiny silver handle. Flush! And everybody waves at the potty: “Bye-bye! See you soon!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Big news at little {name}’s house! Boom-tiddy-boom! A brand-new potty has arrived in a big cardboard box, yellow as a duckling, with a little lid that goes clack and a seat that is exactly, perfectly the right size.',
  'Nana turns everything into a rhyme, even “please pass the peas” and “where in the world did I put my glasses?” So of course she has a potty rhyme. Say it loud, and clap on every go! “When you need to go, go, go, let your grown-up know, know, know!”',
  'Teddy always has to go first, at absolutely everything, even sneezing. He sits on an upside-down flowerpot and pretends very, very hard, with his eyes squeezed shut and his paws on his knees. “Hooray for Teddy!” Pretend clapping, everybody!',
  'Then Duck sits on a sand bucket, and Lumi sits on the cookie tin, tail curled neatly around like a scarf. Everybody is trying. Everybody is pretending. And nobody, not one single friend, is in a hurry at all.',
  'Now it’s {name}’s turn on the real potty. Sit. Wait. Read a whole book about dump trucks, front to back. Wait some more. Nothing yet. That’s okay. Bodies take practice, just like hopping on one foot or learning to whistle.',
  'Later, while {name} is building the tallest tower of blocks in the whole wide world, the tummy wiggle comes, but everybody is too busy watching the tower to listen for it. Uh-oh. A puddle on the rug.',
  '“That’s okay,” says Nana, kneeling down with a big, warm hug. “Accidents happen. That’s how everybody learns, even me, a very, very long time ago.” “I had one last Tuesday,” whispers Teddy, trying to be helpful.',
  'Wipe it up, dry pants on, all better, quick as that, and the tower is still standing. Then everybody says the rhyme again, even louder than before, with big stomping feet this time: “Go, go, go! Know, know, know!”',
  'Then, right in the middle of apple-slice snack time, {name} feels it: a wiggle-wiggle in the tummy, the little signal that says now, please. Nana has said that rhyme so many times that it pops right into {name}’s head. {name} runs to tell Nana!',
  'Sit, wait… tinkle, tinkle, tinkle! {name} did it! In the real potty, all on {name}’s own! Teddy, Duck and Lumi cheer so loudly, and for so long, that the cat runs and hides under the sofa until dinner.',
  'Time for the Potty Party Parade! Gold paper crown, saucepan drum, kazoo and a dish-towel flag! Teddy marches first, of course, because Teddy is always first, and leads everybody straight into the broom closet. Bonk! A mop lands on his head like a wig.',
  'So {name} leads the parade instead, down the hall, all the way to the bathroom, very proud and very noisy. {name} reaches up and pushes the shiny silver handle. Flush! And everybody waves at the little yellow potty: “Bye-bye! See you soon!”',
];

export default {
  id: 'potty-party-parade',
  title: 'The Potty Party Parade',
  mood: 'daytime',
  genre: 'funny',
  voice: 'sing-along',
  touches: ['shout-along', 'big-little-moments'],
  blurb:
    'Little {name} has a brand-new potty, Nana has a rhyme for it, and Teddy, Duck and Lumi all want a pretend turn. There’s an accident that’s totally okay, and one very big, very proud parade.',
  lesson: 'Learning takes practice, accidents are okay, and every small win deserves a cheer.',
  artStyle:
    'Warm, homey picture-book art in chunky cut-paper collage with crayon scribbles and doodled music notes, like a toddler’s favorite board book grown up: a cozy family home with a striped rug, a kitchen table with apple slices, a hallway with framed drawings, a broom closet with a floppy mop, and a bright bathroom with a little duckling-yellow potty. Nana is a round, cheerful grandmother with silver curls, big earrings and a cardigan with pockets, always mid-song with music notes around her. Teddy is a worn brown teddy bear with a patched ear who is always at the front of the line, Duck is a yellow plush duck with an orange beak, and Lumi is a small orange fox with a white-tipped tail. A gold paper crown, a saucepan drum, a kazoo and a dish-towel flag for the parade. Gentle, proud and silly, never embarrassing. Palette of sunny yellow, tomato red, teal and cream.',
  scenes: [
    'A brand-new yellow potty popping out of a cardboard box.',
    'Nana singing with arms wide; Teddy, Duck and Lumi singing along.',
    'Teddy first in line, on an upside-down flowerpot, eyes squeezed shut.',
    'Duck on a sand bucket and Lumi on a cookie tin, pretending.',
    '{name} on the potty reading a dump-truck book.',
    'A tall block tower, and {name} noticing a little puddle.',
    'Nana kneeling for a hug; Teddy whispering kindly.',
    'Dry pants on, everyone stomping and singing the song.',
    '{name} jumping up from snack time to tell Nana.',
    'Everyone cheering; the cat dashing under the sofa.',
    'Teddy leading the parade into the broom closet, a mop on his head.',
    '{name} leading the parade to the bathroom; everyone waving bye-bye.',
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
      ask: 'What sticker should {name} put on the new potty: a shiny star or a zooming rocket?',
      options: [
        {
          icon: '⭐',
          label: 'A shiny star',
          line: '{name} sticks a shiny star right on the front.',
        },
        {
          icon: '🚀',
          label: 'A zooming rocket',
          line: '{name} sticks a zooming rocket right on the front.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} play to start the parade: a drum or a horn?',
      options: [
        {
          icon: '🥁',
          label: 'A big drum',
          line: '{name} bangs a big drum. Boom, boom, BOOM!',
        },
        {
          icon: '🎺',
          label: 'A toot horn',
          line: '{name} blows a toy horn. Toot-toot-toodle-oo!',
        },
      ],
    },
  ],
} satisfies StarterStory;
