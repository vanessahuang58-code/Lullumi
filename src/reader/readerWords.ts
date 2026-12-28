import type { Language } from '@/language/language';
import type { ClawWords } from '@/modes/ClawMachine';
import { englishTip, type StickersTipWords } from '@/modes/Stickers';
import { tellAGrownUp, tuckedAway } from '@/safety/KindNotes';
import { farewell } from '@/stories/starter/reading';
import {
  schoolGradeLabels,
  wordStretchLabels,
  type SchoolGrade,
  type WordStretch,
} from '@/words/grades';

/** Everything the book reader says around a story's own words, in one language. */
export interface ReaderWords {
  readonly backToShelf: string;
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
  readonly openTheBook: string;
  readonly pageOf: (page: number, pages: number) => string;
  readonly backAPage: string;
  readonly closeTheBook: string;
  readonly nextPage: string;
  /** The next-page button while the narrator still reads. */
  readonly listenFirst: string;
  /** The next-page button while the page waits for the child to read it. */
  readonly readAloudFirst: string;
  readonly readThisPage: string;
  /** Says who the hero is and the grade the words fit, once both are set. */
  readonly starring: (name: string, grade: SchoolGrade) => string;
  readonly change: string;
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
  readonly newSticker: string;
  readonly stickerBook: string;
  readonly stickersTip: StickersTipWords;
  readonly claw: ClawWords;
  readonly tellAGrownUp: string;
  /** Said when a word that isn't for stories vanishes from the name box. */
  readonly tuckedAway: string;
}

/** "A raincoat" as said after "or": "a raincoat". */
const lowerFirst = (text: string) =>
  text.replace(/^[A-ZÁÉÍÓÚÑ](?=[a-záéíóúñ ])/, (first) => first.toLowerCase());

/** An answer read as a question, unless it already ends in its own ! or ?. */
const asked = (text: string) => (/[!?.…]$/.test(text) ? text : `${text}?`);

const en: ReaderWords = {
  backToShelf: 'Back to the shelf',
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
  openTheBook: '📖 Open the book',
  pageOf: (page, pages) => `Page ${page} of ${pages}`,
  backAPage: 'Back a page',
  closeTheBook: 'Close the book',
  nextPage: 'Next page',
  listenFirst: 'Listen to this page: the next one opens after it',
  readAloudFirst: 'Read this page aloud to open the next one',
  readThisPage: 'Read this page to me',
  starring: (name, grade) => {
    const label = schoolGradeLabels[grade];
    return `⭐ Starring ${name} · ${/^\d/.test(grade) ? `${label} grade` : label}`;
  },
  change: 'Change',
  print: '🖨️ Print',
  storySoFar: 'The story so far',
  readItToMe: 'Read it to me',
  stopReading: 'Stop reading',
  answerAsked: (label, index) => asked(index === 0 ? label : `Or ${lowerFirst(label)}`),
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
  newSticker: '⭐ New sticker!',
  stickerBook: '📒 My sticker book',
  stickersTip: englishTip,
  claw: {
    pickACapsule: '🕹️ Galaxy claw machine: pick a capsule!',
    capsule: (number) => `Capsule ${number}`,
    won: (sticker) => `You got a sticker ${sticker}!`,
    wonRare: (sticker) => `Wow, a rare sticker ${sticker}!`,
  },
  tuckedAway,
  tellAGrownUp,
};

const es: ReaderWords = {
  backToShelf: 'Volver al librero',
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
  openTheBook: '📖 Abrir el libro',
  pageOf: (page, pages) => `Página ${page} de ${pages}`,
  backAPage: 'Página anterior',
  closeTheBook: 'Cerrar el libro',
  nextPage: 'Página siguiente',
  listenFirst: 'Escucha esta página: la siguiente se abre después',
  readAloudFirst: 'Lee esta página en voz alta para abrir la siguiente',
  readThisPage: 'Léeme esta página',
  starring: (name, grade) =>
    `⭐ Protagonista: ${name} · ${es.grades[grade]}${/^\d/.test(grade) ? ' grado' : ''}`,
  change: 'Cambiar',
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
  newSticker: '⭐ ¡Calcomanía nueva!',
  stickerBook: '📒 Mi álbum de calcomanías',
  stickersTip: {
    label: 'Sobre las calcomanías',
    about:
      'Termina un libro para ganar una calcomanía. Leer en voz alta gana calcomanías brillantes y estrellas mágicas.',
  },
  claw: {
    pickACapsule: '🕹️ La garra de la galaxia: ¡elige una cápsula!',
    capsule: (number) => `Cápsula ${number}`,
    won: (sticker) => `¡Ganaste una calcomanía ${sticker}!`,
    wonRare: (sticker) => `¡Guau, una calcomanía rara ${sticker}!`,
  },
  tuckedAway: 'Lumi guardó una palabra que no es para cuentos.',
  tellAGrownUp:
    'Eso suena muy importante. Si alguien te está haciendo daño, o te sientes triste o con miedo, por favor cuéntaselo a un adulto de confianza, como tu maestra o maestro, tu mamá, tu papá u otro adulto que te cuide. No vas a tener problemas por contarlo.',
};

const zh: ReaderWords = {
  backToShelf: '回到书架',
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
  openTheBook: '📖 打开书',
  pageOf: (page, pages) => `第${page}页，共${pages}页`,
  backAPage: '上一页',
  closeTheBook: '合上书',
  nextPage: '下一页',
  listenFirst: '先听完这一页，下一页就会打开',
  readAloudFirst: '大声读完这一页，下一页就会打开',
  readThisPage: '给我读这一页',
  starring: (name, grade) => `⭐ 主角：${name} · ${zh.grades[grade]}`,
  change: '修改',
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
  newSticker: '⭐ 新贴纸！',
  stickerBook: '📒 我的贴纸本',
  stickersTip: {
    label: '贴纸怎么来',
    about: '读完一本书就能得到一张贴纸。大声朗读还能得到闪亮的贴纸和魔法星星。',
  },
  claw: {
    pickACapsule: '🕹️ 银河抓娃娃机：选一个扭蛋吧！',
    capsule: (number) => `扭蛋${number}`,
    won: (sticker) => `你得到了一张贴纸${sticker}！`,
    wonRare: (sticker) => `哇，一张稀有贴纸${sticker}！`,
  },
  tuckedAway: 'Lumi把一个不适合故事的词收起来了。',
  tellAGrownUp:
    '这听起来很重要。如果有人伤害你，或者你觉得难过、害怕，请告诉一个你信任的大人，比如老师、爸爸妈妈，或者其他保护你的大人。你没有做错事。',
};

/** The reader's own words in each language the app speaks. */
export const readerWords: Readonly<Record<Language, ReaderWords>> = { en, es, zh };
