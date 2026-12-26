import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'En la casa de {name} siguen desapareciendo calcetines. Uno de rayas, uno de lunares, uno con un patito. ¡Pero siempre falta solo uno de cada par! ¿Adónde se van?',
  '{name} encuentra un caminito de pelusa suavecita en el piso. Llega hasta el cuarto de lavado, justo detrás de la lavadora grande que hace rum, rum.',
  'Detrás de la lavadora está sentado un monstruito suave, hecho de puros calcetines disparejos. Tiene ojos de botón y un calcetín en la cabeza como gorro. “¡Oh!”, dice con una vocecita. “Soy Fuzzwick”.',
  '“Perdón”, dice Fuzzwick, sorbiendo por la nariz. “Estuve haciendo amigos de calcetín, pero no pueden hablar ni jugar. Todos tienen su par. Yo solo quería alguien con quien hacer par”.',
  '{name} tiene una idea. “¡Hagamos títeres de calcetín y presentemos un show!”. Les pegan botones y pelo de lana, y pronto hay un dragón de calcetín, una reina de calcetín y una papa de calcetín muy, muy chistosa.',
  'Presentan el show para toda la familia. Hasta el gato mira. La papa de calcetín cuenta un chiste, y todos se ríen tanto que al abuelo se le escapa un resoplido.',
  'Después del show, Fuzzwick devuelve todos los calcetines, doblados con cuidado en pares. “Ya no los necesito”, dice con timidez. “Ahora tengo con quién jugar de verdad”.',
  'Ahora cada sábado es el Día de los Calcetines Locos. {name} y Fuzzwick usan calcetines que no combinan para nada, a propósito. Sus calcetines nunca hacen par, pero {name} y Fuzzwick siempre lo hacen.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'En la casa de {name} siguen desapareciendo calcetines. Uno de rayas, uno de lunares, uno con un patito en el tobillo. Lo raro es que siempre falta solo uno de cada par, así que el cajón está lleno de calcetines solitarios. ¿Adónde se irán?',
  'Una mañana, {name} descubre un caminito de pelusa suavecita en el piso, como un sendero de nubecitas. Da vueltas hasta llegar al cuarto de lavado y desaparece justo detrás de la lavadora grande que hace rum, rum.',
  'Detrás de la lavadora está sentado un monstruito suave, hecho de puros calcetines disparejos, con dos ojos de botón y un calcetín en la cabeza como gorro. “¡Oh!”, dice con una vocecita, y se esconde detrás de un calcetín de patitos. “Soy Fuzzwick. Por favor, no se lo digas a la secadora”.',
  '“Perdón”, dice Fuzzwick, sorbiendo por la nariz. “Estuve cosiendo amigos de calcetín, pero no pueden hablar ni jugar a perseguirse. Todo viene en pares: los zapatos, los guantes, ¡hasta las orejas! Yo solo quería alguien con quien hacer par”.',
  '{name} tiene una idea. “¡Hagamos títeres de calcetín y presentemos un show!”. Entre {name} y Fuzzwick les pegan botones, pelo de lana y coronas de fieltro. Pronto hay un dragón de calcetín, una reina de calcetín y una papa de calcetín muy chistosa que se llama Steve.',
  'Presentan el show para toda la familia, con una manta como telón. Hasta el gato mira. Cuando Steve, la papa de calcetín, cuenta su chiste de la zanahoria aguada, todos se ríen tanto que al abuelo se le sale el té por la nariz.',
  'Después del show, Fuzzwick devuelve todos los calcetines, doblados con cuidado en pares. “Ya no los necesito”, dice con timidez, retorciendo su gorro de calcetín. “Ahora tengo una amistad de verdad, y una amistad de verdad vale más que un cajón lleno de calcetines”.',
  'Por eso ahora cada sábado es el Día de los Calcetines Locos. {name} y Fuzzwick usan calcetines que no combinan para nada, a propósito: uno con estrellas, otro con rayas. Sus calcetines nunca hacen par, pero {name} y Fuzzwick siempre lo hacen.',
];

export default {
  title: 'El monstruo de calcetines que quería un par',
  blurb:
    '¿Por qué siempre se pierde un calcetín de cada par? Un caminito de pelusa lleva hasta detrás de la lavadora, donde vive Fuzzwick, un monstruo tímido hecho de calcetines disparejos que solo quiere tener con quién jugar.',
  lesson:
    'Pedir amistad funciona mejor que tomar cosas, y la amistad puede venir con cualquier estampado.',
  text: {
    '2-3': {
      simple: [
        '¿Dónde están los calcetines de {name}?',
        '¡Sigue la pelusa!',
        '¡Un monstruo de calcetines! ¡Hola!',
        'Quiere alguien con quien jugar.',
        '¡Hagamos títeres!',
        '¡Función de títeres! ¡Ja, ja!',
        'Aquí están tus calcetines.',
        '{name} y Fuzzwick. ¡Amistad para siempre!',
      ],
      harder: [
        'Los calcetines de {name} siguen desapareciendo. ¡Solo uno de cada par!',
        '{name} sigue un caminito de pelusa hasta la lavadora.',
        '¡Un monstruito hecho de calcetines! Se llama Fuzzwick.',
        '“Yo quería alguien con quien jugar”, dice Fuzzwick. “¡Alguien con quien hacer par!”',
        '{name} y Fuzzwick hacen títeres de calcetín muy chistosos.',
        'Hacen una función de títeres. ¡Todos se ríen!',
        'Fuzzwick devuelve los calcetines. ¡Todos en pares!',
        '¡Día de los Calcetines Locos! {name} y Fuzzwick hacen par.',
      ],
      challenging: [
        'Los calcetines de {name} siguen desapareciendo. Uno de rayas. Uno de lunares. ¿Dónde están?',
        '{name} sigue un caminito de pelusa hasta la lavadora.',
        '¡Detrás hay un monstruito hecho de calcetines! “Soy Fuzzwick”, dice con una vocecita.',
        '“Tomé los calcetines para hacer amigos”, dice. “Solo quiero alguien con quien hacer par”.',
        '{name} tiene una idea. Hacen títeres de calcetín: ¡un dragón, una reina y una papa!',
        'Hacen una función de títeres. La papa cuenta un chiste. ¡Todos se ríen!',
        'Fuzzwick devuelve todos los calcetines, en pares. “Ya no estoy solito”.',
        'Cada sábado es el Día de los Calcetines Locos. ¡{name} y Fuzzwick hacen el mejor par!',
      ],
    },
    '4-5': {
      simple: [
        'En la casa de {name} siguen desapareciendo calcetines. ¡Pero solo uno de cada par!',
        '{name} encuentra un caminito de pelusa suavecita. Lleva al cuarto de lavado, detrás de la lavadora.',
        'Ahí está sentado un monstruito hecho de calcetines, con ojos de botón. “Soy Fuzzwick”, dice con una vocecita.',
        '“Perdón”, dice Fuzzwick. “Solo quería alguien con quien jugar. Todos los demás tienen su par”.',
        '{name} tiene una idea. Hacen títeres de calcetín: ¡un dragón, una reina y una papa muy chistosa!',
        'Hacen una función de títeres para la familia. La papa cuenta un chiste, y todos se ríen.',
        'Fuzzwick devuelve todos los calcetines, doblados en pares. “Ya no estoy solito”.',
        'Ahora cada sábado es el Día de los Calcetines Locos. Sus calcetines nunca combinan, ¡pero {name} y Fuzzwick sí!',
      ],
      harder: [
        'De la casa de {name} desaparecen calcetines: uno de rayas, uno de lunares, uno con un patito. ¡Pero solo uno de cada par!',
        '{name} encuentra un caminito de pelusa suavecita. Lleva al cuarto de lavado, justo detrás de la lavadora grande.',
        'Ahí detrás hay un monstruito suave, hecho de calcetines disparejos, con ojos de botón. “¡Oh! Soy Fuzzwick”, dice con una vocecita.',
        '“Perdón”, dice Fuzzwick, sorbiendo por la nariz. “Hice amigos de calcetín, pero no pueden jugar. Solo quería alguien con quien hacer par”.',
        '{name} tiene una idea. “¡Hagamos títeres de calcetín!”. Pronto hay un dragón de calcetín, una reina de calcetín y una papa de calcetín muy chistosa.',
        'Hacen una función de títeres para la familia. Hasta el gato mira. La papa cuenta un chiste, y a todos les dan risitas.',
        'Fuzzwick devuelve todos los calcetines, doblados en pares. “Ya no los necesito”, dice. “Ahora tengo con quién jugar”.',
        'Ahora cada sábado es el Día de los Calcetines Locos. {name} y Fuzzwick usan calcetines que no combinan. ¡Pero el par perfecto son {name} y Fuzzwick!',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'En la casa de {name} siguen desapareciendo calcetines. Uno de rayas, uno de lunares, uno con un patito en el tobillo. Lo raro es que siempre falta solo uno de cada par, así que el cajón está lleno de calcetines solitarios que no combinan con nada. ¿Adónde se irán?',
        'Una mañana, {name} descubre un caminito de pelusa suavecita en el piso, como un sendero de nubecitas. Pasa por la cocina, rodea el plato del gato y entra al cuarto de lavado, donde desaparece justo detrás de la lavadora grande que hace rum, rum.',
        'Detrás de la lavadora está sentado un monstruito suave, hecho de puros calcetines disparejos, con dos ojos de botón brillantes y un calcetín en la cabeza como gorro. “¡Oh!”, dice con una vocecita, y se agacha detrás de un calcetín de patitos. “Soy Fuzzwick. Por favor, por favor, no se lo digas a la secadora”.',
        '“Perdón”, dice Fuzzwick, y se limpia la nariz con una manga de rombos. “Estuve cosiendo amigos de calcetín, pero no pueden hablar ni jugar a perseguirse. Todo viene en pares: los zapatos, los guantes, ¡hasta las orejas! Yo solo quería alguien con quien hacer par”.',
        '{name} tiene una idea. “¡Hagamos títeres de calcetín y presentemos un show!”. Entre {name} y Fuzzwick les pegan botones, pelo de lana y coronas de fieltro. Pronto hay un dragón de calcetín, una reina de calcetín y una papa de calcetín muy chistosa que se llama Steve y que tiene mucho que decir.',
        'Presentan el show para toda la familia, con una manta colgada entre dos sillas como telón. Hasta el gato mira, moviendo la cola. Cuando Steve, la papa de calcetín, cuenta su chiste de la zanahoria aguada, todos se ríen tanto que al abuelo se le sale el té por la nariz.',
        'Después del show, Fuzzwick devuelve todos los calcetines, doblados con cuidado en pares y apilados en una torre. “Ya no los necesito”, dice con timidez, retorciendo su gorro de calcetín. “Ahora tengo una amistad de verdad, y una amistad de verdad vale más que un cajón lleno de calcetines”.',
        'Por eso ahora cada sábado es el Día de los Calcetines Locos. {name} y Fuzzwick usan calcetines que no combinan para nada, a propósito: uno con estrellas, otro con rayas y, a veces, uno con un patito. Sus calcetines nunca hacen par, pero {name} y Fuzzwick siempre lo hacen.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'En la casa de {name} siguen desapareciendo calcetines. Uno de rayas, uno de lunares, uno con un patito en el tobillo. Misteriosamente, siempre falta solo uno de cada par, así que el cajón está repleto de calcetines solitarios. ¿Adónde se irán?',
        'Una mañana, {name} descubre un caminito de pelusa suavecita en el piso, como un sendero de nubecitas. Pasa por la cocina, rodea el plato del gato y entra al cuarto de lavado, donde se pierde detrás de la lavadora grande que hace rum, rum.',
        'Detrás de la lavadora está sentado un monstruito suave, cosido por completo con calcetines disparejos, con dos ojos de botón brillantes y un calcetín en la cabeza como gorro. “¡Oh!”, dice con una vocecita, y se agacha detrás de un calcetín de patitos. “Soy Fuzzwick. Por favor, no se lo digas a la secadora”.',
        '“Perdón”, dice Fuzzwick, secándose la nariz con una manga de rombos. “Estuve cosiendo amigos de calcetín, pero no pueden hablar ni jugar a perseguirse. Todo en el mundo viene en pares: los zapatos, los guantes, ¡hasta las orejas! Yo solo quería alguien con quien hacer par”.',
        '{name} tiene una idea. “¡Hagamos títeres de calcetín y presentemos un show!”. Entre {name} y Fuzzwick les pegan botones, pelo de lana y coronas de fieltro. Al poco rato hay un dragón de calcetín, una reina de calcetín y una papa de calcetín especialmente chistosa que se llama Steve.',
        'Actúan para toda la familia, con una manta colgada entre dos sillas como telón. Hasta el gato mira, moviendo la cola. Cuando Steve, la papa de calcetín, cuenta su chiste de la zanahoria aguada, todos se ríen tanto que al abuelo se le sale el té por la nariz.',
        'Después del show, Fuzzwick devuelve todos y cada uno de los calcetines, doblados con cuidado en pares y apilados en una torre tambaleante. “Ya no los necesito”, dice con timidez, retorciendo su gorro de calcetín. “Ahora tengo una amistad de verdad, y eso vale más que un cajón lleno de calcetines”.',
        'Por eso ahora cada sábado es el Día de los Calcetines Locos. {name} y Fuzzwick usan calcetines que no combinan para nada, a propósito: uno con estrellas, otro con rayas y, de vez en cuando, uno con un patito. Sus calcetines nunca hacen par, pero {name} y Fuzzwick siempre lo hacen.',
      ],
      challenging: [
        'En la casa de {name} siguen desapareciendo calcetines. Uno de rayas, uno de lunares, uno con un patito en el tobillo. Misteriosamente, siempre falta solo uno de cada par, así que el cajón está repleto de calcetines solitarios que no combinan absolutamente con nada. ¿Adónde se irán? ¿Y quién querría solo uno?',
        'Una mañana, {name} descubre un caminito de pelusa suavecita en el piso, como un sendero de nubecitas que lleva a algún lugar secreto. Pasa por la cocina, rodea el plato del gato y entra al cuarto de lavado, donde se pierde detrás de la lavadora grande, que zumba como un hipopótamo con sueño.',
        'Detrás de la lavadora está sentado un monstruito suave, cosido por completo con calcetines disparejos, con dos ojos de botón brillantes y un calcetín en la cabeza como un gorro flojito. “¡Oh!”, dice con una vocecita, y se agacha detrás de un calcetín de patitos, como si eso pudiera esconderlo. “Soy Fuzzwick. Por favor, por favor, no se lo digas a la secadora”.',
        '“Perdón”, dice Fuzzwick, secándose la nariz con una manga de rombos. “Estuve cosiendo amigos de calcetín, pero no pueden hablar, ni reírse, ni jugar a perseguirse. Todo en el mundo viene en pares: los zapatos, los guantes, ¡hasta las orejas! Yo solo quería alguien con quien hacer par”.',
        '{name} tiene una idea. “¡Hagamos títeres de calcetín y presentemos un show!”. Entre {name} y Fuzzwick vacían la caja de manualidades y pegan botones, pelo de lana y coronas de fieltro. Al poco rato hay un dragón de calcetín, una reina de calcetín y una papa de calcetín especialmente chistosa que se llama Steve y que insiste en ser la estrella del show.',
        'Actúan para toda la familia, con una manta colgada entre dos sillas como telón y una linterna como reflector. Hasta el gato mira, moviendo la cola. Cuando Steve, la papa de calcetín, cuenta su chiste de la zanahoria aguada, todos se ríen tanto que al abuelo se le sale el té por la nariz.',
        'Después del show, Fuzzwick devuelve todos y cada uno de los calcetines, doblados con cuidado en pares y apilados en una torre tambaleante más alta que él. “Ya no los necesito”, dice con timidez, retorciendo su gorro de calcetín. “Ahora tengo una amistad de verdad, y eso vale más que un cajón lleno de calcetines”.',
        'Por eso ahora cada sábado es el Día de los Calcetines Locos. {name} y Fuzzwick usan calcetines que no combinan para nada, a propósito: uno con estrellas, otro con rayas, de vez en cuando uno con un patito y una vez (¡quién podría olvidarlo!) uno con taquitos diminutos. Sus calcetines nunca hacen par, pero {name} y Fuzzwick siempre lo hacen.',
      ],
    },
  },
  choices: [
    {
      ask: '¿Cómo debería {name} asomarse detrás de la lavadora: acercarse de puntitas, sin hacer ruido, o tocar y saludar?',
      options: [
        {
          label: 'De puntitas',
          line: '{name} se acerca de puntitas, sin hacer más ruido que un calcetín sobre una alfombra suave.',
        },
        {
          label: 'Tocar y saludar',
          line: '{name} toca la lavadora. ¡Toc, toc! “¿Hola? ¿Hay alguien ahí?”',
        },
      ],
    },
    {
      ask: '¿Cómo debería despedirse el títere de {name}: con una vuelta tambaleante o dejándose caer de golpe?',
      options: [
        {
          label: 'Una vuelta tambaleante',
          line: 'El títere de {name} da una vuelta tambaleante y hace una reverencia muy elegante.',
        },
        {
          label: 'Caer de golpe',
          line: 'El títere de {name} se desploma como un fideo, y el gato salta encima.',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
