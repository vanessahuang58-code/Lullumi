import type { PageTexts, StarterStory } from '../starter/types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'I am Dentworth. A spade.',
  'Dig, dig, {name}.',
  'ACHOO! SPLOSH!',
  'Lost! Hmph.',
  '“Gold? Yours?” “No.”',
  '“Silver?” “No.”',
  '“That one!” says {name}.',
  'All three! Hum, hum.',
  'Plop! On purpose.',
  '“Gold? MINE!” Fib!',
  'Splash! Soggy stoat.',
  'Gold bends. Boing!',
  '“Sorry.” Here you go.',
  'Still me. ACHOO!',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'I’m Dentworth. I’m a spade, so I dig. I’m old, but I’m the best!',
  'Dulcie the mole digs carrots with me and {name}. She has yellow flowers on her hat.',
  'But the flowers make her sneeze. ACHOO! She sneezes so hard that I fly right into the river!',
  'I sink to the bottom. An otter lives here, and she keeps lost things. She has a GOLD spade!',
  'The otter takes the gold spade up to Dulcie. “Is this yours?” “No,” says Dulcie. Phew!',
  'The otter holds up a silver spade. “Is it this one?” “No,” says Dulcie. “Mine is old, and a bit grumpy.”',
  '“Dulcie’s spade has a heart on it!” says {name}. That’s me! The otter brings me up, and Dulcie hugs me.',
  '“You told me the truth,” says the otter. “So you can keep all three!” Now I live with two shiny spades.',
  'Fenwick the stoat wants gold too! So he drops his spade in the river. Plop! “Oh no!” he says.',
  'The otter comes up with a gold spade. “Is this yours?” “YES!” says Fenwick. But that isn’t true!',
  '“That’s not true,” says the otter. She keeps the gold spade, and his old one too. Fenwick goes home sad.',
  'The next day, Dulcie digs with the gold spade. It bends! Gold is too soft for digging. So she needs me!',
  'Fenwick says he’s sorry, and tells the truth. So he gets his own spade back.',
  'I’m still old and rusty. But I’m the one who digs! And I’m NOT grumpy. Oh no, the flowers. Ah… ACHOO!',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'I am a spade. Not a shiny one. A dented, rusty spade called Dentworth, the best digger in the valley.',
  'Dulcie the mole wears a buttercup hat. Buttercups make her sneeze. Today Dulcie and {name} are digging carrots.',
  '“Ah… ah… ACHOO!” I fly into the river. SPLOSH. I land upside down, with a frog on me.',
  'At the bottom is the Lost Property Office of Constance the otter. Next to me: a GOLD spade. Show-off.',
  'Constance swims up with the gold spade. “Is this yours?” Inside, I panic. Say no! Say NO!',
  '“Not mine,” says Dulcie. Up comes a silver spade. “Too shiny. Mine is a bit grumpy.” Grumpy? Me?',
  '{name} remembers. “Dulcie’s spade has a heart on the handle!” Up I come, heart and all. Dulcie hugs me.',
  '“An honest mole!” says Constance. “Keep all three.” Now I share the shed with two shiny spades. They hum.',
  'Fenwick the stoat, in a velvet waistcoat, drops his own spade in on purpose. Plop. “Oh no!”',
  'Up pops Constance with the gold spade. “Is this yours?” “YES!” says Fenwick. I know a fib when I hear one.',
  '“Fibs don’t get spades,” says Constance, and takes both away. SPLOSH! Fenwick squelches home, grumbling.',
  'Next day, the gold spade bends like a noodle! Gold is too soft for digging. I shine a little, inside.',
  'Fenwick comes back. “I fibbed. Sorry.” {name} says, “Tell Constance too.” He does, and gets his own spade back.',
  'So I am still dented and rusty, but I am the real one. And I am NOT grumpy. Oh no. Buttercups. ACHOO!',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'I am a spade. Not a shiny spade. A dented, rusty, wobbly spade called Dentworth. I am the best digger in Grubstone Valley. Ask anyone.',
  'Dulcie Burrowdown is a mole with jam-jar spectacles and a buttercup hat. Buttercups make her sneeze. “They do NOT,” she says. Today Dulcie and {name} are digging carrots.',
  '“Ah… ah… ACHOO!” I fly out of Dulcie’s paws and into the river. SPLOSH. I would like to say I landed gracefully. I landed upside down.',
  'At the bottom is the Lost Property Office of Constance Underburble, an otter in a cardigan. She files me under S. Next to me is a GOLD spade. Show-off.',
  'Constance swims up with the gold spade. “Is this yours?” she asks Dulcie. Inside, I panic. Say no! Actually, say yes, then no more sneezes. No, wait. Say NO!',
  'Dulcie squints. “Not mine.” Up comes a SILVER spade. “Too shiny,” says Dulcie. “Mine is dented and a bit grumpy.” Grumpy? Me? Hmph.',
  'Then {name} remembers. “Dulcie’s spade has a heart scratched on the handle!” Up I come, heart and all. Dulcie hugs me. I am not crying. It is river water.',
  '“An honest mole!” says Constance. “You told the truth, so keep all three.” Now I share the shed with a gold spade and a silver spade. They hum. All night.',
  'Fenwick Sniffwhistle, a stoat in a velvet waistcoat who admires himself in every puddle, hears the news. He drops his own good spade in the river. Plop. “Oh no, my spade!”',
  'Up pops Constance with the gold spade. “Is this yours?” “YES!” cries Fenwick. “Definitely mine.” I know a fib when I hear one. So does {name}.',
  'Constance narrows her eyes. “Fibs don’t get spades. Not a gold one, and not your own.” Down she goes with both. SPLOSH! Fenwick squelches home, grumbling.',
  'Next morning, Dulcie digs with the gold spade. It bends like a noodle! Gold is too soft for digging. That is a real fact. I just shine a little, inside.',
  'Fenwick comes back, damp and droopy. “I fibbed. Sorry.” {name} says, “Tell Constance too.” He does, and gets his own spade back. Dulcie gives him the silver one, for a mirror.',
  'So I am still dented and wobbly, but I am the real one, and that beats gold. The gold one is a cake slice now. And I am NOT grumpy. Oh no. Buttercups. ACHOO!',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'I am a spade. Not a shiny spade. A dented, rusty, slightly wobbly spade, and my name is Dentworth. I am the best digger in Grubstone Valley. Ask anyone.',
  'Dulcie Burrowdown is a mole with jam-jar spectacles and a hat of buttercups. Buttercups make her sneeze. “They do NOT,” she says. Today Dulcie and {name} are digging carrots.',
  '“Ah… ah… ACHOO!” I fly out of Dulcie’s paws, spin over the carrots and land in the river. SPLOSH. I would like to say I landed gracefully. I landed upside down.',
  'At the bottom is the Lost Property Office of Constance Underburble, an otter in a cardigan. She stamps me FOUND and files me under S. Next to me is a GOLD spade. Show-off.',
  'Constance swims up with the gold spade. “Is this yours?” she asks Dulcie. Inside, I panic. Say no! Actually, say yes, then no more sneezes. No, wait. Say NO!',
  'Dulcie squints. “Gold? Mine is not gold.” Down goes Constance, and up comes a SILVER spade. “Too shiny,” says Dulcie. “Mine is dented and a bit grumpy.” Grumpy? Me? Hmph.',
  'Then {name} remembers. “Dulcie’s spade has a heart scratched on the handle!” Down goes Constance, and up I come, heart and all. Dulcie hugs me. I am not crying. It is river water.',
  '“An honest mole!” says Constance. “Most folk say gold. You told the truth, so keep all three.” Now I share the shed with a gold spade and a silver spade. They hum. All night.',
  'News travels fast. It reaches Fenwick Sniffwhistle, a stoat in a velvet waistcoat who admires himself in every puddle. He drops his own good spade in the river. Plop. “Oh no, my spade!”',
  'Up pops Constance with the gold spade. “Is this yours?” “YES!” cries Fenwick. “Definitely mine.” I have been a spade a long time. I know a fib when I hear one. So does {name}.',
  'Constance narrows her eyes. “Fibs don’t get spades. Not a gold one, and not your own.” Down she goes with both. Her tail slaps the water. SPLOSH! Fenwick squelches home, grumbling.',
  'Next morning, Dulcie digs with the gold spade. It bends like a noodle! Gold is far too soft for digging. That is a real fact. I say nothing. I just shine a little, on the inside.',
  'Then Fenwick comes back, damp and droopy. “I fibbed. Sorry.” {name} says, “Tell Constance too.” He does, and up comes his own plain spade. Dulcie gives him the silver one, for a mirror.',
  'So I am still dented and wobbly, but I am the real one, and that is worth more than gold. The gold one is a cake slice now. And I am NOT grumpy. Oh no. Buttercups. ACHOO!',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'I am a spade. Not a shiny spade. A dented, rusty, slightly wobbly spade, and my name is Dentworth. I am the best digger in Grubstone Valley. Ask anyone. Well, ask Dulcie.',
  'Dulcie Burrowdown is a mole with spectacles as thick as jam-jar bottoms and a hat of buttercups. Buttercups make her sneeze. “They do NOT,” she says. Today Dulcie and {name} are digging carrots by the river.',
  '“Ah… ah… ACHOO!” I fly out of Dulcie’s paws, spin over the carrots and land in the river. SPLOSH. I would like to say I landed gracefully. I did not. I landed upside down, with a frog on me.',
  'At the bottom of the river is the Lost Property Office of Constance Underburble, an otter in a cardigan. She stamps me FOUND and files me under S. Next to me is a GOLD spade. Show-off.',
  'Constance swims up with the gold spade. “Is this yours?” she asks Dulcie. Inside, I panic. Say no. Say no! Actually, say yes, and I will never be sneezed into a river again. No, wait. Say NO!',
  'Dulcie squints. “Gold? No, mine is not gold.” Down goes Constance, and up she comes with a SILVER spade. “Too shiny,” says Dulcie. “Mine is dented, wobbly, and a bit grumpy.” Grumpy? Me? Hmph.',
  'Then {name} remembers. “Dulcie’s spade has a heart scratched on the handle!” Down goes Constance, and up she comes with me, heart and all. Dulcie hugs me. I am not crying. It is river water.',
  '“An honest mole!” says Constance, and blows her whistle twice. “Most folk say gold. You told the truth, so keep all three.” So now I share the shed with a gold spade and a silver spade. They hum. All night.',
  'News travels fast. It reaches Fenwick Sniffwhistle, a stoat in a velvet waistcoat who admires himself in every puddle. He marches to the river and drops his own good spade in. Plop. “Oh no,” he wails. “My spade!”',
  'Up pops Constance with the gold spade. “Is this yours?” “YES!” cries Fenwick. “Absolutely. Definitely. Mine.” I have been a spade a long time. I know a fib when I hear one. So does {name}, who saw the plop.',
  'Constance narrows her eyes. “Fibs don’t get spades,” she says. “Not a gold one, and not your own.” Down she goes with both. Her tail slaps the water, SPLOSH, and Fenwick squelches home, grumbling.',
  'Next morning, Dulcie digs with the gold spade. It bends like a noodle! Gold is far too soft for digging, which is a real fact. The silver one gets muddy and sulks. I say nothing. I just shine a little, inside.',
  'Then Fenwick comes back, damp and droopy. “I fibbed,” he mumbles. “Sorry.” {name} says, “Tell Constance too.” He does, and up comes his own plain spade. Dulcie gives him the silver one as well, for a mirror.',
  'So I am still dented, still wobbly, still the real one, and the real one is worth more than gold. The gold one is a cake slice now. And I am NOT grumpy. Oh no. Dulcie is wearing buttercups. ACHOO!',
];

export default {
  id: 'i-am-dentworth-and-i-am-not-the-gold-one',
  title: 'I Am Dentworth, and I Am NOT the Gold One',
  mood: 'daytime',
  genre: 'fablesTruth',
  voice: 'wry-first-person',
  touches: ['objects-with-feelings', 'grumpy-heart'],
  source: { tale: 'Mercury and the Workmen', origin: 'Aesop’s Fables (Townsend no. 269)' },
  blurb:
    'Dentworth is a dented, rusty, slightly wobbly spade, and he would like you to know he is NOT grumpy. When a buttercup sneeze sends him into the river, an otter offers his mole a gold spade instead, and {name} remembers the one detail that brings him home.',
  lesson:
    'Telling the truth is worth more than gold. Fibbing to get more can leave you with nothing.',
  artStyle:
    'Chunky, textured linocut-style prints with hand-inked outlines and printed color layers slightly off-register, in a riverside palette of mossy green, river teal, rust orange, buttercup yellow and a single bright gold. Grubstone Valley has a carrot patch on a grassy riverbank, a garden shed, and under the water the Lost Property Office: rows of wooden shelves holding lost kites, boots, umbrellas and three hundred odd socks, with labelled drawers A to Z. Dentworth the narrator is an old garden spade with a rust-brown dented blade, a wobbly wooden handle with a small heart scratched near the top, and a face on the blade with heavy grumpy eyebrows; he always looks out at the reader. Dulcie Burrowdown is a round, velvety dark-grey mole with pink paws, huge round spectacles as thick as jam-jar bottoms, a straw hat crowned with buttercups and a green apron with carrot-shaped pockets. Constance Underburble is a sleek brown otter in a mustard cardigan, a whistle on a cord and a big rubber stamp. Fenwick Sniffwhistle is a slim, chestnut-and-cream stoat in a plum velvet waistcoat with a pocket mirror, always glancing at his own reflection. The gold spade is gleaming and smug; the silver one is prim. Visual gag: pictures always contradict Dentworth when he says he is not grumpy or not crying; a little frog keeps turning up on him.',
  scenes: [
    'Close-up of Dentworth the dented, rusty spade looking crossly at the reader, propped in a carrot patch by the river.',
    'Dulcie the mole in jam-jar spectacles and buttercup hat digging carrots with the child; her nose twitching at the buttercups.',
    'A giant sneeze: Dentworth spinning through the air over the carrots and landing upside down in the river with a frog on him.',
    'The underwater Lost Property Office: Constance the otter in her cardigan stamping Dentworth FOUND; a smug gold spade on the next shelf.',
    'Constance rising from the river holding up the gold spade to Dulcie; Dentworth below, panicking with motion lines.',
    'Dulcie squinting at a prim silver spade; Dentworth on the shelf scowling at the word “grumpy”.',
    'The child pointing at a heart drawn in the air; Constance lifting dripping Dentworth with the heart on his handle; Dulcie hugging him, his face very wet.',
    'The garden shed at night: Dentworth trying to sleep between a humming gold spade and a humming silver spade.',
    'Fenwick the stoat in his velvet waistcoat admiring himself in a puddle, then tossing his own plain spade into the river with a plop.',
    'Constance holding the gold spade; Fenwick shouting “YES!” with crossed fingers behind his back; the child watching with raised eyebrows.',
    'Constance sinking with both spades; her tail splashing a wave over Fenwick, who stomps home soggy.',
    'Dulcie pressing the gold spade into the ground and it bending like a noodle; the silver spade muddy and sulking; Dentworth glowing smugly.',
    'Fenwick, damp and droopy, saying sorry at the riverbank with the child beside him; then delighted, holding his plain spade and gazing into the silver one like a mirror.',
    'A garden tea with buttercup cake served by the gold spade as a cake slice; Dentworth pretending not to be pleased; Dulcie mid-sneeze in her buttercup hat.',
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
      ask: 'Dentworth is in the river! How should {name} call for help: ring the bell on the riverbank, or shout down into the water?',
      options: [
        {
          icon: '🔔',
          label: 'Ring the bell',
          line: '{name} rings the little bell on the riverbank. Ding-ding! Far below, somebody answers.',
        },
        {
          icon: '📣',
          label: 'Shout down',
          line: '{name} shouts down into the river. “Hello-o-o!” Far below, somebody answers.',
        },
      ],
    },
    {
      afterPage: 10,
      ask: 'What should {name} say to Fenwick: “Is it REALLY yours?” or “Just tell the truth”?',
      options: [
        {
          icon: '🤔',
          label: 'Is it really yours?',
          line: '“Is it REALLY yours?” asks {name}. Fenwick only nods harder.',
        },
        {
          icon: '💬',
          label: 'Just tell the truth',
          line: '“Just tell the truth,” says {name}. Fenwick only nods harder.',
        },
      ],
    },
  ],
} satisfies StarterStory;
