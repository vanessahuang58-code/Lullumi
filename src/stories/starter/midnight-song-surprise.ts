import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Shh! A surprise!',
  'Shake! Scrape! Strum!',
  'Abuela’s house.',
  'Sing! No light.',
  'Louder! Still asleep.',
  'Dogs! Roosters!',
  'Oh, Javier.',
  '{name} sees a cat.',
  'Shake, shake! Meow!',
  'Light on! Hooray!',
  'Sing and eat.',
  'Sleepy Lumi. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} and Lumi are in Puerto Rico. At Christmastime, friends go to someone’s house at night. They wake them up with a surprise song!',
  'The friends bring a guitar, shakers and drums. Shh! They have to be quiet until they get there. Tiptoe, tiptoe!',
  'Tonight they will surprise Javier’s grandma. He calls her Abuela. Her little house is dark and quiet.',
  'They sing at her door. Strum, shake, boom! But the light doesn’t come on. Abuela is fast asleep!',
  'They sing louder. Abuela just snores louder!',
  'Now the dogs next door start to bark. A rooster wakes up and crows. Everyone is awake but Abuela!',
  '“She’ll miss her surprise,” says Javier. He is sad.',
  'Then {name} sees Abuela’s cat in the window. The cat is next to a tin of cat treats. That gives {name} an idea!',
  '{name} shakes the shakers. They sound just like the tin of treats! The cat thinks it’s time to eat. It runs to Abuela and pats her nose until she wakes up!',
  'The light comes on! Abuela opens the door and laughs. “What a surprise! Come in, come in!”',
  'They all go inside. They sing songs and eat sweet rice pudding.',
  'It’s very late now. Lumi is asleep in the basket with the shakers. Goodnight, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'In Puerto Rico, at Christmastime, friends have a parranda. They sneak up to someone’s house at night and wake them with a surprise song!',
  'They bring a little guitar called a cuatro, a scrapy gourd called a güiro, maracas and hand drums. Shh! Tiptoe!',
  'Tonight they’re surprising Javier’s Abuela Carmen. Her little house is dark and quiet under the stars.',
  'They start to sing at her door. Strum, scrape, shake! But no light comes on. Abuela is fast asleep!',
  'They sing louder. Strum, scrape, shake, boom! Abuela snores a little louder too.',
  'Next door, the dogs start to bark. A rooster wakes up and crows. Everybody’s awake, except Abuela!',
  '“She’ll miss her whole surprise,” whispers Javier sadly.',
  'Then {name} notices something small. Abuela’s cat is curled up in the window, next to a tin of cat treats.',
  '{name} shakes the maracas just like a treat tin. Shake, shake! The cat jumps up, runs to Abuela and pats her nose!',
  'Click! The light comes on. Abuela opens the door in her nightgown and laughs. “A parranda! Come in, come in!”',
  'They sing in the kitchen and eat sweet rice pudding with cinnamon. Then Abuela grabs her drum and joins them for the next house.',
  'By the last house, Lumi is fast asleep in the maraca basket, snoring softly. Goodnight, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'In Puerto Rico, at Christmastime, friends have a parranda. They sneak up to someone’s house late at night and wake them up with a surprise song!',
  'They bring a little guitar called a cuatro, a scrapy gourd called a güiro, maracas and round hand drums called panderos. Shh! Everyone tiptoes.',
  'Tonight they’re surprising Javier’s Abuela Carmen. Her little house is dark and quiet under the stars, with flowers by the door.',
  'They start to sing at her door. Strum, scrape, shake! But no light comes on. Abuela is fast asleep!',
  'They sing louder. Strum, scrape, shake, boom! But Abuela just snores a little louder too.',
  'Next door, the dogs start to bark. A rooster wakes up and crows. The neighbors peek out their windows. Everybody’s awake, except Abuela!',
  '“She’s going to miss her whole surprise,” whispers Javier sadly.',
  'Then {name} notices something small. Abuela’s cat is curled up on the windowsill, right next to a little tin of cat treats.',
  '{name} shakes the maracas just like a treat tin. Shake, shake, shake! The cat jumps up, runs to Abuela’s bed and pats her nose with a soft paw!',
  'Click! The light comes on. Abuela opens the door in her nightgown and slippers and laughs. “A parranda! Come in, come in!”',
  'They sing in the kitchen and eat sweet rice pudding with cinnamon. Then Abuela grabs her own drum and joins them for the next house. That’s how a parranda grows!',
  'By the very last house, Lumi is fast asleep in the maraca basket, snoring softly to the music. Goodnight, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'In Puerto Rico, at Christmastime, friends and family have a parranda. They sneak up to someone’s house late at night and wake them up with a surprise song! Then everyone celebrates together.',
  'They bring a little guitar called a cuatro, a scrapy gourd called a güiro, maracas and round hand drums called panderos. Shh! Everyone tiptoes down the street, trying not to giggle.',
  'Tonight they’re surprising Javier’s Abuela Carmen. Her little house is dark and quiet under the stars, with pots of red flowers by the door.',
  'They start to sing at her door. Strum, scrape, shake! The music is merry and bright. But no light comes on. Abuela is fast asleep!',
  'They sing louder. Strum, scrape, shake, boom! But Abuela just snores a little louder too, like she’s singing along in her dreams.',
  'Next door, the dogs start to bark. A rooster wakes up and crows, even though it’s the middle of the night. The neighbors peek out their windows. Everybody’s awake, except Abuela!',
  '“She’s going to miss her whole surprise,” whispers Javier sadly, lowering his maracas.',
  'Then {name} notices something small. Abuela’s cat is curled up on the windowsill, right next to a little tin of cat treats. The cat’s ears twitch at every shake.',
  '{name} shakes the maracas just like a treat tin. Shake, shake, shake! The cat leaps up, runs straight to Abuela’s bed and pats her nose with a soft paw!',
  'Click! The light comes on. Abuela opens the door in her nightgown and fuzzy slippers and laughs. “A parranda! For me? Come in, come in!”',
  'They sing in the kitchen and eat sweet rice pudding with cinnamon. Then Abuela grabs her own drum and joins them for the next house. That’s how a parranda grows, one surprise at a time!',
  'By the very last house, Lumi is fast asleep in the maraca basket, snoring softly to the music, while the stars twinkle overhead. Goodnight, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'In Puerto Rico, at Christmastime, friends and family have a parranda. They sneak up to someone’s house late at night and wake them up with a surprise song! Then the person has to let them in, and everyone celebrates together.',
  'They bring a little ten-string guitar called a cuatro, a scrapy gourd called a güiro, maracas and round hand drums called panderos. Shh! Everyone tiptoes down the street, trying very hard not to giggle.',
  'Tonight they’re surprising Javier’s Abuela Carmen. Her little house is dark and quiet under the stars, with pots of red flowers by the door and a coquí frog singing in the garden.',
  'They start to sing at her door. Strum, scrape, shake! The music is merry and bright. But no light comes on. Abuela is fast asleep!',
  'They sing louder. Strum, scrape, shake, boom! But Abuela just snores a little louder too, as if she’s singing along in her dreams.',
  'Next door, the dogs start to bark. A rooster wakes up and crows, even though it’s the middle of the night. The neighbors peek out their windows and wave. Everybody’s awake, except Abuela!',
  '“She’s going to miss her whole surprise,” whispers Javier sadly, lowering his maracas. “She loves parrandas more than anyone.”',
  'Then {name} notices something small. Abuela’s cat is curled up on the windowsill, right next to a little tin of cat treats. And the cat’s ears twitch at every shake of the maracas.',
  '{name} shakes the maracas just like a treat tin. Shake, shake, shake! The cat leaps up, runs straight to Abuela’s bed and pats her nose with a soft, gentle paw!',
  'Click! The light comes on. Abuela opens the door in her nightgown and fuzzy slippers and laughs and laughs. “A parranda! For me? Come in, come in!”',
  'They sing in the kitchen and eat sweet rice pudding with cinnamon. Then Abuela grabs her own drum from the closet and joins them for the next house. That’s how a parranda grows, one surprise at a time!',
  'By the very last house, Lumi is fast asleep in the maraca basket, snoring softly to the music, while the coquí frogs sing and the stars twinkle overhead. Goodnight, {name}.',
];

export default {
  id: 'midnight-song-surprise',
  title: 'The Midnight Song Surprise',
  mood: 'bedtime',
  genre: 'cultures',
  blurb:
    'At Christmastime in Puerto Rico, Javier’s family sneaks out at night to surprise Abuela Carmen with a song. But Abuela is so fast asleep that she won’t wake up!',
  lesson: 'Sharing music and surprises brings people together.',
  artStyle:
    'Warm, cozy Puerto Rican-inspired picture-book art with soft gouache and lamplight: a sleepy neighborhood of small colorful houses under a starry night sky, palm trees and pots of red flowers, a group of friends tiptoeing with a small guitar, a gourd scraper, maracas and round hand drums, a dark little house with a cat on the windowsill beside a treat tin, a warm kitchen with bowls of rice pudding, a grandmother in a nightgown and fuzzy slippers. Gentle, merry and calm, nothing scary. Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'Friends tiptoeing down a starry street with instruments.',
    'A little guitar, a gourd scraper, maracas and hand drums.',
    'Abuela Carmen’s dark little house under the stars.',
    'Singing at the door; no light inside.',
    'Singing louder while Abuela snores.',
    'Dogs barking, a rooster crowing, neighbors peeking.',
    'Javier lowering his maracas.',
    'A cat on the windowsill by a tin of treats.',
    'The cat patting Abuela’s nose.',
    'Abuela opening the door in her nightgown, laughing.',
    'Singing in the kitchen with rice pudding.',
    'Lumi asleep in the maraca basket under the stars.',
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
      ask: 'Which instrument should {name} carry: the scrapy güiro, or a little hand drum?',
      options: [
        {
          icon: '🎶',
          label: 'The güiro',
          line: '{name} carries the güiro and a little stick to scrape it, very quietly for now.',
        },
        {
          icon: '🥁',
          label: 'A hand drum',
          line: '{name} carries a little hand drum, holding it still so it won’t make a sound yet.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'How should {name} try to wake Abuela: knock on the door, or sing her favorite song?',
      options: [
        {
          icon: '🚪',
          label: 'Knock',
          line: '{name} knocks on the door. Knock, knock! Still no light.',
        },
        {
          icon: '🎵',
          label: 'Her favorite song',
          line: '{name} sings Abuela’s favorite song. Still no light.',
        },
      ],
    },
  ],
} satisfies StarterStory;
