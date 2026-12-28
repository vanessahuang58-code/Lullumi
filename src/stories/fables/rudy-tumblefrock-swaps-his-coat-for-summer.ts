import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Dear {name}: PARP!!!',
  'SWAP SHOP. No pickles.',
  'A coat! Love, Auntie.',
  'Hello! Early! Zippa.',
  'Summer!!! Rudy.',
  'Coat for flip-flops.',
  'Sure, Rudy? {name}.',
  'FROST TONIGHT.',
  'B-b-brrr! Rudy.',
  'Cold feet. Zippa.',
  'My COAT!!!',
  'Swap back? Yes!',
  'Pocket! Warm.',
  'Crumbs! Zippa.',
  'One swallow. Not summer!',
  'SUMMER! 212!',
  'Love, Rudy!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'Dear {name}, I had some birthday money. I spent ALL of it on a trumpet! PARP! Love, Rudy!!!',
  'A sign on a shop: SWAP HERE! BRING US SOMETHING, AND TAKE SOMETHING ELSE! From Mrs. Ledgerly.',
  'Dear Rudy, here’s a big, warm coat for you. Don’t take it off until it’s really summer! Love, Great-Aunt Muffle.',
  'Hello, everyone! I’m a swallow. That’s a bird, and I come here every summer. Is it summer yet? Am I too early? Love, Zippa.',
  'Dear {name}, I saw a summer bird!!! So it must be summer!!! I don’t need my coat now!!! Rudy',
  'From the shop: Rudy gave us one warm coat. We gave him flip-flops and a little pool.',
  'Dear Rudy, I only see ONE bird. And there’s still snow on your roof! Are you sure it’s summer? Love, {name}',
  'A sign in town: It will be very, very cold tonight! Put on everything you have. Brrr!',
  'D-d-dear {name}, it’s NOT summer! My flip-flops froze to the pool. I’m so c-cold! Rudy',
  'Dear anyone, I came too early. I sat down outside, and now my feet are frozen there! Help! Zippa',
  'Dear {name}, I found Zippa! She’s so cold! I could put her in my coat pocket. But I don’t have my COAT!!!',
  'Dear Rudy, your coat is still here! Somebody asked me to keep it for you. From Mrs. Ledgerly.',
  'From the shop: Rudy gave back the flip-flops and the pool. We gave him back his coat. Phew!',
  'Dear everybody, now I’m in Rudy’s coat pocket. It’s so warm in here! And there are crumbs! Love, Zippa',
  'Dear Auntie, now I know! One bird doesn’t make it summer. You have to wait for lots of them! Love, Rudy',
  'A sign in town: NOW IT’S REALLY SUMMER! We counted 212 birds! From Rudy and {name}.',
  'Dear {name}, I didn’t spend all my money this time. I just got one lollipop. It’s for you! Love, Rudy',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Dear {name}, I spent ALL my birthday money! On a trumpet that only goes PARP! Come and see! Love, Rudy!!!',
  'SNOWMELT SWAP SHOP, Icicle Row. We swap anything. No pickles. No refunds. Signed, Mrs. Ledgerly (the hare in charge).',
  'Dearest Rudy, here is your coat. Forty pockets. Keep it on until summer, the REAL summer. Love, Great-Aunt Muffle.',
  'Hello, Frostwhistle Valley! I’m HERE! Is it summer yet? Sorry I’m early. I always am. Love, Zippa the swallow x',
  'Dear {name}, I SAW A SWALLOW!!! Swallows mean summer!!! So I don’t need my big coat!!! Rudy!!!',
  'RECEIPT. Mrs. Ledgerly received: one huge coat, forty pockets. Rudy received: flip-flops, a paddling pool and a beach ball.',
  'Dear Rudy, there is still snow on your roof. And there is only ONE swallow. Are you sure? Love, {name}',
  'FROSTWHISTLE WEATHER BOARD. Tonight: FROST. Very cold. Wear everything you own. Then wear a bit more.',
  'D-d-dear {name}, it is NOT summer. My flip-flops are frozen to the paddling pool. I am very c-cold. Rudy',
  'Dear anyone, I am a small, cold swallow on a washing line. My feet are stuck. Sorry I was early. Zippa',
  'Dear {name}, Zippa is on MY washing line, shivering! I could tuck her in my coat pocket, if I had my COAT!!!',
  'Dear Rudy, your coat is still here. Somebody wrote and asked me to keep it safe. Yours, Mrs. Ledgerly.',
  'RECEIPT. Mrs. Ledgerly received back: flip-flops, a frozen pool, a beach ball. Rudy received back: one coat. Phew.',
  'Dear everybody, I am in Pocket Number One. It is warm and has crumbs. I will never be early again. Zippa',
  'Dear Auntie, I know what you meant now! ONE swallow is not a summer! You wait for lots! Love, Rudy!!',
  'SIGN in the window: SUMMER IS HERE. We checked. We counted 212 swallows. Signed, Rudy and {name}.',
  'Dear {name}, I am saving my money now. I bought just one thing: a lolly for you. Love, Rudy! (Just one!)',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Dear {name}, I spent ALL my birthday money in one morning! On: a trumpet that only goes PARP, a left-pawed spoon, and invisible stickers! Come and see! Love, Rudy!!!',
  'SNOWMELT SWAP SHOP, Icicle Row, Frostwhistle Valley. We swap anything. No pickles. No refunds. Signed, Mrs. Ledgerly, the hare in charge. P.S. The trumpet may NOT come back.',
  'Dearest Rudy, here is your new coat. I knitted it myself. It has forty pockets. Keep it on until summer, the REAL summer. Remember, one swallow is not a summer. Love, Great-Aunt Muffle.',
  'Hello, Frostwhistle Valley! I’m HERE! Is it summer yet? It looks quite white. Sorry I’m early. I always am. I read my calendar upside down. Love, Zippa the swallow x',
  'Dear {name}, I SAW A SWALLOW!!! On my roof!!! Swallows mean summer!!! So I don’t need my big hot coat anymore!!! I am off to the Swap Shop!!! Rudy!!!',
  'RECEIPT. Mrs. Ledgerly received: one huge coat, forty pockets, three with crumbs. Rudy received: flip-flops, a paddling pool, a beach ball and an ice lolly. Are you sure, Rudy?',
  'Dear Rudy, there is still snow on your roof. The pond is still ice. And there is only ONE swallow. Are you really sure it’s summer? Love, {name}. P.S. Rudy wrote back: “SURE!!!”',
  'FROSTWHISTLE WEATHER BOARD. Tonight: FROST. Very, very cold. Wear everything you own. Then wear a bit more. Do NOT wear flip-flops.',
  'D-d-dear {name}, it is NOT summer. My flip-flops are frozen to the paddling pool. The ice lolly is the warmest thing I have. I am very c-c-cold. Rudy (cold)',
  'Dear anyone who finds this, I am a small, cold swallow on a washing line. My feet are stuck to it. There are no other swallows here. Sorry I was early. Zippa',
  'Dear {name}, Zippa is on MY washing line, shivering, all alone! I could tuck her into a warm coat pocket, if I still had my COAT!!! Oh, Rudy, you silly sausage.',
  'Dear Mrs. Ledgerly, may I please swap back? I will give you everything. Rudy. … Dear Rudy, your coat is still here. Somebody wrote and asked me to keep it safe. Yours, A. Ledgerly.',
  'RECEIPT. Mrs. Ledgerly received back: flip-flops, a frozen pool, a beach ball and a lolly stick. Rudy received back: one coat, forty pockets. Phew. (No trumpet.)',
  'Dear everybody, I am in Pocket Number One, on the top. It is warm and full of crumbs. Rudy is lovely. I will never be early again. Well, only a little bit. Zippa',
  'Dear Auntie, I know what you meant now! ONE swallow is not a summer! You have to wait for lots and lots of them. And keep your coat on. And keep some money. Love, Rudy!!',
  'SIGN in the Swap Shop window: SUMMER IS HERE. We checked. The sky is full of swallows. We counted 212, then lost count. Signed, Rudy, {name} and Zippa (who was first).',
  'Dear {name}, my coat is hung up safe for next winter. I am saving my money in a jar. I bought just one thing: a lolly, for you. Love, Rudy! (Just one! I’m saving them.)',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Dear {name}, I spent ALL my birthday money in one single morning! On: a trumpet that only goes PARP, a left-pawed spoon, and a box of invisible stickers (I can’t find them). Come and see! Love, Rudy!!!',
  'SNOWMELT SWAP SHOP, Icicle Row, Frostwhistle Valley. We swap anything. No pickles. No refunds. Signed, Mrs. Ledgerly, the hare in charge. P.S. The trumpet may NOT come back. It parped at a customer.',
  'Dearest Rudy, here is your new coat. I knitted it myself, all winter. It has forty pockets. Keep it on until summer, the REAL summer. And remember, one swallow is not a summer. Love, Great-Aunt Muffle.',
  'Hello, Frostwhistle Valley! I’m HERE! Is it summer yet? It looks quite white and crunchy. Sorry I’m early. I always am. I read my calendar upside down again. Love, Zippa the swallow x',
  'Dear {name}, I SAW A SWALLOW!!! A real one, on my roof!!! Swallows mean summer!!! So I don’t need my big hot coat anymore!!! I am off to the Swap Shop RIGHT NOW!!! Rudy!!!',
  'RECEIPT. Mrs. Ledgerly received: one huge coat, forty pockets, three of them with crumbs. Rudy received: flip-flops, a paddling pool, a beach ball and an ice lolly. Are you quite sure about this, Rudy?',
  'Dear Rudy, there is still snow on your roof. The pond is still ice. And there is only ONE swallow, and she looks a bit lost. Are you really sure it’s summer? Love, {name}. P.S. Rudy wrote back: “SURE!!!”',
  'FROSTWHISTLE WEATHER BOARD. Tonight: FROST. Very, very, very cold. Wear everything you own. Then wear a bit more. Do NOT wear flip-flops. We mean it. Signed, the Weather Owl.',
  'D-d-dear {name}, it is NOT summer. My flip-flops are frozen to the paddling pool. The ice lolly is the warmest thing I have, and that is not good. I am very c-c-cold. Rudy (cold)',
  'Dear anyone who finds this, I am a small, cold swallow on a washing line. My feet are stuck to it. There are no other swallows here at all. I think I was too early. Sorry. Zippa',
  'Dear {name}, Zippa is on MY washing line, shivering, all alone! I could tuck her into a warm coat pocket, if I still had my COAT!!! Oh, Rudy, you silly sausage. What have you done?',
  'Dear Mrs. Ledgerly, may I please swap back? I will give you everything, even the stickers. Rudy. … Dear Rudy, your coat is still here, on a hook. Somebody wrote and asked me to keep it safe. Yours, A. Ledgerly.',
  'RECEIPT. Mrs. Ledgerly received back: flip-flops, one frozen paddling pool, a beach ball and a lolly stick. Rudy received back: one coat, forty pockets, crumbs included. Phew. (Still no trumpet.)',
  'Dear everybody, I am in Pocket Number One, at the very top. It is warm and full of crumbs, and I can see out. Rudy is lovely. I will never be early again. Well, only a little bit. Zippa',
  'Dear Auntie, I know what you meant now! ONE swallow is not a summer! You have to wait for lots and lots of them, and keep your coat on, and not spend everything at once. Love, Rudy!!',
  'SIGN in the Swap Shop window: SUMMER IS HERE. We checked properly. The sky is full of swallows. We counted 212, then lost count. Signed, Rudy, {name}, and Zippa (who was first, and early).',
  'Dear {name}, my coat is hung up safe for next winter. I am saving my money in a jar, and it has three coins. I bought just one thing: a lolly, for you. Love, Rudy! (Just one! I’m saving them.)',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Dear {name}, I spent ALL my birthday money in one single morning! On: a trumpet that only goes PARP, a left-pawed spoon, a jar of fog, and a box of invisible stickers (I can’t find them anywhere). Come and see! Love, Rudy!!!',
  'SNOWMELT SWAP SHOP, Icicle Row, Frostwhistle Valley. We swap anything. No pickles. No refunds. Signed, Mrs. Ledgerly, the hare in charge, with receipts. P.S. The trumpet may NOT come back. It parped at a customer.',
  'Dearest Rudy, here is your new coat. I knitted it myself, all winter long, by the fire. It has forty pockets. Keep it on until summer, the REAL summer. And remember, my sausage, one swallow is not a summer. Love, Great-Aunt Muffle.',
  'Hello, Frostwhistle Valley! I’m HERE! Is it summer yet? It looks quite white and crunchy from up here. Sorry I’m early. I always am, to everything. I read my calendar upside down again. Love, Zippa the swallow x',
  'Dear {name}, I SAW A SWALLOW!!! A real one, sitting on my roof!!! Everybody knows swallows mean summer!!! So I don’t need my big hot coat anymore, do I!!! I am off to the Swap Shop RIGHT NOW!!! Rudy!!!',
  'RECEIPT. Mrs. Ledgerly received: one huge knitted coat, forty pockets, three of them with crumbs. Rudy received: flip-flops for trotters, a paddling pool, a beach ball and an ice lolly. Are you quite sure about this, Rudy?',
  'Dear Rudy, there is still snow on your roof. The pond is still ice. And there is only ONE swallow, and she looks a bit lost to me. Are you really sure it’s summer? Love, {name}. P.S. Rudy wrote back: “SURE!!!”',
  'FROSTWHISTLE WEATHER BOARD. Tonight: FROST. Very, very, very cold. Wear everything you own. Then wear a bit more on top. Do NOT wear flip-flops. We mean it. Signed, the Weather Owl, from inside a very thick scarf.',
  'D-d-dear {name}, it is NOT summer. My flip-flops are frozen to the paddling pool, and so am I, nearly. The ice lolly is the warmest thing I have, and that is not good news. I am very c-c-cold. Rudy (cold)',
  'Dear anyone who finds this, I am a small, cold swallow on a washing line. My feet are stuck to it. There are no other swallows here at all, not a single one. I think I was much too early. Sorry. Zippa',
  'Dear {name}, Zippa is on MY washing line, shivering, all alone! I could tuck her into a warm coat pocket, if only I still had my COAT!!! Oh, Rudy, you silly sausage. What have you done? Rudy (sorry)',
  'Dear Mrs. Ledgerly, may I please swap back? I will give you everything, even the invisible stickers. Rudy. … Dear Rudy, your coat is still here, on a hook. Somebody sensible wrote and asked me to keep it safe. Yours, A. Ledgerly.',
  'RECEIPT. Mrs. Ledgerly received back: flip-flops, one frozen paddling pool, one beach ball and one lolly stick, licked. Rudy received back: one knitted coat, forty pockets, crumbs included. Phew. (Still no trumpet. Sorry.)',
  'Dear everybody, I am in Pocket Number One, at the very top. It is warm and full of crumbs, and I can see out of it. Rudy is lovely, and he hums. I will never be early again. Well, only a little bit. Zippa',
  'Dear Auntie, I know what you meant now! ONE swallow is not a summer! One swallow might just be early. You have to wait for lots and lots of them, and keep your coat on, and not spend everything at once. Love, Rudy!!',
  'SIGN in the Swap Shop window: SUMMER IS HERE. We checked properly this time. The whole sky is full of swallows. We counted 212, then lost count. Signed, Rudy, {name}, and Zippa (who was first, and much too early).',
  'Dear {name}, my coat is hung up safe for next winter, with forty empty pockets. I am saving my money in a jar, and it has three coins. I bought just one thing: a lolly, for you. Love, Rudy! (Just one! I’m saving them.)',
];

export default {
  id: 'rudy-tumblefrock-swaps-his-coat-for-summer',
  title: 'Rudy Tumblefrock Swaps His Coat for Summer!!!',
  mood: 'daytime',
  genre: 'fablesCareful',
  voice: 'letters',
  touches: ['oops-to-wow', 'kind-heroes'],
  source: { tale: 'The Spendthrift and the Swallow', origin: 'Aesop’s Fables (Townsend no. 248)' },
  blurb:
    'Rudy the pig spends every coin he gets, and when one very early swallow lands on his roof, he swaps his forty-pocket coat for flip-flops. Told in letters, receipts and one very firm weather sign, with a sensible P.S. from {name}.',
  lesson:
    'One swallow doesn’t make a summer: wait until you’re really sure before you give away what you need.',
  artStyle:
    'Each page is a letter, note, receipt, postcard or sign laid on a picture, in cosy mixed-media collage: real-looking paper scraps (lined notebook paper, a tiny airmail postcard, a till receipt, a wooden weather board) collaged over soft watercolour scenes of Frostwhistle Valley, a snowy mountain village with crooked chimneys, Icicle Row and a frozen pond, under a pale mint sky with a small pink planet. Palette of snow white, berry red, mint, butter yellow and knitted-wool brown, warming to green and gold at the end. Rudy Tumblefrock is a round, pink young pig with big ears, a curly tail, and a gigantic patchwork knitted coat with forty pockets in different colours; his letters are in fat felt-tip with far too many exclamation marks and little doodles. Mrs. Ledgerly is a tall, dry grey hare with a pencil behind one ear and a long striped shop apron; her notes are neat, in ink, on receipts. Zippa is a tiny navy-blue swallow with a rusty-red face and a long forked tail; her postcards are stamp-sized. Great-Aunt Muffle appears only as loopy handwriting with a knitting doodle. The pictures behind the letters show the jokes: the invisible stickers box, a frozen paddling pool, a beach ball in the snow.',
  scenes: [
    'Rudy’s felt-tip letter, with Rudy behind it in his small house surrounded by a PARP trumpet, a left-pawed spoon and an empty-looking box labelled INVISIBLE STICKERS.',
    'The Snowmelt Swap Shop sign on Icicle Row; Mrs. Ledgerly the hare at the door with a pencil behind her ear; a NO PICKLES notice.',
    'A loopy letter from Great-Aunt Muffle pinned to a huge patchwork coat with forty pockets; Rudy beaming inside it.',
    'A stamp-sized postcard; tiny Zippa the swallow alone on a snowy roof, looking puzzled at the snow.',
    'Rudy pointing up at the single swallow, already shrugging off his coat, exclamation marks flying everywhere.',
    'A long till receipt; Rudy in flip-flops carrying a paddling pool and a beach ball out of the shop through the snow; Mrs. Ledgerly raising an eyebrow.',
    'The child’s note with a careful drawing of snow and one swallow; Rudy’s answer SURE!!! scrawled across the bottom.',
    'The wooden Frostwhistle Weather Board with FROST chalked on it; a little owl wrapped in a thick scarf beside it.',
    'A wobbly, shivery letter; Rudy in flip-flops frozen to a frozen paddling pool, clutching an ice lolly.',
    'A tiny smudged postcard; Zippa on a washing line, feet stuck, fluffed up, no other birds anywhere.',
    'Rudy at the window staring at Zippa on his washing line, hands on his cheeks.',
    'Two notes, one shaky and one neat; the coat hanging safely on a hook behind the counter with a tag: KEEP SAFE, ASKED BY A FRIEND.',
    'A receipt; Rudy wrapped in his coat again, carefully tucking Zippa into the top pocket.',
    'A postcard written from inside a pocket; Zippa peeking out of Pocket Number One among crumbs.',
    'Rudy’s letter to his great-aunt with a doodle of one swallow crossed out and lots of swallows ticked.',
    'The shop window sign; the green valley in spring, the sky full of swallows; the child and Rudy counting with a clipboard; Zippa at the front.',
    'Rudy’s last letter with just one exclamation mark; his coat on a hook, a money jar with three coins, and a lolly held out to the child.',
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
      ask: 'Rudy won’t listen. What should {name} write to Mrs. Ledgerly about the coat: “Please keep it safe,” or “Please don’t swap it yet”?',
      options: [
        {
          icon: '🧥',
          label: 'Please keep it safe',
          line: '{name} writes: “Please keep Rudy’s coat safe.”',
        },
        {
          icon: '✋',
          label: 'Don’t swap it yet',
          line: '{name} writes: “Please don’t swap Rudy’s coat yet.”',
        },
      ],
    },
    {
      afterPage: 11,
      ask: 'How should {name} warm up little Zippa while Rudy writes to the shop: cup her in warm hands, or wrap her in a mitten?',
      options: [
        {
          icon: '🤲',
          label: 'Warm hands',
          line: '{name} cups Zippa in warm hands while Rudy writes, fast.',
        },
        {
          icon: '🧤',
          label: 'A cosy mitten',
          line: '{name} wraps Zippa in a mitten while Rudy writes, fast.',
        },
      ],
    },
  ],
} satisfies StarterStory;
