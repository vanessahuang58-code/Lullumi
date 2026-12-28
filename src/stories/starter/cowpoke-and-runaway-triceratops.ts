import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Flap, flap! Chase!',
  'A butterfly! Bye, Trix!',
  'Saddle up, partners!',
  'Tracks! ACHOO!',
  'ACHOO-choo-choo!',
  'There’s Trix!',
  'No ropes. A song!',
  'Hum, hum, hum.',
  'Stone, stone, stone.',
  'Hop! {name} has Trix!',
  'Home we go. Yee-haw!',
  'ACHOO! Achoo!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Trix is a baby triceratops. She lives on a big ranch with cowpokes and dinosaurs. She runs after anything that flaps!',
  'A butterfly flies by. Flap, flap! Trix runs after it, right out the gate! Oh no! Now she’s lost!',
  '{name} is a cowpoke who plays songs on a harmonica. {name} will go and find her! Lumi comes too, and so does Tumbleweed. He’s a dinosaur who runs very fast.',
  'They see little footprints with three toes. Those are Trix’s feet! They follow them. But the dust tickles Tumbleweed’s nose. ACHOO!',
  'They ride into a big, deep canyon. Every sound here bounces off the walls and comes back! ACHOO-choo-choo!',
  'Lumi looks far away with a spyglass. There’s Trix, on the other side of the water! All the sounds scared her.',
  '“Do we need a rope?” asks Tumbleweed. “No,” says {name}. “We don’t tie up our friends. Let’s sing her favorite song. Then she’ll come to us!”',
  '{name} plays the song, slow and soft. Tumbleweed has to sneeze again. But he holds it in, so he won’t scare her!',
  'Trix hears her song! She wants to come. But the water is too wide. So Tumbleweed rolls big stones into it.',
  'Now Trix can walk on the stones! Hop, hop, hop! She runs right into {name}’s arms.',
  'They all ride home together. The sun goes down. “Yee-haw!” shouts Gran Peaches. She’s so happy that Trix is back!',
  'Then Tumbleweed can’t hold it in anymore. ACHOO! And tiny Trix sneezes too. Achoo!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Big Sky Ranch, baby Trix the triceratops chases anything that flaps: laundry, flags, even Lumi’s fluffy tail.',
  'One morning, a butterfly flutters by. Trix chases it out the gate, toward Thunder Canyon. Gran Peaches rings the bell. Ding, ding!',
  'Roll call! Cowpoke {name}, with a map and a harmonica! Lumi, with a sniffy nose and a spyglass! Tumbleweed the raptor, with fast legs! Saddle up, partners!',
  'They follow little round, three-toed tracks past a nibbled fern. But Tumbleweed is sneezy around dust. ACHOO! ACHOO!',
  'They ride into Thunder Canyon. It has that name because every sound bounces back. ACHOO-choo-choo-choo! Oops.',
  'Lumi looks through the spyglass. There’s Trix, on a rock across the creek! The echoes are everywhere, and she can’t tell which way is home.',
  '“Should we use a rope?” asks Tumbleweed. “No,” says {name}. “We don’t rope our friends. We’ll sing her favorite song!”',
  '{name} plays it soft and slow, so it won’t bounce too much: “Clip-clop, little one, home we go.” Tumbleweed holds in a giant sneeze.',
  'Trix’s frill perks up! She wants to come, but the creek is too wide. Tumbleweed rolls flat stones into the water. Plop, plop, plop!',
  'Hop, hop, hop! Trix crosses the stones and runs right into {name}’s arms. The butterfly lands on her horn. No dino too small!',
  'They all ride home at sunset, slow and happy. Gran Peaches waves her hat. “Yee-haw! That’s my team!”',
  'Then Tumbleweed can’t hold it any longer. ACHOO! The canyon says, “Choo-choo-choo.” And tiny Trix sneezes too: achoo!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On Big Sky Ranch, baby Trix the triceratops chases anything that flaps. Laundry on the line? Chase it! Flags on the fence? Chase it! Lumi’s fluffy tail? Definitely chase it!',
  'One morning, a yellow butterfly flutters past. Trix chases it right out the gate and away toward Thunder Canyon. Gran Peaches, the ranch boss, rings the big bell. Ding, ding! “Trix is missing!”',
  'Roll call! Cowpoke {name}, with a trail map and a harmonica! Lumi, with a sniffy nose and a spyglass! Tumbleweed the raptor, with very fast legs! Saddle up, partners! No dino too small!',
  'They follow little round, three-toed tracks in the red dust, past a fern with one bite out of it. But Tumbleweed is very sneezy around dust. ACHOO! ACHOO! “Sorry,” he sniffs.',
  'They ride into Thunder Canyon. It has that name because every sound bounces off the rocks and comes back. Tumbleweed sneezes again. ACHOO-choo-choo-choo! The whole canyon sneezes with him.',
  'Lumi looks through the spyglass. There’s Trix, on a rock across the creek! Every echo comes from a different side, and she can’t tell which way is home. Her little frill droops.',
  '“Should we throw a rope?” asks Tumbleweed. “No,” says {name}. “We don’t rope our friends. Trix loves Gran’s feeding-time song. If she hears it, she’ll know it’s us.”',
  '{name} plays it soft and slow on the harmonica, so it won’t bounce around: “Clip-clop, little one, home we go.” Tumbleweed’s nose twitches. He holds in a giant sneeze. His eyes water.',
  'Trix’s frill perks up! She wants to come, but the creek is too wide for little legs. Tumbleweed rolls flat stones into the water while Lumi points where. Plop, plop, plop! {name} keeps playing.',
  'Hop, hop, hop! Trix crosses the stones, one by one, and runs right into {name}’s arms. The yellow butterfly lands on her little horn, like a bow. No dino too small!',
  'They all ride home at sunset, slow and happy, Trix tucked in beside {name}. Gran Peaches waves her hat from the porch. “Yee-haw! That’s my team!” Shout it with her: Yee-haw!',
  'Then Tumbleweed can’t hold it any longer. ACHOO! Far away, the canyon answers, “Choo-choo-choo.” And tiny Trix, who copies everything, sneezes too: achoo! Then Trix chases Lumi’s tail.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On Big Sky Ranch, baby Trix the triceratops chases anything that flaps. Laundry on the line? Chase it! Flags on the fence? Chase it! Lumi’s fluffy tail? Definitely, absolutely chase it, every single day!',
  'One morning, a yellow butterfly flutters past the barn. Trix chases it right out the open gate and away toward Thunder Canyon. Gran Peaches, the ranch boss, rings the big brass bell. Ding, ding! “Trix is missing!”',
  'Roll call! Cowpoke {name}, with a trail map and a harmonica! Lumi, with a sniffy nose and a spyglass! Tumbleweed the raptor, with very fast legs and a very fancy scarf! Saddle up, partners! No dino too small!',
  'They follow little round, three-toed tracks in the red dust, past a fern with one bite out of it. But Tumbleweed is very sneezy around dust, and a ranch is mostly dust. ACHOO! ACHOO! “Sorry,” he sniffs.',
  'They ride into Thunder Canyon. It has that name because every sound bounces off the tall rocks and comes back again. Tumbleweed sneezes once more. ACHOO-choo-choo-choo! The whole canyon sneezes with him.',
  'Lumi looks through the spyglass. There’s Trix, on a flat rock across the creek! Every echo seems to come from a different side, so she can’t tell which way is home. Her little frill droops.',
  '“Should we throw a rope?” asks Tumbleweed. “No,” says {name}. “We don’t rope our friends. Trix loves Gran’s feeding-time song. If she hears it, she’ll know it’s us, and she’ll follow.”',
  '{name} plays it soft and slow on the harmonica, so it won’t bounce around too much: “Clip-clop, little one, home we go.” Tumbleweed’s nose twitches. He holds in a giant sneeze. His eyes water. He is very brave.',
  'Trix’s frill perks up! She wants to come, but the creek is too wide for little legs. Tumbleweed rolls flat stones into the water while Lumi points to the best spots. Plop, plop, plop! {name} keeps on playing.',
  'Hop, hop, hop! Trix crosses the stones, one careful step at a time, and runs right into {name}’s arms. The yellow butterfly lands on her little horn, like a bow on a present. No dino too small!',
  'They all ride home at sunset, slow and happy, Trix tucked in beside {name}. Gran Peaches waves her hat from the porch. “Yee-haw! That’s my rescue team!” Shout it with her, nice and loud: Yee-haw!',
  'Then Tumbleweed can’t hold it any longer. ACHOO! Far, far away, the canyon answers, “Choo-choo-choo.” And tiny Trix, who copies everything, sneezes too: achoo! Then Trix goes right back to chasing Lumi’s tail.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'On Big Sky Ranch, baby Trix the triceratops chases anything that flaps. Laundry on the line? Chase it! Flags on the fence? Chase it! Lumi’s fluffy tail? Definitely, absolutely chase it, every single day, usually before breakfast.',
  'One morning, a yellow butterfly flutters past the red barn. Trix chases it right out the open gate, across the cactus field, and away toward Thunder Canyon. Gran Peaches, the ranch boss, rings the big brass bell. Ding, ding, ding! “Trix is missing!”',
  'Roll call! Cowpoke {name}, with a trail map and a harmonica! Lumi, with a sniffy nose and a spyglass! Tumbleweed the raptor, with very fast legs and a very fancy polka-dot scarf! Saddle up, partners! No job too big, and no dino too small!',
  'They follow little round, three-toed tracks in the red dust, past a fern with one tiny bite out of it. A clue! But Tumbleweed is very sneezy around dust, and a ranch is mostly dust. ACHOO! ACHOO! “Sorry,” he sniffs, wiping his snout on his scarf.',
  'They ride into Thunder Canyon. It has that name because every sound bounces off the tall red rocks and comes back again, which is called an echo. Tumbleweed sneezes once more. ACHOO-choo-choo-choo! The whole canyon sneezes with him.',
  'Lumi peers through the spyglass. There’s Trix, on a flat rock across the creek! Every echo seems to come from a different side, so she can’t tell which way is home. Her little frill droops, and she sits down with a bump.',
  '“Should we throw a rope?” asks Tumbleweed. “No,” says {name}. “We don’t rope our friends. Trix loves Gran’s feeding-time song. If she hears it, she’ll know it’s us, and she’ll follow it home. We just have to keep it gentle.”',
  '{name} plays it soft and slow on the harmonica, so it won’t bounce around too much: “Clip-clop, little one, home we go.” Tumbleweed’s nose twitches. He holds in a giant sneeze. His eyes water. His cheeks puff. He is being extremely brave.',
  'Trix’s frill perks up! She wants to come, but the creek is too wide for little legs. Tumbleweed rolls flat stones into the water while Lumi points out the shallow spots. Plop, plop, plop! {name} keeps on playing, slow and steady, so Trix can follow.',
  'Hop, hop, hop! Trix crosses the stones, one careful step at a time, and runs right into {name}’s arms with a happy snort. The yellow butterfly lands on her little horn, like a bow on a present. No dino too small, and no rescue too gentle!',
  'They all ride home at sunset, slow and happy, Trix tucked in beside {name} with her eyes half closed. Gran Peaches waves her hat from the porch. “Yee-haw! That’s my rescue team!” Shout it with her, as loud as the canyon: Yee-haw!',
  'Then Tumbleweed can’t hold it any longer. ACHOO! Far, far away, the canyon answers, “Choo-choo-choo.” And tiny Trix, who copies absolutely everything, sneezes too: achoo! Then Trix goes straight back to chasing Lumi’s tail around the porch.',
];

export default {
  id: 'cowpoke-and-runaway-triceratops',
  title: 'Cowpoke {name} and the Runaway Triceratops',
  mood: 'daytime',
  genre: 'adventure',
  voice: 'rescue-mission',
  touches: ['rescue-team', 'kind-heroes'],
  blurb:
    'Baby Trix the triceratops chases a butterfly into echoey Thunder Canyon. Cowpoke {name}, Lumi and a very sneezy raptor saddle up to bring her home, with no ropes, just her favorite song.',
  lesson: 'The kindest rescues are gentle ones: we never rope our friends.',
  artStyle:
    'Sunny, dusty Western picture-book art in warm gouache with dry-brush texture: red rock canyons, a big blue sky, a red barn with a brass bell, a cactus field, a wooden porch and laundry flapping on a line. Trix is a small round sage-green baby triceratops with a pink frill and a tiny stubby horn; Tumbleweed is a friendly, lanky sandy-orange raptor in a polka-dot scarf, often mid-sneeze; Gran Peaches is a cheerful ranch boss with silver braids and a wide straw hat. The child wears a cowpoke hat and bandana and carries a harmonica. Lumi is a small orange fox with a white-tipped tail, riding on Tumbleweed’s back. Adventurous, warm and funny, never scary.',
  scenes: [
    'Baby Trix chasing laundry, flags and Lumi’s tail around the ranch.',
    'Trix chasing a yellow butterfly out the gate; Gran Peaches ringing the bell.',
    'Roll call: the child with map and harmonica, Lumi with a spyglass, Tumbleweed.',
    'Three-toed tracks in red dust; Tumbleweed mid-sneeze.',
    'Thunder Canyon with sneeze echoes bouncing off red rocks.',
    'Lumi spotting Trix on a rock across the creek through the spyglass.',
    'The team talking it over; a rope left coiled on the ground.',
    'The child playing the harmonica softly; Tumbleweed holding a sneeze.',
    'Tumbleweed rolling flat stones into the creek, Lumi pointing.',
    'Trix hopping into the child’s arms, a butterfly on her horn.',
    'The team riding home at sunset; Gran Peaches waving her hat.',
    'Tumbleweed sneezing, tiny Trix sneezing too, Lumi’s tail being chased.',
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
      ask: 'What should Cowpoke {name} pack in the saddlebag?',
      options: [
        {
          icon: '🍎',
          label: 'Crunchy apples',
          line: '{name} packs crunchy apples, Trix’s favorite snack. Off they go!',
        },
        {
          icon: '💧',
          label: 'A canteen of water',
          line: '{name} packs a canteen of cool water for thirsty friends. Off they go!',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} share Trix’s favorite song?',
      options: [
        {
          icon: '🎵',
          label: 'Play the harmonica',
          line: '{name} lifts the harmonica, takes a slow breath and begins.',
        },
        {
          icon: '🎤',
          label: 'Sing it out',
          line: '{name} sings first, and then the harmonica joins in.',
        },
      ],
    },
  ],
} satisfies StarterStory;
