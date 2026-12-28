import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'WOLF!!! From Jory.',
  'HA HA! Joke!',
  'WOLF!!! Again?',
  'Dear Auntie… Wolstan.',
  'Twenty-one sheep???',
  'I AM A SHEEP.',
  'REAL WOLF!!!',
  'Nice try, Jory.',
  '{name} believes Jory!',
  'A loose thread!',
  'Unravel! Oh. Hello.',
  'Sorry. Wolstan.',
  'Sorry. Jory.',
  'We forgive you.',
  'Wolf knits jumpers!',
  'True news, {name}!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '“WOLF!!! Come quick!!! From Jory.” Jory takes care of the sheep up in Top Field. {name} takes his note to the village.',
  'Everyone runs up the hill to help! But there’s no wolf. Just a note: “HA HA! It was a JOKE!!! From Jory.”',
  'The next day he writes, “WOLF!!! Really!!!” They all run up again. No wolf! Now they’re mad at Jory.',
  '{name} has another letter. “Dear Auntie, I made some clothes that look like a sheep! From Wolstan.” Hmm. Who’s Wolstan?',
  'Jory counts his sheep. He writes, “We have twenty sheep. But I just counted twenty-one???”',
  'One sheep has a sign on: “HELLO. I AM A SHEEP. BAA.” But it has a long, gray tail!',
  'It eats up all the oatcakes, very fast. Jory writes, “It’s a REAL WOLF!!! Please come!!!”',
  'The village writes back, “Nice try, Jory.” They think it’s one more joke. So nobody comes.',
  '{name} thinks about that letter from Wolstan. He made clothes that look like a sheep! So it really IS a wolf! {name} jumps on a bike.',
  'Now {name} is up on the hill too. One of the sheep has a bit of wool hanging down.',
  'A little lamb pulls on it. The wool comes off, more and more! And there’s a wolf! “Oh,” he says. “Hello.”',
  'He writes a note: “I’m sorry I ate the oatcakes. I was hungry and cold. From Wolstan. I’m not a sheep.”',
  'Jory writes a note too: “I’m sorry I made up a wolf. When he was real, nobody believed me. I’ll just write true things now.”',
  'The village writes back, “Dear Jory, if you tell the truth, we’ll believe you again. And here’s a pie!”',
  'Now there’s a new sign: “Wolstan makes warm sweaters! He’s a real wolf. You can pay him with oatcakes.”',
  'Jory has a new note: “This is true! We have twenty sheep, one nice wolf, and {name}, who brings the best letters!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'The first note flutters down from Top Field: “WOLF!!! COME QUICK!!! From Jory.” {name}, the postie, rushes it to the village.',
  'Everyone runs up the hill. No wolf. Just a note on the gate: “HA HA HA!!! JOKE!!! From Jory.”',
  'Next day: “WOLF!!! REALLY THIS TIME!!!” Up they run again. No wolf. The baker writes back: “Not funny. Mrs Crumpwell.”',
  'A letter in {name}’s bag says: “Dear Auntie Snarlotte, I have knitted a sheep costume. Love, Wolstan.” The envelope says: From a Sheep.',
  'Jory’s note to himself: “Twenty sheep. Twenty-one??? We only HAVE twenty!!!” He counts again. Still twenty-one.',
  'A sign hangs on one sheep: “HELLO. I AM A SHEEP. BAA. (A NORMAL ONE.)” Its tail is long and grey.',
  'Sunday. The honey oatcakes arrive. One sheep gobbles very fast. Jory writes: “REAL WOLF!!! EATING THE OATCAKES!!! PLEASE COME!!!”',
  'The note comes back: “Nice try, Jory. Love, Lower Bleating.” Nobody comes. Jory writes one tiny note: “Please?”',
  '{name} remembers the letter from “a Sheep.” Sheep can’t write! {name} jumps on the post bike and pedals up the hill.',
  'At Top Field, {name} spots a loose woolly thread hanging from the gobbling sheep. Somebody never tidied the ends.',
  '{name} hands the thread to a lamb. The lamb trots off. The costume unravels, round and round. “Oh,” says the wolf. “Hello.”',
  'A note: “Dear everyone, Sorry about the oatcakes. I was cold and hungry. Very sorry. Wolstan (not a sheep).”',
  'A note: “Dear Lower Bleating, I am sorry I fibbed. So my true WOLF looked like a joke. Only true notes now. Jory.”',
  'A reply: “Dear Jory, we will believe you again, one true note at a time. Here is a pie. Lower Bleating.”',
  'A new sign: “Wolstan’s Woolly Jumpers. Real wolf. Real jumpers. Paid in oatcakes.” The sheep stay warm. So does Wolstan.',
  'Jory’s last note has just one exclamation mark: “True news. Twenty sheep, one friendly wolf, and {name}, the best postie!”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'A paper note flutters down from Top Field: “WOLF!!! COME QUICK!!! VERY BIG TEETH!!! From Jory, the shepherd.” {name}, the village postie, grabs it and rushes it to Lower Bleating.',
  'Everyone runs up the hill with buckets and brooms. No wolf. Just Jory, giggling, and a note on the gate: “HA HA HA!!! JOKE!!! GOT YOU!!! From Jory.”',
  'Next day: “WOLF!!! REALLY THIS TIME!!! HUGE!!!” Up they all run again, puffing. No wolf. The baker writes back: “Not funny, Jory. My buns got burnt. Mrs Crumpwell.”',
  'A letter in {name}’s post bag says: “Dear Auntie Snarlotte, I have knitted a sheep costume. Sunday, I shall eat the sheep’s honey oatcakes. Love, Wolstan.” The envelope says: From a Sheep.',
  'Jory’s note to himself: “Count the sheep. Twenty. Twenty-one??? We only HAVE twenty!!!” He counts again, very slowly, with his finger. Still twenty-one. Strange.',
  'A cardboard sign hangs on one sheep: “HELLO. I AM A SHEEP. BAA. (A NORMAL ONE.)” Its wool is a bit lumpy. Its tail is long and grey and swishy.',
  'Sunday. The bucket of honey oatcakes arrives. One sheep gobbles them very fast. Jory scribbles: “REAL WOLF!!! EATING THE OATCAKES!!! TRULY!!! PLEASE COME!!!”',
  '{name} carries the note down, and the answer back up: “Nice try, Jory. Love, Lower Bleating.” Nobody comes. Jory writes one tiny note: “Please?”',
  '{name} remembers the strange envelope. From a Sheep? Sheep can’t write! “I believe Jory,” says {name}, jumping on the post bike and pedalling up the hill.',
  'At Top Field, {name} spots a loose woolly thread dangling from the gobbling sheep. Somebody knitted a whole costume and never tidied up the ends.',
  '{name} hands the end of the thread to a lamb. The lamb trots off, and the costume unravels, round and round and round. “Oh,” says the wolf, in his vest. “Hello.”',
  'A note: “Dear everyone, I am sorry about the oatcakes, and the costume, and the sign. I was cold and hungry. I should have asked. Wolstan (not a sheep).”',
  'A note: “Dear Lower Bleating, I am sorry I fibbed. Because of my jokes, my true WOLF looked like a joke too. Only true notes from now on. Jory.”',
  'A reply: “Dear Jory, we will believe you again, one true note at a time. Here is a pie. Mrs Crumpwell made it. It is not burnt. Love, Lower Bleating.”',
  'A new sign at Top Field: “Wolstan’s Woolly Jumpers. Real wolf. Real jumpers. Paid in oatcakes.” The sheep stay warm all winter. So does Wolstan.',
  'Jory’s last note has just one exclamation mark: “True news. Twenty sheep, one friendly wolf, and {name}, the best postie in Lower Bleating!”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'A paper note flutters down from Top Field: “WOLF!!! COME QUICK!!! VERY BIG TEETH!!! From Jory, the shepherd.” {name}, the village postie, grabs it and rushes it down to Lower Bleating as fast as possible.',
  'Everyone runs up the hill with buckets, brooms and one frying pan. No wolf. Just Jory, giggling, and a note pinned on the gate: “HA HA HA!!! JOKE!!! GOT YOU!!! From Jory.”',
  'Next day: “WOLF!!! REALLY THIS TIME!!! HUGE!!!” Up they all run again, puffing and panting. No wolf. The baker writes back: “Not funny, Jory. My buns got burnt. Mrs Crumpwell.”',
  'A letter in {name}’s post bag says: “Dear Auntie Snarlotte, I have knitted a sheep costume. On Sunday, I shall eat the sheep’s honey oatcakes. Love, Wolstan.” The envelope just says: From a Sheep.',
  'Jory’s note to himself: “Count the sheep. Twenty. Twenty-one??? We only HAVE twenty!!!” He counts again, very slowly, with his finger. Still twenty-one. Strange. He does not tell anyone.',
  'A cardboard sign hangs on one sheep: “HELLO. I AM A SHEEP. BAA. (A NORMAL ONE.)” Its wool is a bit lumpy. Its ears are a bit pointy. Its tail is long and grey and swishy.',
  'Sunday. The bucket of honey oatcakes arrives. One sheep pushes to the front and gobbles them very fast. Jory scribbles: “REAL WOLF!!! EATING THE OATCAKES!!! TRULY!!! PLEASE COME!!!”',
  '{name} carries the note down, and the answer back up: “Nice try, Jory. We are busy. Love, Lower Bleating.” Nobody comes. Jory writes one tiny note, with no capitals at all: “Please?”',
  '{name} remembers the strange envelope. From a Sheep? Sheep can’t write letters! “I believe Jory,” says {name}, jumping on the red post bike and pedalling up the hill.',
  'At Top Field, {name} spots a loose woolly thread dangling from the gobbling sheep. Somebody knitted a whole sheep costume, very nicely, and never tidied up the ends.',
  '{name} hands the end of the thread to a lamb. The lamb trots off, and the costume unravels, round and round and round. “Oh,” says the wolf, standing in his vest. “Hello.”',
  'A note: “Dear everyone, I am sorry about the oatcakes, and the costume, and the sign. I was cold and hungry. I should have just asked. Yours, Wolstan (not a sheep, never was).”',
  'A note: “Dear Lower Bleating, I am sorry I fibbed. Because of my silly jokes, my true WOLF looked like a joke too. Only true notes from now on. Promise. Jory.”',
  'A reply: “Dear Jory, we will believe you again, one true note at a time. Here is a pie. Mrs Crumpwell made it. It is not burnt. Love from all of us in Lower Bleating.”',
  'A new sign at Top Field: “Wolstan’s Woolly Jumpers. Real wolf. Real jumpers. Ends tidied. Paid in oatcakes.” The sheep stay warm all winter. So does Wolstan.',
  'Jory’s last note has just one exclamation mark, and it is true: “News from Top Field. Twenty sheep, one friendly wolf, and {name}, the best postie in Lower Bleating!”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'A paper note flutters down from Top Field: “WOLF!!! COME QUICK!!! VERY BIG TEETH!!! From Jory, the shepherd.” Jory always writes in capitals. {name}, the village postie, grabs it and rushes it down to Lower Bleating as fast as possible.',
  'Everyone runs up the hill with buckets, brooms and one frying pan. No wolf. Just Jory, giggling behind a rock, and a note pinned on the gate: “HA HA HA!!! JOKE!!! GOT YOU!!! From Jory.” Nobody laughs.',
  'Next day: “WOLF!!! REALLY THIS TIME!!! HUGE!!!” Up they all run again, puffing and panting. No wolf. Just giggling. The baker writes back: “Not funny, Jory. My buns got burnt. Do not do that again. Mrs Crumpwell.”',
  'A letter in {name}’s post bag says: “Dear Auntie Snarlotte, I have knitted a sheep costume. It is lovely. On Sunday, I shall eat the sheep’s honey oatcakes. Love, Wolstan.” The envelope just says: From a Sheep.',
  'Jory’s note to himself: “Count the sheep. Twenty. Twenty-one??? We only HAVE twenty!!!” He counts again, very slowly, with his finger. Still twenty-one. Strange. He does not tell anyone, in case they think it is another joke.',
  'A cardboard sign hangs on one sheep: “HELLO. I AM A SHEEP. BAA. (A NORMAL ONE.)” Its wool is a bit lumpy. Its ears are a bit pointy. Its tail is long and grey and swishy. It hums while it eats grass.',
  'Sunday. The bucket of honey oatcakes arrives. One sheep pushes to the front and gobbles them very fast, crumbs everywhere. Jory scribbles: “REAL WOLF!!! EATING THE OATCAKES!!! TRULY!!! PLEASE COME!!!” It looks exactly like his jokes.',
  '{name} carries the note down, and the answer back up: “Nice try, Jory. We are busy. Love, Lower Bleating.” Nobody comes. Jory sits on the wall and writes one tiny note, with no capitals at all: “Please?”',
  '{name} remembers the strange envelope. From a Sheep? Sheep can’t write letters! They can’t even hold pencils. “I believe Jory,” says {name}, jumping on the red post bike and pedalling up the hill as fast as possible.',
  'At Top Field, {name} spots a loose woolly thread dangling from the gobbling sheep. Somebody knitted a whole sheep costume, very nicely indeed, with cable stitch, and never tidied up the ends.',
  '{name} hands the end of the thread to a lamb. The lamb trots happily off across the field, and the costume unravels, round and round and round. “Oh,” says the wolf, standing in his stripy vest. “Hello.”',
  'A note: “Dear everyone, I am sorry about the oatcakes, and the costume, and the sign. I was cold and hungry, and I thought nobody would share with a wolf. I should have just asked. Yours, Wolstan (not a sheep, never was).”',
  'A note: “Dear Lower Bleating, I am sorry I fibbed. Because of my silly jokes, my true WOLF looked like a joke too, and nobody came. I understand why. Only true notes from now on. Promise. Jory.”',
  'A reply: “Dear Jory, we will believe you again, one true note at a time. Trust grows back slowly, like wool. Here is a pie. Mrs Crumpwell made it. It is not burnt. Love from all of us in Lower Bleating.”',
  'A new sign at Top Field: “Wolstan’s Woolly Jumpers. Real wolf. Real jumpers. Ends tidied. Paid in oatcakes.” Wolstan knits by the gate every day. The sheep stay warm all winter. So does Wolstan.',
  'Jory’s last note has just one exclamation mark, and every word of it is true: “News from Top Field. Twenty sheep, one friendly wolf, one pie, and {name}, the very best postie in Lower Bleating!”',
];

export default {
  id: 'wolf-really-this-time-love-jory-fibbins',
  title: 'WOLF!!! Really This Time!!! (Love, Jory Fibbins)',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'letters',
  touches: ['grumpy-heart', 'kind-heroes'],
  source: {
    tale: "The Shepherd's Boy and the Wolf + The Wolf in Sheep's Clothing",
    origin: "Aesop's Fables (two fables woven together)",
  },
  blurb:
    'Jory writes “WOLF!!!” notes for fun until nobody in Lower Bleating believes a word. So when a lumpy sheep with a long grey tail starts gobbling the Sunday oatcakes, only {name}, the village postie, remembers a very odd envelope.',
  lesson:
    'If you fib, people stop believing you even when you tell the truth, and not everyone who looks like a sheep is one.',
  artStyle:
    'Cosy mixed-media collage built from real-looking paper: torn notebook pages, brown envelopes, stamps, string and cardboard signs laid over soft watercolor hills, so every page shows the note or letter itself big and clear beside the scene. Palette of grass green, sky blue, postbox red and warm oatmeal, with a small daytime moon over Top Field and the stone cottages of Lower Bleating at the bottom of the hill. Jory Fibbins is a skinny, freckled shepherd boy with a shock of black hair, a striped jumper and a stubby pencil, whose notes are all wobbly capitals and far too many exclamation marks. Wolstan is a tall, thin grey wolf with a long swishy tail, droopy kind eyes and a stripy vest; in disguise he wears a lumpy, hand-knitted cream sheep costume with pointy ear-holes and one loose thread dangling at the back. Mrs Crumpwell is a round baker in a floury apron. The child rides a red post bike with a big satchel.',
  scenes: [
    'A paper note fluttering down the hill; the child on a red post bike catching it.',
    'Villagers with buckets, brooms and a frying pan at the top field gate; Jory giggling; the “JOKE!!!” note pinned up.',
    'Villagers puffing up the hill again; Mrs Crumpwell holding a tray of burnt buns and a cross reply.',
    'The child’s satchel with a letter to Auntie Snarlotte peeking out, the envelope marked “From a Sheep”.',
    'Jory counting sheep with his finger; twenty-one sheep, one of them lumpy.',
    'Close-up of the lumpy sheep with a cardboard “I AM A SHEEP” sign, pointy ears and a long grey tail.',
    'The oatcake bucket; the lumpy sheep gobbling with crumbs flying; Jory scribbling a frantic note.',
    'Jory sitting on the wall writing a tiny “Please?” note; the reply “Nice try” beside him.',
    'The child pedalling the red post bike up the hill, remembering the envelope in a thought bubble.',
    'The child pointing at a loose woolly thread dangling from the lumpy sheep.',
    'A lamb trotting away with the thread as the costume unravels; Wolstan standing in a stripy vest, embarrassed.',
    'Wolstan’s neat, sorry note, signed with a pawprint.',
    'Jory’s calm, careful sorry note, written with almost no capitals.',
    'The village’s reply with a golden, not-burnt pie from Mrs Crumpwell.',
    'Wolstan knitting jumpers by the gate under his new sign; sheep wearing cosy jumpers.',
    'Jory’s last note with one exclamation mark; Jory, Wolstan, twenty sheep and the child sharing pie on Top Field.',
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
      ask: 'What should {name} write back to Jory: “Please stop fibbing,” or “Fibs make people sad”?',
      options: [
        {
          icon: '✋',
          label: 'Please stop fibbing',
          line: '{name} writes, “Please stop fibbing.” Jory just giggles.',
        },
        {
          icon: '😢',
          label: 'Fibs make people sad',
          line: '{name} writes, “Fibs make people sad.” Jory just giggles.',
        },
      ],
    },
    {
      afterPage: 9,
      ask: 'How should {name} ride up to Top Field: ring the bike bell, or go quiet and sneaky?',
      options: [
        {
          icon: '🔔',
          label: 'Ring the bell',
          line: 'Ring, ring! {name} whizzes up the hill to Top Field.',
        },
        {
          icon: '🤫',
          label: 'Quiet and sneaky',
          line: 'Shh! {name} tiptoes the bike up to Top Field.',
        },
      ],
    },
  ],
} satisfies StarterStory;
