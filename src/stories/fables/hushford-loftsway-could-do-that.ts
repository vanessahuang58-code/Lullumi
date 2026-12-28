import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Party night, {name}.',
  'Sway. Sway. Snore.',
  'Jingle! Dance!',
  'Clap, clap, clap.',
  '“I could do that.”',
  '“Could you?” “Yes.”',
  'Spin. Wobble. Uh-oh.',
  'Kick. Splosh.',
  'Twirl. Flump. Oh.',
  '“I could not.”',
  'Babies wide awake!',
  'Jingle. Still awake.',
  'Hmm, {name}… look!',
  '“Just walk.”',
  'Sway. Sway. Asleep.',
  'Zzz. All asleep.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'It’s night in the desert. There are two moons, and there’s a party! {name} is going to it.',
  'Here’s Hushford the camel. He walks to the party. He sways from side to side. Sway, sway. “I do not sway,” he says.',
  'Here’s Zibba the monkey. She has bells on her feet, and she’s always dancing. Jingle, jingle.',
  'At the party, Zibba dances. Everybody claps. Clap, clap, clap! But Hushford doesn’t clap.',
  '“I could do that,” says Hushford. Nobody asked him. So he says it again. “I could do that.”',
  '{name} looks up at him. He’s very tall. “Could you?” asks {name}. “Yes,” says Hushford. “It’s easy.”',
  'So Hushford gets up to dance. He spins around. But he’s so big! He bumps the table. Uh-oh.',
  'He kicks up his leg. He kicks the juice too! Up it goes. It lands on an old tortoise. Splosh.',
  'He turns around and around. Flump! The tent falls down on everybody. Now it’s very quiet.',
  'Hushford is sad. He goes and sits behind a hill of sand. “I could not do that,” he says.',
  'Now it’s bedtime. But the party was so loud that the babies can’t sleep. They’re wide awake!',
  'Zibba dances for them. Jingle, jingle! But the babies get up and dance too. Now they’re even more awake!',
  'One baby mouse is asleep. She’s up on Hushford’s back! She slept all through his dance. {name} has an idea.',
  '{name} goes to find him. “Hushford, can you walk?” “Walking is not dancing,” he says. “I know,” says {name}. “Just walk.”',
  'The babies climb up on his back. Hushford walks. Sway, sway. It’s like a cradle! One baby is asleep. Then two. Then three.',
  'Zibba climbs up to see. Now she’s asleep too. The old tortoise climbs up, very slowly. She falls asleep too.',
  '“I could do that,” says Hushford softly. And he could! Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'It is night at the Double-Moon Oasis. There are two moons. There is a party. {name} is invited.',
  'This is Hushford Loftsway. He is a camel. He walks to the party. Sway. Sway. “I do not sway,” he says.',
  'This is Zibba Jinglestep, a monkey with bells on her ankles. She dances while she eats. Jingle, jingle.',
  'At the party, Zibba dances. Everybody claps. Clap, clap, clap. Hushford does not clap. He watches with his long eyelashes.',
  '“I could do that,” says Hushford. Nobody asked. He says it again anyway. “I could do that.”',
  '{name} looks up at Hushford. It is a long way up. “Could you?” asks {name}. “Yes,” says Hushford. “Easily.”',
  'Hushford stands up. This takes a while. He does a spin. The lantern table wobbles. Everybody holds their breath.',
  'He does a kick. The fig juice goes up. It comes down on Mrs Pottage the tortoise. “Thank you,” she says.',
  'He does a twirl. The party tent comes down. Flump. Everybody is under it. It is very quiet.',
  '“That was not dancing,” says the tent. Hushford goes and sits behind a sand dune. “I could not do that.”',
  'Now the babies will not sleep. The jerboa twins, the baby fennec and the little owl are wide, wide awake.',
  'Zibba dances them a lullaby. Jingle, jingle. The babies dance too. They are now even more awake.',
  'Then {name} notices the tiny jerboa still on Hushford’s hump. It has slept through everything. The spin. The kick. The tent.',
  '{name} goes to the dune. “Hushford, can you walk? Just walk.” “Walking is not dancing.” “Just walk,” says {name}.',
  'The babies climb on. Hushford walks around the oasis. Sway. Sway. “I do not sway.” One baby is asleep. Two. Three. Four.',
  'Zibba climbs on to see. Zibba is asleep. Mrs Pottage climbs on, slowly, still sticky. She is asleep too.',
  'Hushford lies down under the two moons. “I could do that,” he says, very softly. He could. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'It is night at the Double-Moon Oasis. There are two moons. There are palm trees and paper lanterns. There is a party. {name} is invited. So is everybody else.',
  'This is Hushford Loftsway. He is a camel, with a red fringed rug and very long eyelashes. He walks to the party. Sway. Sway. “I do not sway,” he says.',
  'This is Zibba Jinglestep. She is a monkey with bells on her ankles. She dances while she eats. She dances while she brushes her teeth. Jingle, jingle. She is dancing now.',
  'At the party, Zibba dances on the big flat rock. Everybody claps. Clap, clap, clap. Hushford does not clap. He watches. His long eyelashes blink very slowly.',
  '“I could do that,” says Hushford. Nobody asked. He waits. Nobody asks. He says it again, a little louder, in case the moons missed it. “I could do that.”',
  '{name} looks up at Hushford. It is a long way up. “Could you?” asks {name}. Hushford looks down. It is a long way down. “Yes,” says Hushford. “Easily.”',
  'Hushford stands up. This takes a while. First the back legs. Then the front legs. Then he does a spin. The lantern table wobbles. Everybody holds their breath.',
  'He does a kick. A bowl of fig juice goes up. It goes up quite high. It comes down on Mrs Pottage the tortoise. Splosh. “Thank you,” she says.',
  'He does a twirl. The party tent comes down. Flump. Everybody is under the tent. Two lumps that might be ears poke up. It is very, very quiet.',
  '“That was not dancing,” says the tent. Hushford goes and sits behind a sand dune. “I am not sad,” he says. He looks quite sad. “I could not do that.”',
  'Now it is late, and the babies will not sleep. The jerboa twins, the baby fennec and the little owl are wide, wide awake. The party was very exciting.',
  'Zibba dances them a lullaby. Jingle, jingle, jingle. The babies dance too. They bounce. They spin. They are now even more awake than before. Zibba is surprised.',
  'Then {name} notices the tiny jerboa that rode in on Hushford’s hump. It is still up there, fast asleep. It slept through the spin. The kick. The tent.',
  '{name} walks to the dune. “Hushford, can you walk? Just walk.” “Walking is not dancing,” says Hushford. “Just walk,” says {name}. Hushford sighs. He stands up. This takes a while.',
  'The babies climb on his back. Hushford walks slowly around the oasis. Sway. Sway. Sway. “I do not sway,” he says. One baby is asleep. Two. Three. Four.',
  'Zibba climbs on to see what is happening. Zibba is asleep. Mrs Pottage climbs on, slowly, still a bit sticky. It takes most of the night. She is asleep too.',
  'Hushford lies down under the two moons with a back full of sleepers. “I could do that,” he says, very softly. He could. Goodnight, Hushford. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'It is night at the Double-Moon Oasis. There are two moons, one big and one small. There are palm trees and paper lanterns. There is a party. {name} is invited. So is everybody else.',
  'This is Hushford Loftsway. He is a camel, with a red fringed rug and very long eyelashes. He walks to the party. Sway. Sway. Sway. “I do not sway,” he says. He sways.',
  'This is Zibba Jinglestep. She is a monkey with little bells on her ankles. She dances while she eats. She dances while she brushes her teeth. She dances in her sleep. Jingle, jingle.',
  'At the party, Zibba dances on the big flat rock by the water. Everybody claps. Clap, clap, clap. Hushford does not clap. He watches. His long eyelashes blink very, very slowly.',
  '“I could do that,” says Hushford. Nobody asked. He waits. Nobody asks. He says it again, a little louder, in case the moons missed it. “I could do that.” The moons did not miss it.',
  '{name} looks up at Hushford. It is a long way up. “Could you?” asks {name}. Hushford looks down. It is a long way down. “Yes,” says Hushford. “Easily. I have watched it twice.”',
  'Hushford stands up. This takes a while. First the back legs. Then the front legs. Then a short rest. Then he does a spin. The lantern table wobbles. Everybody holds their breath.',
  'He does a kick. A bowl of fig juice goes up. It goes up quite high. It stays up for a moment. Then it comes down on Mrs Pottage the tortoise. Splosh. “Thank you,” she says.',
  'He does a twirl. The party tent comes down. Flump. Everybody is under the tent. Two lumps that might be ears poke up. One lump might be a teapot. It is very, very quiet.',
  '“That was not dancing,” says the tent. Hushford goes and sits behind a sand dune, all by himself. “I am not sad,” he says. He looks quite sad. “I could not do that.”',
  'Now it is very late, and the babies will not sleep. The jerboa twins, the baby fennec and the little owl are wide, wide awake. The party was much too exciting.',
  'Zibba dances them a lullaby. Jingle, jingle, jingle. The babies dance too. They bounce. They spin. They do the kick. They are now even more awake than before. Zibba is surprised.',
  'Then {name} notices the tiny jerboa that rode in on Hushford’s hump. It is still up there, fast asleep. It slept through the spin. It slept through the kick. It slept through the tent.',
  '{name} walks to the dune. “Hushford, can you walk? Just walk.” “Walking is not dancing,” says Hushford. “Just walk,” says {name}. Hushford sighs a long camel sigh. He stands up. This takes a while.',
  'The babies climb onto his back. Hushford walks slowly around the oasis, past the palms and the water. Sway. Sway. Sway. “I do not sway,” he says. One baby is asleep. Two. Three. Four.',
  'Zibba climbs on to see what is happening. Zibba is asleep. Her bells stop jingling. Mrs Pottage climbs on, slowly, still a bit sticky. It takes most of the night. She is asleep too.',
  'Hushford lies down under the two moons with a back full of sleepers. Nobody claps. Nobody needs to. “I could do that,” he says, very softly. He could. Goodnight, Hushford. Goodnight, {name}.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'It is night at the Double-Moon Oasis. There are two moons, one big and one small. There are palm trees, paper lanterns and a pool of still water. There is a party. {name} is invited. So is everybody else. Even the beetles.',
  'This is Hushford Loftsway. He is a camel, with a red fringed rug, a tassel on each knee and very long eyelashes. He walks to the party. Sway. Sway. Sway. “I do not sway,” he says. He sways.',
  'This is Zibba Jinglestep. She is a monkey with little silver bells on her ankles. She dances while she eats. She dances while she brushes her teeth. She dances in her sleep. Jingle, jingle. She is dancing right now.',
  'At the party, Zibba dances on the big flat rock by the water. She hops. She flips. She wiggles her tail. Everybody claps. Clap, clap, clap. Hushford does not clap. He watches. His long eyelashes blink very, very slowly.',
  '“I could do that,” says Hushford. Nobody asked. He waits. Nobody asks. He says it again, a little louder, in case the moons missed it. “I could do that.” The moons did not miss it. Nobody else did either.',
  '{name} looks up at Hushford. It is a long way up. “Could you?” asks {name}. Hushford looks down. It is a long way down. “Yes,” says Hushford. “Easily. I have watched it twice. I know all the parts.”',
  'Hushford stands up. This takes a while. First the back legs. Then the front legs. Then a short rest. Then he does a spin. The tassels fly. The lantern table wobbles. Everybody holds their breath. Somebody covers their eyes.',
  'He does a kick. A bowl of fig juice goes up. It goes up high. It stays up for a moment. Then it comes down on Mrs Pottage the tortoise. Splosh. “Thank you,” she says. She did not want it.',
  'He does a twirl. The party tent comes down. Flump. Everybody is under the tent. Two lumps that might be ears poke up. One lump might be a teapot. Nobody moves. It is very, very quiet.',
  '“That was not dancing,” says the tent. Hushford goes and sits behind a sand dune, all by himself. “I am not sad,” he says. He looks quite sad. He draws a little circle in the sand. “I could not do that.”',
  'Now it is very late, and the babies will not sleep. The jerboa twins, the baby fennec and the little owl are wide, wide awake. The party was much too exciting. The tent was the best bit.',
  'Zibba dances them a lullaby. Jingle, jingle, jingle. The babies dance too. They bounce. They spin. They do the kick, carefully. They are now even more awake than before. Zibba is surprised. Zibba is also tired.',
  'Then {name} notices the tiny jerboa that rode in on Hushford’s hump. It is still up there, curled in the fringe, fast asleep. It slept through the spin. It slept through the kick. It slept through the tent.',
  '{name} walks to the dune. “Hushford, can you walk? Just walk.” “Walking is not dancing,” says Hushford. “Just walk,” says {name}. Hushford sighs a long camel sigh. He stands up. This takes a while. Everybody waits.',
  'The babies climb onto his back, one by one. Hushford walks slowly around the oasis, past the palms and the still water. Sway. Sway. Sway. “I do not sway,” he says. One baby is asleep. Two. Three. Four.',
  'Zibba climbs on to see what is happening. Zibba is asleep. Her bells stop jingling. Mrs Pottage climbs on, slowly, still a bit sticky. It takes most of the night. Nobody minds. She is asleep too.',
  'Hushford lies down under the two moons with a back full of sleepers. Nobody claps. Nobody needs to. “I could do that,” he says, very softly, so as not to wake anyone. He could. Goodnight, Hushford. Goodnight, {name}.',
];

export default {
  id: 'hushford-loftsway-could-do-that',
  title: 'Hushford Loftsway Could Do That (He Could Not)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'oops-to-wow'],
  source: { tale: 'The Monkey and the Camel', origin: 'Aesop’s Fables (Townsend no. 266)' },
  blurb:
    'Zibba the monkey dances and everybody claps. Hushford the camel could do that. He could not do that. There is fig juice on the tortoise and the tent is on everybody. But it is very late, the babies are wide awake, and {name} has noticed who slept through the whole thing.',
  lesson: 'You don’t have to copy anyone: the thing you do best might be exactly what is needed.',
  artStyle:
    'Quiet, dry, deadpan picture-book art in flat gouache with matte textures, lots of empty desert space and simple shapes; characters drawn with tiny dot eyes and very still faces, so the jokes sit in the pictures. A night palette of deep blue, dusty violet and sand beige, with warm orange lantern glow and two moons (one big, one small) reflected in a still pool. The Double-Moon Oasis has three tall palm trees, a big flat rock, a striped party tent and a low table of paper lanterns. Hushford Loftsway is a very tall, sandy-tan camel with one hump, half-closed eyes, extremely long eyelashes, a red fringed rug over his back and a small tassel tied at each knee; when he walks, he is always drawn tilted, mid-sway. Zibba Jinglestep is a small, wiry, chestnut monkey with a cream face and little silver bells around both ankles, always in a dance pose. Mrs Pottage is an old, dignified tortoise with a pale green shell, later shiny and purple-stained with fig juice. The babies: two tiny sandy jerboa twins with long tufted tails, a baby fennec with huge ears and a fluffy little owl. One extra-tiny jerboa sleeps curled in Hushford’s rug fringe on every page.',
  scenes: [
    'Wide night view of the Double-Moon Oasis: two moons, palms, lanterns, a party; the child arriving.',
    'Hushford walking in, clearly tilted mid-sway, saying he does not sway; a tiny jerboa asleep in his rug fringe.',
    'Three small panels of Zibba dancing: while eating, while brushing her teeth, and now.',
    'Zibba dancing on the flat rock, everybody clapping; Hushford at the back, not clapping, blinking slowly.',
    'Hushford announcing to nobody; the two moons looking down at him.',
    'The child looking a long way up at Hushford, and Hushford looking a long way down.',
    'Hushford mid-spin, tassels flying, the lantern table wobbling, everyone holding their breath.',
    'A bowl of fig juice frozen high in the air above Mrs Pottage, then Mrs Pottage dripping and polite.',
    'The striped tent collapsed on everybody: lumps that might be ears and one lump that is definitely a teapot.',
    'Hushford sitting alone behind a sand dune, drawing a circle in the sand, looking quite sad.',
    'The jerboa twins, the baby fennec and the little owl bouncing, wide awake.',
    'Zibba dancing a lullaby while the babies copy every move, now even more awake; Zibba yawning.',
    'The child pointing up at the tiny jerboa still asleep in Hushford’s rug fringe.',
    'The child at the dune talking to Hushford; Hushford getting up, back legs first.',
    'Hushford swaying slowly around the pool with babies on his back, falling asleep one by one.',
    'Zibba asleep on top, bells silent; Mrs Pottage halfway up Hushford’s leg, then asleep too.',
    'Hushford lying down under the two moons with a back full of sleepers; the child waving goodnight.',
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
      ask: 'What should {name} say to Hushford: “Go on, then,” or “Are you sure?”',
      options: [
        {
          icon: '👍',
          label: 'Go on, then',
          line: '“Go on, then,” says {name}.',
        },
        {
          icon: '🤔',
          label: 'Are you sure?',
          line: '“Are you sure?” asks {name}. Hushford is sure.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'How should {name} try to help the babies sleep: a hush song, or counting stars?',
      options: [
        {
          icon: '🎶',
          label: 'A hush song',
          line: '{name} sings a hush song. The babies sing along. Loudly.',
        },
        {
          icon: '⭐',
          label: 'Counting stars',
          line: '{name} counts stars. The babies count too. Loudly.',
        },
      ],
    },
  ],
} satisfies StarterStory;
