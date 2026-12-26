import type { Language } from '@/language/language';
import type { SchoolGrade, WordStretch } from '@/words/grades';

/** Everything the book reader says around a story's own words, in one language. */
export interface ReaderWords {
  /** The voice that reads aloud, as a BCP 47 tag the device's speech knows. */
  readonly voice: string;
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
  readonly adventureComplete: (name: string) => string;
  readonly forGrownUps: (lesson: string) => string;
  readonly readAgain: string;
  readonly shelf: string;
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
  voice: 'en-US',
  backToShelf: 'Back to the shelf',
  coverOf: (title) => `Cover of ${title}`,
  yourChild: 'your child',
  whoIsTheHero: 'Who is the hero?',
  childsName: "Child's name",
  schoolGrade: 'School grade',
  words: 'Words',
  grades: {
    pre: 'Preschool',
    K: 'Kindergarten',
    '1': '1st',
    '2': '2nd',
    '3': '3rd',
    '4': '4th',
    '5': '5th',
  },
  stretches: { easier: '🐢 Easier', right: '⭐ Just right', harder: '🚀 Harder' },
  keepReading: '🔖 Keep reading',
  startOver: '↺ Start over',
  openTheBook: '📖 Open the book',
  pageOf: (page, pages) => `Page ${page} of ${pages}`,
  backAPage: 'Back a page',
  closeTheBook: 'Close the book',
  nextPage: 'Next page',
  storySoFar: 'The story so far',
  readItToMe: 'Read it to me',
  stopReading: 'Stop reading',
  answerAsked: (label, index) => asked(index === 0 ? label : `Or ${lowerFirst(label)}`),
  journey: (name) => `What a journey, ${name}! Keep going, or save your place and say goodnight?`,
  keepGoing: '📖 Keep going',
  saveMyPlace: '🔖 Save my place',
  sweetDreams: (name) => `Sweet dreams, ${name}.`,
  placeSaved: 'Your place is saved. Tomorrow the story starts right where you stopped.',
  goodnight: (name) => `Goodnight, ${name}.`,
  adventureComplete: (name) => `Adventure complete, ${name}!`,
  forGrownUps: (lesson) => `For grown-ups: ${lesson}`,
  readAgain: '↺ Read again',
  shelf: '📚 Back to the shelf',
  tuckedAway: 'Lumi tucked away a word that isn’t for stories.',
  tellAGrownUp:
    'That sounds really important. If someone is hurting you, or you feel sad or scared, please tell a grown-up you trust, like a teacher, a parent or another grown-up who keeps you safe. You are not in trouble.',
};

const es: ReaderWords = {
  voice: 'es-US',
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
  adventureComplete: (name) => `¡Terminaste la aventura, ${name}!`,
  forGrownUps: (lesson) => `Para los adultos: ${lesson}`,
  readAgain: '↺ Leer otra vez',
  shelf: '📚 Volver al librero',
  tuckedAway: 'Lumi guardó una palabra que no es para cuentos.',
  tellAGrownUp:
    'Eso suena muy importante. Si alguien te está haciendo daño, o te sientes triste o con miedo, por favor cuéntaselo a un adulto de confianza, como tu maestra o maestro, tu mamá, tu papá u otro adulto que te cuide. No vas a tener problemas por contarlo.',
};

const zh: ReaderWords = {
  voice: 'zh-CN',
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
  adventureComplete: (name) => `冒险完成啦，${name}！`,
  forGrownUps: (lesson) => `给大人的话：${lesson}`,
  readAgain: '↺ 再读一遍',
  shelf: '📚 回到书架',
  tuckedAway: 'Lumi把一个不适合故事的词收起来了。',
  tellAGrownUp:
    '这听起来很重要。如果有人伤害你，或者你觉得难过、害怕，请告诉一个你信任的大人，比如老师、爸爸妈妈，或者其他保护你的大人。你没有做错事。',
};

/** The reader's own words in each language the app speaks. */
export const readerWords: Readonly<Record<Language, ReaderWords>> = { en, es, zh };
