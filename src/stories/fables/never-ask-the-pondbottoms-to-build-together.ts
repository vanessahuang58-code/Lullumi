import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Rule one: sticks!',
  'Rule two: mine is best!',
  'Rule three: NEVER together!',
  'Uh-oh. One dam?',
  'Mine! Mine! Munch.',
  'Splash! Splosh! Gone.',
  'Snap! Snap! Snap!',
  'Watch, {name}!',
  'No snap!',
  '{name} says, “All together!”',
  'Chew! Plan! Stack!',
  'It holds! Hooray!',
  'New rule, {name}: together!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Meet the Pondbottoms, {name}! They’re beavers. Here are the rules. Rule one: They LOVE sticks. They build with them.',
  'Rule two: They all think that their own idea is the best. Flossie wants it tall. Toby wants a plan. Gnawly wants snacks.',
  'Rule three: NEVER ask them to build one thing together! They’ll fight about it all day long. Grandpa doesn’t know!',
  'But one day, Grandpa comes. “A big storm is coming!” he says. “We need one big dam.” That’s a wall that holds the river back. Uh-oh!',
  '“We’ll do it my way!” “No, my way!” “Munch.” They can’t agree. So they each build a little dam.',
  'Drip, drop, SPLASH! Here comes the storm. The river pushes. The dams are too small! They all wash away.',
  'Grandpa gives them each one stick. “Try to break it,” he says. Snap! Snap! Snap! That was easy.',
  'Then he ties three sticks together. “Now try to break this!” he says.',
  'They pull, and they push. They even bite it! But nobody can break it. “One stick breaks,” says Grandpa. “Three together don’t!”',
  '{name} has an idea. “Put all your ideas in ONE dam! It can be tall, and it can have a plan, and it can have snacks!”',
  'Toby makes the plan. Gnawly chews the sticks to fit. That’s his snack! Flossie stacks them up tall.',
  'The storm gets very loud. The river pushes hard. But the big dam doesn’t move! They saved the pond. The ducks cheer!',
  'So here’s a new rule, {name}. ALWAYS ask them to build together! But don’t let Gnawly near the plan. He’ll eat it!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Here is everything you need to know about the Pondbottom beavers of Lilypad Pond. Rule number one: they LOVE sticks.',
  'Rule number two: each one thinks their own idea is best. Flossie wants tall. Toby wants plans. Gnawly wants snacks.',
  'Rule number three, the most important: NEVER ask them to build one thing together. They will argue until the moon comes up.',
  'So of course, one morning, Grandpa Dambert whistles, “Sssomething big is coming. A ssstorm! We need one big dam.” Uh-oh.',
  '“Mine!” “Technically, mine!” “Munch.” They build three little dams instead. Flossie’s hat slides over her eyes. Gnawly eats half of his.',
  'Drip, drop, SPLASH! The storm begins. The river pushes, and all three little dams wobble and wash away. Splosh, splosh, splosh!',
  'Grandpa combs his moustache with a fork. Then he hands each beaver one stick. “Sssnap it.” Snap! Snap! Snap! Easy.',
  'Then Grandpa holds up three sticks, tied tight in a bundle. “Now sssnap THIS.” {name} watches them try.',
  'They pull. They push. Gnawly even bites it. Nobody can snap it! “Alone, you sssnap,” whistles Grandpa. “Together, you don’t.”',
  '{name} looks at the three washed-away dams and has an idea. “Put all your ideas into ONE dam! Tall AND planned AND snacky!”',
  'Gnawly chews every stick to the perfect size. Toby plans where each one goes. Flossie stacks them tall. Together!',
  'The storm roars down the river. Crash, splash, rumble! But the big dam doesn’t budge. Lilypad Pond is safe! The ducks cheer.',
  'So here is the new rule, {name}: ALWAYS ask the Pondbottoms to build together. (But never, ever let Gnawly near the plans.)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Here is everything you need to know about the Pondbottom beavers of Lilypad Pond. Rule number one: they LOVE sticks. Long sticks, short sticks, bendy sticks. They even sleep hugging a stick.',
  'Rule number two: each one thinks their own idea is the best. Flossie, in a hard hat three sizes too big, wants everything TALL. Toby, with his clipboard, wants plans. Gnawly just wants snacks.',
  'Rule number three is the most important rule of all: NEVER ask them to build one thing together. If you do, they will argue until the moon comes up. And then a bit longer.',
  'So of course, one cloudy morning, Grandpa Dambert Pondbottom whistles through the gap in his teeth. “Sssomething big is coming. A ssstorm! We need one big dam, all of you, together.” Uh-oh.',
  '“Mine is best!” “Technically, MINE!” “Munch.” So they build three little dams. Flossie’s hat slides over her eyes, so hers is crooked. Toby is still planning his. And Gnawly eats half of his.',
  'Drip, drop, SPLASH! The storm arrives. The river pushes and shoves, and all three little dams wobble and wash away. Splosh, splosh, splosh! A duck floats past on Toby’s clipboard.',
  'Grandpa Dambert combs his droopy moustache with a fork, which is what he does when he is thinking. Then he hands each beaver one stick. “Sssnap it.” Snap! Snap! Snap! Easy peasy.',
  'Then Grandpa holds up three sticks, tied together in a tight bundle. “Now sssnap THIS,” he whistles. {name} sits on a rock to watch.',
  'Flossie pulls. Toby pushes. Gnawly even tries to bite it. Nobody can snap the bundle! “One ssstick alone sssnaps,” whistles Grandpa. “Ssstick together, and nothing can break you.”',
  '{name} looks at the three washed-away dams and has a big idea. “Don’t argue about whose idea is best. Put ALL your ideas into ONE dam! Tall AND planned AND snacky!”',
  'So Gnawly chews every stick to exactly the right size. Toby plans where each stick goes. Flossie stacks them up, tall and strong. Three beavers, one dam, all together!',
  'The storm roars down the river, crash, splash, rumble! It pushes and shoves at the big dam. But the dam doesn’t budge one bit. Lilypad Pond is safe, and the ducks cheer.',
  'So here is the new rule, {name}: ALWAYS ask the Pondbottom beavers to build together. They are much stronger that way. (But never, ever let Gnawly anywhere near the plans.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Here is everything you need to know about the Pondbottom beavers of Lilypad Pond. Rule number one: they LOVE sticks. Long sticks, short sticks, bendy sticks, knobbly sticks. They even sleep at night hugging a stick, like a teddy.',
  'Rule number two: each one thinks their own idea is the best. Flossie, in a yellow hard hat three sizes too big, wants everything TALL. Toby, with his clipboard, wants plans. Gnawly, the littlest, just wants snacks.',
  'Rule number three is the most important rule of all: NEVER ask them to build one thing together. If you do, they will argue until the moon comes up. And then a little bit longer, just to be sure.',
  'So of course, one cloudy morning, Grandpa Dambert Pondbottom whistles through the gap in his front teeth. “Sssomething big is coming. A ssstorm! We need one big dam, all of you, together.” Uh-oh.',
  '“Mine is best!” “Technically, MINE is best!” “Munch.” So they build three little dams instead. Flossie’s hat slides over her eyes, so hers is crooked. Toby is still planning his. And Gnawly has eaten half of his.',
  'Drip, drop, SPLASH! The storm arrives with a grumble. The river pushes and shoves, and all three little dams wobble and wash away. Splosh, splosh, splosh! A surprised duck floats past on Toby’s clipboard.',
  'Grandpa Dambert combs his droopy moustache with a fork, which is what he always does when he is thinking. Then he hands each beaver one stick. “Sssnap it.” Snap! Snap! Snap! Easy peasy, lemon squeezy.',
  'Then Grandpa holds up three sticks, tied together in a tight bundle with a reed. “Now sssnap THIS,” he whistles, and his moustache wiggles. {name} sits on a warm rock to watch.',
  'Flossie pulls. Toby pushes. Gnawly even tries to bite it. Nobody can snap the bundle, not even all three at once! “One ssstick alone sssnaps,” whistles Grandpa. “Ssstick together, and nothing can break you.”',
  '{name} looks at the three washed-away dams and has a big idea. “Stop arguing about whose idea is best. Put ALL your ideas into ONE dam! Tall AND planned AND snacky!”',
  'So Gnawly chews every stick to exactly the right size, which is very tasty work. Toby plans where each stick goes. Flossie stacks them up, tall and strong. Three beavers, one dam, all together!',
  'The storm roars down the river, crash, splash, rumble! It pushes and shoves at the big dam with all its might. But the dam doesn’t budge one bit. Lilypad Pond is safe, and the ducks cheer.',
  'So here is the brand-new rule, {name}: ALWAYS ask the Pondbottom beavers to build together. They are much, much stronger that way. (But never, ever let Gnawly anywhere near the plans. Or the snack bar.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Here is everything you need to know about the Pondbottom beavers of Lilypad Pond, under the two pale moons. Rule number one: they LOVE sticks. Long sticks, short sticks, bendy sticks, knobbly sticks. They even sleep at night hugging a stick, like a teddy.',
  'Rule number two: each one thinks their own idea is the very best. Flossie, in a yellow hard hat three sizes too big, wants everything TALL. Toby, with his clipboard and pencil, wants plans. Gnawly, the littlest, just wants snacks, preferably crunchy.',
  'Rule number three is the most important rule of all: NEVER ask them to build one thing together. If you do, they will argue until the moon comes up. And then a little bit longer, just to be absolutely sure.',
  'So of course, one cloudy morning, Grandpa Dambert Pondbottom whistles through the gap in his front teeth. “Sssomething big is coming down the valley. A ssstorm! We need one big dam, all of you, together.” Uh-oh. Uh-oh. Uh-oh.',
  '“Mine is best!” “Technically, MINE is best!” “Munch.” So they build three little dams instead, as far apart as possible. Flossie’s hat slides over her eyes, so hers is crooked. Toby is still planning his. And Gnawly has eaten half of his.',
  'Drip, drop, SPLASH! The storm arrives with a grumble and a rumble. The river pushes and shoves, and all three little dams wobble and wash away. Splosh, splosh, splosh! A very surprised duck floats past on Toby’s clipboard, reading the plans.',
  'Grandpa Dambert combs his droopy moustache with a fork, which is what he always does when he is thinking hard. Then he hands each beaver one stick. “Sssnap it.” Snap! Snap! Snap! Easy peasy, lemon squeezy. The beavers look very pleased with themselves.',
  'Then Grandpa holds up three sticks, tied together in a tight bundle with a long green reed. “Now sssnap THIS,” he whistles, and his moustache wiggles mysteriously. {name} sits on a warm, flat rock to watch.',
  'Flossie pulls. Toby pushes. Gnawly even tries to bite it, politely. Nobody can snap the bundle, not even all three at once, with their tails braced! “One ssstick alone sssnaps,” whistles Grandpa. “Ssstick together, and nothing can break you.”',
  '{name} looks at the three washed-away dams and has a big, bright idea. “Stop arguing about whose idea is best. Put ALL your ideas into ONE dam! Tall AND planned AND snacky! It can be the best dam in the whole galaxy!”',
  'So Gnawly chews every stick to exactly the right size, which turns out to be very tasty work. Toby plans where each stick goes. Flossie stacks them up, tall and strong, with her hat pushed back. Three beavers, one dam, all together!',
  'The storm roars down the river, crash, splash, rumble! It pushes and shoves at the big dam with all its might. But the dam doesn’t budge one single bit. Lilypad Pond is safe and still, and the ducks cheer from the snack bar on top.',
  'So here is the brand-new rule, {name}: ALWAYS ask the Pondbottom beavers to build together. They are much, much stronger that way, like sticks in a bundle. (But never, ever let Gnawly anywhere near the plans. Or the snack bar. Or Grandpa’s fork.)',
];

export default {
  id: 'never-ask-the-pondbottoms-to-build-together',
  title: 'Never Ask the Pondbottoms to Build Together',
  mood: 'daytime',
  genre: 'fablesTogether',
  voice: 'silly-rules',
  touches: ['shout-along', 'kind-heroes'],
  source: { tale: 'The Father And His Sons', origin: "Aesop's Fables (Townsend no. 5)" },
  blurb:
    'Three beaver siblings: one wants it tall, one wants a plan, one wants a snack. Rule three says NEVER ask them to build together. So of course a storm is coming, and Grandpa has a fork, a whistle and a bundle of sticks.',
  lesson:
    'One stick alone snaps easily, but sticks held together are too strong to break. So are friends and families.',
  artStyle:
    'Chunky gouache with dry-brush texture and bold black pencil outlines, like a mid-century guidebook with numbered RULE banners in fat hand-lettering on rule pages. Setting: Lilypad Pond, a reedy green pond on a gentle planet with two pale moons always in the sky, willow trees, a lodge of sticks, and a rushing river. Palette: mossy green, river teal, warm stick brown, with pops of hard-hat yellow. Grandpa Dambert Pondbottom is a stout old grey-muzzled beaver with a huge droopy walrus moustache, a gap between his two big front teeth (little whistle lines come out when he talks) and a dinner fork in his waistcoat pocket that he combs his moustache with. Flossie is a bossy brown beaver in a yellow hard hat three sizes too big that keeps sliding over her eyes. Toby is a lanky beaver with round glasses, a pencil behind his ear and a clipboard of plans. Gnawly is the smallest, roundest beaver, always holding something half-chewed. Funny, sturdy and warm.',
  scenes: [
    'RULE 1 banner: the three Pondbottom beavers surrounded by stacks of sticks; Gnawly asleep hugging a stick like a teddy; the child watching from the reeds.',
    'RULE 2 banner: Flossie pointing up at a tall tower sketch, Toby tapping his clipboard, Gnawly munching; three thought bubbles.',
    'RULE 3 banner with a big red NEVER: the three beavers nose to nose arguing under a rising moon.',
    'Grandpa Dambert in a waistcoat, whistle lines from his teeth, pointing at dark storm clouds over the valley; three beavers gulping.',
    'Three tiny dams far apart: Flossie’s crooked one with her hat over her eyes, Toby’s still only on paper, Gnawly’s half-eaten.',
    'Rain lashing; the river pushing all three little dams away; a surprised duck floating past on Toby’s clipboard.',
    'Grandpa combing his moustache with a fork, then each beaver snapping a single stick with ease.',
    'Grandpa holding up three sticks tied in a tight bundle with a green reed; the child sitting on a flat rock.',
    'All three beavers straining at the bundle, Gnawly biting it, tails braced; the bundle unbent; Grandpa smiling under his moustache.',
    'The child pointing at the three washed-away dams with a big idea; the beavers turning to listen.',
    'Teamwork: Gnawly chewing sticks to size, Toby directing with his clipboard, Flossie stacking with her hat pushed back; one big dam rising.',
    'The storm crashing against the big dam, which holds; the pond calm behind it; ducks cheering at a tiny snack bar on top.',
    'Final RULE banner, NEW RULE: ALWAYS TOGETHER; the family on the dam with the child; Gnawly eyeing Grandpa’s fork.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 3,
      ask: 'Rule three says NEVER. Should {name} cover both ears, or hide behind a willow tree?',
      options: [
        {
          icon: '🙉',
          label: 'Cover both ears',
          line: '{name} covers both ears, because here comes Grandpa.',
        },
        {
          icon: '🌳',
          label: 'Hide behind a tree',
          line: '{name} hides behind a willow tree, because here comes Grandpa.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'Which job should {name} take: passing up sticks, or holding a leaf umbrella over the plans?',
      options: [
        {
          icon: '🪵',
          label: 'Pass up sticks',
          line: '{name} passes up stick after stick.',
        },
        {
          icon: '🍃',
          label: 'Hold the umbrella',
          line: '{name} holds a big leaf umbrella over the plans.',
        },
      ],
    },
  ],
} satisfies StarterStory;
