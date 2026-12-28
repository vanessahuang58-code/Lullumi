import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Clap, clap! Sing, {name}!',
  'Eyes shut. La-LAAA!',
  'On the wall? FLORENTINE!',
  'Grumpy bramble. Hmph.',
  'Wobble, wobble!',
  'FREEZE!',
  'Grab! OUCH!',
  '“You prickled me!”',
  'Eyes shut? Oops.',
  'One prickle out…',
  'Sorry, Brierly.',
  'Nobody dances with me.',
  'Gloves on! Dance!',
  'Eyes open! La-LAAA!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Clap, clap! Stomp, stomp! Here’s Florentine the fox. She loves to sing. {name} sings with her!',
  'Florentine shuts her eyes when she sings. She stands up on her toes. La-la-LAAA! Bump! She walks into a pole.',
  'She climbs up on a wall. Now that’s her stage! Who’s singing on the wall? Say it with me. FLORENTINE!',
  'A bush grows by the wall. His name is Brierly. He’s grumpy, and he’s full of sharp prickles. “Too loud,” he says. Now for verse two!',
  'She sings louder! She goes up on her toes. She shuts her eyes. Wobble, wobble! There’s a pond on the other side of the wall!',
  'Uh-oh! Everybody FREEZE! Florentine wobbles this way. She wobbles that way. She’s going to fall in the pond!',
  'She slips! She can’t see, because her eyes are shut. She grabs the first thing she can. It’s Brierly! OUCH, OUCH, OUCH!',
  '“You hurt me!” says Florentine. “I’m a bush with prickles,” says Brierly. “You grabbed ME.”',
  '“Were your eyes open when you grabbed him?” asks {name}. Florentine thinks. “No,” she says.',
  '{name} pulls out the prickles, very gently. One, two, three. All better!',
  'Florentine looks at the pond. “I didn’t fall in, because you were there. Thank you, Brierly. I’m sorry I was mad.”',
  '“Nobody ever dances with me,” says Brierly. “I’m too prickly.” {name} has an idea. Big, thick gloves!',
  'Florentine puts on the gloves. Now she can hold his hand, and it doesn’t hurt! They dance! Wiggle, stomp, twirl!',
  'One more song, with eyes OPEN! Who’s singing by the wall? FLORENTINE and BRIERLY! Clap, clap!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Clap, clap! Stomp, stomp! Down Tumblestone Lane comes Florentine Trillsby, the singing fox, and {name}, the backing singer. Sing along!',
  'Florentine always sings with her eyes shut, on tiptoe for the high notes. “La-la-LAAA!” Bump. “Sorry, lamppost.”',
  'She hops up onto the old stone wall. It’s her stage! Everybody shout: “Who’s singing on the wall?” “FLORENTINE!”',
  'Beside the wall grows Old Brierly, a grumpy bramble, all prickles and frowns. “Keep it down,” he grumbles. Wiggle prickly fingers!',
  'Verse two! Louder! Tiptoe! Eyes shut! Florentine wobbles along the wall. Behind it is the duck pond, green and squelchy.',
  'Uh-oh. Everybody… FREEZE! Don’t move a whisker. Florentine wobbles left. She wobbles right. She wobbles over the pond…',
  'She slips! With her eyes still shut, she grabs the first thing she touches. It’s Old Brierly. “OUCH! OUCH! OUCH!”',
  '“You PRICKLED me, you mean old bush!” Brierly frowns. “I’m a bramble. Prickles are my whole job. You grabbed me.”',
  '{name} asks a quiet question. “Florentine, were your eyes open when you grabbed?” Florentine thinks. “…No. They weren’t.”',
  '{name} takes out the prickles, gently, one by one, and everyone sings softly: “One prickle out, two prickles out…”',
  'Florentine looks at the squelchy pond. “You caught me, Brierly. Sorry I blamed you. Next time, I’ll look before I grab.”',
  '“Hmph,” says Brierly. “Nobody ever dances with a bramble.” {name} has an idea. The garden shed! Gloves!',
  'Florentine pulls on the big gloves and holds Brierly’s twiggy hand. Wiggle! Stomp! Brierly shares his blackberries.',
  'Last chorus, eyes OPEN! “Who’s singing by the wall?” “FLORENTINE… and BRIERLY!” “Hmph-hmph,” sings Brierly, very low. Clap, clap!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Clap, clap! Stomp, stomp! Down Tumblestone Lane comes Florentine Trillsby, the singing fox, with a daisy behind each ear, and {name}, the backing singer. Ready? Sing along!',
  'Florentine always sings with her eyes shut tight, up on tiptoe for the high notes. “La-la-LAAA!” Bump. “Sorry, lamppost.” Bump. “Sorry, postbox.” She is very polite to things she bumps.',
  'She hops up onto the old stone wall. It’s her stage! Now everybody shout it with me: “Who’s singing on the wall?” “FLORENTINE!” Clap, clap, stomp!',
  'Beside the wall grows Old Brierly, a grumpy bramble, all prickles and frowns and tangles. “Keep it down,” he grumbles. “Some of us are growing.” Wiggle your fingers like prickles!',
  'Verse two! Louder! Tiptoe! Eyes shut! Florentine wobbles along the top of the wall. On the far side is the duck pond, green and squelchy and full of very surprised ducks.',
  'Uh-oh. Everybody… FREEZE! Don’t move a whisker. Florentine wobbles left. She wobbles right. She wobbles right out over the squelchy pond, still singing, eyes still shut…',
  'She slips! With her eyes still shut, she grabs the very first thing she touches. It’s Old Brierly. “OUCH! OUCH! OUCH!” Prickles in her paws. Prickles in her tail.',
  '“You PRICKLED me, you mean old bush!” Brierly frowns his twiggiest frown. “I’m a bramble. Prickles are my whole job. I didn’t grab you. You grabbed me.”',
  '{name} asks one quiet question. “Florentine, were your eyes open when you grabbed?” Florentine thinks for a long time. “…No,” she says. “They weren’t. They never are.”',
  '{name} takes the prickles out, gently, one by one, and everyone sings a soft, slow verse to help: “One prickle out, two prickles out, three prickles out, all better!”',
  'Florentine looks down at the squelchy pond. “You caught me, Brierly. I’d be all gloopy now. I’m sorry I blamed you. Next time, I’ll look before I grab.”',
  '“Hmph,” says Brierly, looking away. “Doesn’t matter. Nobody ever dances with a bramble, anyway.” {name} has an idea and runs to the garden shed. Gloves!',
  'Florentine pulls on the big gloves and holds Brierly’s twiggy hand. Wiggle! Stomp! Twirl! Brierly is a surprisingly good dancer, and he shares his blackberries with everyone.',
  'Last chorus, eyes wide OPEN! “Who’s singing by the wall?” “FLORENTINE… and BRIERLY!” “Hmph-hmph,” sings Brierly, very low, like a big bass drum. Clap, clap, stomp!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Clap, clap! Stomp, stomp! Down Tumblestone Lane comes Florentine Trillsby, the singing fox, with a daisy behind each ear, and {name}, the very best backing singer. Ready? Warm up your voices. Everybody sing along!',
  'Florentine always sings with her eyes shut tight, up on tiptoe for the high notes. “La-la-LAAA!” Bump. “Sorry, lamppost.” Bump. “Sorry, postbox.” She is very polite to the things she bumps into.',
  'She hops up onto the old stone wall. It’s her stage! Now everybody shout it with me, nice and loud, so the whole lane can hear: “Who’s singing on the wall?” “FLORENTINE!” Clap, clap, stomp!',
  'Beside the wall grows Old Brierly, a grumpy bramble, all prickles and frowns and tangles. “Keep it down,” he grumbles. “Some of us are trying to grow in peace.” Wiggle your fingers like prickles!',
  'Verse two! Louder! Tiptoe! Eyes shut! Florentine wobbles along the top of the wall. On the far side is the duck pond, green and squelchy and full of very surprised ducks. Quack?',
  'Uh-oh. Everybody… FREEZE! Don’t move a whisker. Florentine wobbles left. She wobbles right. She wobbles right out over the squelchy duck pond, still singing, with her eyes still shut tight…',
  'She slips! With her eyes still shut, she grabs the very first thing she touches. It’s Old Brierly. “OUCH! OUCH! OUCH!” Prickles in her paws. Prickles in her tail. Prickles in places she didn’t know she had.',
  '“You PRICKLED me, you mean old bush!” Brierly frowns his very twiggiest frown. “I’m a bramble. Prickles are my whole job. I’ve had them all my life. I didn’t grab you, fox. You grabbed me.”',
  '{name} asks one quiet question. “Florentine, were your eyes open when you grabbed?” Florentine thinks for a long, long time, swishing her prickly tail. “…No,” she says. “They weren’t. They never really are.”',
  '{name} takes the prickles out, gently, one by one, and everyone sings a soft, slow verse to help it go easy: “One prickle out, two prickles out, three prickles out, and that’s all better!”',
  'Florentine looks down at the squelchy pond, and the ducks look back up at her. “You caught me, Brierly. I’d be all gloopy without you. I’m sorry I blamed you. Next time, I’ll look before I grab.”',
  '“Hmph,” says Brierly, looking away. “Doesn’t matter. Nobody ever dances with a bramble, anyway. Not once. Not ever.” {name} has an idea and dashes to the garden shed. Gloves!',
  'Florentine pulls on the big gloves and holds Brierly’s twiggy hand. Wiggle! Stomp! Twirl! Brierly turns out to be a surprisingly good dancer, and he shares his juicy blackberries with everyone.',
  'Last chorus, eyes wide OPEN! “Who’s singing by the wall?” “FLORENTINE… and BRIERLY!” “Hmph-hmph,” sings Brierly, very low, like a big bass drum. Clap, clap, stomp! And… FREEZE!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Clap, clap! Stomp, stomp! Down Tumblestone Lane comes Florentine Trillsby, the singing fox, with a daisy tucked behind each ear, and {name}, the very best backing singer. Ready? Warm up your voices and your clapping hands. Everybody sing along!',
  'Florentine always sings with her eyes shut tight, up on tiptoe for the high notes. “La-la-LAAA!” Bump. “Sorry, lamppost.” Bump. “Sorry, postbox.” She is extremely polite to every single thing she bumps into, even the puddles.',
  'She hops up onto the old stone wall at the end of the lane. It’s her stage! Now everybody shout it with me, nice and loud: “Who’s singing on the wall?” “FLORENTINE!” Clap, clap, stomp! One more time, even louder!',
  'Beside the wall grows Old Brierly, a grumpy bramble, all prickles and frowns and tangles. “Keep it down,” he grumbles. “Some of us are trying to grow in peace and quiet.” Wiggle your fingers like prickles! Now frown like a bramble!',
  'Verse two! Louder! Tiptoe! Eyes shut! Florentine wobbles along the narrow top of the wall. On the far side is the duck pond, green and squelchy and full of very surprised ducks, who stop paddling to stare. Quack?',
  'Uh-oh. Everybody, stop… and FREEZE! Don’t move a whisker. Not even a toe. Florentine wobbles left. She wobbles right. She wobbles right out over the squelchy duck pond, still singing, with her eyes still shut tight. Oh, dear…',
  'She slips! With her eyes still shut, she grabs the very first thing she touches. It’s Old Brierly. “OUCH! OUCH! OUCH!” Prickles in her paws. Prickles in her tail. Prickles in places she didn’t know she had.',
  '“You PRICKLED me, you mean old bush!” Brierly frowns his very twiggiest frown. “I’m a bramble. Prickles are my whole job. I’ve had them all my life. I didn’t grab you, fox. You grabbed me. With both paws.”',
  '{name} asks one quiet question. “Florentine, were your eyes open when you grabbed?” Florentine thinks for a long, long time, swishing her prickly tail. “…No,” she says, very quietly. “They weren’t. They never really are, when I sing.”',
  '{name} takes the prickles out, gently, one by one, and everyone sings a soft, slow verse to help it go easy: “One prickle out, two prickles out, three prickles out, and that’s all better!” Florentine sniffs bravely.',
  'Florentine looks down at the squelchy pond, and at the ducks looking back up at her. “You caught me, Brierly. I’d be all gloopy without you. I’m sorry I blamed you. Next time, I’ll look before I grab.”',
  '“Hmph,” says Brierly, looking away. “Doesn’t matter. Nobody ever dances with a bramble, anyway. Not once. Not in a hundred summers.” {name} has a very good idea and dashes off to the little red garden shed. Gloves!',
  'Florentine pulls on the big gloves and holds Brierly’s twiggy hand. Wiggle! Stomp! Twirl! Brierly turns out to be a surprisingly graceful dancer, and he shares his juicy blackberries with everyone watching, even the ducks.',
  'Last chorus, eyes wide OPEN! “Who’s singing by the wall?” “FLORENTINE… and BRIERLY!” “Hmph-hmph,” sings Brierly, very low, like a big bass drum, and he is almost smiling. The ducks quack along. Clap, clap, stomp! And… FREEZE!',
];

export default {
  id: 'florentine-trillsby-grabs-the-prickliest-thing',
  title: 'Florentine Trillsby Grabs the Prickliest Thing',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'sing-along',
  touches: ['dance-break', 'shout-along', 'grumpy-heart'],
  source: { tale: 'The Fox and the Bramble', origin: "Aesop's Fables (Townsend no. 287)" },
  blurb:
    'Florentine the fox sings with her eyes shut, which is lovely, until she is wobbling on a wall over a duck pond and grabs the first thing she touches. Ouch! Clap, stomp and FREEZE as {name} asks the question that makes a grumpy bramble’s day.',
  lesson: 'Look before you grab, and don’t blame others for what you chose to do.',
  artStyle:
    'Joyful risograph-style prints with bold, slightly offset layers of coral, teal, sunflower yellow and blackberry purple on cream paper, musical notes and clap-and-stomp action marks dancing across every page. A cobbled lane with a low, mossy stone wall, a green duck pond behind it, a little red garden shed, and a pale daytime moon. Florentine Trillsby is a slim orange-red fox with a white-tipped bushy tail, a daisy behind each ear and her eyes squeezed shut whenever she sings, always up on tiptoe. Old Brierly is a big, tangly bramble bush with a craggy bark face, bushy twig eyebrows, purple blackberries and lots of small cartoon prickles, frowning until the dance. Three small, astonished ducks watch from the pond. The gloves are huge and floppy. Loud, bouncy and kind.',
  scenes: [
    'Florentine the fox with daisies behind her ears strutting down a cobbled lane with the child, both clapping.',
    'Florentine singing on tiptoe with her eyes shut, bumping into a lamppost and apologising to it.',
    'Florentine on top of the mossy stone wall like a stage; big shout-along letters.',
    'Old Brierly the grumpy bramble beside the wall, frowning with twig eyebrows; prickly finger wiggles.',
    'Florentine wobbling along the wall top; on the far side, a green squelchy duck pond with surprised ducks.',
    'A big FREEZE: the child frozen mid-clap; Florentine leaning far out over the pond.',
    'Florentine slipping and grabbing Brierly with eyes shut; OUCH bursts; ducks gasping.',
    'Florentine pointing crossly at Brierly; Brierly frowning back, unbothered.',
    'The child asking a quiet question; Florentine thinking, her tail full of little prickles.',
    'The child gently taking out prickles one by one while musical notes float softly.',
    'Florentine looking down at the pond and saying sorry to Brierly.',
    'Brierly looking away, lonely; the child dashing to a little red garden shed.',
    'Florentine in huge floppy gloves dancing hand in twiggy hand with Brierly; blackberries shared.',
    'The last chorus: Florentine with eyes wide open, Brierly singing low, ducks quacking along, everyone frozen mid-stomp.',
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
      ask: 'How should {name} keep the beat for verse two: big claps or big stomps?',
      options: [
        {
          icon: '👏',
          label: 'Big claps',
          line: '{name} keeps the beat with big claps. Clap, clap, clap!',
        },
        {
          icon: '🦶',
          label: 'Big stomps',
          line: '{name} keeps the beat with big stomps. Stomp, stomp, stomp!',
        },
      ],
    },
    {
      afterPage: 12,
      ask: 'Which gloves should {name} bring from the shed: big green garden gloves, or puffy oven gloves shaped like fish?',
      options: [
        {
          icon: '🧤',
          label: 'Green garden gloves',
          line: '{name} brings big green garden gloves. Flop, flop!',
        },
        {
          icon: '🐟',
          label: 'Fishy oven gloves',
          line: '{name} brings puffy oven gloves shaped like fish. Flop, flop!',
        },
      ],
    },
  ],
} satisfies StarterStory;
