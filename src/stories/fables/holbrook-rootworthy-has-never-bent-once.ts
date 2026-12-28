import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I never bend. Never!',
  'Tall. Straight. Tidy.',
  'Wiggle, wiggle, reeds.',
  '{name}: “Bend?” Me: “No!”',
  'Big wind! “Bend!” “No!”',
  'Push! Push! Creak!',
  'Tip… tip… splosh.',
  'Lying down. Oh.',
  '{name}: “A bridge!”',
  '“Let it go by.” Oh! Shoots!',
  'Sway, little shoots.',
  'Goodnight, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'My name is Holbrook. I’m an oak tree. I’m the tallest one here, and I stand up so straight! I never, ever bend.',
  'Every morning, I fix my leaves. I stand up tall. And no squirrels can bounce on me!',
  'The reeds live by the water. They’re tall, thin plants, like grass. They wiggle all day long. How silly!',
  '{name} comes to sit by me. “Why don’t you bend like the reeds?” asks {name}. “I’m an oak,” I say. “Oaks don’t bend!”',
  'That night, a big wind comes. “Bend, Holbrook!” say the reeds. “Then the wind will go over you!” But I say NO!',
  'The wind pushes me. I push back. The wind pushes harder! Creak! Creak! It hurts, but I won’t bend.',
  'Oh no! I fall down slowly, right across the water. SPLOSH! But my roots are still in the ground.',
  'The wind goes away. The reeds bent down, so now they just pop back up. But I’m lying on my side. Oh dear.',
  'In the morning, {name} walks across me. “You’re a bridge now!” says {name}. Baby ducks sleep on me too.',
  '“We didn’t fall, because we let the wind go by,” say the reeds. Now I see! And look, I have tiny new shoots! Those are baby branches.',
  'The reeds sway from side to side. My new shoots sway too. I try a little wiggle. The baby ducks laugh!',
  'Tonight the wind is soft. I bend a little. It’s nice! The ducks are asleep on me. Goodnight, reeds. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am Holbrook Rootworthy, the tallest, straightest oak in Willowdrip Hollow. Three hundred and twelve years, and I have never bent. I count.',
  'Every morning I do posture practice. Trunk tall. Branches level. Leaves in tidy rows. No bouncing before nine, squirrels.',
  'Down by the stream live the reeds. Thin, green and very wiggly. They wiggle when a beetle sneezes. Undignified.',
  'One evening, {name} sits by my roots and asks, “Why don’t you bend like the reeds?” Oaks do not bend. It’s unoakish.',
  'That night, a big wind tumbles down from the stars. “Bend, Holbrook!” hum the reeds. “Let it pass!” I stand up straighter.',
  'The wind pushes. I push back. The wind pushes harder. I creak. It is a very dignified creak.',
  'Then I tip. Slowly, slowly, like an old gentleman sitting down, right across the stream. My roots stay in the bank. Splosh.',
  'The wind goes home. The reeds pop straight up again, not a leaf out of place. And I am lying down. In public.',
  'In the morning, {name} skips across me. “Holbrook! You’re a bridge!” The ducklings climb up and nap on my trunk.',
  '“How did you do it?” I ask the reeds. “We let the wind go by.” Oh. I was too proud to bend. And look: tiny new shoots!',
  'The reeds hum, and my little shoots sway. Left, right. I try one small wiggle. The ducklings laugh, but kindly.',
  'Tonight the wind is soft. Everyone sways. And I’m lying down, for once. It’s very comfy. Goodnight, reeds. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am Holbrook Rootworthy, the tallest, straightest oak in Willowdrip Hollow. I have stood here for three hundred and twelve years, and I have never bent. Not once. I count.',
  'Every morning I do my posture practice. Trunk tall. Branches level. Leaves in tidy rows. The squirrels may not bounce on me before nine. (They bounce on me before nine.)',
  'Down by the stream live the reeds. Thin, green and extremely wiggly. They wiggle when a duck paddles past. They wiggle when a beetle sneezes. Frankly, it’s undignified.',
  'One evening, {name} sits between my roots, watching the reeds sway. “Holbrook, why don’t you bend like them?” I explain that oaks do not bend. It would be most unoakish.',
  'That night, a big wind comes tumbling down from the stars. The reeds bow low and hum, “Bend, Holbrook! Let it pass!” I stand up straighter. Obviously.',
  'The wind pushes. I push back. The wind pushes harder. I creak. It is a very dignified creak. My leaves fly off as if they have somewhere better to be.',
  'Then I tip. Slowly, slowly, like an old gentleman sitting down in a soft chair, until I lie right across the stream, roots still in the bank, crown on the reeds. Splosh.',
  'The wind gets bored and goes home. The reeds pop straight up again, not a leaf out of place. And I am lying down. In public. After three hundred and twelve years.',
  'In the morning, {name} skips right across me. “Holbrook! You’re a bridge!” Then the hedgehogs cross. Then the ducklings climb up and fall asleep on my trunk.',
  'So I ask the reeds how they did it. “We let the wind go by,” they hum. Oh. I was too proud to bend, so I fell over. There, I said it. And look: tiny new shoots!',
  'The reeds hum, and my little shoots sway. Left, right, left. They are terribly good at it. I try one small branch, just a tiny wiggle. The ducklings laugh, but kindly.',
  'Tonight the wind is soft. My shoots sway. The reeds sway. The ducklings snore. And me? I’m lying down for the first time in three hundred and twelve years. Very comfy. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am Holbrook Rootworthy, the tallest, straightest oak in Willowdrip Hollow. I have stood here for three hundred and twelve years, and I have never bent. Not once. Not even a little. I know, because I count.',
  'Every morning I do my posture practice. Trunk tall. Branches level. Leaves in tidy rows. The squirrels are not allowed to bounce on me before nine. (They bounce on me before nine.)',
  'Down by the stream live the reeds. Thin, green and extremely wiggly. They wiggle when a duck paddles past. They wiggle when a beetle sneezes. And they hum while they do it. Frankly, it’s undignified.',
  'One evening, {name} sits between my roots, watching the reeds sway. “Holbrook, why don’t you bend like them?” I explain that oaks do not bend. It would be most unoakish. I may have sniffed.',
  'That night, a big wind comes tumbling down from the stars. The reeds bow low and hum, “Bend, Holbrook! Let it pass!” I stand up straighter. Obviously. Three hundred and twelve years, remember.',
  'The wind pushes. I push back. The wind pushes harder. I creak. It is a very dignified creak. My leaves fly off in every direction, as if they have somewhere better to be.',
  'Then I tip. Slowly, slowly, like a very old gentleman sitting down in a very soft chair, until I lie right across the stream, my roots still in the bank, my crown resting on the reeds. Splosh.',
  'The wind gets bored and goes home. The reeds pop straight up again, every one of them, not a leaf out of place. And I am lying down. In public. Three hundred and twelve years, and now this.',
  'In the morning, {name} skips right across me to the far bank. “Holbrook! You’re a bridge!” Then the hedgehogs cross. Then the ducklings climb up and fall asleep on my trunk. Nobody has ever napped on me before.',
  'So I ask the reeds how they did it. “We let the wind go by,” they hum. Oh. I was too proud to bend, so I fell over. There. I said it. And along my back, tiny green shoots are poking up.',
  'The reeds hum, and my little shoots sway. Left, right, left. They are terribly good at it. I try one small branch, just a tiny wiggle. Nobody laughs. Well, the ducklings do, but kindly.',
  'Tonight the wind is soft. My shoots sway. The reeds sway. The ducklings snore on my trunk. And me? I’m lying down for the first time in three hundred and twelve years. It’s very comfy. Goodnight, reeds. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'I am Holbrook Rootworthy, the tallest, straightest, most magnificent oak in Willowdrip Hollow. I have stood here for three hundred and twelve years, and I have never bent. Not once. Not even a little. I know, because I count.',
  'Every morning I do my posture practice. Trunk tall. Branches level. Leaves in tidy rows, biggest at the bottom. The squirrels are not allowed to bounce on me before nine o’clock. (They bounce on me before nine o’clock.)',
  'Down by the stream live the reeds. Thin, green and extremely wiggly. They wiggle when a duck paddles past. They wiggle when a beetle sneezes. And they hum while they do it, a soft, swishy hum. Frankly, it’s undignified.',
  'One evening, {name} sits between my roots, watching the reeds sway in the starlight. “Holbrook, why don’t you bend like them?” I explain, very patiently, that oaks do not bend. It would be most unoakish. I may have sniffed.',
  'That night, a big wind comes tumbling down from the stars, rattling every gate in the Hollow. The reeds bow low and hum, “Bend, Holbrook! Let it pass!” I stand up even straighter. Obviously. Three hundred and twelve years, remember.',
  'The wind pushes. I push back. The wind pushes harder. I creak. It is a very dignified creak, the creak of a tree with standards. My leaves fly off in every direction, as if they have suddenly remembered somewhere better to be.',
  'Then I tip. Slowly, slowly, like a very old gentleman sitting down in a very soft armchair, until I lie right across the stream, my roots still holding tight to the bank and my crown resting gently on the reeds. Splosh.',
  'The wind gets bored and goes home. The reeds pop straight up again, every single one, not a leaf out of place. And I am lying down. In public. In front of the squirrels. Three hundred and twelve years, and now this.',
  'In the morning, {name} skips right across me to the far bank, arms out for balance. “Holbrook! You’re a bridge!” Then the hedgehogs cross, in a line. Then the ducklings climb up and fall asleep on my trunk. Nobody has ever napped on me before.',
  'So I ask the reeds how they did it. “We let the wind go by,” they hum. Oh. I was too proud to bend, so I fell over. There. I said it, out loud. And all along my back, tiny green shoots are poking up, brand new and very bendy.',
  'The reeds hum, and my little shoots sway along. Left, right, left. They are terribly good at it, much better than me. I try one small branch, just a tiny wiggle. Nobody laughs. Well, the ducklings do, but very kindly.',
  'Tonight the wind is soft. My shoots sway. The reeds sway. The ducklings snore in a row on my trunk. And me? I’m lying down for the first time in three hundred and twelve years, and it is very comfy indeed. Goodnight, reeds. Goodnight, {name}.',
];

export default {
  id: 'holbrook-rootworthy-has-never-bent-once',
  title: 'Holbrook Rootworthy Has Never Bent Once',
  mood: 'bedtime',
  genre: 'fablesCareful',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'objects-with-feelings', 'oops-to-wow'],
  source: { tale: 'The Oak and the Reeds', origin: 'Aesop’s Fables (Townsend no. 129)' },
  blurb:
    'Holbrook the oak has stood perfectly straight for 312 years, and he would like you to know it. The wiggly reeds are, frankly, undignified. Then a big wind blows in, and Holbrook ends up somewhere he never expected: lying down, being useful, and rather comfy. A gentle, funny bedtime story told by a very proud tree.',
  lesson: 'Bending a little when big things push is stronger than being stiff and proud.',
  artStyle:
    'Soft, dreamy watercolor with fine ink lines and lots of misty blue-green washes, like an evening sketchbook, getting darker and cozier page by page. Palette: moss and oak green, bark brown, reed yellow-green, silvery stream blue, and deep starry indigo for the night pages, with tiny pinpricks of white stars. Willowdrip Hollow is a quiet dell with a slow silver stream, a little wooden gate and a bank full of tall reeds. Holbrook Rootworthy is a huge, very upright oak with a tidy round crown, a trunk with a dignified face in the bark (bushy bark eyebrows and a small proud mouth), and branches held perfectly level like a soldier’s arms; when he falls he lies across the stream like a bridge, roots still gripping the bank, and later grows bright little green shoots along his trunk. The reeds are a crowd of thin green reeds with tiny calm faces and fluffy brown tops, always leaning together in the same direction, with little musical hum-lines. Three red squirrels bounce on Holbrook in every daytime picture. Five fluffy yellow ducklings nap in a row. The wind is drawn as soft swirly silver ribbons coming down from the stars, never scary.',
  scenes: [
    'Holbrook standing perfectly straight with his chin up; a tally of scratches in his bark counting years.',
    'Morning posture practice: branches level, leaves in rows; three squirrels bouncing on him anyway, a little clock showing eight.',
    'The reeds wiggling as a duck paddles past and a beetle sneezes; Holbrook’s bark eyebrows raised in disapproval.',
    'Evening: the child sitting between Holbrook’s roots, watching the reeds sway; Holbrook sniffing.',
    'Silver wind ribbons tumbling down from the stars; reeds bowing low; Holbrook standing stiffer than ever.',
    'Holbrook straining against the wind, leaves flying off; a creak drawn in small curly letters.',
    'Holbrook slowly tipping, then lying across the stream like a bridge, roots in the bank, crown resting on the reeds.',
    'The reeds upright and tidy again; Holbrook lying flat across the water looking deeply embarrassed; squirrels peeking.',
    'Morning: the child skipping across Holbrook’s trunk with arms out; hedgehogs in a line; ducklings asleep on top.',
    'Holbrook asking the reeds; little bright green shoots poking up along his back.',
    'The child and the reeds showing the shoots how to sway; Holbrook trying a tiny wiggle with one branch; ducklings laughing.',
    'Starry night: Holbrook lying across the stream, shoots and reeds swaying softly, ducklings snoring in a row; a soft goodnight.',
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
      ask: 'The wind is pushing Holbrook. What should {name} call out?',
      options: [
        { icon: '🌾', label: 'Bend a little!', line: '“Bend a little, Holbrook!” calls {name}.' },
        { icon: '✊', label: 'Hold on tight!', line: '“Hold on tight, Holbrook!” calls {name}.' },
      ],
    },
    {
      afterPage: 10,
      ask: 'Holbrook has tiny new shoots. What should {name} teach them?',
      options: [
        { icon: '🍃', label: 'A slow sway', line: '{name} shows the shoots a slow sway.' },
        { icon: '〰️', label: 'A little wiggle', line: '{name} shows the shoots a little wiggle.' },
      ],
    },
  ],
} satisfies StarterStory;
