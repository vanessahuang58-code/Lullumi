import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Thornton.',
  'Ding. Ding. Ding.',
  'Picnic! Up hill.',
  'Empty seat. Hmm.',
  '“No, thank you.”',
  'Sleeping hare. Pedal, pedal.',
  'Good legs. Ahem.',
  'A gazelle! Zoom.',
  'Hare? Or gazelle?',
  'Ding ding ding!',
  'Too fast. Puff.',
  'Ding! Ears up.',
  'A unicycle. Oh.',
  'Hare gone. Oh.',
  'Now I have none.',
  'Hop on, {name}.',
  'Slow. Slow. Last.',
  'Ding. Not empty.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is Thornton. He’s a lion. His bike has two seats, so two can ride it.',
  'His bike has a shiny bell. He rings it all the time. Ding, ding!',
  'Today there’s a big picnic. It’s up a steep hill. He needs two to pedal up there!',
  'But nobody is on the back seat. “I don’t mind,” says Thornton. But he does mind. Ding.',
  '{name} sees Thornton. “Do you need someone to ride with you?” “No,” says Thornton. But he does!',
  'A hare is asleep under a cactus. Look at her legs! She’s pedaling in her sleep!',
  '“She has good legs,” says Thornton. “She can help me pedal!” He gets ready to ask her.',
  'Then a gazelle runs by. That’s an animal with long legs. She’s so fast!',
  'Thornton looks at the hare. Then he looks at the gazelle. “Those legs are even better,” he says.',
  'So he leaves the hare. He pedals after the gazelle, all by himself. Ding! Ding! Ding!',
  'The gazelle hears the bell. She thinks it’s a race! So she runs even faster. Thornton can’t catch her.',
  'Ding! Ding! It’s so loud that the hare wakes up. She opens one eye.',
  'The gazelle has her own bike, with just one wheel. She doesn’t need Thornton. She rides away.',
  'So Thornton goes back to the hare. But she’s gone! Her sign says, GONE TO THE PICNIC.',
  'He sits down. “I had a good one,” he says. “But I wanted a better one. Now I have nobody.”',
  '“I can sit on the back,” says {name}. Thornton thinks for a long time. “Okay,” he says.',
  'They pedal up the hill. {name} has small legs, so it’s very slow. But they get there!',
  '“You could have just asked me,” says the hare. Ding! But Thornton is happy. Someone is on his back seat!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is Thornton. Thornton is a lion. Thornton has a bicycle built for two, with a shiny brass bell.',
  'Thornton likes his bell. He rings it at birds. He rings it at rocks. Ding. Ding. Ding.',
  'Today is the Grand Picnic on Pebblecrown Mesa. It is up a steep hill. You need two to pedal.',
  'The back seat is empty. “I am not bothered,” says Thornton. Thornton is bothered. He rings his bell. Ding.',
  'At the lemonade stand, {name} asks, “Do you need a partner?” “No,” says Thornton. He looks at the back seat.',
  'Under a cactus, a hare is asleep. Her sign says DO NOT DISTURB. Her legs are pedalling in her sleep.',
  '“Those are good legs,” says Thornton. He parks the bicycle. He clears his throat to ask her. “Ahem.”',
  'Then a gazelle runs past. She has shiny shoes and a sweatband. She is very, very fast.',
  'Thornton looks at the hare. Thornton looks at the gazelle. “Those are better legs,” says Thornton.',
  'Thornton pedals after the gazelle, all alone and wobbling. He rings his bell. Ding! Ding! Ding! Ding!',
  'The gazelle hears the bell and thinks it is a race. She runs faster. Thornton does not.',
  'Back at the cactus, the ringing goes on and on. One long ear twitches. One eye opens.',
  'At the top of a dune, the gazelle hops onto her own unicycle and rolls away. “I did not want her anyway,” says Thornton.',
  'Thornton pedals back to the cactus. The hare is gone. The sign has been turned over. It says GONE TO PICNIC.',
  'Thornton sits down. “I had a hare with good legs. I wanted a gazelle with better legs. Now I have no legs.”',
  '“You do have legs,” says {name}. “I could sit on the back.” Thornton thinks for a long time. “…Fine.”',
  'They pedal up the hill. {name}’s legs are small. It is very slow. They get to the picnic last.',
  'The hare waves a carrot sandwich. “You could have just asked.” Thornton rings his bell once. Ding. The back seat is not empty.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is Thornton. Thornton is a lion. Thornton has a bicycle built for two, painted red, with a shiny brass bell. The bicycle has a front seat and a back seat.',
  'Thornton likes his bell very much. He rings it at birds. He rings it at rocks. He rings it at a cactus that did nothing wrong. Ding. Ding. Ding.',
  'Today is the Grand Picnic on Pebblecrown Mesa. The mesa is at the top of a very steep hill. You cannot pedal up that hill alone. You need two.',
  'The back seat is empty. “I am not bothered,” says Thornton. Thornton is bothered. He rings his bell, to show how not bothered he is. Ding.',
  'At the lemonade stand, {name} asks, “Do you need a partner, Thornton?” “No,” says Thornton. “Thank you.” He looks at the empty back seat for quite a long time.',
  'Under a tall cactus, a hare is asleep. Her sign says DO NOT DISTURB. She is dreaming. Her legs are pedalling in her sleep. Pedal, pedal, pedal.',
  '“Those are good legs,” says Thornton. He parks the bicycle. He does not ring the bell. He clears his throat, very politely, to wake her up and ask. “Ahem.”',
  'Then a gazelle runs past. She has shiny running shoes and a stripy sweatband. She is very, very fast. Her legs are a blur.',
  'Thornton looks at the hare. Thornton looks at the gazelle. Thornton looks at the hare again. “Those,” says Thornton, “are better legs.” He means the gazelle.',
  'Thornton pedals after the gazelle, all alone, wobbling from side to side. He rings his bell, so she will stop. Ding! Ding! Ding! Ding! Ding!',
  'The gazelle hears the bell. She thinks it is a race. She runs faster. Thornton pedals faster. Thornton is not as fast. Thornton is quite puffed.',
  'Back at the cactus, the ringing goes on and on and on. One long ear twitches. One eye opens. Then the other eye.',
  'At the top of a sand dune, the gazelle hops onto her very own unicycle and rolls away, waving. “I did not want her anyway,” says Thornton.',
  'Thornton pedals all the way back to the cactus. The hare is gone. The sign is still there. It has been turned over. It says GONE TO PICNIC.',
  'Thornton sits down in the sand. “I had a hare with good legs. I wanted a gazelle with better legs. Now I have no legs.” He thinks. “You know what I mean.”',
  '{name} walks over with a lemonade. “You do have legs. And I could sit on the back.” Thornton thinks for a very long time. “…Fine.”',
  'They pedal up the hill. {name}’s legs are not very long. It is very, very slow. Two snails pass them. They get to the picnic last.',
  'The hare is there, with a carrot sandwich. “You could have just asked,” she says. Thornton rings his bell once. Ding. The back seat is not empty. Thornton is not bothered.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is Thornton. Thornton is a lion. Thornton has a bicycle built for two, painted red, with a shiny brass bell. It has a front seat and a back seat. Thornton sits in the front.',
  'Thornton likes his bell very much. He rings it at birds. He rings it at rocks. He rings it at a cactus that did nothing wrong. Ding. Ding. Ding. The cactus says nothing.',
  'Today is the Grand Picnic on Pebblecrown Mesa. The mesa is at the top of a very steep hill. You cannot pedal a bicycle built for two up that hill alone. You need two.',
  'The back seat is empty. “I am not bothered,” says Thornton. Thornton is bothered. He rings his bell, to show everyone how very not bothered he is. Ding. Nobody looks.',
  'At the lemonade stand, {name} asks, “Do you need a partner, Thornton?” “No,” says Thornton. “Thank you.” He looks at the empty back seat for quite a long time. The seat looks back.',
  'Under a tall cactus, a hare is asleep in the shade. Her sign says DO NOT DISTURB. She is dreaming. Her legs are pedalling in her sleep. Pedal, pedal, pedal. Strong legs.',
  '“Those are good legs,” says Thornton. He parks the bicycle. He does not ring the bell. He clears his throat, very politely, to wake her up and ask her to come. “Ahem.”',
  'Then a gazelle runs past. She has shiny silver running shoes and a stripy sweatband. She is very, very fast. Her legs are a blur. She does not even look puffed.',
  'Thornton looks at the hare. Thornton looks at the gazelle. Thornton looks at the hare again. Then back at the gazelle. “Those,” says Thornton, “are better legs.” He means the gazelle.',
  'Thornton jumps on and pedals after the gazelle, all alone, wobbling from side to side. He rings his bell, so she will stop and listen. Ding! Ding! Ding! Ding! Ding! Ding!',
  'The gazelle hears the bell. She thinks it is a race. She loves races. She runs faster. Thornton pedals faster. Thornton is not as fast. Thornton is very, very puffed.',
  'Back at the cactus, far away, the ringing goes on and on and on and on. One long ear twitches. One eye opens. Then the other eye. The hare sits up.',
  'At the top of a sand dune, the gazelle stops. She hops onto her very own unicycle and rolls away, waving. She does not need a partner. “I did not want her anyway,” says Thornton.',
  'Thornton pedals slowly all the way back to the cactus. The hare is gone. Only the sign is still there. It has been turned over. On the other side it says GONE TO PICNIC.',
  'Thornton sits down in the hot sand. “I had a hare with good legs. I wanted a gazelle with better legs. Now I have no legs.” He thinks about this. “You know what I mean.”',
  '{name} walks over with two lemonades. “You do have legs. And I could sit on the back.” Thornton thinks for a very long time. A tumbleweed rolls past. “…Fine.”',
  'They pedal up the steep hill. {name}’s legs are not very long. Thornton’s legs are very tired. It is very, very slow. Two snails overtake them. They get to the picnic last.',
  'The hare is there, eating a carrot sandwich. “You could have just asked,” she says. Thornton rings his bell. Just once. Ding. The back seat is not empty. Thornton is not bothered at all.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'This is Thornton. Thornton is a lion. Thornton has a bicycle built for two, painted tomato red, with a shiny brass bell. It has a front seat and a back seat. Thornton sits in the front. Thornton always sits in the front.',
  'Thornton likes his bell very much. He rings it at birds. He rings it at rocks. He rings it at a cactus that did absolutely nothing wrong. Ding. Ding. Ding. The cactus says nothing. Cactuses never do.',
  'Today is the Grand Picnic on Pebblecrown Mesa, under the big ringed moon. The mesa is at the top of a very steep hill. You cannot pedal a bicycle built for two up that hill alone. You need two.',
  'The back seat is empty. “I am not bothered,” says Thornton. Thornton is bothered. He rings his bell, to show everyone how very not bothered he is. Ding. Nobody looks. He rings it again. Ding. Still nobody.',
  'At the lemonade stand, {name} asks, “Do you need a partner, Thornton?” “No,” says Thornton. “Thank you.” He looks at the empty back seat for quite a long time. The empty back seat looks back at him.',
  'Under a tall cactus, a hare is asleep in the shade. Her sign says DO NOT DISTURB. She is dreaming of something. Her legs are pedalling in her sleep. Pedal, pedal, pedal. They are very strong legs.',
  '“Those are good legs,” says Thornton. He parks the bicycle. For once, he does not ring the bell. He clears his throat, very politely, to wake her up and ask her to come to the picnic. “Ahem.”',
  'Then a gazelle runs past. She has shiny silver running shoes and a stripy sweatband. She is very, very fast. Her legs are just a blur. She does not even look puffed. She is humming.',
  'Thornton looks at the hare. Thornton looks at the gazelle. Thornton looks at the hare again. Then back at the gazelle, for longer. “Those,” says Thornton, slowly, “are better legs.” He means the gazelle’s. The hare keeps pedalling.',
  'Thornton jumps on and pedals after the gazelle, all alone, wobbling from side to side across the sand. He rings his bell, so she will stop and listen. Ding! Ding! Ding! Ding! Ding! Ding! Ding!',
  'The gazelle hears the bell. She thinks it is a race. She loves races. She runs faster. Thornton pedals faster. Thornton is not as fast as a gazelle. Nobody is. Thornton is very, very puffed.',
  'Back at the cactus, far away, the ringing goes on and on and on and on and on. One long ear twitches. One eye opens. Then the other eye. The hare sits up and reads her own sign.',
  'At the top of a sand dune, the gazelle stops. She hops onto her very own unicycle and rolls away down the other side, waving. She does not need a partner. “I did not want her anyway,” says Thornton.',
  'Thornton pedals slowly, all the way back to the cactus. The hare is gone. There is a hare-shaped dent in the sand. The sign is still there. It has been turned over. It says GONE TO PICNIC.',
  'Thornton sits down in the hot sand. “I had a hare with good legs. I wanted a gazelle with better legs. Now I have no legs.” He thinks about this for a moment. “You know what I mean.”',
  '{name} walks over with two lemonades and sits beside Thornton. “You do have legs. And I could sit on the back.” Thornton thinks for a very long time. A tumbleweed rolls past. Then another one. “…Fine.”',
  'They pedal up the steep hill. {name}’s legs are not very long. Thornton’s legs are very tired. It is very, very slow. Two snails overtake them. One of the snails waves. They get to the picnic last.',
  'The hare is there, eating a carrot sandwich. “You could have just asked,” she says, kindly. Thornton rings his bell. Just once. Ding. The back seat is not empty. Thornton is not bothered at all. (He is smiling.)',
];

export default {
  id: 'thornton-is-not-bothered-about-the-back-seat',
  title: 'Thornton Is Not Bothered About the Back Seat (Ding.)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'deadpan',
  touches: ['grumpy-heart', 'opposite-pals'],
  source: { tale: 'The Lion and the Hare', origin: 'Aesop’s Fables (Townsend no. 157)' },
  blurb:
    'Thornton the lion has a bicycle built for two, a very loud bell and an empty back seat. He is not bothered. He finds a sleeping hare with excellent legs, then spots a gazelle with even better ones. Ding. Ding. Oh dear. Luckily {name} has short legs and lemonade.',
  lesson: 'Hold on to the good thing you have instead of chasing something that only looks better.',
  artStyle:
    'Quiet, deadpan picture-book art in flat gouache with soft pencil texture and lots of empty space, like a desert stage set: the camera stays still while small things change. Palette of sandy apricot, dusty pink, sage cactus green and one bright tomato red for the bicycle, under a pale lilac sky with a big ringed moon. Settings: a flat sandy track with a little lemonade stand, a tall cactus with a hand-painted wooden sign (DO NOT DISTURB on one side, GONE TO PICNIC on the other), rolling dunes, and Pebblecrown Mesa, a flat-topped rock up a very steep hill with a picnic blanket at the top. Thornton is a big, square-shouldered lion with a neat, flat, tawny mane, half-closed unimpressed eyes and a tiny frown; his tomato-red tandem bicycle has a gleaming brass bell he polishes with his paw. The hare is long-eared and sandy-grey, asleep on her back with her legs pedalling in the air (motion lines), later eating a carrot sandwich. The gazelle is slim and honey-coloured with silver running shoes and a pink-and-white stripy sweatband, later on a shiny unicycle. The child wears a sunhat and runs the lemonade stand. Characters’ eyes do most of the acting; the pictures quietly contradict what Thornton says.',
  scenes: [
    'Thornton the lion standing beside his tomato-red bicycle built for two, very still, on an empty desert track.',
    'Thornton ringing his brass bell at a bird, a rock and a cactus; the cactus looks offended.',
    'A long view of Pebblecrown Mesa at the top of a very steep hill, a picnic blanket tiny at the top; Thornton looking up at it.',
    'Thornton on the front seat, back seat empty; Thornton’s face says he is bothered; one little Ding.',
    'The child at a lemonade stand asking; Thornton saying no while staring sideways at the empty back seat.',
    'A hare asleep on her back under a tall cactus, DO NOT DISTURB sign, her legs pedalling in the air with motion lines.',
    'Thornton parked beside the hare, paw raised politely to his mouth: Ahem.',
    'A gazelle in silver running shoes and sweatband streaking past in a blur, humming; Thornton’s eyes following her.',
    'Thornton’s eyes going hare, gazelle, hare, gazelle in four small panels; the hare still pedalling in her sleep.',
    'Thornton pedalling the tandem alone, wobbling, ringing his bell; a long string of Dings trailing behind.',
    'The gazelle bounding happily ahead, thinking it is a race; Thornton far behind, very puffed.',
    'Back at the cactus: the Dings arriving; one of the hare’s long ears twitching, one eye open.',
    'On a dune, the gazelle hopping onto her own unicycle and rolling away, waving; Thornton’s flat face.',
    'The cactus again: the sign turned over to GONE TO PICNIC and a hare-shaped dent in the sand.',
    'Thornton sitting in the sand beside his bicycle, looking down at his own legs.',
    'The child sitting beside Thornton with two lemonades; a tumbleweed rolling past, then another.',
    'Thornton and the child pedalling up the steep hill very slowly; two snails overtaking them, one waving.',
    'The picnic on the mesa: the hare with a carrot sandwich; Thornton ringing his bell once, the child on the back seat, Thornton very slightly smiling.',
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
      ask: 'What should {name} offer Thornton: a cup of lemonade, or a wave goodbye?',
      options: [
        {
          icon: '🍋',
          label: 'Lemonade',
          line: '{name} offers a lemonade. Thornton drinks it in one gulp. He says nothing.',
        },
        {
          icon: '👋',
          label: 'A wave goodbye',
          line: '{name} waves goodbye. Thornton nods once. He says nothing.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'What should {name} tell Thornton: “Stay with the hare!” or “Just ask her!”?',
      options: [
        {
          icon: '🐇',
          label: 'Stay with the hare!',
          line: '“Stay with the hare!” says {name}. Thornton is already pedalling.',
        },
        {
          icon: '💬',
          label: 'Just ask her!',
          line: '“Just ask her!” says {name}. Thornton is already pedalling.',
        },
      ],
    },
  ],
} satisfies StarterStory;
