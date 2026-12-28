import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“A sock!” “Mm.”',
  'NEIGH! Clap, clap!',
  '“I’ll be a horse!”',
  '“Help me, {name}!”',
  'NEEEIGH! “Mm.”',
  'A sock horse!',
  'Song time… “NEIGH!”',
  'Oh, Kitto.',
  '{name} hears: wee-oo!',
  '“That’s you!”',
  'Hum… wee-oo…',
  'Goodnight. Wee-oo.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Kitto is a bird called a kite. He likes to find things. “Look, Ondine! A sock!” Ondine is a duck. “Mm,” she says.',
  'There are horses next to the lake. A big horse goes NEIGH! All the people clap for him.',
  '“I want to neigh too!” says Kitto. “But you’re a bird,” says Ondine. “You sing with me every night.”',
  'Kitto sees {name}. “Can you help me be a horse?” he asks. “Oh dear,” says Ondine.',
  '“NEEEIGH!” Kitto does it all day long. “It’s almost time for our song,” says Ondine. “One more!” he says.',
  'Horses have long hair on their necks. So Kitto makes some out of socks! “Do I look like a horse?”',
  'It’s night. Time to sing to the baby ducks! Kitto opens his mouth… “NEIGH!” Oh no! They all wake up.',
  '“I can’t sing anymore!” says Kitto. “I wanted to be a horse. Now I forgot how to be me.”',
  'He’s so sad that he sighs. A little whistle comes out. Wee-oo! {name} hears it. “Do that again!”',
  '“Wee-oo,” sings Kitto. “That’s your own sound,” says Ondine. “Nobody else can do that.”',
  'So they sing together. She sings low, and he sings high. Hmmm, wee-oo. The baby ducks fall asleep.',
  'Kitto puts his head on a sock. “I like being a bird,” he says. “Goodnight, Ondine. Goodnight, {name}.” “Wee-oo.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'By Moonmirror Lake, a kite swoops down. “Ondine! A stripy sock!” “That’s the farmer’s, Kitto.” “It’s for my nest!”',
  'At the stables, a big horse goes NEIGH! Everyone cheers. “Did you hear that, Ondine?” “Mm. It was very loud.”',
  '“I’m going to learn to neigh!” says Kitto. “You’re a kite,” says Ondine. “You sing the Night Song with me.”',
  'Kitto spots {name} on the jetty. “You! Can you help me be a horse?” Ondine sighs. “Here we go.”',
  '“NEEEIGH!” Kitto practises all afternoon. Ondine waddles over and trips on a rock. “Kitto, it’s nearly song time.” “One more!”',
  'Kitto builds a horse mane from his sock collection. “Do I look like a horse?” The real horse stares. “Mm,” says Ondine.',
  'The moon comes up. Time for the Night Song! Kitto opens his beak… “NEIGH-hic!” The ducklings pop wide awake.',
  'Kitto droops. “My song is gone. I was so busy being a horse, I forgot how to be a kite.”',
  'Kitto lets out a big sigh, and a little whistle slips out. Wee-oo! {name} hears it. “Do that again!”',
  '“Wee-oo,” whistles Kitto, softly. Ondine smiles. “That’s your sound, Kitto. Nobody else has that one.”',
  'Ondine hums low. Kitto whistles high. Wee-oo, hmmm, wee-oo. The ducklings yawn. Even the horses yawn.',
  'Kitto tucks a stripy sock under his head. “Goodnight, Ondine. Goodnight, {name}.” “Goodnight, Kitto.” “Wee-oo.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Evening at Moonmirror Lake. A red kite swoops down with something in his claws. “Ondine! Look! A stripy sock!” “That’s the farmer’s, Kitto.” “It’s for my nest.” “Of course it is.”',
  'Over at Starlit Stables, a big horse throws back its head. NEIGH! Everybody cheers and claps. Kitto’s forked tail flicks. “Did you hear that, Ondine?” “Mm. It was very loud.”',
  '“I’m going to learn to neigh!” says Kitto. “You’re a kite,” says Ondine. “You sing the Night Song with me. Every night. You’re the high part.” “Pfff. Anyone can do high.”',
  'Kitto spots {name} on the jetty with a lantern. “You! You look like an expert. Can you help me be a horse?” Ondine closes her eyes. “Here we go.”',
  '“NEEEIGH!” Kitto practises all afternoon, louder and louder. Ondine waddles up the bank and trips over a rock. “I’m much better on water,” she says. “Kitto, it’s nearly song time.” “One more!”',
  'Kitto builds a horse mane out of his whole sock collection. “Do I look like a horse now?” The real horse stares at him over the fence. “Mm,” says Ondine. “Exactly like one.”',
  'The moon rises. Time for the Night Song! Ondine hums the low part. Kitto opens his beak for the high part… “NEIGH-hic!” Plop, plop, plop. Every duckling pops wide awake.',
  'Kitto droops. The socks slide off his head. “My song is gone, Ondine. I was so busy being a horse, I forgot how to be a kite.” “Oh, Kitto.”',
  'Kitto lets out a big, sad sigh, and something slips out with it, thin and silvery. Wee-oo! {name} hears it first. “Kitto! Do that again!” “Do what?”',
  '“Wee-oo,” whistles Kitto, very softly. Ondine smiles. “That’s your sound, Kitto. It’s the real kite whistle. Nobody else on this whole lake has that one.” “Really?” “Mm.”',
  'So Ondine hums low, and Kitto whistles high. Hmmm, wee-oo. Hmmm, wee-oo. The ducklings yawn. The horses at Starlit Stables yawn. Even the moon looks sleepy.',
  'Kitto tucks a stripy sock under his head. “Goodnight, Ondine. Goodnight, {name}. Tomorrow I might be a kite again.” “Good idea,” whispers Ondine. “Goodnight, Kitto.” “Wee-oo.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Evening at Moonmirror Lake, under a big pink planet. A red kite swoops down with something dangling from his claws. “Ondine! Look! A stripy sock!” “That’s the farmer’s, Kitto.” “It’s for my nest.” “Of course it is.”',
  'Over at Starlit Stables, a big chestnut horse throws back its head. NEIGH! Everybody cheers and claps. Kitto’s forked tail flicks like mad. “Did you hear that, Ondine?” “Mm. It was very loud.”',
  '“I’m going to learn to neigh!” says Kitto. “You’re a kite,” says Ondine. “You sing the Night Song with me, every single night. You’re the high part.” “Pfff. Anyone can do high. Hardly anyone can do NEIGH.”',
  'Kitto spots {name} on the jetty, holding a lantern. “You! You look like an expert. Will you help me be a horse?” Ondine closes her eyes slowly. “Here we go again.”',
  '“NEEEIGH!” Kitto practises all afternoon, louder and croakier. Ondine waddles up the bank to stop him and trips over a rock. “I’m much better on water,” she says. “Kitto, it’s nearly song time.” “One more!”',
  'Then Kitto builds a horse mane out of his entire sock collection, spotty, stripy and one with a hole. “Do I look like a horse now?” The real horse stares at him over the fence. “Mm,” says Ondine. “Exactly like one.”',
  'The moon rises over the lake. Time for the Night Song! Ondine hums the low part. Kitto opens his beak for the high part, and out comes… “NEIGH-hic!” Plop, plop, plop. Every duckling pops wide awake.',
  'Kitto droops. The socks slide off his head, one by one. “My song is gone, Ondine. I was so busy being a horse, I forgot how to be a kite.” Ondine glides close. “Oh, Kitto.”',
  'Kitto lets out a big, sad sigh, and something slips out with it, thin and silvery. Wee-oo! {name} hears it first and jumps up. “Kitto! Do that again!” “Do what?” “That!”',
  '“Wee-oo,” whistles Kitto, very softly. Ondine smiles. “That’s your sound, Kitto. That’s the real kite whistle. Nobody else on this whole lake can make that one.” “Not even the horse?” “Especially not the horse.”',
  'So Ondine hums low, and Kitto whistles high. Hmmm, wee-oo. Hmmm, wee-oo. The ducklings yawn. The horses at Starlit Stables yawn. {name} yawns too. Even the moon looks a little sleepy.',
  'Kitto tucks a stripy sock under his head. “Goodnight, Ondine. Goodnight, {name}. Tomorrow I might try being a kite again.” “Good idea,” whispers Ondine. “Goodnight, Kitto.” And from the dark comes one last “Wee-oo.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Evening at Moonmirror Lake, under a big pink planet. A red kite swoops down with something dangling from his claws. “Ondine! Look! A stripy sock!” “That belongs to the farmer, Kitto.” “It’s for my nest.” “Of course it is.”',
  'Over at Starlit Stables, a big chestnut horse throws back its head. NEIGH! Every animal in the valley cheers and claps. Kitto’s forked tail flicks like mad. “Did you hear that, Ondine?” “Mm. It was extremely loud.”',
  '“I’m going to learn to neigh!” says Kitto. “You’re a kite,” says Ondine. “You sing the Night Song with me, every single night. You’re the high, twinkly part.” “Pfff. Anyone can do twinkly. Hardly anyone can do NEIGH.”',
  'Kitto spots {name} on the jetty, holding a lantern. “You! You look like an expert. Will you help me become a horse?” Ondine closes her eyes very slowly, the way swans do. “Here we go again.”',
  '“NEEEIGH!” Kitto practises all afternoon, louder and croakier. Ondine waddles up the bank to stop him and trips over a rock. “I am much better on water,” she announces from the grass. “Kitto, it’s nearly song time.” “One more!”',
  'Then Kitto builds himself a horse mane out of his entire sock collection: spotty, stripy, woolly and one with a hole for a toe. “Do I look like a horse now?” The real horse stares at him over the fence. “Mm,” says Ondine. “Exactly like one.”',
  'The moon rises over the lake. Time for the Night Song! Ondine hums the low part, soft as velvet. Kitto opens his beak for the high part, and out comes… “NEIGH-hic!” Plop, plop, plop. Every duckling on the lake pops wide awake.',
  'Kitto droops. The socks slide off his head, one by one, into the reeds. “My song is gone, Ondine. I was so busy being a horse, I forgot how to be a kite.” Ondine glides close and rests her long neck beside him. “Oh, Kitto.”',
  'Kitto lets out a big, sad sigh, and something slips out with it, thin and silvery as a moonbeam. Wee-oo! {name} hears it first and jumps right up. “Kitto! Do that again!” “Do what?” “That!”',
  '“Wee-oo,” whistles Kitto, very softly. Ondine smiles. “That’s your sound, Kitto. That’s the real kite whistle. Nobody else on this whole lake can make that one.” “Not even the horse?” “Especially not the horse.”',
  'So Ondine hums low, and Kitto whistles high, and it’s a brand-new Night Song. Hmmm, wee-oo. Hmmm, wee-oo. The ducklings yawn. The horses at Starlit Stables yawn. {name} yawns too. Even the moon looks a little sleepy.',
  'Kitto tucks a stripy sock under his head for a pillow. “Goodnight, Ondine. Goodnight, {name}. Tomorrow I might try being a kite again.” “Good idea,” whispers Ondine. “Goodnight, Kitto.” And from the dark comes one last, tiny “Wee-oo.”',
];

export default {
  id: 'kitto-forkington-would-like-to-be-a-horse',
  title: 'Kitto Forkington Would Like to Be a Horse',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'oops-to-wow', 'slow-down'],
  source: { tale: 'The Kites and the Swans', origin: "Aesop's Fables (Townsend no. 181)" },
  blurb:
    'Kitto the sock-collecting kite hears a horse neigh, sees everyone clap, and decides he is a horse now. Ondine the swan says “Mm.” By moonrise his singing voice has gone, and it’s {name} who hears the small silvery whistle that saves the Night Song.',
  lesson: 'Trying so hard to be someone else can make you lose what’s special about you.',
  artStyle:
    'Dreamy watercolour with loose, bleeding washes and fine dip-pen ink lines, on cold-pressed paper with lots of soft white space around the two friends, so the dialogue has room to breathe. Palette of dusky lilac, lake teal, rose pink and warm lantern gold, sinking to deep indigo blue as night falls; a big soft pink planet hangs low over Moonmirror Lake, which has reeds, a wooden jetty, a sleepy family of ducklings and, across the meadow, the red-roofed Starlit Stables with a washing line full of socks. Kitto Forkington is a slim rust-red kite with a pale grey head, bright yellow eyes and a long deeply forked tail that flicks when he is excited; his nest in the willow is woven with stolen socks. Ondine Glidewell is a large, calm white swan with an orange beak, heavy-lidded eyes and an elegant curved neck; on water she is graceful, on land she waddles and tumbles. The chestnut horse has a cream blaze and an unimpressed expression whenever Kitto is near. Kitto’s sock mane on page 6 is a wild tangle of spotty, stripy and holey socks. The child carries a small round lantern on the jetty.',
  scenes: [
    'Dusk at Moonmirror Lake under a pink planet: Kitto swooping down with a stripy sock in his claws; Ondine gliding, eyebrows-raised expression; a sock-woven nest in the willow.',
    'Across the meadow, the chestnut horse neighing at Starlit Stables, animals cheering; Kitto’s forked tail flicking wildly; Ondine unmoved.',
    'Kitto puffed up with determination, wings on hips; Ondine floating beside him, looking very patient.',
    'The child on the jetty holding a lantern; Kitto landing in front, pleading; Ondine with her eyes closed in a long-suffering way.',
    'Kitto on a fence post shouting NEEEIGH with his beak wide; ducks covering their ears; Ondine lying on the grass after tripping over a rock.',
    'Kitto wearing a mane of mismatched socks; the real horse staring at him over the fence, completely unimpressed.',
    'Moonrise: Ondine humming; Kitto with beak open and a jagged NEIGH-hic bursting out; ducklings popping up wide-eyed one after another.',
    'Kitto drooping on the jetty, socks sliding off his head into the reeds; Ondine’s neck curved gently around him.',
    'A thin silver curl of sound floating up from Kitto’s beak; the child jumping up and pointing at it.',
    'Kitto whistling softly with eyes surprised; Ondine smiling; the horse in the distance peering over to listen.',
    'Night: Ondine and Kitto singing together, the notes drawn as soft low waves and high silver curls; ducklings, horses and the child yawning; a sleepy moon.',
    'Deep blue stillness: Kitto asleep in his nest with a stripy sock under his head, Ondine tucked on the water, the child’s lantern glowing low, one tiny “wee-oo” floating up.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 4,
      ask: 'How should {name} help Kitto practise his neigh: clap like a big crowd, or gallop like a horse?',
      options: [
        {
          icon: '👏',
          label: 'Clap like a crowd',
          line: '{name} claps like a whole crowd. Kitto bows.',
        },
        {
          icon: '🐴',
          label: 'Gallop like a horse',
          line: '{name} gallops up and down the jetty. Kitto copies.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which part of the new Night Song should {name} sing: hum low with Ondine, or whistle high with Kitto?',
      options: [
        {
          icon: '🦢',
          label: 'Hum with Ondine',
          line: '{name} hums low and soft, right beside Ondine.',
        },
        {
          icon: '🎶',
          label: 'Whistle with Kitto',
          line: '{name} whistles high and soft, right beside Kitto.',
        },
      ],
    },
  ],
} satisfies StarterStory;
