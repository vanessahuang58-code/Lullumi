import { englishGrownUpQuestion, type GrownUpQuestionWords } from '@/family/GrownUpQuestion';
import type { Language } from '@/language/language';
import type { ClawWords } from '@/modes/ClawMachine';
import { englishPrizeWords, type PrizeWords } from '@/prizes/MysteryPrize';
import { tellAGrownUp, tuckedAway } from '@/safety/KindNotes';
import { farewell } from '@/stories/starter/reading';
import {
  schoolGradeLabels,
  wordStretchLabels,
  type SchoolGrade,
  type WordStretch,
} from '@/words/grades';

import { answerAsked, lowerFirst } from './answerAsked';

/** Everything the book reader says around a story's own words, in one language. */
export interface ReaderWords {
  /** The arrow to the page the family was just on. */
  readonly back: string;
  readonly backToMap: string;
  readonly coverOf: (title: string) => string;
  /** Stands in for the child's name in the blurb before it is typed. */
  readonly yourChild: string;
  readonly whoIsTheHero: string;
  readonly childsName: string;
  readonly schoolGrade: string;
  readonly words: string;
  readonly grades: Readonly<Record<SchoolGrade, string>>;
  readonly stretches: Readonly<Record<WordStretch, string>>;
  readonly keepReading: string;
  readonly startOver: string;
  /** Another book waits to be finished before this one opens. */
  readonly finishFirst: string;
  /** The same with a few books waiting, to pick one from. */
  readonly finishOneFirst: string;
  readonly whichOne: string;
  readonly waitsAt: (title: string, page: number) => string;
  /** `waitsAt` read aloud, without the page, so the storyteller has each sentence recorded. */
  readonly waitsAloud: (title: string) => string;
  readonly letThemSwap: string;
  /** For the grown-up: which of the books waiting to leave unfinished. */
  readonly whichToSwap: string;
  /** The heart that keeps a book in the child's own library. */
  readonly keepInMyLibrary: string;
  readonly openTheBook: string;
  readonly pageOf: (page: number, pages: number) => string;
  readonly backAPage: string;
  readonly closeTheBook: string;
  readonly nextPage: string;
  /** By day, while the page rests a moment before the next one opens. */
  readonly nextSoon: string;
  /** The next-page button while the narrator still reads. */
  readonly listenFirst: string;
  readonly readThisPage: string;
  /** Says who the hero is and the grade the words fit, once both are set. */
  readonly starring: (name: string, grade: SchoolGrade) => string;
  readonly change: string;
  /** Why a move up to this grade needs a grown-up. */
  readonly spookyGrade: string;
  readonly grownUpQuestion: GrownUpQuestionWords;
  readonly print: string;
  readonly storySoFar: string;
  readonly readItToMe: string;
  readonly stopReading: string;
  /** An answer as read aloud after the question: "A wave?", then "Or a soft hoot?". */
  readonly answerAsked: (label: string, index: number) => string;
  readonly journey: (name: string) => string;
  readonly keepGoing: string;
  readonly saveMyPlace: string;
  readonly sweetDreams: (name: string) => string;
  readonly placeSaved: string;
  readonly goodnight: (name: string) => string;
  /** Said after goodnight, in the dark. */
  readonly sleepTight: string;
  /** Asked near the night's last story; the child can say no. */
  readonly tiredYet: (name: string) => string;
  readonly yesSleepy: string;
  readonly notYet: string;
  /** After the child said they're sleepy, or after the night's last story. */
  readonly storiesTomorrow: string;
  readonly lastStory: string;
  readonly lightsOff: string;
  readonly picturesSleeping: string;
  readonly lightsOn: string;
  readonly dreams: string;
  readonly adventureComplete: (name: string) => string;
  readonly forGrownUps: (lesson: string) => string;
  readonly readAgain: string;
  readonly shelf: string;
  /** Opens the book in learning mode, to read it out loud. */
  readonly learnIt: string;
  readonly goalStar: string;
  /** For a star that comes in place of a present, once every present is won. */
  readonly bookStar: string;
  readonly claw: ClawWords;
  readonly prize: PrizeWords;
  readonly tellAGrownUp: string;
  /** Said when a word that isn't for stories vanishes from the name box. */
  readonly tuckedAway: string;
}

const en: ReaderWords = {
  back: 'Back',
  backToMap: 'Back to the map',
  coverOf: (title) => `Cover of ${title}`,
  yourChild: 'your child',
  whoIsTheHero: 'Who is the hero?',
  childsName: "Child's name",
  schoolGrade: 'School grade',
  words: 'Words',
  grades: schoolGradeLabels,
  stretches: wordStretchLabels,
  keepReading: '🔖 Keep reading',
  startOver: '↺ Start over',
  finishFirst: 'Let’s finish this one first!',
  finishOneFirst: 'Let’s finish one first!',
  whichOne: 'Which story shall we go back to?',
  waitsAt: (title, page) => `${title} saved your spot on page ${page}. What happens next?`,
  waitsAloud: (title) => `${title}. What happens next?`,
  letThemSwap: 'Not the right book? A grown-up can swap it',
  whichToSwap: 'Which book should go back on the shelf?',
  keepInMyLibrary: 'Keep it in My Library',
  openTheBook: '📖 Open the book',
  pageOf: (page, pages) => `Page ${page} of ${pages}`,
  backAPage: 'Back a page',
  closeTheBook: 'Close the book',
  nextPage: 'Next page',
  nextSoon: 'Next page, in a moment',
  listenFirst: 'Listen to this page: the next one opens after it',
  readThisPage: 'Read this page to me',
  starring: (name, grade) => {
    const label = schoolGradeLabels[grade];
    return `⭐ Starring ${name} · ${/^\d/.test(grade) ? `${label} grade` : label}`;
  },
  change: 'Change',
  spookyGrade: 'From 3rd grade on, the spooky books open too, so a grown-up picks this one.',
  grownUpQuestion: englishGrownUpQuestion,
  print: '🖨️ Print',
  storySoFar: 'The story so far',
  readItToMe: 'Read it to me',
  stopReading: 'Stop reading',
  answerAsked,
  journey: (name) => `What a journey, ${name}! Keep going, or save your place and say goodnight?`,
  keepGoing: '📖 Keep going',
  saveMyPlace: '🔖 Save my place',
  sweetDreams: (name) => `Sweet dreams, ${name}.`,
  placeSaved: 'Your place is saved. Tomorrow the story starts right where you stopped.',
  goodnight: (name) => farewell(true, name),
  sleepTight: 'Sleep tight.',
  tiredYet: (name) => `Are you tired yet${name ? `, ${name}` : ''}? Let’s continue tomorrow.`,
  yesSleepy: '😴 Yes, goodnight',
  notYet: '📖 Not yet',
  storiesTomorrow: 'The stories will be here tomorrow night.',
  lastStory: 'That was tonight’s last story.',
  lightsOff: 'Lights off. Just listen.',
  picturesSleeping: 'The pictures are sleeping. The story goes on.',
  lightsOn: '☀️ Lights on',
  dreams: 'Sweet dreams.',
  adventureComplete: (name) => farewell(false, name),
  forGrownUps: (lesson) => `For grown-ups: ${lesson}`,
  readAgain: '↺ Read again',
  shelf: '📚 Back to the shelf',
  learnIt: '🎤 Read it out loud',
  goalStar: '⭐ You reached a goal, so you won a star!',
  bookStar: '⭐ You have every present, so you won a star!',
  claw: {
    pickACapsule: '🕹️ Pick a capsule to see who is on your new sticker!',
    capsule: (number) => `Capsule ${number}`,
    won: (friend) => `You got ${friend}!`,
  },
  prize: englishPrizeWords,
  tuckedAway,
  tellAGrownUp,
};

const es: ReaderWords = {
  back: 'Volver',
  backToMap: 'Volver al mapa',
  coverOf: (title) => `Portada de ${title}`,
  yourChild: 'tu peque',
  whoIsTheHero: '¿Quién es el héroe o la heroína?',
  childsName: 'Nombre del niño o la niña',
  schoolGrade: 'Grado escolar',
  words: 'Palabras',
  grades: {
    pre: 'Preescolar',
    K: 'Kínder',
    '1': '1.º',
    '2': '2.º',
    '3': '3.º',
    '4': '4.º',
    '5': '5.º',
  },
  stretches: { easier: '🐢 Más fácil', right: '⭐ Justo a su nivel', harder: '🚀 Más difícil' },
  keepReading: '🔖 Seguir leyendo',
  startOver: '↺ Empezar de nuevo',
  finishFirst: '¡Primero terminemos este!',
  finishOneFirst: '¡Primero terminemos uno!',
  whichOne: '¿A qué cuento volvemos?',
  waitsAt: (title, page) => `${title} te guardó el lugar en la página ${page}. ¿Qué pasará ahora?`,
  waitsAloud: (title) => `${title}. ¿Qué pasará ahora?`,
  letThemSwap: '¿No es el libro ideal? Un adulto puede cambiarlo',
  whichToSwap: '¿Qué libro vuelve al estante?',
  keepInMyLibrary: 'Guardar en mi biblioteca',
  openTheBook: '📖 Abrir el libro',
  pageOf: (page, pages) => `Página ${page} de ${pages}`,
  backAPage: 'Página anterior',
  closeTheBook: 'Cerrar el libro',
  nextPage: 'Página siguiente',
  nextSoon: 'Página siguiente, en un momento',
  listenFirst: 'Escucha esta página: la siguiente se abre después',
  readThisPage: 'Léeme esta página',
  starring: (name, grade) =>
    `⭐ Protagonista: ${name} · ${es.grades[grade]}${/^\d/.test(grade) ? ' grado' : ''}`,
  change: 'Cambiar',
  spookyGrade:
    'Desde 3.º también se abren los libros de miedo, así que este grado lo elige un adulto.',
  grownUpQuestion: {
    ask: (sum) => `Solo para adultos: ¿cuánto es ${sum}?`,
    open: 'Abrir',
    notQuite: 'Casi. Aquí tienes otra.',
  },
  print: '🖨️ Imprimir',
  storySoFar: 'La historia hasta ahora',
  readItToMe: 'Léemelo',
  stopReading: 'Dejar de leer',
  answerAsked: (label, index) => {
    if (/[!?¡¿]/.test(label)) return label;
    if (index === 0) return `¿${label}?`;
    // "o" turns into "u" before a word that starts with an o sound.
    const or = /^h?[oó]/i.test(label) ? 'U' : 'O';
    return `¿${or} ${lowerFirst(label)}?`;
  },
  journey: (name) =>
    `¡Qué viaje, ${name}! ¿Seguimos leyendo o guardamos la página y decimos buenas noches?`,
  keepGoing: '📖 Seguir',
  saveMyPlace: '🔖 Guardar mi página',
  sweetDreams: (name) => `Dulces sueños, ${name}.`,
  placeSaved: 'Tu página está guardada. Mañana la historia sigue justo donde la dejaste.',
  goodnight: (name) => `Buenas noches, ${name}.`,
  sleepTight: 'Que descanses.',
  tiredYet: (name) => `¿Ya tienes sueño${name ? `, ${name}` : ''}? Seguimos mañana.`,
  yesSleepy: '😴 Sí, buenas noches',
  notYet: '📖 Todavía no',
  storiesTomorrow: 'Los cuentos te esperan mañana por la noche.',
  lastStory: 'Ese fue el último cuento de esta noche.',
  lightsOff: 'Luces apagadas. Solo escucha.',
  picturesSleeping: 'Los dibujos duermen. La historia sigue.',
  lightsOn: '☀️ Encender la luz',
  dreams: 'Dulces sueños.',
  adventureComplete: (name) => `¡Terminaste la aventura, ${name}!`,
  forGrownUps: (lesson) => `Para los adultos: ${lesson}`,
  readAgain: '↺ Leer otra vez',
  shelf: '📚 Volver al librero',
  learnIt: '🎤 Leerlo en voz alta',
  goalStar: '⭐ ¡Cumpliste una meta y ganaste una estrella!',
  bookStar: '⭐ ¡Ya tienes todos los regalos, así que ganaste una estrella!',
  claw: {
    pickACapsule: '🕹️ ¡Elige una cápsula para ver quién sale en tu calcomanía!',
    capsule: (number) => `Cápsula ${number}`,
    won: (friend) => `¡Te tocó ${friend}!`,
  },
  prize: {
    youGotOne: '¡Ganaste un premio sorpresa para tu avatar!',
    goal: '¡Cumpliste una meta!',
    themes: {
      halloween: 'Leíste un cuento de sustos, así que este premio es de Halloween.',
      sea: 'Leíste un cuento del mar, así que este premio es del océano.',
      space: 'Leíste un cuento del espacio, así que este premio es espacial.',
      royal: 'Leíste un cuento de la realeza, así que este premio es real.',
      winter: 'Leíste un cuento de nieve, así que este premio es de invierno.',
    },
    pickABox: '¡Elige una caja!',
    box: (number) => `Caja sorpresa ${number}`,
    won: () => '¡Mira lo que ganaste!',
    wear: 'Ponérmelo ahora',
    wearing: '¡Ya lo llevas puesto!',
    makeCharacter: 'Crear mi personaje',
    another: 'Abrir otra caja',
    readItToMe: 'Léemelo',
  },
  tuckedAway: 'Lumi guardó una palabra que no es para cuentos.',
  tellAGrownUp:
    'Eso suena muy importante. Si alguien te está haciendo daño, o te sientes triste o con miedo, por favor cuéntaselo a un adulto de confianza, como tu maestra o maestro, tu mamá, tu papá u otro adulto que te cuide. No vas a tener problemas por contarlo.',
};

const zh: ReaderWords = {
  back: '返回',
  backToMap: '回到地图',
  coverOf: (title) => `《${title}》的封面`,
  yourChild: '你的孩子',
  whoIsTheHero: '谁是故事的主角？',
  childsName: '孩子的名字',
  schoolGrade: '年级',
  words: '词语难度',
  grades: {
    pre: '幼儿园',
    K: '学前班',
    '1': '一年级',
    '2': '二年级',
    '3': '三年级',
    '4': '四年级',
    '5': '五年级',
  },
  stretches: { easier: '🐢 简单一点', right: '⭐ 刚刚好', harder: '🚀 难一点' },
  keepReading: '🔖 接着读',
  startOver: '↺ 从头开始',
  finishFirst: '我们先把这本读完吧！',
  finishOneFirst: '我们先读完一本吧！',
  whichOne: '想接着读哪一个故事呢？',
  waitsAt: (title, page) => `《${title}》帮你留好了位置，在第${page}页。接下来会发生什么呢？`,
  waitsAloud: (title) => `《${title}》。接下来会发生什么呢？`,
  letThemSwap: '这本不合适？请大人帮你换一本',
  whichToSwap: '把哪一本放回书架？',
  keepInMyLibrary: '放进我的书架',
  openTheBook: '📖 打开书',
  pageOf: (page, pages) => `第${page}页，共${pages}页`,
  backAPage: '上一页',
  closeTheBook: '合上书',
  nextPage: '下一页',
  nextSoon: '下一页，马上就好',
  listenFirst: '先听完这一页，下一页就会打开',
  readThisPage: '给我读这一页',
  starring: (name, grade) => `⭐ 主角：${name} · ${zh.grades[grade]}`,
  change: '修改',
  spookyGrade: '从三年级起，吓人的书也会打开，所以这个年级要由大人来选。',
  grownUpQuestion: {
    ask: (sum) => `请大人回答：${sum} 等于多少？`,
    open: '打开',
    notQuite: '不太对，再来一题。',
  },
  print: '🖨️ 打印',
  storySoFar: '前面的故事',
  readItToMe: '读给我听',
  stopReading: '停止朗读',
  answerAsked: (label, index) => {
    const said = label.replace(/[？?！!。]$/, '');
    return index === 0 ? `${said}？` : `还是${said}？`;
  },
  journey: (name) => `${name}，这一路真精彩！是接着读，还是记下这一页，说晚安呢？`,
  keepGoing: '📖 接着读',
  saveMyPlace: '🔖 记下这一页',
  sweetDreams: (name) => `做个好梦，${name}。`,
  placeSaved: '已经记下这一页了。明天故事会从你停下的地方接着讲。',
  goodnight: (name) => `晚安，${name}。`,
  sleepTight: '睡个好觉。',
  tiredYet: (name) => `${name ? `${name}，` : ''}困了吗？我们明天接着读吧。`,
  yesSleepy: '😴 困了，晚安',
  notYet: '📖 还不困',
  storiesTomorrow: '故事明晚还在这里等你。',
  lastStory: '这是今晚的最后一个故事。',
  lightsOff: '关灯啦，静静地听。',
  picturesSleeping: '图画睡着了，故事还在继续。',
  lightsOn: '☀️ 开灯',
  dreams: '做个好梦。',
  adventureComplete: (name) => `冒险完成啦，${name}！`,
  forGrownUps: (lesson) => `给大人的话：${lesson}`,
  readAgain: '↺ 再读一遍',
  shelf: '📚 回到书架',
  learnIt: '🎤 大声读一读',
  goalStar: '⭐ 你完成了一个目标，得到一颗星星！',
  bookStar: '⭐ 你已经有了所有的礼物，所以得到一颗星星！',
  claw: {
    pickACapsule: '🕹️ 选一个扭蛋，看看新贴纸上是谁！',
    capsule: (number) => `扭蛋${number}`,
    won: (friend) => `你得到了${friend}！`,
  },
  prize: {
    youGotOne: '你的小人得到了一份神秘奖品！',
    goal: '你完成了一个目标！',
    themes: {
      halloween: '你读了一本万圣节风格的书，所以这是一份万圣节奖品。',
      sea: '你读了一个大海的故事，所以这是一份海洋奖品。',
      space: '你读了一个太空的故事，所以这是一份太空奖品。',
      royal: '你读了一个王室的故事，所以这是一份王室奖品。',
      winter: '你读了一个冰雪的故事，所以这是一份冬天的奖品。',
    },
    pickABox: '选一个盒子吧！',
    box: (number) => `神秘盒子${number}`,
    won: () => '看看你得到了什么！',
    wear: '现在就戴上',
    wearing: '已经戴上啦！',
    makeCharacter: '制作我的小人',
    another: '再开一个盒子',
    readItToMe: '读给我听',
  },
  tuckedAway: 'Lumi把一个不适合故事的词收起来了。',
  tellAGrownUp:
    '这听起来很重要。如果有人伤害你，或者你觉得难过、害怕，请告诉一个你信任的大人，比如老师、爸爸妈妈，或者其他保护你的大人。你没有做错事。',
};

/** The reader's own words in each language the app speaks. */
export const readerWords: Readonly<Record<Language, ReaderWords>> = { en, es, zh };
