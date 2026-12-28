import type { PageTexts, StarterStory } from './types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'La-loo, la-loo!',
  'A show! Oh no.',
  'Dream freezes. Brrr.',
  'Smell. Blow. Better.',
  'Sing to {name}!',
  'Just one friend.',
  'Juggle! Tap, tap!',
  'Dream’s turn. Freeze!',
  'There’s {name}!',
  'La-loo, la-loo!',
  'Clap, clap, CLAP!',
  'Next time, two friends.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dream the bunny loves to sing. She sings when she sweeps her house. La-loo, la-loo!',
  'There’s going to be a show on the moon! “You should sing in it!” says {name}. But Dream is shy. She starts to shake.',
  'Dream tries to sing outside. Three moths come to listen. They look at her! Dream gets scared, and no sound comes out.',
  '“Here’s a trick,” says {name}. “Smell a flower. Now blow out a candle.” Breathe in, and breathe out. Now Dream feels a bit better.',
  '“You don’t have to sing to everybody,” says {name}. “Just sing to me.” So Dream looks at {name} and sings. La-loo!',
  '{name} goes farther and farther away. Dream still looks only at {name}. And she still sings! It works!',
  'Now it’s the night of the show. So many people came! Dream is nervous, so she sweeps the floor. Sweep, sweep!',
  'It’s Dream’s turn. The lights are so bright. Everyone looks at her. Dream can’t move!',
  'Dream looks for just one face. There’s {name}, waving to her! They breathe together. Smell a flower. Blow out a candle.',
  'Dream sings just to {name}. “La-loo, la-loo, I sing to you.” Everyone can hear how pretty it is.',
  'The song is over. Then everyone on the moon claps! Clap, clap, CLAP!',
  '“Next time,” whispers Dream, “maybe I’ll sing to TWO friends.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dream the bunny sings while she sweeps her burrow: “La-loo, la-loo, I sing to you.” Sway with Dream, side to side.',
  'A poster says: Moon Talent Show, Saturday, in the Big Crater! “You should sing!” says {name}. Dream’s long ears droop.',
  'They practice on a flat rock. Three moon moths flutter down to watch. Dream opens her mouth, and… freeze! Not one sound.',
  '“My tummy feels full of jumping beans,” says Dream. So {name} shows her a trick. Smell the flower… blow out the candle.',
  'Then {name} has an idea. “Don’t sing to everybody. Sing to just one friend. Sing to me.” Dream sings. La-loo! Perfect.',
  'Next {name} stands farther away, behind the moths, behind a rock. Dream looks only at {name}. Still perfect!',
  'On Saturday the Big Crater is full. Dream sweeps backstage three times. A moon mole juggles pebbles. Three frogs tap dance on tin cans. So many faces!',
  'Now it’s Dream’s turn. The lights are bright and the crater is quiet. Dream freezes. Freeze! Can you freeze too?',
  'Dream looks for just one face. There it is! {name} waves and breathes with her. Smell the flower… blow out the candle.',
  'Dream sings only to {name}: “La-loo, la-loo, I sing to you.” Her voice floats over the crater like a silver ribbon.',
  'The song ends. It is quiet. Then the whole moon claps! Clap, clap, CLAP! The craters echo it back. Clap with them!',
  '“Next time,” Dream whispers, “maybe I’ll sing to two friends.” The moon mole puts up a paw. “Me! Pick me!” Dream sweeps up his pebbles, humming.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dream the bunny sings while she sweeps her moon burrow: “La-loo, la-loo, I sing to you.” Her voice is soft and silvery. Sway with Dream, side to side, side to side.',
  'One day a poster goes up: Moon Talent Show, Saturday, in the Big Crater! “You should sing!” says {name}. Dream’s long ears droop. “In front of everybody?” she squeaks.',
  'They practice on a flat grey rock. Three moon moths flutter down to watch. Dream opens her mouth, and… freeze! She stands as still as a statue. Not one sound comes out.',
  '“My tummy feels full of jumping beans,” Dream whispers. So {name} shows her a breathing trick. Smell the flower, in through your nose… blow out the candle, out through your mouth.',
  'Then {name} has an idea. “Don’t sing to everybody. Sing to just one friend. Sing to me.” Dream looks right at {name} and sings. La-loo, la-loo! It’s perfect.',
  'Next {name} stands farther away, behind the moths, then behind a big rock. Each time, Dream finds {name} and looks only there. Each time, the song comes out perfect.',
  'On Saturday the Big Crater is packed. Dream tidies when she’s nervous, so she sweeps backstage three times. A moon mole juggles pebbles. Three frogs tap dance on tin cans, tippity-tap. There are so many faces, all the way up the crater walls.',
  'Now it’s Dream’s turn. The lights are bright and the whole crater goes quiet. Dream opens her mouth and… freeze! Can you freeze too? Not a wiggle. Not a whisker.',
  'Dream remembers. Look for just one face. There it is! {name} waves and breathes slowly with her. Smell the flower… blow out the candle. Dream’s jumping beans settle down.',
  'Dream sings only to {name}: “La-loo, la-loo, I sing to you.” Her voice floats over the crater like a silver ribbon. Even the frogs stop tapping to listen.',
  'The song ends. For one moment it is very quiet. Then the whole moon claps! Clap, clap, CLAP! The craters echo it back, clap-clap-clap. Clap along, as loud as the moon!',
  'Afterwards, Dream’s ears stand tall. “Next time,” she whispers to {name}, “maybe I’ll sing to two friends.” The moon mole drops all his pebbles. “Me! Pick me!” Dream sweeps up his pebbles, humming.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dream the bunny sings while she sweeps her cozy moon burrow: “La-loo, la-loo, I sing to you.” Her voice is soft and silvery, like moonlight on water. Sway with Dream, side to side, side to side.',
  'One day a poster goes up on the moon post office: Moon Talent Show, Saturday, in the Big Crater! “You should sing!” says {name}. Dream’s long ears droop. “In front of everybody?” she squeaks.',
  'They practice on a flat grey rock. Three moon moths flutter down to watch. Dream opens her mouth, and… freeze! She stands as still as a statue, paws stiff. Not one single sound comes out.',
  '“My tummy feels full of jumping beans,” Dream whispers. So {name} shows her a breathing trick. Smell the flower, slowly in through your nose… now blow out the candle, slowly out through your mouth. Try it!',
  'Then {name} has an idea. “Don’t sing to everybody. Sing to just one friend. Sing to me.” Dream looks right into {name}’s eyes and sings. La-loo, la-loo! It’s perfect, every note.',
  'Next {name} stands farther away, behind the moths, then behind a big rock, then way across the dusty field. Each time, Dream finds {name} and looks only there. Each time, the song comes out perfect.',
  'On Saturday the Big Crater is packed. Dream tidies when she’s nervous, so she sweeps backstage three times. A moon mole juggles pebbles. Three frogs tap dance on tin cans, tippity-tappity-tap. There are so many faces, rows and rows of them, all the way up the crater walls.',
  'Now it’s Dream’s turn. The lights are bright and the whole crater goes quiet. Dream steps out, opens her mouth and… freeze! Can you freeze too? Not a wiggle. Not a whisker. Not a single sniff.',
  'Then Dream remembers. Look for just one face. There it is! {name} waves and breathes slowly with her, nice and big. Smell the flower… blow out the candle. Dream’s jumping beans settle down, one by one.',
  'Dream sings only to {name}: “La-loo, la-loo, I sing to you.” Her voice floats over the crater like a long silver ribbon. Even the frogs stop tapping, and the mole holds his pebbles still to listen.',
  'The song ends. For one moment it is very, very quiet. Then the whole moon claps! Clap, clap, CLAP! The craters echo it back, clap-clap-clap, all around the moon. Clap along, as loud as the moon!',
  'Afterwards, Dream’s ears stand tall and proud. “Next time,” she whispers to {name}, “maybe I’ll sing to two friends.” The moon mole drops every one of his pebbles. “Me! Pick me! Pick me!” Dream sweeps up his pebbles, humming.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'Dream the bunny sings while she sweeps her cozy moon burrow: “La-loo, la-loo, I sing to you.” Her voice is soft and silvery, like moonlight on a pond. The dust bunnies dance. Sway with Dream, side to side, side to side.',
  'One day a poster goes up on the little moon post office: Moon Talent Show, Saturday, in the Big Crater! Everyone welcome! “You should sing!” says {name}. Dream’s long ears droop flat. “In front of everybody?” she squeaks.',
  'They practice on a flat grey rock that makes a perfect stage. Three moon moths flutter down to watch. Dream opens her mouth, and… freeze! She stands as still as a statue, paws stiff. Not one single sound comes out.',
  '“My tummy feels full of jumping beans,” Dream whispers, “and my ears feel hot.” So {name} shows her a breathing trick. Smell the flower, slowly in through your nose… now blow out the candle, slowly out through your mouth. Try it with Dream!',
  'Then {name} has an idea. “Don’t sing to everybody. That’s too many. Sing to just one friend. Sing to me.” Dream looks right into {name}’s eyes, takes a breath and sings. La-loo, la-loo! It’s perfect, every note.',
  'Next {name} stands farther away, behind the moths, then behind a big rock, then way across the dusty field until {name} is just a speck. Each time, Dream finds {name} and looks only there. Each time, the song comes out perfect.',
  'On Saturday the Big Crater is packed. Dream tidies when she’s nervous, so she sweeps backstage three times. A moon mole juggles shiny pebbles. Three frogs in bow ties tap dance on tin cans, tippity-tappity-tap. There are so many faces, rows and rows and rows of them, all the way up the crater walls.',
  'Now it’s Dream’s turn. The lights are bright and the whole crater goes quiet. Dream steps out, opens her mouth and… freeze! Can you freeze too? Not a wiggle. Not a whisker. Not a single sniff. The quiet feels enormous.',
  'Then Dream remembers. Look for just one face. She searches the rows and there it is! {name} waves and breathes slowly with her, nice and big, so she can see. Smell the flower… blow out the candle. Dream’s jumping beans settle, one by one.',
  'Dream sings only to {name}: “La-loo, la-loo, I sing to you.” Her voice floats over the crater like a long silver ribbon. Even the frogs stop tapping, and the mole holds his pebbles perfectly still to listen. As far as Dream can tell, there is only one friend in the whole crater.',
  'The song ends. For one moment it is very, very quiet. Then the whole moon claps! Clap, clap, CLAP! The craters echo it back, clap-clap-clap, all the way around the moon and back again. Clap along, as loud as the whole moon!',
  'Afterwards, Dream’s ears stand tall and proud. “Next time,” she whispers to {name}, “maybe I’ll sing to two friends.” The moon mole drops every single one of his pebbles on his own toes. “Ow! Me! Pick me! Pick me!” Dream sweeps up every pebble, humming her song.',
];

export default {
  id: 'shy-singer-moon-stage',
  title: 'The Shy Singer on the Moon Stage',
  mood: 'daytime',
  genre: 'feelings',
  voice: 'sing-along',
  touches: ['star-on-stage', 'feelings-strategy'],
  blurb:
    'Dream the bunny has the loveliest voice on the moon, but she freezes whenever anyone watches. {name} teaches her a breathing trick and a secret: sing to just one friend.',
  lesson: 'When a crowd feels too big, find one friendly face and breathe.',
  artStyle:
    'Gentle chalk-pastel art on dusky blue paper with soft, smudgy edges and silver highlights, like a quiet lullaby songbook: a cozy burrow in a pale grey moon hill with a round door and a broom, a flat grey practice rock, pale moon moths with feathery wings, and the Big Crater turned into an outdoor theater with rows of tiny lanterns up its walls. A small moon mole in round glasses juggles shiny pebbles; three green frogs in bow ties tap dance on tin cans. Dream is a soft white bunny with long ears that droop when she is scared and stand tall when she is proud. Calm, warm and encouraging, never scary.',
  scenes: [
    'Dream sweeping her moon burrow and singing, dust bunnies dancing.',
    'A poster on the little moon post office; Dream’s ears drooping.',
    'Dream frozen on a flat rock while three moon moths watch.',
    'The child showing Dream how to smell the flower and blow the candle.',
    'Dream singing straight to the child, notes floating up.',
    'The child far across the field, a speck; Dream still singing.',
    'The packed Big Crater: a juggling mole, frogs tap dancing on tin cans.',
    'Dream frozen under bright lights in front of a huge, quiet crowd.',
    'Dream spotting the child in the crowd, breathing together.',
    'Dream singing, her voice drawn as a long silver ribbon over the crater.',
    'The whole moon clapping, claps echoing from the crater walls.',
    'Dream with tall proud ears; the mole dropping his pebbles.',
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
      ask: 'How many big breaths should {name} and Dream take together?',
      options: [
        {
          icon: '🌸',
          label: 'Three slow ones',
          line: 'In and out, three slow breaths, and Dream’s ears lift a little.',
        },
        {
          icon: '🕯️',
          label: 'Five slow ones',
          line: 'In and out, five slow breaths, and Dream’s ears lift a little.',
        },
      ],
    },
    {
      afterPage: 8,
      ask: 'What should {name} hold up so Dream can find a friendly face?',
      options: [
        {
          icon: '🏮',
          label: 'A little lantern',
          line: 'Up in the crowd, a little lantern glows, high and steady.',
        },
        {
          icon: '⭐',
          label: 'A paper star',
          line: 'Up in the crowd, a big paper star waves, high and steady.',
        },
      ],
    },
  ],
} satisfies StarterStory;
