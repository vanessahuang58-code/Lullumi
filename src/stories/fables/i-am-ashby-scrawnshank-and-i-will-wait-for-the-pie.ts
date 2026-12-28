import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Ashby. GRROWL.',
  'Sniff! Biscuits!',
  'Tiptoe… GRROWL!',
  '“Wait for the feast!”',
  'I wait. GRROWL.',
  'Feast? Inside. Oh.',
  'GRROWL! {name} peeks.',
  'Pie! Gulp! Thank you.',
  '“Stay! Cushion! Bath!”',
  'Pink ribbon. Hmm.',
  'No howling? Moon…',
  'No, thank you.',
  'Fireflies! Aroo-squeak!',
  'Yawn. Home, Bunberry.',
  'Quiet tummy. Ahh.',
  'Goodnight, moon. Goodnight.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Ashby. I’m a thin wolf, and I’m always hungry. Do you hear that sound? It’s my tummy! GRROWL.',
  'Tonight I smell something good. It’s dog biscuits! A big, round dog has them. He’s asleep by the door of a farm.',
  'I walk on my toes so I don’t wake him up. I’m so quiet! But my tummy isn’t. GRROWL! The dog wakes up.',
  '“Don’t take my biscuits!” says Bunberry the dog. “Wait until Saturday. There’s a big party, with pies! I’ll save one for you.”',
  'Pie is better than biscuits. So I go home and wait. I wait all week, and I don’t eat. GRROWL!',
  'Now it’s Saturday! But the party is in the house. “Sorry! Wolves can’t come in,” says Bunberry. Oh.',
  'I should have had the biscuits. GRROWL! My tummy is so loud that {name} hears it, and looks out the window.',
  '{name} brings me a warm pie! I don’t wait this time. I eat it right now! Yum!',
  '“You could live here with me!” says Bunberry. “You’ll get a soft bed, and a bath, and pie every night!” That sounds good!',
  'Then I see a pink ribbon. One end is on Bunberry, and one end is on a post. He can’t go where he wants to!',
  '“And you can’t howl here,” says Bunberry. No howling? I look up at the big moon. I love to howl at it.',
  '“Would you give up the moon for a soft bed?” asks {name}. “No, thank you!” I say. “I’ve never seen the woods at night,” says Bunberry.',
  'So {name} takes off the ribbon for a little while. Up the hill we go! Bunberry tries to howl. Aroo-squeak!',
  'Then Bunberry gets sleepy. “That was fun,” he says. “But I like my soft bed.” So we walk him home.',
  'I go home too. I live in the woods, under the trees. I lie down, and my tummy is quiet. Ahh.',
  'Bunberry likes his home. I like mine. Goodnight, Bunberry. Goodnight, {name}. Goodnight, moon.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'My name is Ashby Scrawnshank. I am a wolf, all legs and ears. This is my tummy. It does the talking. GRROWL.',
  'Tonight my tummy smells biscuits. On the porch of Bramblecup Farm, a round dog snores like a kettle. Wheee-fff.',
  'I am excellent at tiptoeing. My tummy is not. GRRROWL! The dog wakes up and hugs his biscuit bowl.',
  '“Wait!” says the dog, Bunberry. “Only plain biscuits tonight. On Saturday there’s a Moon Feast. Pies! Come back then. I’ll save you the biggest!”',
  'A feast! I believe every promise. So I go home and wait. Monday. Tuesday. Wednesday. My tummy grumbles all week.',
  'On Saturday I comb my tail. But the feast is indoors. “Wolves aren’t allowed inside,” says Bunberry. “Sorry!” Oh.',
  'I should have eaten the biscuits. My tummy growls so loudly that the window rattles, and {name} peeks out in pyjamas.',
  'Out comes a warm plum pie. Bunberry pads out too and says sorry. I eat the pie at once. Lesson one: eat the pie you’re given.',
  '“Stay and live here!” says Bunberry. “A cushion, a bubble bath, pie every night!” I picture myself in a bib. Tempting.',
  'Then I notice the pink ribbon. It ties Bunberry to the porch post. “Oh, that’s just my lead,” he says.',
  '“And bath every day, bed at seven, and absolutely no howling.” No howling? I look up at the big, round moon.',
  '{name} asks, “Would you swap the moon for a cushion?” “No, thank you,” I say. Bunberry sighs. “I’ve never seen the woods at night.”',
  'So up the hill we go, just for a little while. Fireflies blink. The moon wears a ring. Bunberry tries a howl. Aroo-squeak!',
  'Then Bunberry yawns. “Lovely. But I like my cushion.” We walk Bunberry home. {name} ties the ribbon on, nice and loose.',
  'I trot back to my den under the trees. I curl my burry tail round my nose. My tummy is quiet. Ahh.',
  'Bunberry snores on his cushion. {name} sleeps in the farmhouse. I sleep under the moon. We are all home. Goodnight.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'My name is Ashby Scrawnshank. I am a wolf, mostly legs and ears, with a tail full of burrs I call my collection. This is my tummy. It does most of the talking. GRROWL.',
  'Tonight my tummy smells biscuits. On the porch of Bramblecup Farm, a dog as round as a cushion is snoring like a kettle beside a full bowl. Wheee-fff. Wheee-fff.',
  'I am excellent at tiptoeing. I tiptoe up the path without a sound. My tummy, however, is not excellent at anything except noise. GRRROWL! The dog wakes and hugs his bowl.',
  '“Wait!” says the dog. “I’m Bunberry Puddingworth, and these are just plain biscuits. On Saturday there’s a Moon Feast. Pies! Come back then. I’ll save you the very biggest one!”',
  'A feast. Pies. I believe every promise I hear; it’s my weakness. So I go home and wait. Monday. Tuesday. Wednesday. Thursday. Friday. My tummy grumbles the whole week.',
  'On Saturday I comb my tail, which takes ages. But the feast is indoors. Bunberry waves through the window. “Wolves aren’t allowed inside. Sorry!” Oh. I see. I should have eaten the biscuits.',
  'My tummy growls so loudly that the window rattles and a teaspoon falls off the table. Then {name} pulls back the curtain and peeks out in pyjamas.',
  'Out comes a warm plum pie, with a crunchy top. Bunberry pads out too, ears drooping. “I’m sorry. I promised.” I eat the pie at once. Lesson one: eat the pie you’re given.',
  '“Stay and live here!” says Bunberry. “A velvet cushion! A bubble bath! Pie every night!” I picture myself in a lacy bib, round and shiny. It is very tempting.',
  'Then I notice the pink ribbon. It runs from Bunberry’s collar to the porch post. “Oh, that’s just my lead,” he says. “I can go anywhere. As far as the steps.”',
  '“And bath every day, bed at seven, and absolutely no howling.” No howling? I look up at the big, round moon, which is wearing its silver ring tonight.',
  '{name} asks, “Would you swap the moon for a cushion?” I think hard. “No, thank you. I’d rather be thin and free.” Bunberry sighs. “I’ve never seen the woods at night.”',
  'So up the hill we go, just for a little while. Fireflies blink. The moon wears its ring. Bunberry tries his very first howl. It comes out like a kettle. Aroo-squeak!',
  'Then Bunberry yawns an enormous yawn. “Lovely. But I like my cushion best.” We walk Bunberry home. {name} ties the ribbon back on, nice and loose, with a goodnight pat.',
  'I trot back to my den under the pine trees. I curl my burry tail round my nose. Some nights I’ll be hungry. But I will always have the moon. My tummy is quiet. Ahh.',
  'Bunberry snores on his cushion. Wheee-fff. {name} sleeps in the farmhouse. I sleep under the moon. We are each where we belong. Goodnight, everybody. Goodnight.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'My name is Ashby Scrawnshank. I am a wolf, mostly legs and ears, with a tail full of burrs and sticky seeds that I call my collection. And this is my tummy. It does most of the talking. GRROWL.',
  'Tonight my tummy smells biscuits. On the porch of Bramblecup Farm, a dog as round as a cushion is snoring like a kettle beside a full, shiny bowl. Wheee-fff. Wheee-fff. Wheee-fff.',
  'I am excellent at tiptoeing. I tiptoe up the garden path without a single sound. My tummy, however, is excellent at nothing except noise. GRRROWL! The dog wakes up and hugs his bowl tight.',
  '“Wait!” says the dog. “I’m Bunberry Puddingworth, and these are only plain old biscuits. On Saturday there’s a Moon Feast! Golden pies with crinkly crusts! Come back then, and I’ll save you the very biggest one!”',
  'A feast. With pies. Now, I believe every promise I hear; it is my great weakness. So I go home and wait. Monday. Tuesday. Wednesday. Thursday. Friday. My tummy grumbles about it the whole week.',
  'On Saturday I comb my tail, which takes ages because of the collection. But the feast is indoors. Bunberry waves through the window. “Wolves aren’t allowed inside. Sorry!” Oh. I see. I should have eaten the biscuits.',
  'My tummy growls so loudly that the window rattles and a teaspoon jumps off the table. Then the curtain moves, and {name} peeks out in pyjamas, rubbing sleepy eyes.',
  'Out comes a warm plum pie with a crunchy, sugary top. Bunberry pads out too, ears drooping. “I’m sorry, Ashby. I promised.” I eat the pie at once, every crumb. Lesson one: eat the pie you’re given.',
  '“Stay and live here!” says Bunberry. “A velvet cushion! A bubble bath! Pie every single night!” I picture myself in a lacy bib, round and shiny and full. It is very, very tempting.',
  'Then I notice the pink ribbon. It runs from Bunberry’s collar to the porch post, in a big floppy bow. “Oh, that’s just my lead,” he says. “I can go anywhere I like. As far as the steps.”',
  '“And bath every day, bed at seven, and absolutely no howling, ever.” No howling? I look up at the big, round moon, which is wearing its silver ring tonight, just for me.',
  '{name} asks, “Would you swap the moon for a cushion?” I think very hard. “No, thank you. I’d rather be thin and free.” Bunberry sighs. “I’ve never even seen the woods at night.”',
  'So up the hill we go, just for a little while. Fireflies blink in the grass. The moon wears its ring. Bunberry tries his very first howl. It comes out exactly like his snore. Aroo-squeak!',
  'Then Bunberry yawns an enormous yawn. “Lovely. But I think I like my cushion best.” So we walk Bunberry home. {name} ties the ribbon back on, nice and loose, with a goodnight pat.',
  'I trot back to my den under the pine trees and curl my burry tail round my nose. Some nights I will be hungry. But I will always have the moon. My tummy is quiet now. Ahh.',
  'Bunberry snores on his cushion. Wheee-fff. {name} sleeps in the warm farmhouse. And I sleep out here, under the ringed moon. We are each exactly where we belong. Goodnight, everybody. Goodnight.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'My name is Ashby Scrawnshank. I am a wolf, mostly legs and ears, with a tail full of burrs and sticky seeds that I call my collection. And this is my tummy. It does most of the talking, usually at the worst possible moment. GRROWL.',
  'Tonight my tummy smells biscuits. On the porch of Bramblecup Farm, a dog as round as a cushion, in a frilly bib, is snoring like a kettle beside a full, shiny bowl. Wheee-fff. Wheee-fff. Wheee-fff.',
  'I am excellent at tiptoeing. I tiptoe up the garden path without a single sound, past the gnome, past the gate. My tummy, however, is excellent at nothing except noise. GRRROWL! The dog wakes up and hugs his bowl tight.',
  '“Wait!” squeaks the dog. “I’m Bunberry Puddingworth, and these are only plain old biscuits. On Saturday there’s a Moon Feast! Golden pies with crinkly crusts and plum jam oozing out! Come back then, and I’ll save you the very biggest one!”',
  'A feast. With pies. Now, I believe every promise I hear; it is my one great weakness. So I go home and wait. Monday. Tuesday. Wednesday. Thursday. Friday. My tummy grumbles about it the whole week, like a grumpy drum.',
  'On Saturday I comb my tail, which takes ages because of the collection. But the feast is indoors, behind glass. Bunberry waves a sausage roll through the window. “Wolves aren’t allowed inside. Sorry!” Oh. I see. I should have eaten the biscuits.',
  'My tummy growls so loudly that the window rattles, the curtains shiver and a teaspoon jumps off the table. Then the curtain moves, and {name} peeks out in pyjamas, rubbing sleepy eyes and staring right at me.',
  'Out comes a warm plum pie with a crunchy, sugary top. Bunberry pads out behind, ears drooping. “I’m sorry, Ashby. I promised, and I didn’t mean it.” I eat the pie at once, every crumb. Lesson one: eat the pie you’re given.',
  '“Stay and live here!” says Bunberry, cheering up. “A velvet cushion! A bubble bath! Pie every single night!” I picture myself in a lacy bib, round and shiny and full. My tummy purrs. It is very, very tempting.',
  'Then I notice the pink ribbon. It runs from Bunberry’s collar to the porch post, tied in a big floppy bow. “Oh, that’s just my lead,” he says. “I can go anywhere I like. As far as the steps. Mostly.”',
  '“And bath every day, bed at seven sharp, and absolutely no howling, ever.” No howling? I look up at the big, round moon, which is wearing its silver ring tonight, the way it does when it wants to be sung to.',
  '{name} asks, “Would you swap the moon for a cushion?” I think very, very hard. “No, thank you. I’d rather be thin and free.” Bunberry sighs a long sigh. “I’ve never even seen the woods at night.”',
  'So up the hill we go, just for a little while. Fireflies blink in the long grass. The moon wears its ring. Bunberry tries his very first howl. It comes out exactly like his snore. Aroo-squeak! We laugh so much we have to lie down.',
  'Then Bunberry yawns an enormous yawn. “Lovely. Truly. But I think I like my cushion best.” So we walk Bunberry home to the porch. {name} ties the ribbon back on, nice and loose, with a goodnight pat.',
  'I trot back to my den under the pine trees and curl my burry tail round my nose. Some nights I will be hungry, I know. But I will always have the woods, and the moon. My tummy is quiet now. Ahh.',
  'Bunberry snores on his velvet cushion. Wheee-fff. {name} sleeps in the warm farmhouse. And I sleep out here, under the ringed moon. We are each exactly where we belong. Goodnight, everybody. Goodnight, moon. Goodnight.',
];

export default {
  id: 'i-am-ashby-scrawnshank-and-i-will-wait-for-the-pie',
  title: 'I Am Ashby Scrawnshank, and I Will Wait for the Pie (GRROWL)',
  mood: 'bedtime',
  genre: 'fablesYourself',
  voice: 'wry-first-person',
  touches: ['grumpy-heart', 'opposite-pals', 'slow-down'],
  source: {
    tale: 'The Wolf and the Housedog + The Dog and the Sleepy Wolf (wait for the feast)',
    origin: 'Aesop’s Fables (two fables woven together)',
  },
  blurb:
    'Ashby the thin wolf believes every promise, and his tummy growls at all the wrong moments. A round little house dog promises him a feast, then a cushion for life, but there is a pink ribbon on that porch, and a moon that needs howling at. A cosy bedtime story with pie.',
  lesson:
    'A pie in your paw beats a promise, and being free to be yourself is worth more than the comfiest cushion.',
  artStyle:
    'Moonlit ink-and-wash with soft charcoal shadows and glowing gold highlights, like a cosy old storybook at night: Bramblecup Farm with a crooked porch, a warm yellow window, a garden gnome and a lavender hill beyond, under a big round moon with a faint silver ring around it. Palette of midnight blue, slate grey, honey gold and soft rose pink. Ashby Scrawnshank is a thin, lanky grey wolf, all long legs and big ears, with a raggedy tail full of burrs and sticky seed-heads, wry half-closed eyes and a tummy drawn with little rumble lines whenever it growls. Bunberry Puddingworth is a small, very round, velvety brown house dog with soft droopy ears, a white lacy frilled bib and a gold name tag shaped like a pie, tied to the porch post by a long pink ribbon with a big floppy bow; when he snores, little kettle-steam puffs come out. The child wears pyjamas and appears at the farmhouse window and outside. Fireflies are tiny gold dots. Calm, cosy and gently funny, getting darker and softer toward the end.',
  scenes: [
    'Night at the edge of the woods: Ashby the thin wolf with a burr-covered tail, his tummy drawn with rumble lines.',
    'Bramblecup Farm porch: a very round house dog in a lacy bib snoring kettle-steam puffs beside a full biscuit bowl.',
    'Ashby tiptoeing up the garden path past a gnome; GRRROWL lines from his tummy; the dog waking and hugging his bowl.',
    'Bunberry promising a feast, with a thought bubble full of golden pies; Ashby listening with ears up.',
    'Ashby in his den crossing off days on a stone; his tummy grumbling; dreaming of pies.',
    'Saturday: Ashby with a freshly combed tail at a bright window, the feast inside; Bunberry waving a sausage roll through the glass.',
    'Ashby’s tummy rattling the window and a teaspoon falling off the table; the child peeking out in pyjamas.',
    'Outside, the child holding out a warm plum pie; Bunberry with drooping ears saying sorry; Ashby gulping it down.',
    'Bunberry describing cushions and bubble baths; a thought bubble of Ashby in a lacy bib on a velvet cushion.',
    'Close-up of the long pink ribbon running from Bunberry’s collar to the porch post in a floppy bow; Bunberry stopping at the top step.',
    'Ashby looking up at the big moon with its silver ring; Bunberry listing rules.',
    'The child asking Ashby a question under the moon; Ashby shaking his head kindly; Bunberry gazing at the dark woods.',
    'Up on the lavender hill: fireflies, the ringed moon, Bunberry trying a squeaky howl; all three laughing in the grass.',
    'Walking Bunberry home; the child tying the pink ribbon back on loosely; Bunberry yawning hugely.',
    'Ashby curled in his den under pine trees, burry tail over his nose, pie crumbs on his chin, eyes closing.',
    'A split night view: Bunberry asleep on a velvet cushion, the child asleep in the farmhouse, Ashby asleep under the ringed moon.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 7,
      ask: 'A hungry wolf is growling outside the window! What should {name} do: wave hello, or fetch some pie?',
      options: [
        {
          icon: '👋',
          label: 'Wave hello',
          line: '{name} waves hello, then tiptoes outside with a slice of pie.',
        },
        {
          icon: '🥧',
          label: 'Fetch some pie',
          line: '{name} tiptoes straight outside with a slice of pie.',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Bunberry has never seen the woods at night. What should {name} show Bunberry: the fireflies, or the ringed moon?',
      options: [
        {
          icon: '✨',
          label: 'The fireflies',
          line: '{name} unties the pink ribbon, just for a little while, to go and see the fireflies.',
        },
        {
          icon: '🌙',
          label: 'The ringed moon',
          line: '{name} unties the pink ribbon, just for a little while, to go and see the ringed moon.',
        },
      ],
    },
  ],
} satisfies StarterStory;
