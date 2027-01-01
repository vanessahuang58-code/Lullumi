import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Borrow. Bring back!',
  '“May I borrow?”',
  '“Who promises?”',
  '“Sweetpaw will!”',
  '“Absolutely! Nearly always.”',
  '{name} reads: not back!',
  '“OUT. Back soon-ish.”',
  '“Gone running!”',
  '“No oats. Sorry.”',
  '“HUMPH!” Jingle, jingle.',
  '“Look UP, Hartley!”',
  '“Oh! Seven things!”',
  '“Sorry. Here!”',
  '“One small bag.”',
  'Run, Hartley, run!',
  '“Thank you, {name}!”',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} helps at the Lending Shed. You can borrow things here, but you have to bring them back! Everything has a little bell on it. Jingle!',
  '“Dear Mrs Woolhouse, I’m Hartley the deer. Can I borrow some oats for my big race?”',
  '“Dear Hartley, That’s a lot of oats. What if you don’t bring them back? Who will promise for you? From Mrs Woolhouse.”',
  '“Dear Mrs Woolhouse, Mr Sweetpaw the wolf will! If I don’t bring them back, he will. From Hartley.”',
  '“Dear Mrs Woolhouse, Yes, I promise! I almost always do what I say. From Mr Sweetpaw.” The letter is very curly. But almost always? Hmm.',
  '{name} looks in the big book. Hartley took a kite, a teapot and an umbrella. He didn’t bring them back! Sweetpaw still has a ladder!',
  '{name} goes to talk to Sweetpaw. But there’s a note on his door. “I’m out. I’ll be back… some day.”',
  '{name} goes to talk to Hartley. There’s a note on his tree too. “I’m out running! I’ll be back Tuesday. Maybe.”',
  '“Dear Hartley, I can’t find you, and I can’t find Sweetpaw. So those aren’t good promises. No oats. From Mrs Woolhouse.”',
  '“HUMPH! I ALWAYS bring things back!” writes Hartley. “And why do I jingle when I walk?”',
  '{name} knows why! “Dear Hartley, Look UP. Love, {name}.”',
  '“Oh dear! I looked up. Your kite, your teapot and your umbrella are stuck on my antlers! I didn’t know! From Hartley.”',
  'Hartley walks back to the shed with everything. Then Sweetpaw brings back the ladder too! “I’m sorry,” he says.',
  '“Dear Hartley, Now I can see you keep your promise. Here’s a small bag of oats. Please bring back the bag!”',
  'It’s time for the race! Hartley runs so fast that he wins! Then he runs right to the shed with the bag.',
  '“Dear {name}, Everything is back now. You helped him look up. Thank you! From Mrs Woolhouse.”',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'On Bramblebank Hill, a sign says: “LENDING SHED. BORROW IT. BRING IT BACK.” {name} ties a tiny bell tag on everything. Jingle!',
  '“Dear Mrs Woolhouse, may I borrow a sack of oats for the Hill Race? In a dash, Hartley the stag.”',
  '“Dear Hartley, a whole sack is a lot. Who will promise for you? Carefully yours, Mrs Woolhouse.”',
  '“Dear Mrs W, Mr Sweetpaw the wolf will promise! If I don’t bring it back, he will. In a dash, Hartley.”',
  '“Dear Madam, I promise, absolutely and completely! Your friend (nearly always), Mr Sweetpaw.” The writing is very, very curly.',
  '{name} opens the Shed’s big book. Hartley borrowed a kite, a teapot and an umbrella. Sweetpaw borrowed a ladder. Never returned!',
  '“Dear Mr Sweetpaw, may I pop round for a chat?” But his door has a note: “OUT. Back soon-ish.”',
  '“Dear Hartley, may I pop round too?” But his tree has a note: “Gone running! Back Tuesday. Maybe Wednesday.”',
  '“Dear both, Hartley runs too fast, and Mr Sweetpaw is never in. Two wobbly promises don’t make one good one.”',
  '“Dear Mrs W, HUMPH! I ALWAYS bring things back! And why does everything I write go jingle? In a huff, Hartley.”',
  '“Dear Hartley, please look UP. From {name}.” Up, up go Hartley’s eyes, to the top of his antlers.',
  '“Dear Mrs W, Oh. Oh dear. I found a kite, a teapot, an umbrella and four more things. On my head.”',
  'Hartley walks, not dashes, all seven things back. Then a curly note: “Found your ladder. Sorry! Your friend (actually), Sweetpaw.”',
  '“Dear Hartley, now THAT is a promise I can see. Here is a small bag of oats. Please bring back the bag.”',
  'Race day! Hartley zooms past the finish line and keeps on zooming, all the way to the Shed, with the bag.',
  'In the big book, everything says RETURNED. “Dear {name}, thank you for looking up. Carefully and gratefully yours, Mrs Woolhouse.”',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'On top of Bramblebank Hill stands a little blue shed with a sign: “WOOLHOUSE LENDING SHED. BORROW IT. BRING IT BACK.” {name} helps tie a tiny bell tag on every single thing. Jingle!',
  'A letter arrives, scribbled so fast it’s smudged. “Dear Mrs Woolhouse, may I borrow a sack of oats for the Hill Race? I’ll bring it back! In a dash, Hartley the stag.”',
  'Mrs Woolhouse knits a row while she thinks. “Dear Hartley, a whole sack is a lot. Who will promise for you, in case you don’t bring it back? Carefully yours, Mrs Woolhouse.”',
  '“Dear Mrs W, easy! Mr Sweetpaw the wolf will promise for me. If I don’t bring the oats back, he will. Must dash, I’m late for being early. Hartley.”',
  'The next letter is on thick paper, with very curly writing. “Dear Madam, I promise, absolutely and completely and with all my heart! Your friend (nearly always), Mr Sweetpaw.”',
  '{name} opens the Shed’s big book to check. Hartley borrowed a kite, a teapot and an umbrella. Never returned! Mr Sweetpaw borrowed the long ladder. Also never returned!',
  'Mrs Woolhouse writes: “Dear Mr Sweetpaw, may I pop round for a chat?” She trots over. But his door has a note pinned on it: “OUT. Back soon-ish.”',
  'Then she writes: “Dear Hartley, may I pop round too?” She trots over. But his tree has a note, flapping in the dust: “Gone running! Back Tuesday. Maybe Wednesday.”',
  '“Dear Hartley and Mr Sweetpaw, Hartley runs too fast to catch, and Mr Sweetpaw is never in. Two wobbly promises don’t add up to one good one. So, no oats. Carefully yours.”',
  '“Dear Mrs W, HUMPH! I ALWAYS bring things back! And why does everything I write go jingle, jingle? Very odd. In a huff, Hartley.” {name} has a feeling about that jingle.',
  '{name} writes in big letters: “Dear Hartley, please look UP.” And up, up, up go Hartley’s eyes, all the way to the very top of his enormous antlers.',
  '“Dear Mrs W, Oh. Oh dear. I hang things on my antlers and forget them. I have found a kite, a teapot, an umbrella and four more of your things. On my head.”',
  'Hartley walks, not dashes, all seven things back down the hill. Then a curly note arrives: “Dear Madam, I found your ladder in my hall. Sorry! Your friend (actually), Sweetpaw.”',
  '“Dear Hartley, now THAT is a promise I can see. Here is a small bag of oats for your race. Please bring back the bag. Carefully yours, Mrs Woolhouse.”',
  'Race day! Hartley zooms past the finish line first, and keeps on zooming, all the way up to the Shed, to give back the bag. He misses his own medal!',
  'In the big book, every line now says RETURNED. One last letter: “Dear {name}, thank you for looking up. Carefully and gratefully yours, Mrs Woolhouse.”',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'On top of Bramblebank Hill stands a little blue shed with a sign: “WOOLHOUSE LENDING SHED. BORROW IT. BRING IT BACK.” {name} helps Mrs Woolhouse the sheep tie a tiny bell tag on every single thing. Jingle!',
  'A letter arrives, scribbled so fast the ink is smudged. “Dear Mrs Woolhouse, may I borrow a sack of oats for the Hill Race? I’ll bring it back! In a dash, Hartley the stag.”',
  'Mrs Woolhouse knits a careful row while she thinks. “Dear Hartley, a whole sack is a lot. Who will promise for you, in case you don’t bring it back? Carefully yours, Mrs Woolhouse.”',
  '“Dear Mrs W, easy-peasy! Mr Sweetpaw the wolf will promise for me. If I don’t bring the oats back, he will. Must dash, I’m late for being early. Hartley.”',
  'The next letter is on thick, creamy paper, with very curly writing. “Dear Madam, I promise, absolutely and completely and with all my heart! Your friend (nearly always), Mr Sweetpaw.”',
  '{name} opens the Shed’s big book to check. Hartley borrowed a kite, a teapot and an umbrella. Never returned! Mr Sweetpaw borrowed the long ladder last spring. Also never returned!',
  'Mrs Woolhouse writes: “Dear Mr Sweetpaw, may I pop round for a little chat?” She trots over the hill. But his door has a note pinned on it: “OUT. Back soon-ish.”',
  'Then she writes: “Dear Hartley, may I pop round too?” She trots the other way. But his tree has a note, flapping in a cloud of dust: “Gone running! Back Tuesday. Maybe Wednesday.”',
  '“Dear Hartley and Mr Sweetpaw, Hartley runs too fast to catch, and Mr Sweetpaw is never in. Two wobbly promises don’t add up to one good one. So, I’m afraid, no oats. Carefully yours.”',
  '“Dear Mrs W, HUMPH! I ALWAYS bring things back! And why does everything I write go jingle, jingle? Very odd. In a huff, Hartley.” {name} has a funny feeling about that jingle.',
  '{name} writes in big, clear letters: “Dear Hartley, please look UP.” And up, up, up go Hartley’s eyes, all the way to the very top of his enormous branching antlers.',
  '“Dear Mrs W, Oh. Oh dear. I hang things on my antlers and then forget all about them. I have found a kite, a teapot, an umbrella and four more of your things. On my head.”',
  'Hartley walks, not dashes, all seven jingling things back down the hill. Then a curly note arrives: “Dear Madam, I found your ladder in my hall. Sorry! Your friend (actually), Sweetpaw.”',
  '“Dear Hartley, now THAT is a promise I can see. Here is a small bag of oats for your race. Please bring back the bag when you’re done. Carefully yours, Mrs Woolhouse.”',
  'Race day! Hartley zooms past the finish line first, and keeps on zooming, all the way up to the Shed, to give back the bag. He completely misses his own medal!',
  'In the big book, every line now says RETURNED, with a tick. One last letter is pinned to the door: “Dear {name}, thank you for looking up. Carefully and gratefully yours, Mrs Woolhouse.”',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'On top of Bramblebank Hill stands a little blue shed with a painted sign: “WOOLHOUSE LENDING SHED. BORROW IT. BRING IT BACK.” {name} helps Mrs Woolhouse the sheep tie a tiny bell tag on every single thing inside. Jingle!',
  'A letter arrives, scribbled so fast the ink is smudged and one corner is nibbled. “Dear Mrs Woolhouse, may I borrow a sack of oats for the Hill Race? I’ll bring it back! In a dash, Hartley the stag.”',
  'Mrs Woolhouse knits a careful row of her stripy scarf while she thinks. “Dear Hartley, a whole sack is a lot. Who will promise for you, in case you don’t bring it back? Carefully yours, Mrs Woolhouse.”',
  '“Dear Mrs W, easy-peasy! Mr Sweetpaw the wolf will promise for me. If I don’t bring the oats back, he will. Must dash, I’m late for being early. Speedily, Hartley.”',
  'The next letter is on thick, creamy paper that smells faintly of peppermint, with very curly writing. “Dear Madam, I promise, absolutely and completely and with all my heart! Your friend (nearly always), Mr Sweetpaw.”',
  '{name} opens the Shed’s big book to check. Hartley borrowed a kite, a teapot and an umbrella. Never returned! Mr Sweetpaw borrowed the long ladder last spring. Also never returned! Mrs Woolhouse knits a little faster.',
  'Mrs Woolhouse writes: “Dear Mr Sweetpaw, may I pop round for a little chat about your promise?” She trots over the hill. But his door has a note pinned on it: “OUT. Back soon-ish.”',
  'Then she writes: “Dear Hartley, may I pop round too?” She trots the other way. But his tree has a note, flapping in a cloud of dust and hoofprints: “Gone running! Back Tuesday. Maybe Wednesday.”',
  '“Dear Hartley and Mr Sweetpaw, Hartley runs too fast to catch, and Mr Sweetpaw is never in. Two wobbly promises don’t add up to one good one, any more than two holey buckets make one that holds water. So, no oats. Carefully yours.”',
  '“Dear Mrs W, HUMPH! I ALWAYS bring things back! And why does everything I write go jingle, jingle? Very odd indeed. In a huff, Hartley.” {name} has a funny feeling about that jingle.',
  '{name} writes in big, clear letters: “Dear Hartley, please look UP.” And up, up, up go Hartley’s eyes, past his own nose, all the way to the very top of his enormous branching antlers.',
  '“Dear Mrs W, Oh. Oh dear. I hang things on my antlers and then forget all about them. I have found a kite, a teapot, an umbrella and four more of your things. On my head. All jingling.”',
  'Hartley walks, not dashes, all seven jingling things carefully back down the hill. Then a curly, peppermint note arrives: “Dear Madam, I found your ladder in my hall, behind my coats. Sorry! Your friend (actually), Sweetpaw.”',
  '“Dear Hartley, now THAT is a promise I can see. Here is a small bag of oats for your race. Please bring back the bag when you’re done, and we’ll try a bigger one next time. Carefully yours, Mrs Woolhouse.”',
  'Race day! Hartley zooms past the finish line first, and keeps on zooming, all the way up to the Shed, to give back the bag. He completely misses his own medal, so Mr Sweetpaw, for once, stays in to mind it.',
  'In the big book, every line now says RETURNED, with a neat tick. One last letter is pinned to the Shed door: “Dear {name}, thank you for looking up. Carefully and gratefully yours, Mrs Woolhouse.”',
];

export default {
  id: 'hartley-dashaway-always-brings-things-back',
  title: 'Hartley Dashaway Always Brings Things Back',
  mood: 'daytime',
  genre: 'fablesClever',
  voice: 'letters',
  touches: ['pile-up', 'grumpy-heart'],
  source: {
    tale: 'The Stag, the Wolf, and the Sheep',
    origin: 'Aesop’s Fables (Townsend no. 185)',
  },
  blurb:
    'Hartley the stag wants to borrow a sack of oats, and Mr Sweetpaw the wolf promises he’ll bring it back. But Mrs Woolhouse the sheep has a big book, a lot of letters, and a funny feeling about that jingling.',
  lesson:
    'Two wobbly promises don’t make one strong one: trust people who show they keep their word.',
  artStyle:
    'Cheerful cut-paper collage with pencil and stamp details, like a scrapbook of real letters: every page shows the letter itself (smudged scribbles for Hartley, creamy curly paper for Mr Sweetpaw, neat lined notepaper with a sheep stamp for Mrs Woolhouse) laid over a scene of rolling Bramblebank Hill, with a little blue Lending Shed at the top and a racetrack of bunting below, and two pale suns low in a lilac sky. Palette of meadow green, cornflower blue, oatmeal, berry red and lilac. Mrs Woolhouse is a round cream sheep with rosy cheeks, always holding knitting needles and a stripy half-finished scarf. Hartley Dashaway is a tall, leggy red-brown stag with huge branching antlers that get more cluttered every page: a yellow kite, a spotted teapot, a green umbrella, two mittens, a watering can and a skipping rope, each with a tiny brass bell tag, drawn so the reader can spot them before he does; dust clouds puff behind him. Mr Sweetpaw is a slim grey wolf in a velvet waistcoat with a fountain pen, smelling of peppermint (little green swirls); his door has a flip sign that always says OUT.',
  scenes: [
    'The little blue Lending Shed on Bramblebank Hill; the child tying tiny bell tags on a ladder, a kite and a teapot while Mrs Woolhouse knits.',
    'Hartley’s smudged, scribbly letter; behind it, Hartley galloping past in a dust cloud, a kite and a teapot already dangling from his antlers.',
    'Mrs Woolhouse at her desk, knitting needles tucked under one arm, writing a neat letter with a sheep stamp.',
    'Hartley’s next scribbled letter; Hartley mid-leap, now with an umbrella added to his antlers.',
    'Mr Sweetpaw’s creamy, curly letter with peppermint swirls; the wolf bowing with a fountain pen.',
    'The child reading the Shed’s big book with a magnifying glass: long lists marked NEVER RETURNED.',
    'Mrs Woolhouse at Mr Sweetpaw’s neat front door with its OUT sign; a curtain twitches.',
    'Mrs Woolhouse at Hartley’s tree, a note flapping in a cloud of dust and hoofprints heading off the page.',
    'Mrs Woolhouse’s firm but kind letter, with two holey buckets doodled in the margin.',
    'Hartley’s cross letter covered in little jingle marks; Hartley stamping, his antlers now crowded with seven tagged things.',
    'The child’s note floating up on a string; Hartley slowly rolling his eyes upward to his antlers.',
    'Hartley cross-eyed and astonished, looking at a kite, a teapot, an umbrella, mittens, a watering can and a skipping rope on his head.',
    'Hartley walking slowly down the hill carrying everything, and Mr Sweetpaw puffing behind with the long ladder.',
    'Mrs Woolhouse handing Hartley a small bag of oats with a big tag that says BRING ME BACK.',
    'Race day: Hartley bursting through the finish ribbon and carrying straight on up the hill with the empty bag, while Mr Sweetpaw minds the medal.',
    'The big book open with a column of neat ticks; Mrs Woolhouse, Hartley, Mr Sweetpaw and the child having oat bars outside the Shed.',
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
      ask: 'Where should {name} keep Mr Sweetpaw’s curly letter: on the noticeboard or in a special drawer?',
      options: [
        {
          icon: '📌',
          label: 'On the noticeboard',
          line: '{name} pins the curly letter up, then reaches for the Shed’s big book.',
        },
        {
          icon: '🗄️',
          label: 'In a special drawer',
          line: '{name} tucks the curly letter in a drawer, then reaches for the Shed’s big book.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'How should {name} send a note up to Hartley: tied to a red balloon or tucked in a paper plane?',
      options: [
        {
          icon: '🎈',
          label: 'A red balloon',
          line: '{name} ties a note to a red balloon, and it floats right up to Hartley.',
        },
        {
          icon: '✈️',
          label: 'A paper plane',
          line: '{name} folds a note into a paper plane, and it glides right up to Hartley.',
        },
      ],
    },
  ],
} satisfies StarterStory;
