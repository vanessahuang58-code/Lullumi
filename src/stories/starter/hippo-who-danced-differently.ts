import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Bom-ba-bom! Dance day!',
  'Twirl! Flip! Hop!',
  'Hmm-hmm! Helga tries.',
  'Wobble… BOOM!',
  'Helga hides.',
  'Hmm… plip, plop!',
  '{name} sees Helga sway.',
  'Into the river!',
  'Splish! Splash! Sway!',
  'Everyone stares.',
  'Dance break! Splash!',
  'Swish-sway, your way!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Bom-ba-bom! The drums play down by the river. It’s Jungle Dance Day!',
  'The flamingos twirl. The monkeys flip. The meerkats hop, all in a row.',
  'Helga the hippo wants to dance too. But she’s nervous. So she hums. Hmm, hmm, hmm!',
  'She hums so loud that she can’t think about her feet! BOOM! She falls down. All the animals laugh.',
  'Helga goes to hide in the tall grass by the river. “I’m too big. I can’t dance,” she says.',
  '{name} sits with her. Helga hums. Plip, plop! The frogs like her song, and they sing back!',
  '{name} looks at Helga. Her head goes swish. Her tail goes sway. She’s dancing to the frogs, and she doesn’t even know it!',
  '“Swish-sway, Helga!” says {name}. “Dance your way!” Helga smiles. She goes into the river. SPLOOSH!',
  'She isn’t heavy in the water! She floats! She splishes and splashes and twirls around!',
  'The other dancers stop and look. “Ooh!” says a flamingo. “Will you teach us that dance?”',
  'They all jump in the river with her. Swish, sway, splash!',
  'Swish-sway, Helga! Swish-sway, {name}! We can all dance our own way!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Bom-ba-bom! Down where the brown river bends, it’s Jungle Dance Day, and everyone comes with all their friends.',
  'The flamingos twirl on one pink leg. The monkeys flip up high. The meerkats hop in a tidy row and wave at passers-by.',
  'Helga the hippo hums when she’s nervous. Hmm, hmm, hmm! “I want to twirl like that,” she says. “Here I go! Everybody clap!”',
  'She hums so loud she loses count. She wibbles, she wobbles, then BOOM! She sits down hard. The whole jungle laughs. Helga’s cheeks go pink.',
  'Helga tiptoes off to the river and hides among the reeds. “I’m too big,” she sighs. “Fancy steps are what a dancer needs.”',
  '{name} sits by the reeds. Helga hums, hmm-hmm, and the frogs, shiny as beads, hum back with a beat: plip, plop, ploomp!',
  'And {name} sees something. Helga’s head goes swish. Her tail goes sway. She’s dancing to the frogs, and she doesn’t even know it!',
  '“Swish-sway, Helga! Dance your way!” Helga smiles. She slides off the bank and into the cool brown river. SPLOOSH!',
  'In the water, Helga floats as light as a leaf. Splish to the left, splash to the right, she twirls in a ring!',
  'The drum goes quiet. The dancers creep down to the river and stare. “Ooh,” says a flamingo. “That’s the best dance anywhere!”',
  '“Dance break!” calls {name}. In jump the meerkats, the monkeys and the flamingos too. Swish-sway, splash! Everyone dances the Helga way!',
  'Now each Dance Day starts with a hum in the river, with Helga leading the way. “Swish-sway!” everyone calls. “Dance YOUR way!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Bom-ba-bom goes the hollow drum! Down where the brown river bends, it’s Jungle Dance Day, and everyone comes with all their friends. The parrots hang up paper chains.',
  'The flamingos twirl on one pink leg, as light as morning air. The monkeys flip from vine to vine and somersault mid-air. The meerkats hop in a tidy row.',
  'Helga the hippo hums when she’s nervous, hmm-hmm-hmm, and her round grey toes go tap. “I want to twirl like the flamingos do. Here I go! Everybody clap!”',
  'She hums so loud she loses count of the steps. She wibbles, she wobbles, then BOOM! She sits with a bump on the ground. Somebody snorts. Somebody hoots. And the laughter goes all the way round.',
  'Helga tiptoes off to the river and hides among the tall green reeds. “I’m too big to twirl,” she sighs. “Too heavy to hop. Fancy steps are what a dancer needs.”',
  '{name} comes and sits on the muddy bank, right there beside the reeds. Helga hums, hmm-hmm, very softly. And out on the lily pads, the little frogs, all shiny green as beads, hum back and start up a beat: plip, plop, ploomp!',
  'And {name} sees something wonderful. Helga’s head goes swish, swish. Her round tail goes sway. She’s dancing to the frogs’ song without even trying, in her very own way! “Helga, you CAN dance!”',
  '“Swish-sway, Helga! Dance your way!” Helga peeks out of the reeds and smiles a wide, slow smile. Then she slides off the bank, down, down, into the cool brown river. SPLOOSH!',
  'In the water, Helga is light as a leaf. Splish to the left! Splash to the right! She twirls in a slow, wide ring. Plip, plop, ploomp, the little frogs keep time.',
  'The drum goes quiet. One by one, the dancers creep down to the river and stare. The meerkats gasp. The monkeys gape. “Ooh,” says a flamingo. “That’s the best dance anywhere! Will you teach us?”',
  '“Dance break!” calls {name}. In jump the meerkats, the monkeys and the flamingos too. Swish to the left, sway to the right! The whole jungle dances the Helga way, splashing bright.',
  'Now each Jungle Dance Day starts with a hum in the river, with Helga leading the way. And she tells every little one, “Some twirl, some hop, some flip, some sway. There’s no wrong dance. Swish-sway, dance YOUR way!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Bom-ba-bom goes the hollow drum! Down where the brown river bends, it’s Jungle Dance Day, and everyone comes with all their friends. The parrots hang up paper chains; the beetles sweep the floor.',
  'The flamingos twirl on one pink leg, as light as morning air. The monkeys flip from vine to vine and somersault mid-air. The meerkats hop in a tidy row and bow. “Ta-da!” they all declare.',
  'Helga the hippo watches from the back. Her round grey toes go tap, tap, tap. “I want to twirl like the flamingos do,” she says. “Here I go! Everybody clap!”',
  'She hums so loud she loses count of the steps. She wibbles, she wobbles, then BOOM! She sits with a bump on the ground. A beetle sweeps around her, very politely. The meerkats snort. The monkeys hoot. And the laughter goes all the way round. Helga’s cheeks turn pink.',
  'Helga tiptoes off to the river and hides among the tall green reeds, with just her ears and nose poking out. “I’m too big to twirl,” she sighs. “Fancy steps are what a dancer needs.”',
  '{name} comes and sits on the muddy bank, right there beside the reeds. Helga hums, hmm-hmm, very softly. And out on the lily pads, the little frogs, all shiny green as beads, hum back and start up a beat of their own: plip, plop, ploomp! Plip, plop, ploomp!',
  'Then {name} sees something wonderful. Helga’s big head goes swish, swish, swish. Her little round tail goes sway. She’s dancing to the frogs’ soft song without even trying, in her very own way! “Helga,” whispers {name}, “you CAN dance!”',
  '“Swish-sway, Helga! Swish-sway, dance your way!” Helga peeks out of the reeds and smiles a wide, slow, hippo smile. Then she slides off the bank, down, down, into the cool brown river. SPLOOSH! Up go the waves.',
  'In the water, Helga is light as a leaf. Splish to the left! Splash to the right! She twirls in a slow, wide ring, and the drops fly up and shine like beads on a string. Plip, plop, ploomp!',
  'The drum goes quiet. One by one, the dancers creep down to the river and stare. The meerkats gasp. The monkeys gape. And the tallest pink flamingo says, “Ooh, that’s the best dance anywhere! Helga, will you teach us, please?”',
  '“Dance break!” calls {name}. In jump the meerkats, the monkeys, the parrots and the flamingos too. Swish to the left, sway to the right, splash, splash, splash! The whole jungle dances the Helga way, and the river shines bright.',
  'Now every Jungle Dance Day starts with a hum in the river, with Helga leading the way. And she tells every little one, “Some twirl, some hop, some flip, some sway. There’s no wrong way to dance, {name}. Swish-sway, dance YOUR way!”',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Bom-ba-bom goes the hollow drum! Down where the brown river bends, it’s Jungle Dance Day, and everyone comes with all their friends. The parrots hang up paper chains, the beetles sweep the floor, and nobody, nobody wants to wait one minute more!',
  'The flamingos twirl on one pink leg, as light as morning air. The monkeys flip from vine to vine and somersault mid-air. The meerkats hop in a tidy row, then bow with flair. “Ta-da!” they call. The crowd goes “Ooh!” There’s fancy dancing everywhere!',
  'Helga the hippo watches from the back, and her round grey toes go tap, tap, tap. “I want to twirl like the flamingos do,” she says, and she stands up on one wobbly foot. “Here I go! Everybody, clap!”',
  'She hums so loud she loses count of the steps. She wibbles, she wobbles, and then, oh dear, BOOM! She sits with a bump on the dusty ground. A beetle sweeps around her, very politely. The meerkats snort. The monkeys hoot. And the laughter goes all the way round and round. Helga’s cheeks turn hot and pink.',
  'Helga tiptoes off to the river and hides among the tall green reeds, with only her two small ears and her two round nostrils poking out. “I’m too big to twirl,” she sighs, “too heavy to hop. And fancy steps are what a dancer needs.”',
  'The jungle goes quiet. Then {name} comes and sits on the muddy bank, right there beside the reeds. Helga hums, hmm-hmm, very softly. And out on the lily pads, the little frogs, all shiny green as beads, hum back and start up a beat of their very own: plip, plop, ploomp! Plip, plop, ploomp!',
  'Then {name} sees something wonderful. Helga’s big head goes swish, swish, swish. Her little round tail goes sway, sway, sway. She is dancing to the frogs’ soft song without even trying, in her very own, very Helga way! “Helga,” whispers {name}, “look at you. You CAN dance!”',
  '“Swish-sway, Helga! Swish-sway, dance your way!” says {name}. Helga peeks out of the reeds and smiles a wide, slow, hippo smile. Then she slides off the muddy bank, down, down, down, into the cool brown river. SPLOOSH! Up go the waves.',
  'In the cool water, big Helga is light as a floating leaf. Splish to the left! Splash to the right! She twirls in a slow, wide, wonderful ring, and the drops fly up and shine in the sun like beads on a string. Plip, plop, ploomp, the frogs keep time.',
  'The drum goes quiet. One by one, the dancers creep down to the river and stare. The meerkats gasp. The monkeys gape and drop their bananas. And the tallest pink flamingo says, very softly, “Ooh. That’s the best dance anywhere. Helga, would you teach us, please?”',
  '“Dance break!” calls {name}, and in they jump: the meerkats, the monkeys, the parrots, the beetles and the flamingos too. Swish to the left, sway to the right, splash, splash, splash! The whole jungle dances the Helga way, and the river shines silver and bright.',
  'Now every Jungle Dance Day starts with a hum in the river, with Helga leading the way. And she tells every little one who’s shy at the back, “Some twirl, some hop, some flip, some sway. There’s no wrong way to dance, {name}, and one day you’ll show us yours. Swish-sway, dance YOUR way!”',
];

export default {
  id: 'hippo-who-danced-differently',
  title: 'The Hippo Who Danced Differently',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'rhyme-chant',
  touches: ['dance-break', 'you-can-be'],
  blurb:
    'Helga the hippo hums when she’s nervous, and at Jungle Dance Day she hums right off her feet. Down by the river, her humming starts a frog beat, and {name} spots the dance that was hers all along.',
  lesson: 'There’s no wrong way to dance; your own way is the best way.',
  artStyle:
    'Lush, rhythmic gouache picture-book art with chunky brush texture and swinging diagonal lines that make every page feel like it’s moving to a beat: a wide brown river with lily pads, tall green reeds, mango trees strung with paper chains in tangerine, magenta and lime, a hollow log drum. Helga is a big, soft lilac-grey hippo with tiny ears, rosy cheeks and a shy smile; the flamingos are tall and bubblegum pink, the meerkats sandy and tidy in a row, the monkeys caramel-brown and upside down, the frogs small, glossy and bright green on round pads. Warm golden afternoon light, drops of river water flying like strings of beads, nothing scary.',
  scenes: [
    'A jungle clearing by a river bend, paper chains in the mango trees and a big log drum.',
    'Flamingos twirling on one leg, monkeys flipping, meerkats hopping in a row.',
    'Helga at the back, tapping her round toes and lifting one foot.',
    'Helga sitting down with a BOOM in a puff of dust, cheeks pink, everyone laughing.',
    'Helga hiding in tall reeds, only her ears and nostrils showing.',
    '{name} sitting on the muddy bank; frogs on lily pads starting a beat.',
    'Helga swaying her head and tail to the frog song; {name} watching, amazed.',
    'Helga sliding into the river with a huge SPLOOSH.',
    'Helga twirling in the water, drops flying up like beads.',
    'All the dancers lined up on the bank, staring; a flamingo leaning in.',
    'Everyone splashing and swaying in the river together.',
    'Helga leading the river dance, {name} beside her, a shy little meerkat joining in.',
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
      ask: 'What should {name} bring to Jungle Dance Day: a little drum, or a seed shaker?',
      options: [
        { icon: '🥁', label: 'A little drum', line: '{name} brings a little drum. Tum, tum, tum!' },
        { icon: '🪇', label: 'A seed shaker', line: '{name} brings a seed shaker. Shh, shh, shh!' },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} help Helga dance: sway beside her, or clap the beat?',
      options: [
        {
          icon: '💃',
          label: 'Sway beside her',
          line: '{name} sways too, right beside Helga. Swish, sway!',
        },
        {
          icon: '👏',
          label: 'Clap the beat',
          line: '{name} claps along with the frogs. Plip, clap, plop!',
        },
      ],
    },
  ],
} satisfies StarterStory;
