import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Letters for {name}!',
  '“I miss Righty.” Lefty',
  '“Outside, please… zzz.”',
  '“Sorry! Sorry!” Holey',
  '“PARTY!!!” Party Sock',
  '“Leave it to me!”',
  'Glitter trail! Righty!',
  'A patch. Nice!',
  'Grass! Sun! Zzz.',
  'Sock show! Dance!',
  '“Thank you, {name}!”',
  '“Signed, the Mittens.”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} opens the sock drawer. There are letters in it! The socks wrote to {name}!',
  'The first one says: “Dear {name}, I’m Lefty. Righty is gone! We are a pair, and I miss him. Love, Lefty.”',
  'The next one says: “Dear {name}, you only wear me in bed. I want to go outs… zzz.” Bedsock fell asleep!',
  'The next one says: “Dear {name}, I have a hole in my toe. I’m so sorry! Love, Holey.”',
  'The last one is full of glitter. “DEAR {name}! I WANT MORE PARTIES! AND I TOOK RIGHTY TO DANCE! LOVE, PARTY SOCK.”',
  '{name} writes back: “Dear Socks, I will help you all. Love, {name}.”',
  'First, {name} looks for Righty. Party Sock left glitter on the floor. {name} follows it. There’s Righty, stuck to a fuzzy sweater!',
  'Next, {name} sews a bright patch on Holey’s hole. “Oh! It’s nice!” says Holey.',
  'Next, {name} takes Bedsock outside. Bedsock sees grass and feels the sun! Then Bedsock takes a nap.',
  'Last, there’s a party! {name} puts on a sock show. The socks sing and dance!',
  'That night, there’s one more letter. “Dear {name}, thank you! Love, all the Socks.”',
  'The next day, there’s a new letter in the drawer. “Dear {name}, we need help too. Love, the Mittens.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '{name} opens the sock drawer and finds four little letters. One is sealed with a sticker. One is covered in glitter.',
  '“Dear {name}, my other half is missing. I hop around all day. Yours in stripes (only half of them), Lefty.”',
  '“Dear {name}, I only ever go to bed. I would love to go outs… zzz.” The letter ends in a small, sleepy smudge.',
  '“Dear {name}, sorry to bother you. My toe-hole is so big. Sorry. Sorry for saying sorry. Holey. PS Sorry for the PS.”',
  '“DEAR {name}!!! WHY SO FEW PARTIES?!! PS: I BORROWED RIGHTY FOR A DANCE!!! LOVE, PARTY SOCK.” Glitter everywhere.',
  '{name} reads every letter, twice, and writes back: “Dear Socks, I hear you. Leave it to me. Love, {name}.”',
  'Party Sock’s glitter makes a trail to the laundry basket. There’s Righty, stuck to the back of a fuzzy sweater! Lefty hops for joy.',
  '{name} sews a bright patch over Holey’s toe-hole. “Oh,” says Holey. “It’s actually… nice.” No sorry at all!',
  '{name} wears Bedsock on one hand and goes outside. Grass! A ladybug! Warm sun! Bedsock falls happily asleep.',
  'Then it’s a sock puppet show on the back of the sofa. Party Sock is the host. Holey sings. Everyone dances!',
  'That night, one last letter: “Dear {name}, THANK YOU!!! Sorry, I mean thanks. Zzz. Love, all the Socks.”',
  'And the next morning? A new envelope, from the mitten drawer. “Dear {name}, we have concerns. Signed, the Mittens.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One morning, {name} opens the sock drawer and finds four little letters tucked between the socks. One is sealed with a dinosaur sticker. One is covered in so much glitter it crunches.',
  '“Dear {name}, my other half is missing. We’ve been a pair since your third birthday. Now I hop around alone. Yours in stripes (only half of them), Left Striped Sock. Call me Lefty.”',
  '“Dear {name}, I am Fluffy Bedsock. I only ever go to bed. I have never seen grass. Just once, I would love to go outs… zzz.” The letter ends in a small, sleepy smudge.',
  '“Dear {name}, sorry to bother you. I have a hole where your big toe goes, and I’m so embarrassed. Sorry. Sorry for saying sorry. Holey. PS Sorry for the PS.”',
  '“DEAR {name}!!! WHY ARE THERE SO FEW PARTIES?!! I AM A PARTY SOCK!!! PS: I BORROWED RIGHTY FOR A DANCE ON TUESDAY!!! LOVE, PARTY SOCK.” Glitter pours out of the envelope.',
  '{name} reads every letter twice, then gets out a pencil and a piece of paper. “Dear Socks, I hear you. Every one of you. Leave it to me. Love, {name}.”',
  'Party Sock’s glitter makes a sparkly trail all the way to the laundry basket. There’s Righty, stuck to the back of a fuzzy sweater! The dryer makes static, and static makes socks cling.',
  '{name} sews a bright patch over Holey’s toe-hole, with big, careful stitches. Holey looks at it for a long time. “Oh,” says Holey. “It’s actually… nice.” And Holey doesn’t say sorry once.',
  '{name} wears Fluffy Bedsock on one hand like a puppet and goes outside. Grass! A ladybug! A puddle with the sky in it! Then Bedsock falls happily asleep in the sun.',
  'Then it’s time for a sock puppet show on the back of the sofa. Party Sock is the host, Lefty and Righty dance a tango, Holey sings a solo, and Bedsock snores the drum part.',
  'That night, one last letter: “Dear {name}, THANK YOU!!! (Party Sock.) Sorry, I mean thanks. (Holey.) Two of us say thanks. (Lefty and Righty.) Zzz. (Bedsock.) Love, all the Socks.”',
  'And the next morning? There’s a new envelope on the dresser, from the mitten drawer. It is very short. “Dear {name}, we have concerns. Signed, the Mittens.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One morning, {name} opens the sock drawer and finds four little letters tucked between the socks. One is folded very neatly. One is sealed with a dinosaur sticker. One is covered in so much glitter it crunches.',
  '“Dear {name}, my other half is missing. We have been a pair since your third birthday, and now I hop around the drawer alone. It is not the same. Yours in stripes (only half of them), Left Striped Sock. Call me Lefty.”',
  '“Dear {name}, I am Fluffy Bedsock. I only ever go to bed. I have never seen grass, or a puddle, or a bird. Just once, I would love to go outs… zzz.” The letter ends in a small, sleepy smudge.',
  '“Dear {name}, sorry to bother you. I have a hole where your big toe goes, and I am so embarrassed I hide at the back. Sorry. Sorry for saying sorry. Yours, Holey. PS Sorry for the PS.”',
  '“DEAR {name}!!! WHY ARE THERE SO FEW PARTIES?!! I AM A PARTY SOCK!!! I WAS MADE FOR PARTIES!!! PS: I BORROWED RIGHTY FOR A DANCE ON TUESDAY!!! LOVE, PARTY SOCK.” Glitter pours out of the envelope.',
  '{name} reads every letter twice, then gets out a pencil and a piece of paper with a rainbow on top. “Dear Socks, I hear you. Every single one of you. Leave it to me. Love, {name}.”',
  'Party Sock’s glitter makes a sparkly trail all the way to the laundry basket. And there’s Righty, stuck to the back of a fuzzy sweater! Why? The dryer makes static, and static makes socks cling. Lefty hops for joy.',
  '{name} sews a bright patch over Holey’s toe-hole, with big, careful, slightly wonky stitches. Holey looks at it for a long time. “Oh,” says Holey. “It’s actually… nice.” And Holey doesn’t say sorry once.',
  '{name} wears Fluffy Bedsock on one hand like a puppet and goes outside. Grass! A ladybug! A puddle with the whole sky in it! Bedsock stays awake for nearly four minutes, then falls happily asleep in the sun.',
  'Then it’s time for a sock puppet show on the back of the sofa. Party Sock is the host, Lefty and Righty dance a tango, Holey sings a solo without hiding at all, and Bedsock snores the drum part.',
  'That night, one last letter: “Dear {name}, THANK YOU!!! (Party Sock.) Sorry, I mean thanks. (Holey.) Two of us say thanks. (Lefty and Righty.) Zzz. (Bedsock.) Love, all the Socks in the Top Drawer.”',
  'And the next morning? There’s a brand-new envelope on the dresser, from the mitten drawer. It is very short and very serious. “Dear {name}, we have concerns. Signed, the Mittens (both of us).”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'One morning, {name} opens the sock drawer and finds four little letters tucked between the socks. One is folded very neatly. One is sealed with a dinosaur sticker. One is a bit crumpled. And one is covered in so much glitter it crunches like toast.',
  '“Dear {name}, my other half is missing. We have been a pair since your third birthday, and now I hop around the drawer alone, which is hard when you only have one foot hole. It is not the same. Yours in stripes (only half of them), Left Striped Sock. Call me Lefty.”',
  '“Dear {name}, I am Fluffy Bedsock. I only ever go to bed. I have never seen grass, or a puddle, or a bird, or even the hallway. Just once, before I am old and flat, I would love to go outs… zzz.” The letter ends in a small, sleepy smudge.',
  '“Dear {name}, sorry to bother you. I have a hole where your big toe goes, and I am so embarrassed that I hide at the very back of the drawer. Sorry. Sorry for saying sorry. Yours, Holey. PS Sorry for the PS. PPS Sorry.”',
  '“DEAR {name}!!! WHY ARE THERE SO FEW PARTIES?!! I AM A PARTY SOCK!!! I WAS MADE FOR PARTIES!!! I HAVE SEQUINS!!! PS: I BORROWED RIGHTY FOR A DANCE ON TUESDAY!!! LOVE, PARTY SOCK.” Glitter pours out of the envelope like a tiny snowstorm.',
  '{name} reads every letter twice, then gets out a pencil and a piece of paper with a rainbow at the top. “Dear Socks, I hear you. Every single one of you. Please don’t worry. Leave it to me. Love, {name}.”',
  'Party Sock’s glitter, which gets on absolutely everything, makes a sparkly trail all the way to the laundry basket. And there’s Righty, stuck to the back of a fuzzy sweater! Why? The dryer makes static, and static makes socks cling. Lefty hops for joy.',
  '{name} sews a bright patch over Holey’s toe-hole, with big, careful, slightly wonky stitches and a knot at the end. Holey looks at it for a long, long time. “Oh,” says Holey quietly. “It’s actually… nice.” And Holey doesn’t say sorry once, not even by accident.',
  '{name} wears Fluffy Bedsock on one hand like a puppet and goes outside into the garden. Grass! A ladybug! A puddle with the whole sky in it! Bedsock stays awake for nearly four whole minutes, then falls happily asleep in the sun.',
  'Then it’s time for a sock puppet show on the back of the sofa. Party Sock is the host, of course, Lefty and Righty dance a tango, Holey sings a solo without hiding at all, and Bedsock snores the drum part, perfectly in time.',
  'That night, one last letter is waiting on the pillow: “Dear {name}, THANK YOU!!! (Party Sock.) Sorry, I mean thanks. (Holey.) Two of us say thanks. (Lefty and Righty.) Zzz. (Bedsock.) Love, all the Socks in the Top Drawer.”',
  'And the next morning? There’s a brand-new envelope on the dresser, from the mitten drawer. It is very short and very serious, and it smells faintly of snow. “Dear {name}, we have concerns. Signed, the Mittens (both of us, for once).”',
];

export default {
  id: 'socks-have-something-to-say',
  title: 'The Socks Have Something to Say',
  mood: 'daytime',
  genre: 'funny',
  voice: 'letters',
  touches: ['objects-with-feelings'],
  blurb:
    '{name} finds letters in the sock drawer! Lefty misses Righty, Fluffy Bedsock dreams of grass, Holey Sock is sorry about everything, and Party Sock wants MORE PARTIES!!! Can {name} answer every wish?',
  lesson: 'Listening to what others need, even small quiet ones, makes everyone feel seen.',
  artStyle:
    'Cozy mixed-media collage: real knitted and fabric textures cut out and layered over soft colored-pencil rooms, with each letter shown as a real-looking note on its own paper (neat lined paper for Lefty, a smudgy pillowy note for Bedsock, a tiny crumpled note for Holey, a glittery all-caps card for Party Sock). The socks have button eyes and stitched mouths: Lefty is red-and-white striped, Fluffy Bedsock is a plump lilac fuzzy sock, Holey is a faded green sock with a big toe-hole, Party Sock is rainbow with sequins. A wooden dresser, a wicker laundry basket, a fuzzy mustard sweater, a garden with a puddle. Warm, funny and tender; glitter drawn as tiny confetti dots everywhere Party Sock goes.',
  scenes: [
    'The child opening a sock drawer full of little letters, one spilling glitter.',
    'Lefty, a striped sock, hopping alone beside its neat letter.',
    'Fluffy Bedsock asleep on a letter that trails off into a smudge.',
    'Holey hiding at the back of the drawer behind a tiny crumpled note.',
    'Party Sock in sequins, a shouting glittery card and a glitter cloud.',
    'The child at a desk writing a reply on rainbow paper.',
    'A glitter trail to the laundry basket; Righty stuck to a fuzzy sweater.',
    'The child sewing a patch on Holey with big wonky stitches.',
    'Fluffy Bedsock on the child’s hand in the garden, looking at a ladybug.',
    'A sock puppet show on the back of the sofa, everyone dancing.',
    'A thank-you letter on the pillow signed in five different styles.',
    'A stern little envelope from the mitten drawer.',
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
      ask: 'Where should {name} look for Righty first: under the bed, or in the laundry basket?',
      options: [
        {
          icon: '🛏️',
          label: 'Under the bed',
          line: '{name} peeks under the bed. Only dust! But wait, there’s glitter on the floor.',
        },
        {
          icon: '🧺',
          label: 'Laundry basket',
          line: '{name} heads for the laundry basket. And look, there’s glitter on the floor.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'What kind of patch should {name} sew on Holey Sock: a yellow star, or a red heart?',
      options: [
        {
          icon: '⭐',
          label: 'A yellow star',
          line: '{name} picks a yellow star patch for Holey.',
        },
        {
          icon: '❤️',
          label: 'A red heart',
          line: '{name} picks a red heart patch for Holey.',
        },
      ],
    },
  ],
} satisfies StarterStory;
