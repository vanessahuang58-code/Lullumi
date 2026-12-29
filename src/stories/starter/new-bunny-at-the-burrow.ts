import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'A new bunny!',
  'One floppy ear.',
  'Whisper, whisper.',
  '“Shh! She’s coming.”',
  'Clover counts. They’ve all gone.',
  'Clover sits alone.',
  'Dream remembers.',
  '{name} asks, “How would you feel?”',
  'Hello, Clover!',
  'A new game!',
  'Splash! Fun!',
  'Pull, pull! Words!',
  'Daisy chain!',
  'Welcome, Clover!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'A new bunny comes to live on the hill. Her name is Clover.',
  'Clover comes from far away. She has one floppy ear, and she says some words in a new way.',
  'The other bunnies whisper about her. Nobody asks her to play.',
  'Clover hops down to see them. “Shh! Here she comes,” says one bunny. They all stop talking. Clover smiles. Nobody smiles back.',
  'The bunnies run away. “Oh! It’s hide-and-seek!” thinks Clover. She shuts her eyes and counts. She looks and looks. But nobody is hiding. They’ve all gone to play without her.',
  'Clover sits all alone by her door. She is sad.',
  '{name} and Dream see her. “I was new once too,” says Dream. “I felt just like that.”',
  '{name} asks the bunnies, “How would you feel if you were new?” They think. “We would feel sad and scared,” they say.',
  '{name} and Dream go to see Clover. “Hello!” they say. Clover smiles.',
  'Clover shows them a game. You put a leaf in the water, and it’s a boat! Then you race!',
  'Now all the bunnies want to play. Splash! What fun!',
  'Clover teaches them some words from her old home. Hop, hop!',
  'They make Clover a chain of flowers to wear. They love her floppy ear!',
  'Now everyone plays together. Welcome, Clover!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'A new family moves into the empty burrow on the hill. Their little bunny is called Clover.',
  'Clover comes from a faraway meadow. She has one floppy ear, and she speaks different words.',
  'The other bunnies play carrot-pull. They whisper about Clover, but nobody asks her to play.',
  'Clover hops down to the field. “Shh! Here she comes,” says a bunny. “Why does her ear do that?” whispers another. When Clover gets there, they all stop talking, and nobody smiles back.',
  'Then the bunnies all run off. Clover thinks it’s hide-and-seek! She covers her eyes and counts to ten. She looks behind the tree and under the bush. But nobody is hiding. They’ve gone to play somewhere else.',
  'Clover sits alone by her door, holding her toy. She looks small and sad.',
  '{name} sees her. Dream remembers. “When I was new, I felt just like that,” Dream says quietly.',
  '{name} asks the bunnies, “How would you feel if you were new?” They think. “Lonely. Scared.”',
  '{name} and Dream hop over. “Hello!” Clover waves shyly. Smiles mean hello everywhere.',
  'Clover shows them a game from her old meadow: leaf-boat racing down the stream!',
  'Everyone joins in. The leaf boats race and spin. Splash! They all cheer.',
  'Then the bunnies teach Clover carrot-pull. Clover teaches them how to say “hop” in her words.',
  'They make Clover a daisy chain. Everybody loves her floppy ear now.',
  'Now there’s a “Welcome” sign on Clover’s door, and everyone plays together.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'One morning, a new family moves into the empty burrow at the top of the hill. Their little bunny is called Clover, and she peeks out shyly at her new home.',
  'Clover comes from a meadow far, far away. She has one ear that stands up and one that flops down. And she speaks different words from everyone else.',
  'The other bunnies are playing carrot-pull in the field. They look over at Clover and whisper behind their paws. But nobody asks her to come and play.',
  'Clover hops down to the field to see what they’re playing. “Shh! Here she comes,” whispers one bunny. “Why does her ear do that?” whispers another. “She talks funny, too.” When Clover gets there, they all go quiet. She smiles at them. Nobody smiles back.',
  'Then the bunnies all run off at once. “Oh!” thinks Clover. “It’s hide-and-seek!” She covers her eyes and counts to ten in her own words. She looks behind the tree. She looks under the bush. It takes her a long time to understand. Nobody is hiding. They’ve gone to play without her.',
  'So Clover sits all alone outside her new front door, holding her toy tight. She looks very small, and very sad, and very far from home.',
  '{name} notices her. Dream notices too, and remembers. “When I was new here,” Dream says quietly, “I felt just like that. Lonely, and a bit scared.”',
  'So {name} asks the other bunnies, “How would you feel if you were the new one, in a new place, where nobody played with you?” They think. “Lonely,” they say. “Sad.”',
  '{name} and Dream hop up the hill. “Hello!” they say. Clover doesn’t know their words, but she waves shyly. Smiles mean hello everywhere.',
  'Then Clover jumps up. With her paws, she shows them a game from her old meadow: leaf-boat racing! You put a leaf on the stream and watch it go!',
  'Soon everyone wants to join in. The leaf boats race and spin and bump down the stream. Splash! Whoosh! All the bunnies cheer and laugh together.',
  'Then the bunnies teach Clover how to play carrot-pull. And Clover teaches them how to say “hop” and “friend” in the words from her faraway meadow.',
  'Before the sun goes down, they make Clover a long daisy chain to wear. And everybody agrees that her floppy ear is the very best ear in the burrow.',
  'Now there’s a sign on Clover’s door that says “Welcome,” and every day, everyone plays both games together: carrot-pull and leaf-boat racing.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'One spring morning, a new family moves into the empty burrow at the top of the hill. Their little bunny is called Clover, and she peeks out shyly at her new home, her nose twitching.',
  'Clover comes from a meadow far, far away, over the mountains. She has one ear that stands straight up and one that flops right down. And she speaks different words from everyone else.',
  'The other bunnies are playing carrot-pull in the field below. They look up at Clover and whisper behind their paws. But nobody, not one bunny, asks her to come and play.',
  'Clover hops all the way down to the field to see what they’re playing. “Shh! Here she comes,” whispers one bunny. “Why does her ear do that?” whispers another. “She talks funny, too.” When Clover gets there, they all go quiet and look at their feet. She smiles at them. Nobody smiles back.',
  'Then the bunnies all run off at once. “Oh!” thinks Clover, and her heart jumps. “It’s hide-and-seek!” She covers her eyes and counts to ten in her own words. She looks behind the tree. She looks under the bush. It takes her a long time to understand. Nobody is hiding. They’ve gone to play somewhere else, without her.',
  'So Clover sits all alone outside her new front door, holding her little toy tight. She looks very small, and very sad, and very far away from home.',
  '{name} notices her. Dream notices too, and remembers something. “When I was new here,” Dream says quietly, “I felt just like that. Lonely, and a little bit scared.”',
  'So {name} asks the other bunnies a question. “How would you feel if you were the new one, in a new place, where nobody played with you?” They think hard. “Lonely,” they say. “Sad.”',
  '{name} and Dream hop up the hill together. “Hello!” they say. Clover doesn’t know their words yet, but she waves back shyly. Smiles mean hello everywhere in the world.',
  'Then Clover jumps up, excited. With her paws, she shows them a game from her old meadow: leaf-boat racing! You put a leaf on the stream, and you watch it go!',
  'Soon every bunny wants to join in. The leaf boats race and spin and bump their way down the stream. Splash! Whoosh! All the bunnies cheer and laugh together.',
  'Then the bunnies teach Clover how to play carrot-pull, tugging and giggling. And Clover teaches them how to say “hop” and “friend” in the words from her faraway meadow.',
  'Before the sun goes down, they make Clover a long daisy chain to wear around her neck. And everybody agrees that her floppy ear is the very best ear in the whole burrow.',
  'Now there’s a painted sign on Clover’s door that says “Welcome,” and every single day, everyone plays both games together: carrot-pull and leaf-boat racing.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'One spring morning, a new family moves into the empty burrow at the very top of the hill, carrying bundles and baskets. Their little bunny is called Clover, and she peeks out shyly at her new home, her nose twitching at all the strange new smells.',
  'Clover comes from a meadow far, far away, over the mountains and across a wide river. She has one ear that stands straight up and one that flops right down over her eye. And she speaks different words from everyone else here.',
  'The other bunnies are playing carrot-pull in the field below the hill. They look up at Clover and whisper to each other behind their paws. But nobody, not one single bunny, asks her to come down and play.',
  'Clover takes a big breath and hops all the way down to the field to see what they’re playing. “Shh! Here she comes,” whispers one bunny. “Why does her ear do that?” whispers another. “She talks funny, too,” says a third, and somebody giggles. When Clover gets there, they all go quiet and look at their feet. She smiles at them. Nobody smiles back.',
  'Then the bunnies all run off at once, over the hill. “Oh!” thinks Clover, and her heart jumps. “It’s hide-and-seek! They do like me!” She covers her eyes and counts to ten in her own words. She looks behind the tree. She looks under the bush. It takes her a long, long time to understand. Nobody is hiding. They’ve gone to play somewhere else, without her.',
  'So Clover sits all alone on the doorstep of her new burrow, holding her little knitted toy tight. She looks very small, and very sad, and very, very far away from everything she knows.',
  '{name} notices her sitting there. Dream notices too, and remembers something from long ago. “When I first came here,” Dream says quietly, “I felt exactly like that. Lonely, and a little bit scared, and as if I didn’t belong.”',
  'So {name} walks over to the other bunnies and asks them a question. “How would you feel if you were the new one, in a brand-new place, where nobody played with you?” They stop and think hard. “Lonely,” they say slowly. “Sad.”',
  '{name} and Dream hop up the hill together. “Hello!” they say, with big smiles. Clover doesn’t understand their words yet, but she waves back, shyly at first. Because smiles mean hello everywhere in the whole wide world.',
  'Then Clover jumps up, suddenly excited, and beckons them to follow her to the stream. With her paws, she shows them a game from her old meadow: leaf-boat racing! You put a leaf on the water, and you watch it go!',
  'Soon every bunny in the field wants to join in. The leaf boats race and spin and bump their way down the stream, over little waterfalls. Splash! Whoosh! All the bunnies cheer and laugh together, Clover loudest of all.',
  'Then the bunnies teach Clover how to play carrot-pull, tugging and tumbling and giggling. And Clover teaches them how to say “hop” and “friend” and “splash” in the words from her faraway meadow, which sound like music.',
  'Before the sun goes down, they make Clover a long daisy chain to wear around her neck, to say welcome. And everybody agrees that her floppy ear is the very best, most special ear in the whole burrow.',
  'Now there’s a painted sign on Clover’s round front door that says “Welcome,” in both kinds of words. And every single day, everyone plays both games together: carrot-pull and leaf-boat racing, and nobody ever plays alone.',
];

export default {
  id: 'new-bunny-at-the-burrow',
  title: 'The New Bunny at the Burrow',
  mood: 'daytime',
  genre: 'feelings',
  blurb:
    'A new bunny called Clover moves into the burrow on the hill. She has one floppy ear and speaks different words, and the other bunnies whisper but don’t ask her to play.',
  lesson: 'Imagine how someone else feels. A smile and a hello can help anyone feel at home.',
  artStyle:
    'Soft, warm feelings picture-book art in spring watercolor and colored pencil: a green hillside with round burrow doors, a shy little bunny named Clover with one upright ear and one floppy ear, holding a knitted toy, bunnies playing carrot-pull and whispering behind paws, a sparkling stream with leaf boats racing over tiny waterfalls, bunnies cheering, a daisy chain, a painted “Welcome” sign on a round door. Fresh spring green, daisy white, sky blue and soft bunny browns. Lumi is a small orange fox with a glowing tail, Dream a white bunny. Kind, gentle and hopeful.',
  scenes: [
    'A new bunny family moving into a burrow on a green hill; Clover peeking out shyly.',
    'Close-up of Clover with one upright ear and one floppy ear.',
    'Bunnies playing carrot-pull below, whispering behind their paws.',
    'Clover hopping down to the field with a hopeful smile; the bunnies bunched together with their backs to her, whispering behind paws, one of them hiding the carrot rope behind his back.',
    'Clover standing by a tree with her paws over her eyes, counting happily for hide-and-seek; behind her, all the other bunnies tiptoeing away over the hill with the ball.',
    'Clover sitting alone on her doorstep, holding a knitted toy.',
    'Dream the white bunny remembering being new; the child listening.',
    'The child asking the bunnies how it would feel to be new; bunnies thinking.',
    'The child and Dream hopping up the hill to say hello; Clover waving shyly.',
    'Clover showing them leaf-boat racing on the stream.',
    'All the bunnies racing leaf boats down little waterfalls, cheering.',
    'The bunnies teaching Clover carrot-pull; Clover teaching new words.',
    'The bunnies giving Clover a long daisy chain.',
    'A painted “Welcome” sign on Clover’s round door; everyone playing together.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 8,
      ask: 'What should {name} bring to say hello to Clover: a crunchy carrot, or a pretty flower?',
      options: [
        {
          icon: '🥕',
          label: 'A crunchy carrot',
          line: '{name} picks a crunchy carrot to bring as a hello present.',
        },
        {
          icon: '🌼',
          label: 'A pretty flower',
          line: '{name} picks a pretty yellow flower to bring as a hello present.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'Whose leaf boat should win the race: {name}’s, or Clover’s?',
      options: [
        {
          icon: '🍃',
          label: 'Mine!',
          line: '{name}’s leaf boat wins by a whisker! Clover claps and claps.',
        },
        {
          icon: '🐰',
          label: 'Clover’s!',
          line: 'Clover’s leaf boat wins! {name} cheers the loudest of anyone.',
        },
      ],
    },
  ],
} satisfies StarterStory;
