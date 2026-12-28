import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '“Hurry!” “…Star.”',
  '“I found it!”',
  '“…We found it?” “No!”',
  'Wobble, wobble!',
  '{name} spots a star.',
  'YOO-HOO-WHOOO!',
  '“WE are in trouble!”',
  '“…We?”',
  '“…Oh.”',
  '“WE found it.” “…Yes.”',
  'Big horns! Eek!',
  '“My pick! Thank you!”',
  'DINNNG!',
  'Yaaawn…',
  '“…I like this song.”',
  '“Ours.” “…Ours.”',
  'Goodnight, {name}. Zzz.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} is walking home with two friends. Fritzi is a lemur, and she’s very fast. Rasmus is an okapi, and he’s very slow. “Hurry up, Rasmus!” “…I’m looking at a star.”',
  'Fritzi runs ahead. She finds something shiny! It’s a silver pick. “Look what I found!” she says.',
  '“…We found a pick?” asks Rasmus. “No,” says Fritzi. “I found it. It’s mine.”',
  'The pick is so heavy! Fritzi wobbles. “Can I help?” asks Rasmus. “No! It’s mine. I’ll carry it myself.”',
  '{name} sees a little star on the handle. There’s a big bell up on the mountain too. Everyone here looks so tired.',
  'Then they hear a very big voice. “YOO-HOO! WHO HAS MY PICK?”',
  'Fritzi is scared. She jumps into Rasmus’s arms. “Rasmus! WE are in big trouble!” “…We?” says Rasmus.',
  '“You said that YOU found it,” says Rasmus. “You didn’t say WE. So now YOU are in trouble.”',
  '“Oh,” says Fritzi. “I didn’t want to share the pick. I just want to share the trouble. That’s not fair, is it?”',
  '“Rasmus, WE found a pick,” she says. “Shall WE give it back?” “…Yes,” says Rasmus. And he smiles.',
  'A giant goat comes out of the fog. He has big, curly horns. Eek! Fritzi hides. “Is this your pick?” she asks.',
  '“My pick! Thank you!” says the goat, very softly. “I use it to ring the Moonbell. Nobody can sleep until it rings.”',
  'There’s a star on the bell, just like the one on the pick! Rasmus lifts Fritzi up. Tap! DINNNG!',
  'Now everyone on the mountain can sleep. The goats yawn. The birds yawn. Goodnight, mountain.',
  'The goat gives them soft beds in his cave. Fritzi calls out her new song: “Fritzi AND Rasmus found a pick!” “…I like this song,” says Rasmus.',
  '“Next time, whatever we find is ours,” says Fritzi. “…And the trouble?” asks Rasmus. “That’s ours too.”',
  '“Goodnight, Rasmus. Goodnight, {name}.” “…Good… night.” Zzz.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Fritzi the lemur, Rasmus the okapi and {name} walk home over the mountain at sunset. “Hurry UP, Rasmus!” “…I am looking at a star.”',
  'Fritzi zooms ahead and finds something shiny. “A silver pick! Ta-DA! Fritzi the Finder strikes again!”',
  '“…We found a pick?” asks Rasmus. “No,” says Fritzi. “I found it. My paws touched it first. It’s my pick.”',
  'The pick is very heavy. Fritzi wobbles left. Fritzi wobbles right. “Shall I help?” “No! I found it, I carry it!”',
  '{name} spots a little star on the handle. And up the mountain, a giant crystal bell hangs dark. Everyone is yawning.',
  'Then a huge voice bounces off every rock. “YOO-HOO-HOOO! WHO-OO HAS MY PI-ICK?”',
  'Fritzi jumps into Rasmus’s arms. “Rasmus! WE are in BIG trouble!” Rasmus is quiet for a long time. “…We?”',
  '“When you found it, you said I,” says Rasmus slowly. “So now you should say, I am in trouble.”',
  'Fritzi’s stripy tail droops. “…Oh. If I want you in my trouble, I should have shared my lucky find too.”',
  '“Rasmus,” says Fritzi, “WE found a pick. Shall WE give it back?” Rasmus smiles a slow smile. “…Yes. We shall.”',
  'Out of the mist steps a gigantic ibex with curly horns. Fritzi hides behind Rasmus’s stripy legs. “Is this your pick?”',
  '“My pick! Oh, thank you!” says Brannigan Crag, very softly now. “I need it to ring the Moonbell. Nobody can sleep without it.”',
  '{name} points up at the star on the bell. It matches the handle! Rasmus lifts Fritzi up high. Tap! DINNNG!',
  'The bell sings over the mountain. The marmots yawn. The goats yawn. Even the eagles tuck their heads under their wings.',
  'Brannigan gives them mossy beds in his cave. Fritzi calls out her new song: “Fritzi AND Rasmus found a pick!” “…I like this song,” says Rasmus.',
  '“Rasmus? Tomorrow, whatever we find is ours.” “…And whatever trouble?” “Ours too.” “…Good.”',
  '“Goodnight, Rasmus. Goodnight, {name}.” Rasmus takes a long, slow time. “…Good… night…” Zzzzz.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Fritzi the ring-tailed lemur, Rasmus the okapi and {name} are walking home over Twinkle Pass at sunset. Fritzi bounces ahead. “Hurry UP, Rasmus!” “…I am looking at a star.” “AGAIN?”',
  'Fritzi zooms round a big rock and finds something shiny in the snow. “A silver pick! Ta-DA! Fritzi the Finder strikes again!” She always sings her own song when she finds things.',
  'Rasmus finally arrives. “…Oh. We found a pick?” “No,” says Fritzi. “I found it. My paws touched it first. It’s my pick, in my song.” “…There is no Rasmus in that song.”',
  'The pick is very heavy. Fritzi wobbles left. Fritzi wobbles right. Fritzi nearly sits in a snowdrift. “Shall I help?” asks Rasmus. “No! I found it, so I carry it!”',
  '{name} notices a little star painted on the handle. And high up the mountain, a giant crystal bell with the same star hangs dark and silent. All around, sleepy animals are yawning.',
  'Then a huge voice comes bouncing off every rock and cliff. “YOO-HOO-HOOO! WHO-OO HAS MY PI-ICK?” It echoes ten times. It sounds like the biggest creature in the world.',
  'Fritzi leaps straight into Rasmus’s arms. “Rasmus! WE are in BIG trouble!” Rasmus thinks about this for a very long time. Then he says, “…We?”',
  '“When you found the pick, you said I found it,” says Rasmus slowly. “You did not say we. So now you should say: I am in trouble.” Fritzi opens her mouth. Then she shuts it.',
  'Fritzi’s stripy tail droops all the way to the snow. “…Oh. That isn’t fair, is it? If I want you to share my trouble, I should have shared my lucky find too.”',
  '“Rasmus,” says Fritzi, “WE found a pick. Shall WE give it back?” Rasmus smiles a slow, slow smile, the kind that takes a whole minute. “…Yes. We shall.”',
  'Out of the mist steps a gigantic ibex with curly horns as big as wheels. Fritzi hides behind Rasmus’s stripy legs, holding out the pick. “Excuse me. Is this your pick?”',
  '“My pick! Oh, thank you!” says Brannigan Crag, and up close his voice is gentle as a snowflake. “It’s only loud because of the echo. I need this to ring the Moonbell. Nobody can sleep without it.”',
  '{name} points to the star on the bell. It matches the star on the handle! Rasmus stretches his long neck, Fritzi climbs to the top of his head, and together they tap. DINNNG!',
  'The bell sings softly over the whole mountain. The marmots yawn. The goats yawn. Even the eagles tuck their heads under their wings. Twinkle Pass is ready for bed.',
  'Brannigan gives them mossy beds in his warm cave. Fritzi makes up a new song. “Fritzi AND Rasmus found a pick! Rasmus is slow and Fritzi’s quick!” “…I like this song,” says Rasmus.',
  '“Rasmus?” whispers Fritzi. “Tomorrow, whatever we find is ours.” Long pause. “…And whatever trouble we find?” “Ours too.” Even longer pause. “…Good.”',
  '“Goodnight, Rasmus. Goodnight, {name}.” Rasmus takes such a long, slow time to answer that the moon climbs a little higher. “…Good… night…” Zzzzz.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Fritzi the ring-tailed lemur, Rasmus the okapi and {name} are walking home over Twinkle Pass at sunset. Fritzi bounces ahead like a spring. “Hurry UP, Rasmus!” “…I am looking at a star.” “AGAIN? You looked at one yesterday!”',
  'Fritzi zooms round a big rock and finds something shiny poking out of the snow. “A silver pick! Ta-DA! Fritzi the Finder strikes again!” Fritzi always sings her own song when she finds something.',
  'Rasmus finally arrives, one slow hoof at a time. “…Oh. We found a pick?” “No,” says Fritzi. “I found it. My paws touched it first. It’s my pick, in my song.” “…There is no Rasmus in that song.”',
  'The pick is very heavy. Fritzi wobbles left. Fritzi wobbles right. Fritzi nearly sits down in a snowdrift. “Shall I help carry it?” asks Rasmus. “No, thank you! I found it, so I carry it!”',
  '{name} notices a little star painted on the handle. And high up the mountain, a giant crystal bell with exactly the same star hangs dark and silent. All around them, sleepy animals are yawning and rubbing their eyes.',
  'Then a huge voice comes bouncing off every rock and cliff. “YOO-HOO-HOOO! WHO-OO HAS MY PI-ICK?” It echoes ten times over. It sounds like the biggest, crossest creature in the whole world.',
  'Fritzi leaps straight into Rasmus’s arms and wraps her tail round his neck. “Rasmus! WE are in BIG trouble!” Rasmus thinks about this for a very, very long time. Then he says, “…We?”',
  '“When you found the pick, you said I found it,” says Rasmus slowly. “You did not say we. So now, I think, you should say: I am in trouble.” Fritzi opens her mouth. Then she closes it again.',
  'Fritzi’s stripy tail droops all the way down to the snow. “…Oh. That isn’t fair, is it?” she says quietly. “If I want you to share my trouble, I should have shared my lucky find too.”',
  '“Rasmus,” says Fritzi, “WE found a pick. Shall WE give it back?” Rasmus smiles a slow, slow smile, the kind that takes a whole minute to reach his ears. “…Yes. We shall. Together.”',
  'Out of the mist steps a gigantic ibex with curly horns as big as cartwheels. Fritzi hides behind Rasmus’s stripy legs but holds out the pick bravely. “Excuse me, please. Is this your pick?”',
  '“My pick! Oh, thank you!” says Brannigan Crag, and up close his voice is as gentle as a snowflake. “I only sound big because of the echo. I need this to ring the Moonbell. Nobody on the mountain can sleep without it.”',
  '{name} points to the star on the bell. It matches the star on the handle! Rasmus stretches his long neck as high as it goes, Fritzi climbs to the very top of his head, and together they tap. DINNNG!',
  'The bell sings softly over the whole mountain. The marmots yawn. The goats yawn. The snow hares flop over. Even the eagles tuck their heads under their wings. Twinkle Pass is finally ready for bed.',
  'Brannigan gives them mossy beds in his warm, glowing cave. Fritzi makes up a brand-new song. “Fritzi AND Rasmus found a pick! Rasmus is slow and Fritzi’s quick!” “…I like this song,” says Rasmus.',
  '“Rasmus?” whispers Fritzi in the dark. “Tomorrow, whatever we find is ours.” A long pause. “…And whatever trouble we find?” “Ours too.” An even longer pause. “…Good. That is a very good plan.”',
  '“Goodnight, Rasmus. Goodnight, {name}.” Rasmus takes such a long, slow time to answer that the moon climbs a little higher over the mountain. “…Good… night… Fritzi…” Zzzzz.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Fritzi the ring-tailed lemur, Rasmus the okapi and {name} are walking home over Twinkle Pass as the sun goes down. Fritzi bounces ahead like a spring. “Hurry UP, Rasmus!” “…I am looking at a star.” “AGAIN? You looked at one yesterday!” “…This is a different one.”',
  'Fritzi zooms round a big rock and finds something shiny poking out of the snow. “A silver pick! Ta-DA! Fritzi the Finder strikes again!” Fritzi always sings her own theme song when she finds something, even a button.',
  'Rasmus finally arrives, one slow, careful hoof at a time. “…Oh. We found a pick?” “No,” says Fritzi. “I found it. My paws touched it first. It’s my pick, in my song.” Rasmus listens to the song again. “…There is no Rasmus in that song.”',
  'The pick is very heavy for a small lemur. Fritzi wobbles left. Fritzi wobbles right. Fritzi nearly sits down in a snowdrift. “Shall I help carry it?” asks Rasmus. “No, thank you! I found it, so I carry it!” Wobble, wobble.',
  '{name} notices a little star painted on the handle. And high up the mountain, a giant crystal bell with exactly the same star hangs dark and silent. All around them, sleepy animals are yawning, rubbing their eyes and looking up at the bell, waiting.',
  'Then a huge voice comes bouncing off every rock and cliff. “YOO-HOO-HOOO! WHO-OO HAS MY PI-ICK?” It echoes ten times over, getting bigger each time. It sounds like the largest, crossest creature that ever lived.',
  'Fritzi leaps straight into Rasmus’s arms and wraps her stripy tail round his neck like a scarf. “Rasmus! WE are in BIG trouble!” Rasmus thinks about this for a very, very long time. A snowflake lands on his nose. Then he says, “…We?”',
  '“When you found the pick, you said I found it,” says Rasmus slowly. “You did not say we. You did not put me in the song. So now, I think, you should say: I am in trouble.” Fritzi opens her mouth. Then she closes it again.',
  'Fritzi’s stripy tail droops all the way down to the snow. “…Oh. That isn’t fair, is it?” she says quietly. “If I want you to share my trouble, I should have shared my lucky find too. I didn’t even ask if you wanted to carry it.”',
  '“Rasmus,” says Fritzi, very carefully, “WE found a pick. Shall WE give it back?” Rasmus smiles a slow, slow smile, the kind that takes a whole minute to reach his ears. “…Yes. We shall. Together. That is what pals do.”',
  'Out of the mist steps a gigantic ibex with curly horns as big as cartwheels and a beard full of frost. Fritzi hides behind Rasmus’s stripy legs, but holds out the pick as bravely as she can. “Excuse me, please. Is this your pick?”',
  '“My pick! Oh, thank you!” says Brannigan Crag, and up close his voice is as gentle as a snowflake. “I only sound enormous because of the echo. I need this to ring the Moonbell. Nobody on the mountain can fall asleep until it rings.”',
  '{name} points to the star on the bell. It matches the star on the handle exactly! Rasmus stretches his long neck as high as it will go, Fritzi climbs to the very top of his head with the pick, and together they tap. DINNNG!',
  'The bell sings softly over the whole mountain, like a spoon on a glass. The marmots yawn. The goats yawn. The snow hares flop over in a row. Even the eagles tuck their heads under their wings. Twinkle Pass is finally ready for bed.',
  'Brannigan gives them mossy beds in his warm cave, which glows with tiny crystals. Fritzi makes up a brand-new song. “Fritzi AND Rasmus found a pick! Rasmus is slow and Fritzi’s quick!” “…I like this song,” says Rasmus. “…It has me in it.”',
  '“Rasmus?” whispers Fritzi in the dark. “Tomorrow, whatever we find is ours.” A long pause. “…And whatever trouble we find?” “Ours too. Lucky things and trouble things.” An even longer pause. “…Good. That is a very good plan.”',
  '“Goodnight, Rasmus. Goodnight, {name}.” Rasmus takes such a long, slow time to answer that the moon climbs a little higher over the mountain and Fritzi is already snoring. “…Good… night… Fritzi…” Zzzzz.',
];

export default {
  id: 'fritzi-flickertail-found-it-first',
  title: 'Fritzi Flickertail Found It First (…We?)',
  mood: 'bedtime',
  genre: 'fablesTogether',
  voice: 'pals-dialogue',
  touches: ['opposite-pals', 'cheeky-and-patient'],
  source: { tale: 'The Two Travelers and the Axe', origin: 'Aesop’s Fables (Townsend no. 121)' },
  blurb:
    'Fritzi the lemur finds a silver pick and sings a whole song about it, with no Rasmus in it. Then a gigantic voice yodels over the mountain, and suddenly it’s “WE are in trouble!” Rasmus the okapi takes a very long time to say “…We?” {name} spots the star that solves it.',
  lesson: 'If you want friends to share your troubles, share your good luck with them too.',
  artStyle:
    'Soft watercolor and coloured pencil on rough paper, with dusky lilac, snow blue and warm amber, the sky deepening to starry navy as the book goes on. Twinkle Pass is a snowy mountain path with pine trees, tall rocks and, high up, a giant pale crystal bell with a painted gold star, hanging dark until the end. Fritzi Flickertail is a small, springy ring-tailed lemur with a long black-and-white striped tail, orange eyes and a tiny red backpack, always mid-bounce, mouth open singing. Rasmus Slowstep is a tall, gentle okapi with a chocolate-brown body, white-striped legs, big velvety ears and half-closed patient eyes, always one step behind and gazing at a star. Brannigan Crag is a gigantic shaggy grey ibex with enormous curly horns, a frosty beard and kind eyes. Speech is shown with small hand-lettered bubbles; Rasmus’s always begin with three dots.',
  scenes: [
    'Sunset on a snowy mountain path; Fritzi bouncing far ahead, the child in the middle, Rasmus gazing up at a single bright star.',
    'Fritzi holding up a silver pick from the snow, singing, music notes reading FRITZI THE FINDER.',
    'Rasmus arriving slowly; Fritzi hugging the pick; a song bubble with only Fritzi’s face in it.',
    'Fritzi wobbling under the heavy pick, nearly in a snowdrift; Rasmus’s hoof reaching out to help.',
    'Close-up of a gold star on the pick handle; high up, a dark crystal bell with the same star; yawning marmots and goats.',
    'Huge echo letters YOO-HOO-HOOO bouncing off the cliffs; tiny Fritzi’s fur standing on end.',
    'Fritzi leaping into Rasmus’s arms, tail round his neck; Rasmus looking thoughtful with a snowflake on his nose.',
    'Rasmus speaking slowly; Fritzi with her mouth open, then shut.',
    'Fritzi’s tail drooped into the snow; Fritzi looking at the pick and at Rasmus.',
    'Fritzi holding the pick out between them; Rasmus’s slow smile spreading.',
    'A gigantic ibex stepping out of the mist; Fritzi peeping from behind Rasmus’s striped legs, holding up the pick.',
    'Brannigan up close, smiling gently, taking the pick with great care; the dark bell above.',
    'Rasmus stretching his neck high with Fritzi on his head, tapping the crystal bell; DINNNG rings out in silver lines.',
    'The whole mountain falling asleep: marmots, goats, snow hares in a row, eagles tucking heads under wings.',
    'A glowing crystal cave with mossy beds; Fritzi singing a new song with both faces in the song bubble; Rasmus smiling.',
    'Fritzi and Rasmus whispering in their mossy beds in the dark; the child snuggled between them.',
    'Everyone asleep in the cave; the moon high over Twinkle Pass; Rasmus’s last slow “…Good… night…” floating out.',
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
      ask: 'Should {name} help Fritzi with the heavy pick, or look closely at its shiny handle?',
      options: [
        {
          icon: '🤲',
          label: 'Help carry it',
          line: '{name} offers to help. “No, thank you!” says Fritzi.',
        },
        {
          icon: '🔍',
          label: 'Look at the handle',
          line: '{name} looks very closely at the handle.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} and the pals say they have the pick: hold it up high, or call out together?',
      options: [
        {
          icon: '🙌',
          label: 'Hold it up high',
          line: 'They hold the pick up high together.',
        },
        {
          icon: '📣',
          label: 'Call out together',
          line: '“WE’VE GOT IT!” they call together.',
        },
      ],
    },
  ],
} satisfies StarterStory;
