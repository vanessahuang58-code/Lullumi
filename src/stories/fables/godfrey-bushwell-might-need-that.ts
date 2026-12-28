import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Ding-ding! Post, {name}!',
  'Dear Fox, tail please?',
  'NO. Love, Fox.',
  'Just a tuft?',
  'NO! Not one hair!',
  'Splosh! Puddle!',
  'Ouch! Burrs!',
  'I can help!',
  'NO. Might need them.',
  'Fluff, fluff, fluff!',
  'Dear Doctor, HELP!',
  'It grows back!',
  'FLUMPH! Stuck!',
  'Pop! Out!',
  'Here, Clemency.',
  'Toasty! Thank you!',
  'Tweet! Thank you!',
  'FREE FLUFF. Ding-ding!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Ding-ding! {name} brings the mail to the woods. Here’s a letter for Godfrey the fox. He never throws anything away.',
  '“Dear Godfrey, I’m a gibbon. That’s a kind of ape. I have no tail, and my back is cold. Can I have some of yours? Love, Clemency.”',
  '“Dear Gibbon, NO! I might need all of my tail. And please stop singing so loud! From Godfrey.”',
  '“Dear Godfrey, Your tail is so big! It drags on the ground. Can I have just one little bit? Love, Clemency.”',
  '“Dear Gibbon, NO! I’d rather drag it in the mud than give you some! From Godfrey.”',
  'Soon Godfrey really does drag it in the mud! Splosh! His big tail falls in a puddle. Now it’s wet and dirty.',
  'Then his tail gets full of burrs. Those are little sticky, prickly balls. Ouch!',
  '“Dear Godfrey, I heard about the burrs. I have very long arms. I can pull them out for you! Love, Clemency.”',
  '“Dear Gibbon, NO, thank you. I might need the burrs. I keep everything! From Godfrey.”',
  'Now it’s spring. {name} comes to Godfrey’s door. Fluff comes out from under it! What’s going on in there?',
  '“Dear Doctor, My fur is falling out! I put it all in sacks. I have thirty-one sacks! HELP! From Godfrey.”',
  '“Dear Godfrey, It’s okay! Foxes lose some fur every spring, when it gets warm. It will grow back. From the Doctor.”',
  'FLUMPH! All the sacks pop open! Now his house is full of fluff, up to the roof. Godfrey is stuck in it!',
  '{name} gets Clemency. She puts her long, long arms down the chimney, and she pulls. POP! Out comes Godfrey!',
  '“Dear Clemency, Thank you! I had too much, and I didn’t want to share it. Here’s a sack of fluff for you. From Godfrey.”',
  '“Dear Godfrey, My granny made me a vest out of the fluff. Now my back is so warm! Love, Clemency.”',
  '“Dear Godfrey, We used your fluff to make our nest. It’s so soft! Love, the little birds.”',
  'Now Godfrey has a new sign. It says FREE FLUFF! Ding-ding! {name} has one more letter for him. It says, “Thank you!”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Ding-ding! {name} is the postie of Tuftwick Wood. Today there is a letter for the den with a sign: MIGHT NEED IT.',
  '“Dear Mr. Bushwell, I am a gibbon with no tail and a chilly back. You have so much tail. May I have a bit? Love, Clemency.”',
  '“Dear Gibbon, NO. My tail is my duster, my pillow and my umbrella. I might need it. Also, stop whooping! Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, gibbons sing in the morning. Sorry. But your tail sweeps the whole lane! Just one tuft? Hopefully, Clemency.”',
  '“Dear Gibbon, I would rather drag my tail through every puddle in the wood than give you one hair. NO. Godfrey.”',
  'So Godfrey does. Splosh! A sign appears on a tree: WHOEVER PUT THIS PUDDLE HERE, PLEASE TAKE IT AWAY.',
  'Next his tail picks up burrs and gets stuck in his door. “Dear Burrs, get off my tail. From a prickly fox.”',
  '“Dear Mr. Bushwell, {name} told me about the burrs. My arms are very long. I could pick them out. Kindly, Clemency.”',
  '“Dear Gibbon, NO, thank you. I might need the burrs. I keep everything. Everything! Godfrey Bushwell.”',
  'Then spring comes. When {name} rings the bell, fluff puffs out under the door. Inside are sacks labelled MIGHT NEED: FUR.',
  '“Dear Doctor Hedgeley, my fur is falling out! I am keeping it all in sacks. I have thirty-one sacks. HELP! Godfrey.”',
  '“Dear Mr. Bushwell, don’t worry. Every spring, foxes shed their thick winter fur. It grows back in autumn. Calmly, Dr. Hedgeley.”',
  'FLUMPH! The sacks burst. Fluff fills the den up to the roof. A note pokes out of the chimney: HELP. STUCK IN FLUFF.',
  'Clemency swings down from the Tall Pine. She reaches her long, long arms down the chimney and pulls. POP! Out comes Godfrey.',
  '{name} asks, “What will you do with all that fluff?” Godfrey thinks. “Dear Clemency, I had too much. Please take a sack.”',
  '“Dear Godfrey, Granny Longreach made your fluff into a vest. My back is toasty! I now whoop at seven, not six. Warmly, Clemency.”',
  'More letters come. “Dear Mr. Bushwell, thank you for the fluff! Our nest is the softest in the wood. Love, the Wrens.”',
  'Godfrey has a new sign: FREE FLUFF. TAKE SOME. Ding-ding! {name} has one more letter. It just says: “Thank you.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Ding-ding! {name} is the postie of Tuftwick Wood, on a red scooter with a bell. Today’s letter goes to the den under the oak. Its sign says: MIGHT NEED IT. KEEP OUT.',
  '“Dear Mr. Bushwell, I am a gibbon. I have very long arms, no tail and a chilly back. Your tail is so big it sweeps the lane. May I have a bit? Love, Clemency Longreach.”',
  '“Dear Gibbon, NO. My tail is my duster, my pillow and my umbrella. I might need all of it. Also, please stop whooping at six o’clock. Yours, keeping everything, Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, sorry. Gibbons sing every morning, it’s what we do. But you have SO much tail. Even one little tuft would warm me. Hopefully yours, Clemency.”',
  '“Dear Gibbon, I would rather drag my tail through every muddy puddle in Tuftwick Wood than give you one single hair. The answer is NO. Yours, keeping every hair, Godfrey.”',
  'And so Godfrey does. Splosh! His tail drags through Gloopmire Puddle. The next day, a sign is nailed to a tree: WHOEVER PUT THIS PUDDLE HERE, PLEASE TAKE IT AWAY.',
  'Next, his muddy tail picks up a hundred burrs and gets stuck in his front door. {name} delivers a note to the bush: “Dear Burrs, get off my tail. From a very prickly fox.”',
  '“Dear Mr. Bushwell, {name} told me about the burrs. My arms are very long and very gentle. I could pick them out for you. Kindly yours, Clemency.”',
  '“Dear Gibbon, NO, thank you. I might need the burrs. I keep everything: string, jam-jar lids, odd socks. EVERYTHING. Yours, keeping it all, Godfrey Bushwell.”',
  'Then spring comes. When {name} rings the bell, fluff puffs out from under the door. Through the window are sacks and sacks, all labelled: MIGHT NEED: FUR.',
  '“Dear Doctor Hedgeley, help! My fur keeps falling out in clumps. I am keeping all of it in sacks, and I now have thirty-one sacks. Worriedly yours, Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, don’t worry. Every spring, foxes shed their thick winter fur, and a thin summer coat is underneath. It grows thick again in autumn. Calmly, Dr. Hedgeley.”',
  'Too late. FLUMPH! All thirty-one sacks burst at once. Fluff fills the den right up to the roof. A note pokes out of the chimney: HELP. STUCK IN FLUFF. GODFREY.',
  'Clemency swings down from the Tall Pine, branch by branch. She reaches her long, long arms all the way down the chimney and pulls. POP! Out comes Godfrey, like a cork.',
  '{name} asks one question. “What will you do with all that fluff?” Godfrey thinks for a long time. Then he writes: “Dear Clemency, I had far more than I needed. Please take a sack.”',
  '“Dear Godfrey, Granny Longreach made your fluff into a vest. My back is toasty at last! Also, I now whoop at seven, not six. Warmly yours, Clemency.”',
  'More letters come. “Dear Mr. Bushwell, thank you for the fluff! Our nest is the softest in the wood. Love, the Wrens (and four eggs).” Godfrey reads it twice.',
  'Godfrey’s sign is new: FREE FLUFF. TAKE SOME. His tail still drags through the puddle, so Clemency carries the end. Ding-ding! The last letter simply says: “Thank you, {name}.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Ding-ding! {name} is the postie of Tuftwick Wood, on a red scooter with a very loud bell. Today’s letter goes to the den under the old oak. Its sign says: MIGHT NEED IT. KEEP OUT. THAT MEANS YOU.',
  '“Dear Mr. Bushwell, I am a gibbon. I have very long arms, no tail at all and a chilly back. Your tail is so big it sweeps the whole lane. May I please have a bit? Love, Clemency Longreach.”',
  '“Dear Gibbon, NO. My tail is my duster, my pillow and my umbrella. I might need every bit of it. Also, please stop whooping at six o’clock in the morning. Yours, keeping everything, Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, sorry about the whooping. Gibbons sing every morning, it’s what we do. But you have SO much tail. Even one little tuft would keep me warm. Hopefully yours, Clemency.”',
  '“Dear Gibbon, I would rather drag my tail through every muddy puddle in Tuftwick Wood than give you one single hair. The answer is still NO. Yours, keeping every last hair, Godfrey Bushwell.”',
  'And so Godfrey does. Splosh! His tail drags right through Gloopmire Puddle. The next morning, a sign is nailed to a tree: WHOEVER PUT THIS PUDDLE HERE, PLEASE TAKE IT AWAY AT ONCE.',
  'Next, his muddy tail picks up a hundred burrs and gets stuck in his own front door. {name} delivers a note to the burr bush: “Dear Burrs, kindly get off my tail. From a very prickly fox.”',
  '“Dear Mr. Bushwell, {name} told me all about the burrs. My arms are very long and very gentle. I could pick them out for you, one by one. Kindly yours, Clemency.”',
  '“Dear Gibbon, NO, thank you. I might need the burrs. I keep everything: string, jam-jar lids, bent spoons, odd socks. EVERYTHING. Yours, keeping it all, Godfrey Bushwell.”',
  'Then spring comes to Tuftwick Wood. When {name} rings the bell, fluff puffs out from under the door like smoke. Through the window are sacks and sacks, all labelled in wobbly letters: MIGHT NEED: FUR.',
  '“Dear Doctor Hedgeley, help! My fur keeps falling out in clumps. I am keeping all of it in sacks, just in case, and I now have thirty-one sacks. Worriedly yours, Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, please don’t worry. Every spring, foxes shed their thick winter fur, and a thinner summer coat is underneath. It grows thick again in autumn. Calmly yours, Dr. Hedgeley.”',
  'Too late. FLUMPH! All thirty-one sacks burst at once. Fluff fills the den right up to the roof. A crumpled note pokes out of the chimney: HELP. STUCK IN FLUFF. MIGHT NEED A HAND. GODFREY.',
  'Clemency swings down from the Tall Pine, branch by branch. She reaches her long, long arms all the way down the chimney, wiggles them about and pulls. POP! Out comes Godfrey, like a cork from a bottle.',
  '{name} asks one question. “What will you do with all that fluff?” Godfrey sits in the lane and thinks for a long time. Then he writes: “Dear Clemency, I had far more than I needed. Please take a sack.”',
  '“Dear Godfrey, Granny Longreach made your fluff into a vest, with pockets for my long arms. My back is toasty at last! Also, I now whoop at seven, not six. Warmly yours, Clemency.”',
  'More letters come. “Dear Mr. Bushwell, thank you for the fluff! Our nest is the softest in the whole wood. Love, the Wrens (and four eggs).” Godfrey reads it twice, then pins it on his wall.',
  'Godfrey’s sign is new: FREE FLUFF. TAKE SOME. His big tail still drags through the puddle, so Clemency carries the end for him. Ding-ding! The very last letter simply says: “Thank you, {name}.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Ding-ding! {name} is the postie of Tuftwick Wood, on a red scooter with a very loud bell. Today’s letter goes to the crowded den under the old oak. Its sign says: MIGHT NEED IT. KEEP OUT. THAT MEANS YOU. ALSO YOU.',
  '“Dear Mr. Bushwell, I am a gibbon. I have very long arms, no tail at all and a chilly back, even when I hug myself twice. Your tail is so big it sweeps the whole lane. May I please have a bit? Love, Clemency Longreach.”',
  '“Dear Gibbon, NO. My tail is my duster, my pillow, my umbrella and my draught stopper. I might need every bit of it. Also, please stop whooping at six o’clock in the morning. Yours, keeping everything, Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, sorry about the whooping. Gibbons sing every morning, it’s simply what we do. But you have SO much tail, and it’s getting muddy. Even one little tuft would keep me warm. Hopefully yours, Clemency.”',
  '“Dear Gibbon, I would rather drag my tail through every muddy puddle in Tuftwick Wood than give you one single hair. The answer is still NO, and it will always be NO. Yours, keeping every last hair, Godfrey Bushwell.”',
  'And so Godfrey does. Splosh! His enormous tail drags right through Gloopmire Puddle. The next morning, a cross sign is nailed to a tree: WHOEVER PUT THIS PUDDLE HERE, PLEASE TAKE IT AWAY AT ONCE. IT IS VERY WET.',
  'Next, his muddy tail picks up a hundred burrs and gets stuck in his own front door, twice. {name} delivers a note to the burr bush: “Dear Burrs, kindly get off my tail. You were not invited. From a very prickly fox.”',
  '“Dear Mr. Bushwell, {name} told me all about the burrs. I’m so sorry. My arms are very long and very gentle. I could pick them out for you, one by one, without a single ouch. Kindly yours, Clemency.”',
  '“Dear Gibbon, NO, thank you. I might need the burrs. I keep everything: string, jam-jar lids, bent spoons, odd socks, a broken kite. EVERYTHING. Yours, keeping it all, Godfrey Bushwell.”',
  'Then spring comes to Tuftwick Wood. When {name} rings the bell, fluff puffs out from under the door like orange smoke. Through the window are sacks and sacks and sacks, all labelled in wobbly letters: MIGHT NEED: FUR.',
  '“Dear Doctor Hedgeley, help! My fur keeps falling out in great big clumps. I am keeping all of it in sacks, just in case I need it, and I now have thirty-one sacks. Worriedly yours, Godfrey Bushwell.”',
  '“Dear Mr. Bushwell, please don’t worry. Every spring, foxes shed their thick winter fur, and a thinner summer coat is waiting underneath. It grows thick again in autumn. You will not need the old fluff. Calmly yours, Dr. Hedgeley.”',
  'Too late. FLUMPH! All thirty-one sacks burst at once. Fluff fills the den right up to the roof, soft and orange and everywhere. A crumpled note pokes out of the chimney: HELP. STUCK IN FLUFF. MIGHT NEED A HAND. GODFREY.',
  'Clemency swings down from the Tall Pine, branch by branch, as fast as she can. She reaches her long, long arms all the way down the chimney, wiggles them about and pulls. POP! Out comes Godfrey, like a cork from a bottle.',
  '{name} asks one question. “What will you do with all that fluff?” Godfrey sits in the lane, covered in it, and thinks for a long time. Then he writes: “Dear Clemency, I had far more than I ever needed. Please take a sack.”',
  '“Dear Godfrey, Granny Longreach made your fluff into a vest, with extra-long armholes. My back is toasty at last! Giving it cost you nothing, and it means everything. Also, I now whoop at seven, not six. Warmly yours, Clemency.”',
  'More letters come. “Dear Mr. Bushwell, thank you for the fluff! Our nest is the softest in the whole wood. Love, the Wrens (and four eggs).” Godfrey reads it twice, then pins it up where his string used to be.',
  'Godfrey’s sign is brand new: FREE FLUFF. TAKE SOME. His big tail still drags through the puddle, so Clemency carries the end for him like a bride’s train. Ding-ding! The very last letter simply says: “Thank you, {name}.”',
];

export default {
  id: 'godfrey-bushwell-might-need-that',
  title: 'Godfrey Bushwell Might Need That (Every Single Hair)',
  mood: 'daytime',
  genre: 'fablesEnough',
  voice: 'letters',
  touches: ['grumpy-heart', 'ask-why'],
  source: { tale: 'The Ape Who Asked the Fox for Some Tail', origin: 'Phaedrus' },
  blurb:
    'Clemency the gibbon has a chilly back. Godfrey the fox has a tail that sweeps the lane and a den full of things he MIGHT NEED. {name}, the postie with the loudest bell in Tuftwick Wood, delivers every grumpy NO, until spring arrives and Godfrey’s fur starts falling out in thirty-one sacks.',
  lesson:
    'When you have more than you need, share some. It costs you nothing and can keep a friend warm.',
  artStyle:
    'Cosy woodland picture-book art in collage and colored pencil: torn kraft paper, scraps of old envelopes and stamps, with every letter shown as a real-looking note pinned to the page in its writer’s own handwriting (Clemency’s tall, loopy writing on pale blue paper; Godfrey’s cramped, cross capitals on the backs of old envelopes; Dr. Hedgeley’s neat print on a prescription pad; the wrens’ tiny scratchy writing on a leaf). Palette of moss green, fox orange, letterbox red and soft cream. Godfrey Bushwell is a lanky, grumpy fox in a patched brown waistcoat with a big brass key on a string around his neck, and a gigantic fluffy tail three times longer than he is that drags behind him through every scene, collecting mud, then burrs, then falling out in tufts. His den under the oak is crammed to the roof with labelled jars, string, odd socks and lids. Clemency Longreach is a small, shivery, silvery-grey gibbon with a pale face ring, round hopeful eyes and arms so long she can hug herself twice; in spring she wears a lumpy orange fluff vest. Dr. Hedgeley is a tidy hedgehog with a doctor’s bag. The child rides a red scooter with a postbag and a shiny bell.',
  scenes: [
    'The child on a red scooter with a postbag, ringing the bell outside a crammed den under an oak; the door sign reads MIGHT NEED IT. KEEP OUT.',
    'Clemency the gibbon at the top of the Tall Pine, hugging herself twice with her very long arms, writing on blue paper; Godfrey’s huge tail sweeping the lane far below.',
    'Godfrey at his doorway reading, using his tail as a pillow and umbrella in little side pictures; his cross reply written on an old envelope.',
    'Clemency whooping at sunrise with her mouth in an O while a cross fox pulls his tail over his ears.',
    'Godfrey writing NO in huge letters, his tail trailing out of the den and down the lane.',
    'Splosh: Godfrey’s tail dragging through Gloopmire Puddle; a cross sign nailed to a tree.',
    'Godfrey with a tail full of burrs, the tip stuck in his own front door; the child posting a note into a burr bush.',
    'Clemency’s kind letter, with a drawing of her long arms gently picking out burrs.',
    'Godfrey surrounded by his piles: string, jam-jar lids, bent spoons, odd socks, a broken kite; a jar labelled BURRS.',
    'Spring blossoms; fluff puffing out under the door like smoke; sacks labelled MIGHT NEED: FUR stacked to the window.',
    'Godfrey, now patchy and worried, counting thirty-one sacks while writing to the doctor.',
    'Dr. Hedgeley the hedgehog reading calmly, with a little chart showing a fox’s thick winter coat and thinner summer coat.',
    'FLUMPH: the den bursting with orange fluff to the roof, fluff spilling out of the windows, a crumpled note poking out of the chimney.',
    'Clemency hanging from the oak by her feet, long arms down the chimney, Godfrey popping out like a cork; the child cheering.',
    'Godfrey sitting in the lane covered in fluff, thinking, then handing a sack to Clemency.',
    'Clemency in a lumpy orange fluff vest, beaming; Granny Longreach with knitting needles behind her.',
    'A wren family in a nest lined with orange fluff, four eggs, a tiny thank-you note on a leaf.',
    'The new sign FREE FLUFF. TAKE SOME; Clemency carrying the end of Godfrey’s tail over the puddle; the child ringing the bell.',
  ],
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      afterPage: 5,
      ask: 'How should {name} deliver that grumpy NO letter to Clemency: with a daisy, or with a joke?',
      options: [
        {
          icon: '🌼',
          label: 'With a daisy',
          line: '{name} tucks a daisy in with the letter, to soften the NO.',
        },
        {
          icon: '😄',
          label: 'With a joke',
          line: '{name} tells Clemency a joke, to soften the NO.',
        },
      ],
    },
    {
      afterPage: 13,
      ask: 'Godfrey is stuck! How should {name} call Clemency: ring the bell, or whoop like a gibbon?',
      options: [
        {
          icon: '🔔',
          label: 'Ring the bell',
          line: 'Ding-ding-ding! {name} rings the bell as loud as it goes.',
        },
        {
          icon: '🐒',
          label: 'Whoop like a gibbon',
          line: '“WHOOP-WHOOP!” calls {name}, up into the trees.',
        },
      ],
    },
  ],
} satisfies StarterStory;
