import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Stamp! Clap! You too, {name}!',
  '“Who’s cold?” “WE are!”',
  'A stripy stick?',
  'A snake! Brrr.',
  'Warm, warm stove.',
  'Wiggle! Hello, snake.',
  'Dance, dance… FREEZE!',
  'FREEZE! Porridge gone.',
  '{name} peeks. Sneaky!',
  'Hisss! Out you go!',
  'Door shut. Brrr!',
  '“I was kind.”',
  '{name}: “Let’s play FREEZE!”',
  'Wiggle… FREEZE! In!',
  'A flowerpot bed.',
  '“Hmph. Cosy.”',
  'Stamp! Clap! Wiggle!',
  'FREEZE! Big smiles.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Farmer Tumbleby is a pig, and she loves to sing. {name} sings with her. Stamp, stamp! Clap, clap!',
  'It’s very cold today. “Who’s cold?” she says. “WE are!” say the three hens. So they all dance to get warm.',
  'Farmer Tumbleby sees a stick in the snow. It has stripes on it. She picks it up.',
  'The stick opens its eyes! It’s not a stick. It’s a snake! He got so cold that he can’t move. “Poor thing!” she says.',
  'She takes him into her kitchen. She puts him by the warm stove, and she tells him a warm little rhyme.',
  'Now the snake can wiggle again. “Hello, I’m Sylvester,” he says. “What a nice kitchen!” He looks at everything. Then they all get ready to play a game called Freeze.',
  '“Let’s play Freeze!” says Farmer Tumbleby. They dance and dance, and… FREEZE! While they stand still, Sylvester takes the chair!',
  'Dance, dance… FREEZE! While they stand still, Sylvester takes all the porridge! Slurp!',
  'Dance, dance… FREEZE! {name} peeks with one eye. Now Sylvester is taking the hens’ blanket!',
  '“Hisss! This is MY kitchen now!” says Sylvester. “Get out!” The hens are scared. They run outside.',
  'Click! Sylvester shuts the door. Now everyone is out in the cold snow!',
  'Farmer Tumbleby stops singing. “I was kind to him,” she says. “And he took everything.” She’s so sad.',
  '{name} has an idea! “Sylvester can’t stop wiggling when we say the rhyme. Let’s play Freeze again! Say it loud!”',
  'They all call, “Wiggle, wiggle!” Sylvester wiggles away from the door, and it opens. FREEZE! He stands still, and they all go in!',
  '“You can’t have my kitchen,” says Farmer Tumbleby. “But I won’t let you be cold.” She makes him a warm bed in the shed.',
  'His new bed is in a flowerpot. “Hmph,” says Sylvester. Then he gets in. It’s so warm and soft!',
  'The hens get their blanket back. Everyone eats porridge and sings. Stamp, clap, wiggle!',
  '“FREEZE!” says {name}. Sylvester looks out of the shed. “Thank you for my bed,” he says. Farmer Tumbleby was kind, and she was smart too!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Farmer Tumbleby the pig has a song to start the day, and {name} knows all the words. “Stamp, stamp! Clap, clap! Warm up, Frostbottom Farm!”',
  'She sings about everything. “Who’s cold?” “WE are!” say the three hens. “Then wiggle your feathers!” Wiggle, wiggle!',
  'By the gate lies a stiff, stripy stick. Farmer Tumbleby picks it up to wave in time. Stamp, stamp!',
  'The stick blinks. It’s a snake, frozen stiff! “Careful, Farmer!” cluck the hens. “Everyone needs warming up,” she says.',
  'She tucks him by the stove and says, “Warm your nose and warm your tail, warm as toast and never pale.”',
  'The snake’s tail wiggles. “Hello. I’m Sylvester Wrigglesby,” he says smoothly, eyeing the stove, the porridge and the rocking chair.',
  '“Let’s play Freeze!” says Farmer Tumbleby. Dance, dance, dance… FREEZE! While everyone is still, Sylvester slides into the rocking chair.',
  'Dance, dance, dance… FREEZE! While everyone is still, Sylvester slides the porridge pot over to himself. Slurp.',
  'Dance, dance… FREEZE! {name} peeks with one eye. Sylvester is dragging away the hens’ cosy blanket, and the door key!',
  'Sylvester coils round the warm stove. “Hissss! MY kitchen now! Out you go, cold things!” Out flap the hens.',
  'Click! The door shuts. Farmer Tumbleby, the hens and {name} stand in the snow, locked out of their own kitchen.',
  'For the first time ever, Farmer Tumbleby stops singing. “I was kind to him,” she says, “and he took everything.”',
  '{name} remembers: Sylvester wiggled every time they said the rhyme. “He loves the Freeze game! Do the wiggle one, Farmer! Nice and loud!”',
  'They call through the keyhole. Wiggle, wiggle! Sylvester can’t help it. He wiggles off the door, and it swings open. FREEZE!',
  'Everyone tiptoes past the frozen snake. Farmer Tumbleby says, “Being kind is good, it’s true, but being wise is kind too!”',
  'She makes Sylvester a warm flowerpot bed in the shed. “Hmph,” he says. Then he curls up. “Cosy.”',
  'The hens get their blanket back, the key goes up on a high hook, and everyone shares porridge. Stamp, clap, wiggle!',
  'From the shed window, Sylvester wiggles too. “FREEZE!” says {name}. Sylvester calls, “Thank you for the flowerpot.” Kind and wise!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Farmer Tumbleby the pig has a song to start every day, and {name} knows all the words. Everyone say them: “Stamp, stamp! Clap, clap! Warm up, warm up, Frostbottom Farm!”',
  'Farmer Tumbleby sings about absolutely everything, even sneezes. “Who’s cold?” she calls. “WE are!” say the three hens. “Then wiggle your feathers!” Wiggle, wiggle, wiggle!',
  'By the gate lies a stiff, stripy stick in the snow. Farmer Tumbleby picks it up and waves it in time, like a band leader. Stamp, stamp! Clap, clap!',
  'Then the stick blinks. It’s a snake, frozen stiff! “Careful, Farmer!” cluck the hens. “Snakes can be sneaky!” But Farmer Tumbleby says, “Everyone needs warming up.”',
  'She tucks him by the kitchen stove and says softly, rubbing his tail: “Warm your nose and warm your tail, warm as toast and never pale.” Say it with her!',
  'The snake’s tail-tip wiggles. Then all of him wiggles. “Hello. I’m Sylvester Wrigglesby,” he says, very smoothly, eyeing the stove, the porridge and the rocking chair.',
  '“Let’s play Freeze!” says Farmer Tumbleby. Everybody dance! Dance, dance, dance… FREEZE! While everyone stands still, Sylvester slides quietly into the rocking chair. Creak, creak.',
  'Dance, dance, dance… FREEZE! While everyone stands still, Sylvester slides the porridge pot over to himself. Slurp, slurp. Nobody notices a thing. Well, nobody but…',
  'Dance, dance… FREEZE! {name} peeks with one eye open. Sylvester is dragging away the hens’ cosy blanket, and the big iron door key! Sneaky snake!',
  'Sylvester coils himself round the warm stove and puffs up tall. “Hissss! This is MY kitchen now! Out you go, cold things!” Out flap the hens in a flurry.',
  'Click! The door shuts behind them. Farmer Tumbleby, the three hens and {name} stand in the snow, locked out of their very own kitchen. Brrr! Teeth chatter.',
  'For the first time ever, Farmer Tumbleby stops singing. “I was kind to him,” she says quietly, “and he took everything.” The hens don’t say “we told you.” They just snuggle close.',
  '{name} remembers something: Sylvester wiggled every single time they said the rhyme. “He loves the Freeze game! He can’t help it! Do the wiggle one, Farmer! Nice and loud!”',
  'They call through the keyhole: “Wiggle, wiggle, wiggle!” Sylvester can’t help it. He wiggles right off the door handle, and the door swings open. “FREEZE!” He freezes.',
  'Everyone tiptoes past the frozen snake. Then Farmer Tumbleby says a brand-new verse: “Being kind is good, it’s true, but being wise is kind too!”',
  'She makes Sylvester a flowerpot bed with a hot-water bottle, in the warm shed by the boiler. “Hmph. A flowerpot?” he sniffs. Then he curls up in it. “Rather cosy.”',
  'The hens get their blanket back, the key goes up on a very high hook, and everyone shares the porridge. Now all together: stamp, clap, wiggle!',
  'From the shed window, Sylvester wiggles along too, just a little. “FREEZE!” says {name}. And Sylvester calls, “Thank you… for the flowerpot.” Kind, and wise, too!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Farmer Tumbleby the pig has a song to start every single day, and {name} knows all the words. Everyone say them, nice and loud: “Stamp, stamp! Clap, clap! Warm up, warm up, Frostbottom Farm!”',
  'Farmer Tumbleby sings about absolutely everything, even sneezes and socks. “Who’s cold?” she calls across the yard. “WE are!” say the three hens in their leg-warmers. “Then wiggle your feathers!” Wiggle, wiggle, wiggle!',
  'By the gate lies a stiff, stripy stick in the snow. Farmer Tumbleby picks it up and waves it in time, like the leader of a marching band. Stamp, stamp! Clap, clap!',
  'Then the stick blinks. It’s a snake, frozen stiff as an icicle! “Careful, Farmer!” cluck the hens. “Snakes can be sneaky!” But Farmer Tumbleby says, “Everyone needs warming up.”',
  'She tucks him beside the kitchen stove and says softly, rubbing his chilly tail: “Warm your nose and warm your tail, warm as toast and never pale.” Can you say it with her?',
  'The snake’s tail-tip wiggles. Then all of him wiggles. “Hello. I’m Sylvester Wrigglesby,” he says, very smoothly, while his eyes slide over the stove, the porridge and the rocking chair.',
  '“Let’s play Freeze!” says Farmer Tumbleby. Everybody dance! Dance, dance, dance… FREEZE! While everyone stands perfectly still, Sylvester slides quietly into the rocking chair. Creak, creak, creak.',
  'Dance, dance, dance… FREEZE! While everyone stands perfectly still, Sylvester slides the porridge pot over to himself. Slurp, slurp. Nobody notices a thing. Well, nobody except…',
  'Dance, dance… FREEZE! {name} peeks with one eye open. Sylvester is dragging away the hens’ cosy patchwork blanket, and the big iron door key too! What a sneaky snake!',
  'Sylvester coils himself round the warm stove and puffs up tall. “Hissss! This is MY kitchen now! Out you go, you cold things!” Out flap the hens in a flurry of feathers.',
  'Click! The door shuts behind them. Farmer Tumbleby, the three hens and {name} stand in the deep snow, locked out of their very own kitchen. Brrr! Teeth chatter. Beaks chatter.',
  'For the first time ever, Farmer Tumbleby stops singing. “I was kind to him,” she says quietly, “and he took everything.” The hens don’t say “we told you so.” They just snuggle close.',
  '{name} remembers something important: Sylvester wiggled every single time they said the rhyme, even while sneaking. “He loves the Freeze game! He can’t help it! Do the wiggle one, Farmer! Nice and loud!”',
  'They all call through the keyhole: “Wiggle, wiggle, wiggle!” Sylvester can’t help it. He wiggles right off the door handle, and the door swings open. “FREEZE!” And he freezes, mid-wiggle.',
  'Everyone tiptoes in past the frozen snake, very carefully. Then Farmer Tumbleby says a brand-new verse, slow and strong: “Being kind is good, it’s true, but being wise is kind too!”',
  'She makes Sylvester a flowerpot bed with a hot-water bottle, out in the warm shed by the boiler. “Hmph. A flowerpot?” he sniffs. Then he curls up inside it. “Rather cosy, actually.”',
  'The hens get their blanket back, the key goes up on a very high hook, and everyone shares the porridge. Now all together, everybody: stamp, clap, wiggle!',
  'From the shed window, Sylvester wiggles along too. “FREEZE!” says {name}. Everyone freezes with a big smile. And Sylvester calls, “Thank you… for the flowerpot.” Kind, and wise, too!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Farmer Tumbleby the pig has a song to start every single day on Frostbottom Farm, and {name} knows all the words. Everyone say them, nice and loud: “Stamp, stamp! Clap, clap! Warm up, warm up, Frostbottom Farm!”',
  'Farmer Tumbleby sings about absolutely everything, even sneezes and odd socks. “Who’s cold?” she calls across the yard. “WE are!” say the three hens in their little knitted leg-warmers. “Then wiggle your feathers!” Everybody wiggle! Wiggle, wiggle, wiggle!',
  'By the gate lies a stiff, stripy stick, half buried in the snow. Farmer Tumbleby picks it up and waves it in time, like the leader of a grand marching band. Stamp, stamp! Clap, clap!',
  'Then the stick blinks, once, twice. It’s a snake, frozen as stiff as an icicle! “Careful, Farmer!” cluck the hens. “Snakes can be sneaky!” But Farmer Tumbleby only smiles and says, “Nonsense. Everyone deserves warming up, even a snake.”',
  'She tucks him beside the kitchen stove and says softly, rubbing his chilly tail between her trotters: “Warm your nose and warm your tail, warm as toast and never pale.” Can you say it with her?',
  'The snake’s tail-tip wiggles. Then all of him wiggles. “Hello, there. I’m Sylvester Wrigglesby,” he says, very smoothly, while his eyes slide slowly over the stove, the porridge pot and the comfy rocking chair.',
  '“Let’s play Freeze!” says Farmer Tumbleby. Everybody dance! Dance, dance, dance… FREEZE! While everyone stands perfectly still, Sylvester slides quietly across the floor and curls up in the rocking chair. Creak, creak, creak. Did you see that?',
  'Dance, dance, dance… FREEZE! While everyone stands perfectly still, Sylvester slides the porridge pot over to himself. Slurp, slurp, slurp. Nobody notices a single thing. Everyone is far too busy freezing. Well, nobody except…',
  'Dance, dance… FREEZE! {name} peeks with one eye open, just a crack. Sneaky Sylvester is dragging away the hens’ cosy patchwork blanket, and the big iron door key as well! What a slippery snake!',
  'Sylvester coils himself round the warm stove and puffs up as tall as he can. “Hissss! This is MY kitchen now! Out you go, you cold things!” Out flap the hens in a flurry of feathers.',
  'Click! The door shuts behind them. Farmer Tumbleby, the three hens and {name} stand in the deep, crunchy snow, locked out of their very own kitchen. Brrr! Teeth chatter. Beaks chatter. Even the snowflakes look chilly.',
  'For the first time ever, Farmer Tumbleby stops singing. “I was kind to him,” she says quietly, “and he took everything.” The hens don’t say “we told you so.” They just snuggle close around her boots.',
  '{name} remembers something important: Sylvester wiggled every single time they said the rhyme, even in the middle of sneaking. “He loves the Freeze game! He can’t help himself! Every time we say the rhyme, he wiggles! Do the wiggle one, Farmer! Nice and loud!”',
  'They all call through the keyhole: “Wiggle, wiggle, wiggle!” Sylvester can’t help it. He wiggles right off the door handle, and the door swings wide open. “FREEZE!” And he freezes, mid-wiggle, with a very surprised face.',
  'Everyone tiptoes in past the frozen snake. Then Farmer Tumbleby takes a deep breath and says a brand-new verse, slow and strong, with no stamping at all: “Being kind is good, it’s true, but being wise is kind too!”',
  'She makes Sylvester a flowerpot bed with a hot-water bottle, out in the warm shed by the rumbling boiler. “Hmph. A flowerpot?” he sniffs. Then he curls up inside it and wriggles about. “Well. Rather cosy, actually. Don’t tell anyone.”',
  'The hens get their patchwork blanket back and snuggle under it, the key goes up on a very high hook, and everyone shares the porridge. Now all together, everybody, loudest yet: stamp, clap, wiggle!',
  'From the shed window, Sylvester wiggles along too. “FREEZE!” says {name}. Everyone freezes with an enormous smile. And Sylvester calls, a little shyly, “Thank you… for the flowerpot.” Kind, and wise, too!',
];

export default {
  id: 'farmer-tumbleby-sings-a-snake-warm',
  title: 'Farmer Tumbleby Sings a Snake Warm',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'sing-along',
  touches: ['shout-along', 'dance-break'],
  source: { tale: 'The Farmer and the Snake', origin: 'Aesop’s Fables (Townsend no. 24)' },
  blurb:
    'Farmer Tumbleby sings about everything, even the frozen stripy “stick” she finds in the snow. She rhymes it warm. Then it plays Freeze, sneakily, and takes the whole kitchen. Stamp, clap, and help {name} wiggle it back out!',
  lesson: 'Be kind, but be wise too: kindness doesn’t mean letting someone take everything.',
  artStyle:
    'Chunky, cheerful crayon and wax-resist on cream paper, with snow left as bare paper and warm kitchen light scribbled in thick orange and gold. Palette: snow white, berry red, porridge cream, shed green and a cool lilac for shadows. Frostbottom Farm has a red kitchen door with a big iron key, a round black stove, a rocking chair with a heart cut-out, and a little green shed with a rumbling boiler. Farmer Tumbleby is a big, round, pink pig in blue dungarees and red wellies, with a pom-pom earmuff band and her mouth always open mid-song; little musical notes float near her on every page except page 12. Sylvester Wrigglesby is a slim, smooth snake with yellow and black zigzag stripes, heavy-lidded eyes and a very smug smile; frozen, he is perfectly straight with frost on his stripes; when he freezes in the game, he freezes in a funny wiggle shape. The three hens are speckled brown, with tiny red knitted leg-warmers, and they share one patchwork blanket. The flowerpot bed is terracotta with a red hot-water bottle peeking out.',
  scenes: [
    'Frostbottom Farm in the snow at sunrise: Farmer Tumbleby singing with arms wide, the child stamping and clapping beside her.',
    'The three hens in leg-warmers wiggling their feathers on the fence; Farmer Tumbleby calling to them.',
    'Farmer Tumbleby waving a stiff stripy “stick” like a band leader’s baton by the gate.',
    'Close-up: the stick blinking; it is a frozen snake; the hens clucking a warning.',
    'The warm kitchen: Farmer Tumbleby tucking the snake by the round stove, rubbing his tail, singing.',
    'Sylvester waking with a smooth smile, eyes sliding toward the stove, the porridge pot and the rocking chair.',
    'Freeze game: everyone frozen in silly poses while Sylvester slides into the rocking chair.',
    'Second freeze: Sylvester sliding the porridge pot toward himself, slurping; everyone frozen.',
    'Third freeze: the child peeking with one eye as Sylvester drags the patchwork blanket and the iron key.',
    'Sylvester coiled tall around the stove, hissing; the hens flapping out of the door in a flurry.',
    'Outside in deep snow: the farmer, hens and child locked out, the red door shut, Sylvester smug in the window.',
    'Farmer Tumbleby quiet with no music notes for the first time; the hens snuggled around her red boots.',
    'The child with a finger up, having the idea; a memory bubble of Sylvester wiggling to the music.',
    'Everyone singing at the keyhole; Sylvester wiggling off the handle; the door swinging open; Sylvester frozen in a wiggle.',
    'Everyone tiptoeing past the frozen snake; Farmer Tumbleby singing the new verse with a hand on her heart.',
    'The little green shed: Sylvester curled in a terracotta flowerpot with a red hot-water bottle, pretending not to like it.',
    'The kitchen full again: hens under their blanket, the key on a very high hook, bowls of porridge, everyone stamping and clapping.',
    'Big final FREEZE: everyone frozen with huge smiles; Sylvester waving the tip of his tail from the shed window.',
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
      ask: 'How should {name} dance in the Freeze game: stomp like an elephant, or hop like a bunny?',
      options: [
        {
          icon: '🐘',
          label: 'Stomp like an elephant',
          line: 'Stomp, stomp, stomp! The whole kitchen shakes.',
        },
        {
          icon: '🐇',
          label: 'Hop like a bunny',
          line: 'Hop, hop, hop! The whole kitchen bounces.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'What should {name} do to cheer up Farmer Tumbleby: give a big hug, or hum a tiny tune?',
      options: [
        {
          icon: '🤗',
          label: 'Give a big hug',
          line: 'A big, warm hug helps a lot.',
        },
        {
          icon: '🎵',
          label: 'Hum a tiny tune',
          line: 'A tiny hum helps a lot.',
        },
      ],
    },
  ],
} satisfies StarterStory;
