import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Hoy es la fiesta de cumpleaños de Ellie, la elefanta, en la pradera. {name}, Lumi el zorrito y Dream la conejita cuelgan globos y ponen un pastel gigante. Todo está listo.',
  'Dream trae un regalo: una flor rara y brillante llamada Cosquiflor. Ellie la huele con ganas. Se le mueve la trompa. Le lloran los ojos. “Ah… ah… ¡ACHÍS!”. ¡Sale una nube de brillantina!',
  '¡Brillantina por todas partes! El pastel se vuelve de arcoíris. Los pájaros brillan. El estanque brilla tanto que los patos tienen que ponerse lentes de sol. “¡Perdón!”, dice Ellie. “¡Achís!”',
  'Cada estornudo es más grande que el anterior. Uno lanza la carpa de la fiesta a un árbol. Otro hace una tormenta de nieve de brillantina sobre todo el pueblo. Todo el mundo patina y resbala. ¡Uiii!',
  'Entonces la trompa de Ellie empieza a inflarse como un globo gigante. Más grande, más grande, ¡MÁS GRANDE! “Ay, no”, dice Lumi. “¡Este va a ser el estornudo más grande de todos!”',
  'Todos corren de aquí para allá. Lumi sujeta la trompa de Ellie. Dream trae una sábana como pañuelo gigante. Todos se tapan los oídos. La trompa tiembla. “Ah… ah… AAAH…”',
  'Entonces {name} ve algo chiquitito. Pegado en la puntita de la trompa de Ellie hay un pequeño pétalo rosado de la Cosquiflor. Se agita cada vez que Ellie respira. Cosquillas, cosquillas.',
  '“¡Eso es lo que te hace cosquillas!”, dice {name}, y quita el pétalo con cuidado. La trompa de Ellie se va encogiendo despacito. El estornudo gigante se convierte en un “chís” chiquitito, con un solo destello.',
  '¡Todos aplauden! Barren la brillantina, la guardan en frascos y los cuelgan en los árboles. Cuando llega la noche, los frascos titilan como estrellas, y Ellie tiene la fiesta de cumpleaños más bonita de todas.',
  'Todo vuelve a la normalidad. Bueno, casi. La barba del abuelo Tejón sigue brillando, y él dice que la va a dejar así. Y cada vez que alguien canta “Feliz cumpleaños”, a Ellie le brillan las orejas.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Hoy es la fiesta de cumpleaños de Ellie, la elefanta, en la pradera soleada. {name}, Lumi el zorrito y Dream la conejita cuelgan globos, ponen un pastel gigante de fresa e inflan una carpa de fiesta. Todo está perfectamente listo.',
  'Dream trae un regalo especial: una flor rara y brillante llamada Cosquiflor. Ellie la huele un buen rato, muy feliz. Se le mueve la trompa. Le lloran los ojos. “Ah… ah… ¡ACHÍS!”. ¡Sale una nube enorme de brillantina!',
  '¡Brillantina por todas partes! El pastel se pone de todos los colores del arcoíris. Los pájaros brillan como joyitas. El estanque brilla tanto que los patos tienen que ponerse lentes de sol. “¡Perdón!”, dice Ellie. “¡No puedo parar! ¡Achís!”',
  'Cada estornudo es más grande que el anterior. Uno lanza la carpa de la fiesta directo a un árbol. Otro hace una tormenta de nieve de brillantina sobre todo el pueblo. Todo el mundo patina y resbala por las calles brillantes. ¡Uiii!',
  'Entonces la trompa de Ellie empieza a inflarse como un globo gigante. Más grande, más grande, ¡MÁS GRANDE! “Ay, no”, susurra Lumi. “¡Este va a ser el estornudo más grande de la historia de los estornudos!”',
  'Todos corren de aquí para allá. Lumi sujeta la trompa de Ellie con las dos patas. Dream arrastra una sábana para usarla como pañuelo gigante. Todo el pueblo se tapa los oídos. La trompa tiembla. “Ah… ah… AAAH…”',
  'Entonces {name} ve algo chiquitito. Pegado en la puntita de la trompa de Ellie hay un pequeño pétalo rosado de la Cosquiflor. Se agita cada vez que Ellie toma y suelta el aire. Cosquillas, cosquillas, cosquillas.',
  '“¡Eso es lo que te hace cosquillas!”, dice {name}, y quita el pétalo con muchísimo cuidado. La trompa de Ellie se va encogiendo despacito. El estornudo gigante se convierte en un “chís” chiquitito, con un solo destellito.',
  '¡Todos aplauden! Barren toda la brillantina, la guardan en frascos y los cuelgan en los árboles. Cuando llega la noche, los frascos titilan como estrellas, y Ellie tiene la fiesta de cumpleaños más bonita que la pradera haya visto jamás.',
  'Todo vuelve a la normalidad. Bueno, casi. La barba del abuelo Tejón sigue brillando, y él dice que la va a dejar así para siempre. Y cada vez que alguien canta “Feliz cumpleaños”, a Ellie le brillan las orejas.',
];

export default {
  title: 'La elefanta que estornudaba brillantina',
  blurb:
    'En la fiesta de cumpleaños de Ellie, la elefanta, basta con oler una flor brillante para que empiece una tormenta de estornudos de brillantina… ¡y ya viene el estornudo más grande de todos!',
  lesson:
    'Los problemas grandes pueden tener causas chiquitas, así que mira con atención y mantén la calma.',
  text: {
    '2-3': {
      simple: [
        '¡Feliz cumpleaños, Ellie!',
        'Snif… ¡ACHÍS! ¡Brillantina!',
        '¡Patos que brillan!',
        '¡Fiuuu! ¡A resbalar!',
        '¡Una trompa grande, GRANDE!',
        '¡Sujétenla! Ah… ah…',
        '¡Un pétalo chiquito!',
        '¡Fuera! ¡Chís!',
        '¡Frascos que brillan!',
        '¡Barba brillante! ¡Adiós, {name}!',
      ],
      harder: [
        '¡Es la fiesta de cumpleaños de Ellie, la elefanta!',
        'Ellie huele una flor. ¡ACHÍS! ¡Brillantina!',
        '¡Los patos necesitan lentes de sol!',
        '¡Estornudos grandes! ¡La carpa sale volando!',
        '¡La trompa de Ellie se pone muy, muy grande!',
        'Todos la sujetan fuerte. Ah… ah…',
        '{name} ve un pétalo chiquito en la trompa.',
        '{name} quita el pétalo. ¡Chís! ¡Uf!',
        'Los frascos de brillantina brillan de noche.',
        '¡La barba del abuelo Tejón sigue brillando! ¡Ja!',
      ],
      challenging: [
        '¡Es el cumpleaños de Ellie, la elefanta! Todos cuelgan globos.',
        'Ellie huele una flor brillante. ¡ACHÍS! ¡Sale brillantina!',
        'El pastel es de arcoíris. ¡Los patos usan lentes de sol!',
        '¡Cada estornudo es más grande! La carpa sale volando a un árbol.',
        'La trompa de Ellie se infla como un globo gigante. ¡Ay, no!',
        'Lumi sujeta la trompa. Dream trae un pañuelo grande.',
        '¡{name} ve un pétalo chiquito pegado en la trompa de Ellie!',
        '{name} quita el pétalo. ¡El gran estornudo es solo un “chís”!',
        'Guardan la brillantina en frascos. De noche, titilan.',
        'La barba del abuelo Tejón sigue brillando. ¡Adiós, {name}!',
      ],
    },
    '4-5': {
      simple: [
        '¡Es el cumpleaños de Ellie, la elefanta! {name}, Lumi y Dream cuelgan globos.',
        'Ellie huele una flor brillante. ¡ACHÍS! ¡Sale una gran nube de brillantina!',
        'El pastel se vuelve de arcoíris. Los pájaros brillan. ¡Los patos necesitan lentes de sol!',
        '¡Los estornudos son cada vez más grandes! Uno lanza la carpa a un árbol. ¡A patinar y resbalar!',
        'Entonces la trompa de Ellie se infla como un globo gigante. ¡Ya viene el estornudo más grande!',
        'Lumi sujeta la trompa. Dream trae una sábana. ¡Todos se tapan los oídos!',
        '{name} ve un pétalo rosado chiquito pegado en la trompa de Ellie. ¡Cosquillas, cosquillas!',
        '{name} quita el pétalo con cuidado. ¡El gran estornudo es solo un “chís” chiquitito!',
        'Guardan la brillantina en frascos. De noche, los frascos titilan como estrellas.',
        '¡La barba del abuelo Tejón sigue brillando, y le encanta! ¡Feliz cumpleaños, Ellie!',
      ],
      harder: [
        '¡Es la fiesta de cumpleaños de Ellie, la elefanta! {name}, Lumi y Dream cuelgan globos y ponen un pastel gigante.',
        'Dream le regala a Ellie una flor brillante. Ellie la huele. “Ah… ah… ¡ACHÍS!”. ¡Sale una nube de brillantina!',
        '¡Brillantina por todas partes! El pastel se vuelve de arcoíris, los pájaros brillan, ¡y los patos se ponen lentes de sol!',
        'Cada estornudo es más grande. Uno lanza la carpa a un árbol. ¡Otro hace una tormenta de nieve de brillantina!',
        'Entonces la trompa de Ellie se infla como un globo gigante. “¡Este va a ser el estornudo más grande de todos!”, dice Lumi.',
        'Lumi sujeta la trompa. Dream arrastra una sábana para usarla como pañuelo. La trompa tiembla. “Ah… ah…”',
        'Entonces {name} ve un pétalo rosado chiquito pegado en la puntita de la trompa de Ellie. ¡Cosquillas, cosquillas!',
        '{name} quita el pétalo con cuidado. La trompa se encoge, ¡y el gran estornudo es solo un “chís” chiquitito!',
        'Barren la brillantina, la guardan en frascos y los cuelgan en los árboles. De noche, los frascos titilan como estrellas.',
        'Ahora la barba del abuelo Tejón brilla para siempre, y a él le encanta. ¡Feliz cumpleaños, Ellie!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'Hoy es la fiesta de cumpleaños de Ellie, la elefanta, en la pradera soleada, y todo el mundo está invitado. {name}, Lumi el zorrito y Dream la conejita cuelgan globos y banderines, ponen un pastel gigante de fresa de tres pisos e inflan una carpa de fiesta a rayas. Todo está perfecta y maravillosamente listo.',
        'Dream trae un regalo muy especial: una flor rara y brillante llamada Cosquiflor, que encontró a la orilla del bosque encantado. Ellie la huele un buen rato, muy feliz. Se le mueve la trompa. Le lloran los ojos. “Ah… ah… ¡ACHÍS!”. ¡Sale una nube gigantesca de brillantina de arcoíris!',
        '¡Brillantina por todas partes! El pastel se pone de todos los colores del arcoíris. Los pájaros brillan como joyitas voladoras. El estanque brilla tanto que los patos tienen que ponerse unos lentecitos de sol. “¡Perdón, perdón!”, dice Ellie. “¡No puedo parar! ¡Me hace cosquillas! ¡Achís!”',
        'Cada estornudo es más grande que el anterior. Uno lanza la carpa de la fiesta hasta lo alto de un roble. Otro manda una tormenta de nieve de brillantina a dar vueltas sobre todo el pueblo. Todo el mundo patina y resbala por las calles brillantes, y el abuelo Tejón pasa deslizándose sobre la panza. ¡Uiii!',
        'Entonces la trompa de Ellie empieza a inflarse como un globo gigante de feria. Más grande, más grande, ¡MÁS GRANDE!, hasta que tapa el sol. “Ay, no”, susurra Lumi. “¡Este va a ser el estornudo más grande de toda la historia de los estornudos! ¡Podría cubrir el pueblo entero!”',
        'Todos corren de aquí para allá. ¡Qué nervios! Lumi abraza la trompa de Ellie con las dos patas. Dream arrastra una sábana para usarla como pañuelo gigante. Todo el pueblo se tapa los oídos y aprieta los ojos. La trompa se tambalea peligrosamente. “Ah… ah… AAAH…”',
        'Entonces {name}, mirando con mucha atención, ve algo chiquitito. Pegado en la puntita de la trompa de Ellie hay un pequeño pétalo rosado de la Cosquiflor. Se agita cada vez que Ellie toma y suelta el aire. Cosquillas, cosquillas, cosquillas. ¡Con razón!',
        '“¡Eso es lo que te hace cosquillas!”, dice {name}, y quita el pétalo con muchísimo cuidado. La trompa de Ellie se va encogiendo despacito hasta volver a su tamaño normal, como un globo que se desinfla. El estornudo gigante se convierte en un “chís” chiquitito, con un solo destellito que se aleja flotando.',
        '¡Todos aplauden y se abrazan! Entre todos barren toda la brillantina, la guardan en frascos de vidrio y los cuelgan en las ramas de los árboles. Cuando llega la noche, los frascos titilan como mil estrellitas, y Ellie tiene la fiesta de cumpleaños más bonita que la pradera haya visto jamás.',
        'Todo vuelve a la normalidad. Bueno, casi. La barba grande y tupida del abuelo Tejón sigue brillando, y él dice que la va a dejar así para siempre, muchas gracias. Y cada vez que alguien canta “Feliz cumpleaños”, a Ellie le brillan un poquito sus grandes orejas.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'Hoy es la fiesta de cumpleaños de Ellie, la elefanta, en la pradera soleada. {name}, Lumi el zorrito y Dream la conejita cuelgan globos y banderines, ponen un pastel gigante de fresa y levantan una carpa de fiesta a rayas. Todo está perfectamente listo.',
        'Dream trae un regalo especial: una flor rara y brillante llamada Cosquiflor. Ellie la huele un buen rato, muy feliz. Se le estremece la trompa. Le lloran los ojos. “Ah… ah… ¡ACHÍS!”. ¡Estalla una nube enorme de brillantina de arcoíris!',
        '¡Brillantina por todas partes! El pastel se pone de todos los colores del arcoíris. Los pájaros brillan como joyitas. El estanque resplandece tanto que los patos deben usar lentes de sol. “¡Perdón, perdón!”, dice Ellie. “¡No puedo parar! ¡Achís!”',
        'Cada estornudo es más grande que el anterior. Uno lanza la carpa de la fiesta hasta un roble. Otro manda una ventisca de brillantina a dar vueltas sobre todo el pueblo. Todo el mundo patina y resbala por las calles brillantes. ¡Uiii!',
        'Entonces la trompa de Ellie empieza a hincharse como un globo gigante. Más grande, más grande, ¡MÁS GRANDE!, hasta que tapa el sol. “Ay, no”, susurra Lumi. “¡Este va a ser el estornudo más grande de la historia de los estornudos!”',
        'Todos corren de aquí para allá. ¡Qué nervios! Lumi abraza la trompa de Ellie con las dos patas. Dream arrastra una sábana como pañuelo gigante. Todo el pueblo se tapa los oídos. La trompa se tambalea peligrosamente. “Ah… ah… AAAH…”',
        'Entonces {name}, mirando con mucha atención, ve algo chiquitito. Pegado en la puntita de la trompa de Ellie hay un pequeño pétalo rosado de la Cosquiflor, que se agita cada vez que Ellie respira. Cosquillas, cosquillas, cosquillas.',
        '“¡Eso es lo que te hace cosquillas!”, dice {name}, mientras quita el pétalo con cuidado. La trompa de Ellie se va encogiendo despacito, como un globo que se desinfla. El estornudo colosal se convierte en un “chís” chiquitito, con un solo destello.',
        '¡Todos aplauden! Entre todos barren la brillantina, la guardan en frascos de vidrio y los cuelgan en los árboles. Cuando cae la noche, los frascos titilan como mil estrellas, y Ellie tiene el cumpleaños más bonito que la pradera haya visto jamás.',
        'Todo vuelve a la normalidad. Bueno, casi. La barba tupida del abuelo Tejón sigue brillando, y él insiste en dejarla así. Y cada vez que alguien canta “Feliz cumpleaños”, a Ellie le brillan las orejas, solo un poquito.',
      ],
      challenging: [
        'Hoy es la fiesta de cumpleaños de Ellie, la elefanta, en la pradera soleada, y todo el pueblo está invitado. {name}, Lumi el zorrito y Dream la conejita cuelgan globos y banderines, ponen un altísimo pastel de fresa de tres pisos y levantan una carpa de fiesta a rayas. Todo está perfecta, maravillosa y absolutamente listo.',
        'Dream trae un regalo muy especial: una flor rara y brillante llamada Cosquiflor, que descubrió a la orilla del bosque encantado. Ellie la huele un buen rato, encantada. Se le estremece la trompa. Le lloran los ojos. “Ah… ah… ¡ACHÍS!”. ¡Estalla una nube gigantesca y arremolinada de brillantina de arcoíris!',
        '¡Brillantina por todas partes! El pastel se pone de todos los colores del arcoíris. Los pájaros brillan como joyitas voladoras. El estanque resplandece tanto que los patos deben ponerse unos lentecitos de sol, que, por cierto, les parecen muy elegantes. “¡Perdón, perdón!”, dice Ellie. “¡No puedo parar! ¡Me hace muchísimas cosquillas! ¡Achís!”',
        'Cada estornudo es más grande que el anterior. Uno lanza la carpa de la fiesta de un solo golpe hasta lo alto de un roble. Otro manda una ventisca de brillantina a dar vueltas sobre el pueblo entero. Todo el mundo patina y resbala por las calles brillantes, y el abuelo Tejón pasa deslizándose sobre la panza como en un trineo, gritando: “¡Uiiiii!”.',
        'Entonces la trompa de Ellie empieza a hincharse como un globo gigante de feria. Más grande, más grande, ¡MÁS GRANDE!, hasta que tapa el sol y cubre de sombra toda la pradera. “Ay, no”, susurra Lumi. “¡Este va a ser el estornudo más grande de la historia de los estornudos! ¡Podría enterrar el pueblo entero bajo la brillantina!”',
        'Todos corren de aquí para allá. ¡Qué nervios! Lumi abraza la trompa de Ellie con las dos patas y la sujeta con fuerza. Dream arrastra una sábana para usarla como pañuelo descomunal. Todo el pueblo se tapa los oídos y aprieta los ojos. La trompa se tambalea peligrosamente. “Ah… ah… AAAH…”',
        'Entonces {name}, en lugar de dejarse llevar por los nervios, mira con mucha atención y ve algo chiquitito. Pegado en la puntita de la trompa de Ellie hay un pequeño pétalo rosado de la Cosquiflor. Se agita cada vez que Ellie toma y suelta el aire. Cosquillas, cosquillas, cosquillas. ¡Con razón!',
        '“¡Eso es lo que te hace cosquillas!”, dice {name}, y retira el pétalo con muchísimo cuidado. La trompa de Ellie se va encogiendo despacito hasta volver a su tamaño normal, como un globo que suelta un suspiro de aire. El estornudo colosal se convierte en un “chís” chiquitito, con un solo destellito que se aleja con la brisa.',
        '¡Todos aplauden, se ríen y se abrazan! Entre todos barren toda la brillantina, la guardan en frascos de vidrio y los cuelgan en las ramas de los árboles. Cuando cae la noche, los frascos titilan como mil estrellitas, y Ellie tiene la fiesta de cumpleaños más mágica que la pradera haya visto jamás.',
        'Todo vuelve a la normalidad. Bueno, casi. La barba grande y tupida del abuelo Tejón sigue brillando, y él insiste en dejarla así para siempre, muchas gracias. Y cada vez que alguien canta “Feliz cumpleaños”, a Ellie le brillan un poquito sus enormes orejas, como si no pudieran evitarlo.',
      ],
    },
  },
  choices: [
    {
      ask: '¿Cómo debería {name} limpiar la brillantina: barriéndola con una escoba grande o soplándola con un abanico?',
      options: [
        {
          label: 'Una escoba grande',
          line: '{name} barre y barre. ¡Fsss, fsss! Se forma un montón brillante más alto que Dream.',
        },
        {
          label: 'Un abanico',
          line: '{name} agita un abanico gigante. ¡Fiuuu! La brillantina sube dando vueltas y cae en la nariz de Lumi.',
        },
      ],
    },
    {
      ask: '¿Qué debería darle {name} a Ellie ahora: un gorro de fiesta o una canción de cumpleaños?',
      options: [
        {
          label: 'Un gorro de fiesta',
          line: '{name} le pone a Ellie un gorrito de fiesta en la cabeza. Se ve muy chiquito y muy contento.',
        },
        {
          label: 'Una canción',
          line: '{name} canta “Feliz cumpleaños”, y Ellie la acompaña con su trompa. ¡Tu-tu!',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
