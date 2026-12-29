import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Hi, {name}! Twitch, twitch.',
  'Bigger bun? Gone! Grr.',
  'Catch and Keep!',
  'Tag! Gotcha, Trilla!',
  '“Catch big Coosworth!”',
  'Twitch! Let go!',
  'Nobody. Hmph.',
  'A rhyme, {name}?',
  '“Look what’s for sure!”',
  'Let go, let go… oops.',
  'Trilla TAKES A BOW!',
  'Tag! “Two pigeons!”',
  'Twitch! Rhyme time!',
  '“I’m holding on.”',
  'BONG! Thistles!',
  'Golden Feather!',
  'This bun. Yum, {name}.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Hi, {name}! This is Ravelston. He’s a hawk. He always wants the biggest one of everything!',
  'He had a bun. But he saw a bigger one, so he left his. Then the bigger one was gone! Grr.',
  'Today there’s a game. You catch a friend, and you hold on. If you still have a friend when the gong rings, you win!',
  'GO! Ravelston flies down. Tag! He catches Trilla. She’s a tiny bird who loves to sing. “Oh nooo!”',
  '“I’m so small!” she says. “Look at that big pigeon over there! Don’t you want him?”',
  'Twitch, twitch! Ravelston’s tail shakes when he wants something bigger. So he lets Trilla go, and he flies after the pigeon.',
  'But the pigeon hides in a bush. And Trilla flies away. Now Ravelston has nobody! “Hmph.”',
  '{name} sits down with Ravelston. “When your tail goes twitch, let’s say a rhyme,” says {name}. “It will help you stop.”',
  '“Twitchy, itchy, want some more? Look at what you’ve got for sure!” He says it, and his tail stops!',
  'All the other birds let their friends go too. They all want a bigger one! Now nobody has a friend.',
  'Ravelston sees Trilla again. She stopped to sing for some beetles. Bravo, Trilla!',
  'Tag! “I got you!” says Ravelston. “But look!” says Trilla. “There are TWO big pigeons in that bush!”',
  'Twitch, twitch! He wants them so much! “Say your rhyme!” whispers {name}. So Ravelston says his rhyme, and he doesn’t let go.',
  '“I have you right here,” he tells Trilla. “I can’t even see those two. So I’m going to stay with you.”',
  'BONG! The game is over. What was in the bush? There were no pigeons! It was just two fluffy plants.',
  'Only Ravelston still has a friend. He wins! And Trilla sings his rhyme for everyone.',
  'Now it’s time to eat. Ravelston takes the bun that’s closest. No twitch! He gives half of it to {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Hi, {name}! Welcome to the Feather Fair on Cloudhook Crag. Meet Ravelston Talonby, a grumpy hawk who wants the biggest everything.',
  'At breakfast he left his berry bun for a bigger one. When he got there, it was gone. Grr.',
  'Today’s game is Catch and Keep. Tag a friend, and they hold your wingtip. Whoever holds a friend at sunset wins!',
  'Ready, steady, GO! Ravelston swoops. Tag! He catches Trilla Fluting, a tiny nightingale who says every word like a big star. “Oh nooo!”',
  '“I’m so small!” trills Trilla. “Catch Lord Coosworth instead. He’s three times bigger!” She points to a plump pigeon.',
  'Twitch, twitch! Ravelston’s want-more itch tickles his tail. He lets go of Trilla and zooms after the pigeon.',
  'Lord Coosworth hops into a hedge and hides. Trilla zips away, singing. Now Ravelston is holding nobody at all. “Hmph.”',
  '{name} sits beside the grumpy hawk. “When the itch comes, let’s rhyme it away. We can make a rhyme together.”',
  '“Twitchy, itchy, want some more? Stop and look at what’s for sure!” Ravelston says it twice. The itch settles down.',
  'All over the crag, other birds let go of small friends to chase bigger ones. Soon nobody is holding anybody.',
  'Then Ravelston spots Trilla on a fence post. She has stopped to sing for six beetles. Bravo, Trilla!',
  'Tag! “Gotcha again!” Trilla gasps, then points. “Oh, but look! TWO big pigeons in that bush! Go on!”',
  'Twitch, twitch, TWITCH! The biggest itch yet! {name} whispers, “Say your rhyme!” So Ravelston says his rhyme, and holds on tight.',
  '“I’d be a feather-head to let go of you,” says Ravelston, “for two birds I can’t even see.” Trilla sighs. “Fair.”',
  'BONG! The sunset gong. The bush rustles, and out roll… two fluffy thistle puffs. No pigeons at all!',
  'Ravelston is the only one holding a friend. He wins the Golden Feather, and Trilla sings his rhyme like an opera.',
  'At tea, Ravelston takes the bun right in front of him. No twitch. The hawk breaks it in half for {name}. Yum.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Hi, {name}! Welcome to the Feather Fair on Cloudhook Crag, a hill so tall it snags clouds. Meet Ravelston Talonby, a grumpy grey hawk who always wants the biggest everything.',
  'When he sees something bigger, his tail twitches. At breakfast he left his berry bun to grab a bigger one. When he got there, it was gone. Grr.',
  'Today’s game is Catch and Keep. Tag a friend, and they must hold your wingtip. Whoever is holding a friend when the sunset gong rings wins the Golden Feather!',
  'Ready, steady, GO! Ravelston swoops. Tag! He catches Trilla Fluting, a tiny brown nightingale who says every single word like an opera star. “Oh nooo, I’m caaaught!”',
  '“But I’m so small!” trills Trilla. “Let me go, and catch Lord Coosworth instead. He’s three times bigger!” She points her wing at a plump pigeon in a feather boa.',
  'Twitch, twitch! Ravelston’s want-more itch tickles from his tail to his beak. {name} sees it coming. Too late! Ravelston lets go of Trilla and zooms after the pigeon.',
  'Lord Coosworth hops into a hedge and vanishes. Trilla zips away, singing a happy tune. Now Ravelston is holding nobody at all. Not a feather. “Hmph,” he says.',
  '{name} sits beside the grumpy hawk on a rock. “When the itch comes, let’s rhyme it away,” {name} says. “We can make up a rhyme together.” Ravelston grunts. But he listens.',
  '“Twitchy, itchy, want some more? Stop and look at what’s for sure! One held tight in my own wing beats two that might not be a thing!” The itch settles down.',
  'All over the crag, other birds are letting go of small friends to chase bigger ones. An eagle drops a sparrow for a swan. Soon nobody is holding anybody.',
  'Then Ravelston spots Trilla on a fence post. She can never fly past an audience. She has stopped to sing for six beetles, who clap politely. Bravo, Trilla!',
  'Tag! “Gotcha again!” Trilla gasps, then points. “Oh, but look over there! TWO big pigeons in that bush! Two! Go on, let me go!”',
  'Twitch, twitch, TWITCH! It is the biggest itch yet. Ravelston’s wing starts to open. {name} whispers, “Say your rhyme!” So Ravelston says his rhyme, and he holds on tight.',
  '“I would be a feather-head,” says Ravelston, “to let go of the friend I’ve got for two birds I can’t even see.” Trilla thinks about it. Then she sighs. “Fair.”',
  'BONG! The sunset gong rings. The bush rustles, and out roll… two fluffy grey thistle puffs. No pigeons at all! Everyone stares. Then everyone laughs.',
  'Ravelston is the only bird holding a friend. He wins the Golden Feather! And Trilla sings his itchy-twitchy rhyme like an opera, so everyone can learn it.',
  'At tea, Ravelston takes the bun right in front of him. No twitch at all. The hawk breaks it in half and gives one piece to {name}. “This one,” he says. “It’s here.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Hi, {name}! Welcome to the Feather Fair on Cloudhook Crag, a hill so tall that it snags passing clouds. Meet Ravelston Talonby, a grumpy grey hawk with stripy wristbands, who always wants the biggest everything.',
  'Whenever he sees something bigger, his tail feathers twitch. At breakfast he left his berry bun to grab a bigger one across the field. When he got there, it was gone. Grr. His tummy rumbles.',
  'Today’s game is Catch and Keep. Tag a friend, and they must hold your wingtip. Whoever is still holding a friend when the sunset gong rings wins the Golden Feather!',
  'Ready, steady, GO! Ravelston swoops across the grass. Tag! He catches Trilla Fluting, a tiny brown nightingale who says every single word like an opera star. “Oh nooo, I’m caaaught!”',
  '“But I’m so small!” trills Trilla. “Let me go, and catch Lord Coosworth instead. He’s three times bigger than me!” She points her wing at a plump pigeon strutting about in a pink feather boa.',
  'Twitch, twitch! Ravelston’s want-more itch tickles all the way from his tail to his beak. {name} sees it coming. Too late! Ravelston lets go of Trilla and zooms off after the pigeon.',
  'Lord Coosworth hops into a thick hedge and vanishes. Trilla zips away, singing a happy tune. Now Ravelston is holding nobody at all. Not one feather. “Hmph,” he says, and his tummy rumbles again.',
  '{name} sits beside the grumpy hawk on a mossy rock. “When the itch comes, let’s rhyme it away,” {name} says. “We can make up a rhyme together.” Ravelston grunts. But his eyes say yes.',
  '“Twitchy, itchy, want some more? Stop and look at what’s for sure! One held tight in my own wing beats two that might not be a thing!” Slowly, the itch settles down.',
  'All over the crag, other birds are letting go of small friends to chase bigger ones. An eagle drops a sparrow for a swan. A goose drops a wren for a stork. Soon nobody is holding anybody.',
  'Then Ravelston spots Trilla on a fence post. She can never fly past an audience. She has stopped to sing for six beetles, who are clapping politely with all their legs. Bravo, Trilla!',
  'Tag! “Gotcha again!” says Ravelston. Trilla gasps, then points. “Oh, but look over there! TWO big pigeons in that bush! Two whole pigeons! Go on, let me go!”',
  'Twitch, twitch, TWITCH! It is the biggest itch yet, and Ravelston’s wing starts to open. {name} whispers, “Say your rhyme!” So Ravelston says his rhyme, very quietly, and holds on tight.',
  '“I would be a feather-head,” says Ravelston, “to let go of the friend I’ve got for two birds I can’t even see.” Trilla thinks about it. Then she sighs a long, musical sigh. “Fair.”',
  'BONG! The sunset gong rings across the crag. The bush rustles, and out roll… two fluffy grey thistle puffs. No pigeons at all! Everyone stares. Then everyone laughs, even Lord Coosworth.',
  'Ravelston is the only bird still holding a friend. He wins the Golden Feather! And Trilla sings his itchy-twitchy rhyme like a grand opera, so that everyone on the crag can learn it.',
  'At tea, Ravelston takes the bun right in front of him. No twitch at all. The hawk breaks it in half and gives one piece to {name}. “This one,” he says. “Because it’s here.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Hi, {name}! Welcome to the Feather Fair on Cloudhook Crag, a hill so tall that it snags passing clouds like sheep’s wool. Meet Ravelston Talonby, a grumpy grey hawk with stripy wristbands, who always, always wants the biggest everything.',
  'Whenever he sees something bigger, his tail feathers twitch. At breakfast he left his perfectly good berry bun to grab a bigger one across the field. When he got there, a goat had eaten it. Grr. His tummy rumbles.',
  'Today’s game is Catch and Keep. Tag a friend, and they must hold your wingtip and come along with you. Whoever is still holding a friend when the sunset gong rings wins the Golden Feather!',
  'Ready, steady, GO! Ravelston swoops low across the grass. Tag! He catches Trilla Fluting, a tiny brown nightingale who says every single word as if she were on a grand stage. “Oh nooo, I’m caaaught!”',
  '“But I’m so small!” trills Trilla. “Hardly worth a prize! Let me go, and catch Lord Coosworth instead. He’s three times bigger than me!” She points her wing at a plump pigeon strutting about in a pink feather boa.',
  'Twitch, twitch! Ravelston’s want-more itch tickles all the way from his tail to the tip of his beak. {name} sees it coming. Too late! Ravelston lets go of Trilla’s wing and zooms off after the pigeon.',
  'Lord Coosworth hops into a thick hedge and vanishes with a rustle. Trilla zips away, singing a happy tune. Now Ravelston is holding nobody at all. Not one single feather. “Hmph,” he says, and his tummy rumbles again.',
  '{name} sits beside the grumpy hawk on a mossy rock. “When the itch comes, let’s rhyme it away,” {name} says. “We can make up a rhyme together, right now.” Ravelston grunts, very grumpily. But his eyes say yes, please.',
  '“Twitchy, itchy, want some more? Stop and look at what’s for sure! One held tight in my own wing beats two that might not be a thing!” Ravelston says it twice. Slowly, slowly, the itch settles down.',
  'All over the crag, other birds are letting go of small friends to chase bigger ones. An eagle drops a sparrow for a swan. A goose drops a wren for a stork. Soon nobody is holding anybody, and everybody is cross.',
  'Then Ravelston spots Trilla perched on a fence post. She can never fly past an audience. She has stopped to sing for six beetles, who are clapping politely with all of their legs. Bravo!',
  'Tag! “Gotcha again!” says Ravelston. Trilla gasps, then quickly points. “Oh, but look over there! TWO big pigeons in that bush! Two whole, enormous pigeons! Twice the prize! Go on, let me go!”',
  'Twitch, twitch, TWITCH! It is the biggest itch yet, and Ravelston’s wing starts to open all by itself. {name} leans close and whispers, “Say your rhyme!” So Ravelston says his rhyme, very quietly, and holds on tight.',
  '“I would be a real feather-head,” says Ravelston, “to let go of the friend I’ve already got for two birds I can’t even see.” Trilla thinks about this. Then she lets out a long, musical sigh. “Fair.”',
  'BONG! The sunset gong rings out across the crag. The bush rustles and shakes, and out roll… two fluffy grey thistle puffs. No pigeons at all! Everyone stares. Then everyone laughs, even Lord Coosworth.',
  'Ravelston is the only bird on the crag still holding a friend. He wins the Golden Feather! And Trilla sings his itchy-twitchy rhyme like a grand opera, with all the high notes, so that everyone can learn it.',
  'At tea, Ravelston takes the bun right in front of him. No twitch. Not even a tiny one. The hawk breaks it in half and gives one piece to {name}. “This one,” he says, munching happily. “Because it’s here.”',
];

export default {
  id: 'ravelston-talonby-wants-the-bigger-one',
  title: 'Ravelston Talonby Wants the Bigger One (Twitch, Twitch!)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'feelings-song',
  touches: ['grumpy-heart', 'feelings-strategy'],
  source: { tale: 'The Hawk and the Nightingale', origin: "Aesop's Fables (Townsend no. 214)" },
  blurb:
    'Ravelston the hawk catches tiny Trilla in a game of Catch and Keep, but his tail twitches whenever something bigger strolls by. Luckily {name} knows a rhyme for that.',
  lesson: 'One thing you really have is better than two you only might get.',
  artStyle:
    'Breezy, sunny picture-book art in loose watercolor with bold ink outlines and crayon-texture grass: Cloudhook Crag as a tall green hill whose pointy top snags little white clouds, a fair with striped bunting, a wooden fence, thick round hedges and a big brass sunset gong on a frame. Palette of sky blue, meadow green, sunset apricot and a gleam of gold. Ravelston Talonby is a tall, slate-grey hawk with a pale speckled chest, a fierce yellow beak, bristly eyebrow feathers and red-and-white stripy wristbands on both wings; when his want-more itch comes, three little zigzag twitch lines pop off his tail. Trilla Fluting is a tiny plain brown nightingale with a cream throat and huge shining eyes, always mid-song with her beak wide and one wing flung out like an opera singer, little music notes around her. Lord Coosworth is a very plump lilac-grey pigeon with a pink feather boa who struts with his chest out. Six small round beetles in bright colors are her audience. The two thistle puffs are fluffy grey balls the size of pigeons. The Golden Feather is a long shining gold feather on a ribbon.',
  scenes: [
    'The Feather Fair on Cloudhook Crag, clouds snagged on the hilltop; the child meeting grumpy Ravelston the hawk, twitch lines popping off his tail at a big balloon.',
    'Breakfast flashback: Ravelston leaving his berry bun to chase a bigger one across the field, where a goat is munching it.',
    'The game rules on a painted sign by the brass sunset gong: birds holding wingtips, the Golden Feather on show.',
    'Ravelston swooping low and tagging tiny Trilla the nightingale, who flings out a wing and sings “Oh nooo!”',
    'Trilla pointing to plump Lord Coosworth in his pink feather boa, strutting near a big hedge.',
    'Twitch lines exploding off Ravelston’s tail; the child reaching out too late as he lets go and zooms after the pigeon.',
    'Coosworth’s tail vanishing into the hedge, Trilla zipping away singing, Ravelston alone with an empty wing, tummy rumbling.',
    'The child and Ravelston on a mossy rock, the child making up a song, the hawk grumpy but leaning in to listen.',
    'Ravelston singing the itchy-twitchy song, the zigzag twitch lines fading to a few small dots.',
    'All over the crag, birds letting go of small friends to chase big ones: an eagle dropping a sparrow for a swan, a goose dropping a wren for a stork.',
    'Trilla on a fence post singing grandly to six beetles clapping with all their legs.',
    'Ravelston tagging Trilla again; Trilla pointing dramatically at a rustling bush with two round grey shapes.',
    'The biggest twitch yet, Ravelston’s wing half-open; the child whispering “Sing!”; Ravelston singing quietly and holding Trilla’s wingtip tight.',
    'Ravelston speaking wisely to Trilla, who sighs a curly musical sigh.',
    'The sunset gong going BONG; two fluffy grey thistle puffs rolling out of the bush; everyone laughing, Lord Coosworth too.',
    'Ravelston holding the Golden Feather with Trilla beside him singing opera; every bird joining in the song.',
    'Tea time at sunset: Ravelston breaking the bun nearest him in half and handing a piece to the child, no twitch lines at all.',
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
      ask: 'While Ravelston says his new rhyme, what should {name} do with him: tap toes, or flap arms slowly?',
      options: [
        {
          icon: '🦶',
          label: 'Tap our toes',
          line: 'So Ravelston and {name} tap their toes and say it together.',
        },
        {
          icon: '🪽',
          label: 'Flap slowly',
          line: 'So Ravelston and {name} flap slowly and say it together.',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} help Ravelston sneak up on Trilla: tiptoe, or hide behind a sunflower?',
      options: [
        {
          icon: '🤫',
          label: 'Tiptoe',
          line: 'Ravelston and {name} tiptoe closer. Tip, tip, tip…',
        },
        {
          icon: '🌻',
          label: 'Hide by a sunflower',
          line: 'Ravelston and {name} hide behind a big sunflower…',
        },
      ],
    },
  ],
} satisfies StarterStory;
