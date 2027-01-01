import type { PageTexts, StarterStory } from '../types';

// Told as a cumulative story, in the old "house that Jack built" pattern: each
// page adds one more thing to a growing chain, until the chain is a party.

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'This is Dream’s garden.',
  'This is the cake.',
  'This is the lantern.',
  'This is the music! Toot!',
  'This is {name}, with streamers.',
  'A party for Pip!',
  'Pip is shy. Pip stays out.',
  'Hello, Pip!',
  'Dream jumps and twists. Binky!',
  'Pip giggles!',
  'Pip slides on her tummy. Whee!',
  'Binky! Slide! Oops, cake!',
  'The biggest binky ever!',
  'This is Pip, at the party!',
  'A lantern for Pip.',
  'Happy party, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'This is the garden where Dream the bunny lives. Dream loves to have parties here.',
  'This is the cake with carrots on top. Dream baked it for the party in the garden.',
  'This is the lantern. It’s a light made of paper. It glows next to the cake that Dream baked.',
  'This is the music. Homer the otter plays it on a shell. It’s so loud that it shakes the lantern!',
  'And this is {name}, who hung the streamers and danced to the music that shook the lantern!',
  'The party is for Pip. She’s a little penguin. She just moved here, and she doesn’t have any friends yet.',
  'Look, there’s Pip at the gate! She sees the cake. She sees all the friends. But she doesn’t come in.',
  'Dream hops over to her. “Hello, Pip! Come in!” Pip looks down. “I don’t know anybody here,” she says.',
  'Dream is so happy to meet Pip that she jumps up and spins in the air! When a bunny does that, it’s called a binky.',
  'Pip laughs. “When penguins are happy, we don’t jump,” she says. “We slide on our tummies!”',
  'Then Pip lies down and slides all the way down the hill. Whoosh! Now everyone wants to try it!',
  'Then they all try to do a binky, too. Lumi the fox jumps up, spins and lands in the cake! Splat! Everyone laughs.',
  'Now Dream does her biggest binky ever. She goes so high that she waves to the moon!',
  'This is Pip, who came to the party and slid down the hill. Now she’s not shy at all!',
  'Dream gives every friend a lantern with a name on it. Tonight there’s a new one. It says PIP!',
  'It was the happiest party ever. And now Pip has lots of friends. Happy party, {name}!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'This is the garden where Dream lives: the Jade Moon Garden, with a round gate and a peach tree. Dream the bunny throws the best parties in the whole meadow.',
  'This is the cake that Dream baked, with carrots on top, in the garden where Dream lives.',
  'This is the lantern that glows on the cake that Dream baked, in the garden where Dream lives.',
  'This is the music that Homer played, toot-toot on a shell, that shook the lantern that glows on the cake that Dream baked.',
  'And this is {name}, who hung up the streamers, who danced to the music, that shook the lantern, that glows on the cake that Dream baked!',
  'The party is for Pip, a little penguin who just moved to the meadow from far-away Frost Bay. Everything is ready. Where is Pip?',
  'Pip is standing at the round gate. She looks at the cake. She looks at all the friends. She doesn’t come in.',
  'Dream hops over. “Hello, Pip! Come in!” Pip looks at her feet. “I don’t know anybody,” she whispers.',
  'Dream is so happy to see her that she can’t help it. She jumps up and twists in the air. “When I’m SO happy, I do that. Bunnies call it a binky!”',
  'Pip giggles. A tiny giggle, then a bigger one. “At home,” she says, “when penguins are happy, we slide on our tummies.”',
  'And off she goes, whoosh, down the grassy hill on her tummy! Everyone cheers. Homer tries it. Lumi tries it. {name} tries it too.',
  'Then everyone tries binkies. Homer’s binky goes sideways. Lumi’s binky lands right in the middle of the cake. Splat! Everyone laughs.',
  'Then Dream does her biggest binky ever, so high that she waves to the moon, where her cousin lives.',
  'This is Pip, who came to the party, who slid down the hill, who laughed at the binky, in the garden where Dream lives!',
  'Dream has a tradition. Every friend who comes to her garden gets a paper lantern with their name on it. Tonight, there’s a new one: PIP.',
  'And that was the happiest party the Jade Moon Garden had ever seen. Happy party, {name}!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'This is the garden where Dream lives: the Jade Moon Garden, with a round moon gate, green jade leaves and a big peach tree. Dream the bunny throws the very best parties in the whole meadow.',
  'This is the cake that Dream baked, three layers high with tiny carrots on top, in the garden where Dream lives.',
  'This is the lantern that glows on the cake that Dream baked, in the garden where Dream lives.',
  'This is the music that Homer the otter played, toot-toot-toot on a big curly shell, that shook the lantern that glows on the cake that Dream baked.',
  'And this is {name}, who hung up the streamers, who danced to the music, that shook the lantern, that glows on the cake that Dream baked, in the garden where Dream lives!',
  'The party is a welcome party for Pip, a little penguin who has just moved to the meadow from far-away Frost Bay. Everything is ready. But where is Pip?',
  'Pip is standing outside the round gate. She looks at the cake. She looks at the lanterns. She looks at all the friends she doesn’t know. And she doesn’t come in.',
  'Dream hops over to the gate. “Hello, Pip! Come in, come in!” Pip looks down at her feet. “I don’t know anybody here,” she whispers. “Everybody at home was a penguin.”',
  'Dream is so happy to see her that she simply can’t help it. She leaps up and twists in the air, all four paws wiggling. “Sorry! When I’m SO happy, I do that. Bunnies call it a binky!”',
  'Pip giggles. First a tiny giggle, and then a bigger one. “At home,” she says, “when penguins are happy, we flop down and slide along on our tummies.”',
  'And off she goes, whoosh, down the grassy hill on her tummy, faster than anyone has ever gone down that hill! Everybody cheers. Homer tries it. Lumi tries it. {name} tries it too.',
  'Then everyone tries a binky. Homer’s binky goes sideways. Pip’s binky is more of a wobble. And Lumi’s binky lands right in the middle of the cake. Splat! Everybody laughs until they fall over.',
  'Then Dream takes a big breath and does the biggest binky of her whole life, so high that she can wave to the moon, where her cousin Yutu lives.',
  'This is Pip, who came to the party, who slid down the hill, who laughed at the binky, who joined in the fun, in the garden where Dream lives!',
  'Dream has a special tradition. Every friend who comes to her garden gets a paper lantern with their name painted on it, hung on the peach tree. Tonight, there is a brand-new one: PIP.',
  'And that was the happiest, silliest, cake-splattiest party the Jade Moon Garden had ever seen. Happy party, {name}!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'This is the garden where Dream lives: the Jade Moon Garden, with a round moon gate, shiny green leaves and a big old peach tree in the middle. Dream the bunny throws the very best parties in the whole meadow, and everybody knows it.',
  'This is the cake that Dream baked, three wobbly layers high with tiny sugar carrots on top, in the garden where Dream lives.',
  'This is the lantern that glows on the cake that Dream baked, round and red like a little sun, in the garden where Dream lives.',
  'This is the music that Homer the otter played, toot-toot-toot on a big curly seashell, that shook the lantern that glows on the cake that Dream baked.',
  'And this is {name}, who hung up the streamers, who danced to the music, that shook the lantern, that glows on the cake that Dream baked, in the garden where Dream lives!',
  'The party is a welcome party for Pip, a little penguin who has just moved to the meadow all the way from far-away Frost Bay. Everything is ready. But where is the guest of honor? Where is Pip?',
  'Pip is standing just outside the round gate. She looks at the cake. She looks at the lanterns. She looks at all the friends she doesn’t know yet. And she doesn’t come in.',
  'Dream hops over to the gate. “Hello, Pip! Come in, come in!” Pip looks down at her orange feet. “I don’t know anybody here,” she whispers. “At home, everybody was a penguin.”',
  'Dream is so happy to see her that she simply can’t help it. She leaps up and twists in the air, all four paws wiggling at once. “Sorry! When I’m SO happy, my body just does that. Bunnies call it a binky!”',
  'Pip giggles. First a tiny giggle behind her flipper, and then a bigger one. “At home,” she says, “when penguins are happy, we flop down and slide along on our tummies. It’s much faster than walking.”',
  'And off she goes, whoosh, down the grassy hill on her tummy, faster than anyone has ever gone down that hill in the history of the garden! Everybody cheers. Homer tries it. Lumi tries it. {name} tries it too.',
  'Then everyone tries a binky. Homer’s binky goes sideways. Pip’s binky is more of a happy wobble. And Lumi’s binky lands right in the middle of the cake. Splat! Everybody laughs until they fall over in the grass.',
  'Then Dream takes a big breath and does the biggest binky of her whole life, up and up, so high that she can wave to the moon, where her cousin Yutu lives. And Yutu waves back.',
  'This is Pip, who came to the party, who slid down the hill, who laughed at the binky, who joined in the fun, who made a whole garden of new friends, in the garden where Dream lives!',
  'Dream has a special tradition. Every friend who comes to her garden gets a paper lantern with their name painted on it, hung on the old peach tree. Tonight, there is a brand-new lantern glowing there: PIP.',
  'And that was the happiest, silliest, most cake-splattered party the Jade Moon Garden had ever seen. Happy party, {name}!',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'This is the garden where Dream lives: the Jade Moon Garden, with a round moon gate, shiny green leaves, a winding stone path and a big old peach tree in the middle. Dream the bunny throws the very best parties in the whole meadow, and everybody knows it, especially Dream.',
  'This is the cake that Dream baked, three wobbly layers high, with pink frosting and tiny sugar carrots marching round the top, in the garden where Dream lives.',
  'This is the lantern that glows on the cake that Dream baked, round and red like a little sun, with a golden tassel swinging underneath, in the garden where Dream lives.',
  'This is the music that Homer the otter played, toot-toot-toot on a big curly seashell, a little too loud and a little too fast, that shook the lantern that glows on the cake that Dream baked.',
  'And this is {name}, who hung up the streamers, who danced to the music, that shook the lantern, that glows on the cake that Dream baked, in the garden where Dream lives! (Take a breath.)',
  'The party is a welcome party for Pip, a little penguin who has just moved to the meadow all the way from far-away Frost Bay, where the sea is full of ice. Everything is ready. But where is the guest of honor? Where is Pip?',
  'Pip is standing just outside the round gate, very straight and very still. She looks at the cake. She looks at the lanterns. She looks at all the friends she doesn’t know yet, every single one of them furry. And she doesn’t come in.',
  'Dream hops over to the gate. “Hello, Pip! Come in, come in!” Pip looks down at her orange feet. “I don’t know anybody here,” she whispers. “At home, everybody was a penguin. Here, I’m the only one.”',
  'Dream is so happy to see her that she simply can’t help it. She leaps up and twists in the air, all four paws wiggling at once, ears flapping. “Sorry! When I’m SO happy, my body just does that all by itself. Bunnies call it a binky!”',
  'Pip giggles. First a tiny giggle behind her flipper, and then a bigger one that she can’t hide. “At home,” she says, “when penguins are happy, we flop down and slide along on our tummies. It’s much faster than walking. And much more fun.”',
  'And off she goes, whoosh, down the grassy hill on her tummy, faster than anyone has ever gone down that hill in the entire history of the garden! Everybody cheers. Homer tries it. Lumi tries it. {name} tries it too, and gets grass in places grass should never be.',
  'Then everyone tries a binky. Homer’s binky goes sideways. Pip’s binky is more of a happy wobble. And Lumi’s binky goes up beautifully and comes down right in the middle of the cake. Splat! Everybody laughs until they fall over in the grass.',
  'Then Dream takes a big breath, crouches low, and does the biggest binky of her whole life, up and up and up, so high that she can wave to the moon, where her cousin Yutu lives. And Yutu, very far away, waves back.',
  'This is Pip, who came to the party, who slid down the hill, who laughed at the binky, who joined in the fun, who found a whole garden of brand-new friends, in the garden where Dream lives!',
  'Dream has a special tradition. Every friend who comes to her garden gets a paper lantern with their name painted on it, hung on a branch of the old peach tree, so the garden remembers them. Tonight, there is a brand-new lantern glowing there: PIP.',
  'And that was the happiest, silliest, most cake-splattered party the Jade Moon Garden had ever seen. Pip still has frosting on her beak to prove it. Happy party, {name}!',
];

export default {
  id: 'dreams-biggest-binky',
  title: 'Dream’s Biggest Binky',
  mood: 'daytime',
  genre: 'friends',
  blurb:
    'This is the cake that Dream baked, for the party that {name} decorated, for Pip the new penguin… who won’t come in. Can Dream’s happiest jump change her mind?',
  lesson:
    'Sharing your joy is the best welcome, and every new friend brings something fun of their own.',
  artStyle:
    'Joyful, colourful party art in watercolour and ink, in the Lullumi Storybook Galaxy look (Day mode), with a light Chinese garden touch. The Jade Moon Garden: a round moon gate, jade-green leaves, a winding stone path, a big peach tree hung with paper lanterns, each with a friend’s name. Each cumulative page adds one more thing to the scene (cake, lantern, music, streamers), so the picture fills up. Dream is a white bunny with a pink nose, ears flying in her binky leaps; Pip is a small, neat penguin with orange feet and a tiny scarf; Homer is a bouncy brown otter with a curly seashell horn; Lumi is a small orange fox with a white-tipped tail.',
  scenes: [
    'The Jade Moon Garden with its round gate and peach tree; Dream hopping proudly.',
    'Dream with a three-layer cake topped with sugar carrots.',
    'A round red lantern glowing above the cake.',
    'Homer tooting on a curly shell; the lantern wobbling.',
    'The child hanging streamers and dancing; the whole party scene so far.',
    'Everything ready; everyone looking around for the guest.',
    'Pip standing very still outside the round gate.',
    'Dream at the gate; Pip looking at her feet.',
    'Dream mid-binky, twisting in the air with all paws wiggling.',
    'Pip giggling behind her flipper.',
    'Pip belly-sliding down the grassy hill; everyone cheering and trying it.',
    'Everyone trying binkies; Lumi landing in the cake, splat.',
    'Dream’s biggest binky, waving to the moon where a tiny rabbit waves back.',
    'The whole party together with Pip in the middle.',
    'A new paper lantern that says PIP glowing on the peach tree.',
    'The happy, messy end of the party; frosting on Pip’s beak.',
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
      ask: 'What color streamers should {name} hang for the party: pink, or sky blue?',
      options: [
        {
          icon: '🩷',
          label: 'Pink',
          line: '{name} hangs pink streamers all over the peach tree.',
        },
        {
          icon: '🩵',
          label: 'Sky blue',
          line: '{name} hangs sky-blue streamers all over the peach tree.',
        },
      ],
    },
    {
      afterPage: 7,
      ask: 'Pip won’t come in. How should {name} help welcome her: wave hello, or bring her a slice of cake?',
      options: [
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} gives Pip a big, friendly wave.',
        },
        {
          icon: '🍰',
          label: 'Bring cake',
          line: '{name} carries a slice of cake out to the gate.',
        },
      ],
    },
  ],
} satisfies StarterStory;
