import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Sea-plum day! Sail!',
  'HEAVY!!! Jars, please!',
  'Jars ready! Sticky!',
  'Squish or clunk? {name}',
  'CLUNK!!! Band! Cake!',
  'Not looked. T.',
  'Plum party tonight!',
  'Stones. Boot. Oh.',
  'Band still playing. Oops.',
  'Sad days, glad days.',
  'Skimming stones! {name}',
  'Coming home. Shh.',
  'Skip, skip, plop!',
  'Right, Tubbs. Toast?',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'There’s a sign by the sea. “Come and get sea-plums today! They grow under the water. The boat goes out soon! From the Captain.”',
  '“Dear Mrs Jarley, The net is so HEAVY! It must be full of plums! Get 100 jars for the jam! From the Captain.”',
  '“Dear Captain, I have the jars! Shall we have a party with a band? From Mrs Jarley.”',
  '“Dear Captain, Dabbs the gull brought me your letter. Do plums go squish, or do they go clunk? Your net goes clunk. Love, {name}.”',
  '“Dear {name}, CLUNK! That means they’re BIG plums! Yes, get the band! From the Captain.”',
  'Old Tubbs is on the boat too. He writes a card. “We have not looked in the net yet.” Uh-oh.',
  'Now there’s a big sign. “PLUM PARTY TONIGHT! A band! Jam for everyone!”',
  '“Dear Mrs Jarley, We looked in the net. It’s full of stones! There’s just one plum. I’m so sad. No party. From the Captain.”',
  '“Dear Captain, Dabbs the gull ate the part of your letter about the party! We didn’t know. The band is playing now!”',
  '“Dear Captain, Some days are happy, and some days are sad. They take turns. From Tubbs.”',
  '“Dear Captain, Dabbs brought me a stone. It’s flat! If you throw it, it skips on the water! Bring them home! Love, {name}.”',
  '“Dear everyone, We’re coming home. We have lots of stones and one plum. From the Captain.” She isn’t shouting now.',
  'There’s a new sign! “STONE PARTY TONIGHT! Come and skip stones! We’ll cut the plum very, very thin and share it.”',
  '“Dear Tubbs, You were right. It was a sad day, and then it was a happy night! Next time, I’ll look in the net first.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A sign on the harbour wall of Pebblecombe Bay: “SEA-PLUM SEASON! The Plumbucket sails at dawn! Signed, Captain Gilda Saltbuckle.”',
  '“Dear Mrs Jarley, the net is HEAVY!!! The HEAVIEST EVER!!! Please get 100 jam jars ready!!! From the Captain.”',
  '“Dear Captain, 100 jars washed! Sugar ready! Shall I ask the brass band to play? Sticky wishes, Pimpernel Jarley.”',
  '“Dear Captain, Mrs Jarley says hello. Do sea-plums go squish or clunk? Dabbs the gull says your net is going clunk. Love, {name}.”',
  '“Dear {name}, CLUNK!!! Clunk means EXTRA BIG plums!!! Get the band! Get bunting! Get a cake shaped like me!!!”',
  'A soggy postcard from Old Tubbs, the walrus who mends the nets: “Have not looked yet. T.”',
  'A poster: “GRAND PLUM PARTY TONIGHT! Brass band! Bunting! Jam for everybody! A cake shaped like the Captain!”',
  'Tiny, wobbly writing: “Dear Mrs Jarley, we looked. One boot. Three hundred stones. One crab (put back). One plum. Cancel the band.”',
  '“Dear Captain, Dabbs the gull nibbled the corner of your letter! So the band was not cancelled. They only know one song. It is loud.”',
  '“Tubbs, worst day ever. I cheered too soon. G.” “Glad days and sad days are sisters, Captain. They take turns. T.”',
  '“Dear Captain, the stone that Dabbs brought me is flat and smooth. Perfect for skimming! Bring them all home. Love, {name}.”',
  '“Dear everyone, we are coming home with three hundred stones, one boot and one plum. Not shouting this time. Captain.”',
  'The poster, crossed out: “GRAND PLUM STONE-SKIMMING PARTY! One plum, cut very thin. Toast instead of jam.” Skip, skip, plop!',
  '“Dear Tubbs, you were right. A sad day, then a glad night. Next time, I’ll cheer when I see the plums. G.” “Toast? T.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A sign on the harbour wall of Pebblecombe Bay: “SEA-PLUM SEASON STARTS TODAY! The Plumbucket sails at dawn to fish for purple sea-plums! Signed, Captain Gilda Saltbuckle.”',
  'A note, carried by Dabbs the gull (one corner nibbled): “Dear Mrs Jarley, the net is HEAVY!!! The HEAVIEST EVER!!! Please get 100 jam jars ready!!! Your friend, the Captain.”',
  'A note with a jammy pawprint: “Dear Captain, 100 jars washed and shining! Sugar ready! The jam pan is warming up! Shall I ask the brass band to play? Sticky wishes, Pimpernel Jarley.”',
  'A note in careful letters: “Dear Captain, Mrs Jarley says hello. Do sea-plums go squish or clunk? Dabbs says your net is going clunk. Love from {name}.”',
  '“Dear {name}, it goes CLUNK!!! And clunk means EXTRA BIG plums!!! Get the band! Get bunting! Get a cake shaped like me!!! Your very excited Captain.”',
  'A soggy postcard from Old Tubbs, the walrus who mends the nets: “Dear all, we have not looked in the net yet. Just saying. T.”',
  'A poster on every lamppost in Pebblecombe: “GRAND PLUM PARTY TONIGHT! Brass band! Bunting! Jam for everybody! A cake shaped like the Captain!” The whole town is getting ready.',
  'Tiny, wobbly writing: “Dear Mrs Jarley, we pulled up the net and looked. One old boot. Three hundred stones. One cross crab (put back). One sea-plum. Please cancel the band. G.”',
  '“Dear Captain, oh dear. Dabbs nibbled the corner of your letter, and the bit about the band was on that corner. So they are playing. They only know one song. It is loud.”',
  'A note on deck: “Tubbs, this is the worst day ever. I cheered too soon. G.” And underneath: “Glad days and sad days are sisters, Captain. They take turns. T.”',
  '“Dear Captain, I looked at the stone Dabbs brought me. It is flat and smooth, like a cookie. Three hundred of those are perfect for skimming! Bring them home. Love, {name}.”',
  '“Dear everyone, we are coming home with three hundred stones, one boot and one sea-plum. I am not shouting this time. Your slightly less sad Captain.”',
  'The poster, crossed out and written over: “GRAND PLUM STONE-SKIMMING PARTY! One plum, cut into very thin slices. Toast instead of jam.” Skip, skip, skip, plop!',
  '“Dear Tubbs, you were right. A sad day, and then a glad night. Next time I will cheer when I can see the plums. G.” And underneath: “Pass the toast. T.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A sign on the harbour wall of Pebblecombe Bay: “SEA-PLUM SEASON STARTS TODAY! The Plumbucket sails at dawn to fish for juicy purple sea-plums, the jammiest fruit in the sea! Signed, Captain Gilda Saltbuckle.”',
  'A note, carried by Dabbs the gull, with one corner nibbled: “Dear Mrs Jarley, the net is HEAVY!!! The HEAVIEST EVER!!! We can hardly lift it!!! Please get 100 jam jars ready!!! Your friend, the Captain.”',
  'A note with a jammy pawprint on it: “Dear Captain, 100 jars washed and shining! Sugar ready! The jam pan is warming up! Shall I ask the brass band to play? Sticky wishes, Pimpernel Jarley.”',
  'A note in careful letters: “Dear Captain, Mrs Jarley says hello. I have a question. Do sea-plums go squish or clunk? Dabbs says your net is going clunk, clunk, clunk. Love from {name}.”',
  '“Dear {name}, it goes CLUNK!!! And clunk means EXTRA BIG plums, obviously!!! Get the band! Get bunting! Get a cake shaped like me, with whiskers!!! Your very, very excited Captain.”',
  'A soggy postcard from Old Tubbs, the slow walrus who mends the nets: “Dear all, we have not actually looked in the net yet. Just saying. T.” (Tubbs always writes very short letters.)',
  'A poster on every lamppost in Pebblecombe: “GRAND PLUM PARTY TONIGHT! Brass band! Bunting! Jam for everybody! A cake shaped like the Captain!” The whole town is hanging flags and humming.',
  'Tiny, wobbly writing: “Dear Mrs Jarley, we pulled up the net and looked. Inside: one old boot. Three hundred stones. Lots of sand. One cross crab (put back). One sea-plum. Please cancel the band. G.”',
  '“Dear Captain, oh dear. Dabbs nibbled the corner of your letter, and the bit about the band was on that corner. So they are still playing. They only know one song. It is loud. Sticky sorry, P. J.”',
  'A note passed along the deck: “Tubbs, this is the worst day of my life. I cheered far too soon. G.” And underneath, in slow letters: “Glad days and sad days are sisters, Captain. They take turns. T.”',
  '“Dear Captain, I looked hard at the stone Dabbs brought me. It is flat and smooth, like a cookie. Three hundred stones like that are perfect for skimming! Please bring them all home. Love, {name}.”',
  '“Dear everyone, we are coming home with three hundred stones, one boot and one sea-plum. I am not shouting this time. No exclamation marks at all. Your slightly less sad Captain.”',
  'The poster, crossed out and written over: “GRAND PLUM STONE-SKIMMING PARTY! One plum, cut into very, very thin slices. Toast instead of jam. Boot used as flowerpot.” Skip, skip, skip, plop!',
  '“Dear Tubbs, you were right. A sad day, and then a glad night. Next time I will cheer when I can actually see the plums. G.” And underneath: “Pass the toast. T.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A sign on the harbour wall of Pebblecombe Bay: “SEA-PLUM SEASON STARTS TODAY! The good ship Plumbucket sails at dawn to fish for juicy purple sea-plums, the jammiest fruit in the whole sea! Signed, Captain Gilda Saltbuckle.”',
  'A note, carried by Dabbs the gull, who has nibbled one corner as usual: “Dear Mrs Jarley, the net is HEAVY!!! The HEAVIEST EVER!!! The whole crew can hardly lift it!!! Please get 100 jam jars ready!!! Your friend, the Captain.”',
  'A note with a jammy pawprint on it: “Dear Captain, 100 jars washed and shining! Sugar ready! The big copper jam pan is warming up! Shall I ask the brass band to play on the end of the pier? Sticky wishes, Pimpernel Jarley.”',
  'A note in careful, wobbly letters: “Dear Captain, Mrs Jarley says hello. I have a question. Do sea-plums go squish or clunk? Dabbs says your net is going clunk, clunk, clunk all the way up. Love from {name}.”',
  '“Dear {name}, it goes CLUNK!!! And clunk means EXTRA ENORMOUS plums, obviously!!! Get the band! Get bunting! Get a cake shaped like me, with whiskers and a hat!!! Your very, very, very excited Captain.”',
  'A soggy postcard from Old Tubbs, the slow, moustachioed walrus who mends the nets: “Dear all, we have not actually looked in the net yet. Just saying. T.” Tubbs always writes very short letters, and always on soggy cards.',
  'A poster on every lamppost in Pebblecombe: “GRAND PLUM PARTY TONIGHT! Brass band! Bunting! Jam for everybody! A cake shaped like the Captain!” The whole town is hanging flags, polishing trumpets and humming.',
  'Tiny, wobbly writing: “Dear Mrs Jarley, we pulled up the net and looked. Inside: one old boot. Three hundred stones. Lots of sand. One very cross crab (put back, with apologies). One sea-plum. Please cancel the band. G.”',
  '“Dear Captain, oh dear. Dabbs nibbled the corner of your letter, and the bit about the band was on that corner. So they are still playing. They only know one song. It is very loud, and they are proud of it. Sticky sorry, P. J.”',
  'A note passed along the deck: “Tubbs, this is the worst day of my life. I cheered too soon, and the whole town cheered with me. G.” And underneath, in slow letters: “Glad days and sad days are sisters, Captain. They take turns. T.”',
  '“Dear Captain, I looked very hard at the stone Dabbs brought me. It is flat and smooth, like a cookie that nobody can eat. Three hundred stones like that are perfect for skimming! Please bring them all home. Love, {name}.”',
  '“Dear everyone, we are coming home with three hundred stones, one boot and one sea-plum. I am not shouting this time. There are no exclamation marks in this letter at all. I checked twice. Your slightly less sad Captain.”',
  'The poster, crossed out and written over: “GRAND PLUM STONE-SKIMMING PARTY! One plum, cut into very, very thin slices. Toast instead of jam. Boot now a flowerpot. Band still playing.” Skip, skip, skip, plop!',
  '“Dear Tubbs, you were right. A sad day, and then a glad night. Next time I will only cheer when I can actually see the plums with my own two eyes. G.” And underneath, short as ever: “Pass the toast. T.”',
];

export default {
  id: 'dear-mrs-jarley-the-net-is-heavy',
  title: 'Dear Mrs Jarley, the Net Is HEAVY!!!',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['oops-to-wow', 'shout-along'],
  source: { tale: 'The Fishermen', origin: "Aesop's Fables (Townsend no. 228)" },
  blurb:
    'Captain Saltbuckle writes in CAPITALS with three exclamation marks, so when the net feels heavy, the whole of Pebblecombe Bay orders jam jars, bunting and a cake shaped like her. Then she looks inside. A seaside story told in notes, posters and soggy postcards, where {name} asks the one question nobody else does: squish, or clunk?',
  lesson:
    'Don’t cheer before you see what’s really in the net. And glad days and sad days take turns.',
  artStyle:
    'Breezy seaside watercolour with loose ink lines and lots of white paper, in sea-glass green, sky blue, harbour red and deep sea-plum purple; every page is built around the note itself, drawn large as a real piece of paper (torn notebook pages, a jammy recipe card, soggy postcards, a lamppost poster), with the scene happening around it. Pebblecombe Bay has a curved stone harbour wall, a long wooden pier, striped beach huts and a little red boat called the Plumbucket with a purple sail. Captain Gilda Saltbuckle is a sleek grey seal in a yellow oilskin coat and a captain’s cap with a gold anchor, always clutching a pencil, her letters written huge with three exclamation marks. Old Tubbs is a large, calm, sand-coloured walrus with a droopy grey moustache and a woolly blue jumper, mending nets; his postcards are always small and damp. Mrs Pimpernel Jarley is a round badger in a purple-striped apron with jammy paws that leave a pawprint on every note. Dabbs the gull is a scruffy white seagull with a postbag, and every letter he carries has one bitten corner. Sea-plums are round, glossy purple fruits with a little green leaf, which bob and squish; the stones are flat and grey.',
  scenes: [
    'The harbour wall of Pebblecombe Bay with a big sign; the Plumbucket bobbing below, Captain Saltbuckle saluting, Old Tubbs yawning.',
    'At sea: the crew straining at a bulging net; the Captain scribbling a note with huge letters; Dabbs the gull flying off, nibbling a corner.',
    'Mrs Jarley’s kitchen on the pier: rows of shining jars, a copper jam pan, the child reading the note; a jammy pawprint on the reply.',
    'The child writing a careful note at a little desk on the jetty; Dabbs waiting, eyeing the corner.',
    'The Captain on deck shouting with joy as the net goes CLUNK; the giant letters of her reply filling the page.',
    'Old Tubbs on deck holding a tiny, soggy postcard, unimpressed, the unopened net behind him.',
    'The whole town getting ready: bunting going up, a brass band polishing trumpets, a baker icing a seal-shaped cake.',
    'The net opened on deck: an old boot, a mountain of flat grey stones, sand, a cross crab, and one small sea-plum; the Captain’s face falling.',
    'The pier at sunset: the brass band playing loudly, Mrs Jarley holding up a letter with a bitten corner, Dabbs looking innocent.',
    'On deck: the Captain slumped on a pile of stones; Old Tubbs gently patting her shoulder and writing his note underneath hers.',
    'The child on the beach holding a flat stone up to the light, skimming one across the water: skip, skip, skip.',
    'The Plumbucket sailing home low in the water with its pile of stones; the Captain writing a small, neat letter.',
    'The stone-skimming party on the beach at dusk: everyone skimming stones, the boot full of flowers, one plum in very thin slices, toast stacked high, the band playing.',
    'The Captain and Old Tubbs on the harbour wall under the first stars, sharing toast; the last two notes pinned between them.',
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
      ask: 'What should {name} write back to the Captain: “Have you looked?” or “Hooray!”?',
      options: [
        {
          icon: '👀',
          label: 'Have you looked?',
          line: '{name} writes, “Have you looked yet?” Dabbs flies off with it, nibbling.',
        },
        {
          icon: '🎉',
          label: 'Hooray!',
          line: '{name} writes, “Hooray, I suppose?” Dabbs flies off with it, nibbling.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Dabbs brings {name} a stone from the net. Should {name} skim it, or stack it?',
      options: [
        {
          icon: '🌊',
          label: 'Skim it',
          line: '{name} skims the stone across the bay. Skip, skip, skip, plop!',
        },
        {
          icon: '🪨',
          label: 'Stack it',
          line: '{name} stacks the stone on a rock. It is flat as a pancake. Hmm!',
        },
      ],
    },
  ],
} satisfies StarterStory;
