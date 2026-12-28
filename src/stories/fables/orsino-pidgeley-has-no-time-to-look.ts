import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hello, {name}. THIRSTY!',
  '“Boring bowl. No time!”',
  'A fountain! Go!',
  'BONK! Paint.',
  '“Say it LOUDER!”',
  'Lemonade! Go!',
  '“Lovely wave. Bye!”',
  'FLUMPH! Stuck.',
  'Pull! Pop!',
  '“Look, then leap.”',
  'A pond? Sniff… PAINT!',
  'The boring bowl.',
  'FREE WATER. Sip!',
  'An arrow! Oh.',
  'Look, then leap, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“Hello, {name}! I’m Orsino. I’m a bird, and I bring the mail. I’m so fast! And I’m SO thirsty.”',
  '“I have no time to stop. Don’t show me that old bowl over there! It’s boring.”',
  '“Ooh! There’s lots of water on that wall! Don’t tell me to wait. I’m going in!”',
  'BONK! It’s not real water. It’s just a picture on the wall! And the paint is still wet. Now his beak is blue.',
  '“Did you tell me to wait, {name}? You did? Well, next time, say it LOUDER!”',
  '“Ooh! There’s a big glass of lemonade! It’s real this time. I don’t need to look. Looking is slow!”',
  '“I see you, {name}. You’re waving your arms at me. What a nice wave! Bye!” Oh no! It’s just a picture too!',
  'FLUMPH! Orsino flies right into it, and he gets stuck! You can only see his tail. “Mmmf! Help!”',
  '{name} pulls Orsino out. POP! Now he’s yellow and sticky too! “Don’t say anything,” he says.',
  '“Fine! How do I look first? Can you tell me?” Say it out loud! “Look, then leap!”',
  'Here’s some more water. This time, he stops. He looks. He sniffs. “It’s just paint! I looked first! Did you see me?”',
  '“But I’m still SO thirsty!” {name} points at the old bowl. There’s a sign on it.',
  '“I don’t read signs. Can you read it to me?” It says FREE WATER. He looks. It’s real! Sip, sip, sip!',
  'The picture on the wall has an arrow on it. It pointed to the bowl all along! He never looked.',
  '“Now I look, and then I leap!” says Orsino. “Thank you, {name}. You were very LOUD!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  '“Hello, {name}. Yes, you. I’m Orsino Pidgeley, fastest post pigeon in Clatterwell Square. And I am SO thirsty.”',
  '“I skipped my water stop. No time! And don’t point at that boring old bowl by the bench. Boring. Bowl.”',
  '“Ooh, look! A splashy fountain, right there on that wall! Don’t say wait. I can’t hear you. I’m already flying!”',
  'BONK! The fountain is only a painting. Mrs Smudgeworth the gecko looks down from her ladder. “Wet paint, dear.” Orsino’s beak is blue.',
  '“Did you say wait? You did? Hmph. Well, next time, say it LOUDER. Much louder. Like a tram bell.”',
  '“Ooh! Lemonade on that poster! This time it’s real. Don’t tell me to look closer. Looking is slow.”',
  '“I see you waving your arms, {name}. Lovely waving. Very good waving. Bye!” And off Orsino zooms.',
  'FLUMPH! Orsino flies right into the poster and gets stuck. Only his tail feathers stick out. “Mmmf. Mmmf. Help, please.”',
  '{name} gives a gentle pull. POP! Out comes Orsino, yellow and sticky, with a blue beak. “Don’t say anything.”',
  '“Fine. FINE. How do you even look first?” Can you tell him? Say it loud: “Look, then leap!” “Look… then leap. Hmm.”',
  'Then Orsino sees a pond on Mrs Smudgeworth’s easel. He stops. He looks. He sniffs. “That’s PAINT! I looked first! Did you see?”',
  '“But I’m still SO thirsty.” {name} points at the boring old bowl by the bench. There is a sign on it.',
  '“I don’t read signs. No time.” Please read it to him: FREE WATER. Orsino looks. It’s real! Sip, sip, sip.',
  'Mrs Smudgeworth points at her painted fountain. It has a big arrow: REAL WATER, THIS WAY. Pointing at the bowl, all along!',
  'Now Orsino looks, then leaps, every time. “Thank you, {name}. You were very LOUD. I liked it.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  '“Hello, {name}. Yes, you, holding this book. I’m Orsino Pidgeley, the fastest post pigeon in Clatterwell Square. I have nine letters to deliver. And I am SO thirsty.”',
  '“I skipped my water stop this morning. No time! And please don’t point at that boring old tin bowl by the bench. It’s not shiny. It’s not splashy. Boring. Bowl.”',
  '“Ooh, look! A splashy fountain, right there on that wall! Don’t say wait. I can’t hear you. Too late, anyway. I’m already flying! Here I come, fountain!”',
  'BONK! The fountain is only a painting. Mrs Smudgeworth the gecko peers down from her ladder with a paintbrush in her tail. “Wet paint, dear.” Now Orsino’s beak is bright blue.',
  '“Did you say wait? You did? Hmph. Well, you said it too quietly. Next time, say it LOUDER. Much louder. As loud as a moon tram bell. Clang, clang!”',
  '“Ooh! A giant glass of lemonade on that poster, with bubbles! This time it’s definitely real. Don’t tell me to look closer. Looking is slow, and I am fast.”',
  '“Oh, I see you waving your arms, {name}. Lovely waving. Very good waving. I’ll wave back. Bye!” And off Orsino zooms, waving one wing.',
  'FLUMPH! Orsino flies straight into the lemonade poster and gets stuck in the paper. Only his tail feathers stick out, wiggling. “Mmmf. Mmmf. Help, please. Mmmf.”',
  '{name} gives a gentle pull. POP! Out comes Orsino, yellow and sticky all over, with a bright blue beak. “Don’t say anything,” he says. “Not one word.”',
  '“Fine. FINE. Maybe I should look first. But how do you even look first?” Can you tell him? Say it nice and loud: “Look, then leap!” “Look… then leap. Hmm.”',
  'Then Orsino spots a pond on Mrs Smudgeworth’s easel, with lily pads. He stops. He looks. He sniffs. “That’s PAINT! Ha! I looked first! Did you see me look?”',
  '“But I’m still SO thirsty,” Orsino groans, flopping on the bench. {name} points at the boring old tin bowl right beside the bench. There is a little sign on it.',
  '“I don’t read signs. No time.” Please read it to him: FREE WATER. Orsino looks. He looks again. It’s real, cool water! Sip, sip, sip, sip. “Ahhh.”',
  'Then Mrs Smudgeworth points her brush at the painted fountain. It has a big arrow on it: REAL WATER, THIS WAY. It has been pointing at the bowl all along!',
  'Now Orsino looks, then leaps, every single time, even at letterboxes. “Thank you, {name}. You were very LOUD. I liked it. Best bowl in the whole square.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  '“Hello, {name}. Yes, you, holding this book. I’m Orsino Pidgeley, the fastest post pigeon in Clatterwell Square. I have nine letters to deliver before lunch. And I am SO thirsty.”',
  '“I skipped my water stop this morning. No time! And please don’t point at that boring old tin bowl by the bench. It’s not shiny. It’s not splashy. It just sits there. Boring. Bowl.”',
  '“Ooh, look! A splashy fountain, right there on that wall! Don’t say wait. I can’t hear you. Too late, anyway. I’m already flying! Here I come, fountain! Open wide!”',
  'BONK! The fountain is only a painting. Mrs Smudgeworth the gecko peers down from her ladder with a paintbrush curled in her tail. “Wet paint, dear.” Now Orsino’s beak is bright blue.',
  '“Did you say wait? You did? Hmph. Well, you said it far too quietly. Next time, say it LOUDER. Much louder. As loud as a moon tram bell. Clang, clang, CLANG!”',
  '“Ooh! A giant glass of lemonade on that poster, with bubbles and a stripy straw! This time it’s definitely real. Don’t tell me to look closer. Looking is slow, and I am fast.”',
  '“Oh, I see you waving your arms, {name}. Lovely waving. Very good waving. I’ll wave back, because I’m polite. Bye!” And off Orsino zooms, waving one wing.',
  'FLUMPH! Orsino flies straight into the lemonade poster and gets stuck in the paper. Only his tail feathers stick out, wiggling crossly. “Mmmf. Mmmf. Help, please. Mmmf.”',
  '{name} gives a gentle pull. POP! Out comes Orsino, yellow and sticky all over, with a bright blue beak and a bit of straw on his head. “Don’t say anything,” he says. “Not one word.”',
  '“Fine. FINE. Maybe I should look first. But how do you even look first?” Can you tell him? Say it nice and loud: “Look, then leap!” “Look… then leap. Hmm. Catchy.”',
  'Then Orsino spots a pond on Mrs Smudgeworth’s easel, with lily pads and a frog. He stops. He looks. He sniffs. “That’s PAINT! Ha! I looked first! Did you see me look? I looked SO well.”',
  '“But I’m still SO thirsty,” Orsino groans, flopping on the bench with his wings out. {name} points at the boring old tin bowl right beside the bench. There is a little sign on it.',
  '“I don’t read signs. No time.” Please read it to him: FREE WATER. Orsino looks. He looks again, very slowly. It’s real, cool water! Sip, sip, sip, sip. “Ahhhh.”',
  'Then Mrs Smudgeworth points her brush at the painted fountain. It has a big arrow on it that nobody read: REAL WATER, THIS WAY. It has been pointing at the bowl all along!',
  'Now Orsino looks, then leaps, every single time, even at letterboxes. “Thank you, {name}. You were very LOUD. I liked it. And this is the best bowl in the whole square.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  '“Hello, {name}. Yes, you, holding this book. I’m Orsino Pidgeley, the fastest post pigeon in Clatterwell Square, where the moon trams rattle. I have nine letters to deliver before lunch. And I am SO thirsty.”',
  '“I skipped my water stop this morning. No time! And please don’t point at that boring old tin bowl by the bench. It’s not shiny. It’s not splashy. It just sits there, being a bowl. Boring. Bowl.”',
  '“Ooh, look! A splashy fountain, right there on that wall, with sparkling jets! Don’t say wait. I can’t hear you. Too late, anyway. I’m already flying! Here I come, fountain! Open wide!”',
  'BONK! The fountain is only a painting. Mrs Smudgeworth the gecko peers down from her ladder, a paintbrush curled in her tail. “Wet paint, dear,” she says mildly. Now Orsino’s beak is a very bright blue.',
  '“Did you say wait? You did? Hmph. Well, you said it far too quietly. Next time, say it LOUDER. Much louder. As loud as a moon tram bell on a Monday. Clang, clang, CLANG!”',
  '“Ooh! A giant glass of lemonade on that poster, with bubbles and a stripy straw! This time it’s definitely, absolutely real. Don’t tell me to look closer. Looking is slow, and I, as you know, am fast.”',
  '“Oh, I see you waving your arms, {name}. Lovely waving. Very energetic waving. I’ll wave back, because I’m polite. Bye!” And off Orsino zooms across the square, waving one wing.',
  'FLUMPH! Orsino flies straight into the lemonade poster and gets stuck in the paper. Only his tail feathers stick out, wiggling crossly, and one letter flutters down. “Mmmf. Mmmf. Help, please. Mmmf.”',
  '{name} gives a gentle pull. POP! Out comes Orsino, yellow and sticky all over, with a bright blue beak and a bit of paper straw on his head. “Don’t say anything,” he says. “Not one single word.”',
  '“Fine. FINE. Maybe I should look first. But how do you even look first?” Can you tell him? Say it nice and loud, like a tram bell: “Look, then leap!” “Look… then leap. Hmm. That’s rather catchy.”',
  'Then Orsino spots a pond on Mrs Smudgeworth’s easel, with lily pads and a frog. He stops in midair. He looks. He sniffs. “That’s PAINT! Ha! I looked first! Did you see me look? I looked extremely well.”',
  '“But I’m still SO thirsty,” Orsino groans, flopping on the bench with his wings spread out. {name} points at the boring old tin bowl right beside the bench. There is a small, neat sign on it.',
  '“I don’t read signs. No time.” Please read it to him: FREE WATER. Orsino looks. He looks again, very slowly, the new way. It’s real, cool water! Sip, sip, sip, sip. “Ahhhh. Oh, that’s good.”',
  'Then Mrs Smudgeworth points her brush at the painted fountain. Painted on it is a big arrow that nobody ever read: REAL WATER, THIS WAY. It has been pointing at the boring bowl all along!',
  'Now Orsino looks, then leaps, every single time, even at letterboxes and puddles. “Thank you, {name}. You were very LOUD. I liked it. And this, it turns out, is the best bowl in the whole square.”',
];

export default {
  id: 'orsino-pidgeley-has-no-time-to-look',
  title: 'Orsino Pidgeley Has No Time to Look (BONK!)',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'argues-with-reader',
  touches: ['talks-to-reader', 'shout-along', 'oops-to-wow'],
  source: { tale: 'The Thirsty Pigeon', origin: 'Aesop’s Fables (Townsend no. 33)' },
  blurb:
    'Orsino the post pigeon is far too thirsty and far too fast to look first, so he flies beak-first into a painted fountain and a lemonade poster, and tells you it was your fault for not shouting louder. {name} helps him find the boring old bowl that was the answer all along.',
  lesson: 'Look first, then leap, and the plain thing may be the real thing.',
  artStyle:
    'Bright risograph-style print with grainy textures and a few overlapping colours, in tram red, sky teal, lemon yellow and paint-pot blue, set in Clatterwell Square: a busy cobbled city square on a little moon, with tram lines, a big curved sky showing a ringed planet, a café with a striped awning, a tall wall with a half-finished fountain mural, a lemonade poster on a billboard, a green bench and a plain dented tin water bowl with a small hand-lettered sign. Orsino Pidgeley is a plump grey pigeon with a shiny green-and-purple neck, a red post cap with a gold badge and a bulging satchel of letters; after page 4 his beak is bright blue, and after page 9 he is yellow and sticky with a bit of paper straw on his head. Mrs Smudgeworth is a calm green gecko in a paint-spattered smock who holds her brush in her curly tail and stands on a ladder. The painted fountain carries a small arrow that the pictures show from page 3, for sharp-eyed readers. The child wears everyday clothes and appears waving, pulling and pointing.',
  scenes: [
    'Orsino in his red post cap, leaning right out of the page at the reader, satchel stuffed with letters, tongue out with thirst.',
    'Orsino turning his beak up at a plain dented tin bowl by the bench; a small sign on it faces away.',
    'Orsino launching at a painted fountain mural on a wall; a tiny arrow in the corner of the mural points at the bowl.',
    'BONK: Orsino flat against the mural, beak smeared blue; Mrs Smudgeworth on her ladder, brush in her tail.',
    'Orsino jabbing a wing at the reader, blue-beaked and indignant; a moon tram clanging past behind him.',
    'A billboard poster of a giant glass of lemonade with bubbles and a stripy straw; Orsino eyeing it greedily.',
    'The child waving both arms; Orsino waving one wing back cheerfully as he zooms off.',
    'FLUMPH: only Orsino’s tail feathers sticking out of the torn lemonade poster, a letter fluttering down.',
    'The child gently pulling Orsino free; he pops out yellow, sticky and offended.',
    'Orsino sitting on the bench thinking hard, one wing on his chin, as the child says the words.',
    'Orsino frozen in midair in front of a pond painting on an easel, sniffing suspiciously; a painted frog looks back.',
    'Orsino flopped on the bench; the child pointing at the tin bowl right beside the bench.',
    'Close-up: the little sign reads FREE WATER; Orsino drinking happily from the plain tin bowl.',
    'Mrs Smudgeworth pointing her brush at the big arrow on the mural: REAL WATER, THIS WAY, pointing at the bowl.',
    'Orsino carefully looking before landing on a letterbox; the child and Mrs Smudgeworth waving; Orsino tipping his cap to the reader.',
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
      ask: 'How should {name} try to stop Orsino: wave both arms, or jump up and down?',
      options: [
        { icon: '👋', label: 'Wave both arms', line: 'Wave, wave, wave!' },
        { icon: '🦘', label: 'Jump up and down', line: 'Jump, jump, wave!' },
      ],
    },
    {
      afterPage: 10,
      ask: 'How loud should {name} say it: as loud as a tram bell, or as loud as a lion?',
      options: [
        { icon: '🔔', label: 'Like a tram bell', line: '“LOOK, THEN LEAP!” Clang!' },
        { icon: '🦁', label: 'Like a lion', line: '“LOOK, THEN LEAP!” Roar!' },
      ],
    },
  ],
} satisfies StarterStory;
