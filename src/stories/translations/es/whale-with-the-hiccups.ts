import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Cada noche, una gran ballena azul llamada Mabel nada despacito por el cielo, sobre el pueblito junto al mar donde vive {name}. Tararea una canción suave, “Mmm, mmm”, y todo el mundo se queda dormido.',
  'Pero esta noche su canción hace: “Mmm, mmm, ¡HIP!”. ¡Mabel tiene hipo! Con cada hipo, las estrellas tiemblan y los botes se mecen, y todo el pueblo se despierta.',
  '{name} se sube a un botecito de remos en la playa. Un camino de rayos de luna se estira hasta el cielo, y el bote sube y sube, hasta llegar a Mabel.',
  '“¡Aguanta la respiración!”, grita el guardián del faro. Mabel aguanta la respiración hasta quedar redonda como un globo. Uno, dos, tres… ¡HIP! No funcionó.',
  'Tres gaviotas vuelan detrás de ella. “¡BU!”, graznan. Mabel se ríe tanto que su cola se agita y las nubes dan vueltas. Y luego… ¡HIP! Eso tampoco funcionó.',
  '{name} le acaricia a Mabel su gran nariz azul. “Vamos a respirar despacito, tú y yo”, dice {name}. “Entra el aire por la nariz y sale como un susurro. Podemos contar las estrellas”.',
  'Entra y sale. Una estrella, dos estrellas, tres estrellas, cuatro. Al llegar a la quinta estrella, el hipo se va flotando como burbujitas. Pop, pop, pop. Mabel sonríe.',
  'Mabel tararea la canción más suave que ha tarareado jamás. El pueblo cierra los ojos. {name} rema de vuelta a casa por los rayos de luna, se mete en la cama y respira lento, con mucho sueño.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Cada noche, una enorme ballena azul llamada Mabel nada despacito por el cielo, sobre el pueblito junto al mar donde vive {name}. Tararea una canción grave y suave, “Mmm, mmm”, y una a una, todas las ventanas se apagan mientras el pueblo entero se queda dormido.',
  'Pero esta noche su canción de cuna hace: “Mmm, mmm, ¡HIP!”. ¡Mabel tiene hipo! Con cada hipo, las estrellas tiemblan y los botes de pesca se mecen, y por todo el pueblo la gente se sienta en la cama, preguntándose qué será ese ruido.',
  '{name} se pone un suéter calentito y se sube a un botecito de remos en la playa. Un camino de rayos de luna se estira desde las olas hasta el cielo, y el bote se desliza por él, sube y sube, hasta llegar a Mabel.',
  '“¡Aguanta la respiración!”, grita desde muy abajo el guardián del faro. Mabel aguanta la respiración hasta quedar tan redonda como un globo de fiesta. Uno, dos, tres, cuatro… ¡HIP! No funcionó, y ahora está un poco mareada.',
  'Tres gaviotas se le acercan por detrás sin hacer ruido. “¡BU!”, graznan. Mabel se ríe tanto que con la cola salpica las nubes y las deja en remolinos, y las gaviotas dan volteretas por el aire. Y luego… ¡HIP! Eso tampoco funcionó.',
  '{name} le acaricia con cuidado a Mabel su nariz grande y lisa. “Probemos algo tranquilo”, dice {name}. “Vamos a respirar despacito, tú y yo. El aire entra por la nariz y luego sale como un susurro. Y mientras tanto, podemos contar las estrellas”.',
  'Entra y sale, lento y parejo. Una estrella, dos estrellas, tres estrellas, cuatro. Al llegar a la quinta estrella, el hipo se aleja de Mabel flotando como burbujitas plateadas. Pop, pop, pop. Mabel sonríe con una sonrisa enorme y soñolienta.',
  'Mabel tararea la canción de cuna más suave que ha tarareado jamás. Por todo el pueblo, los ojos se cierran y las luces se apagan. {name} rema de vuelta a casa por los rayos de luna, se mete en la cama y sigue respirando lento y con sueño, entra y sale, hasta que llegan los sueños.',
];

export default {
  title: 'La ballena con hipo',
  blurb:
    'Cada noche, una ballena del cielo arrulla con su canción al pueblito junto al mar, pero esta noche su canción de cuna no deja de hacer ¡HIP! Aguantar la respiración no funciona, el ¡BU! de las gaviotas tampoco, y entonces surge una idea más tranquila.',
  lesson: 'Respirar lento y con calma ayuda a que el cuerpo se tranquilice.',
  text: {
    '2-3': {
      simple: [
        'Mabel la ballena canta. Mmm.',
        '¡HIP! ¡Ay, no! ¡Hipo!',
        '{name} sube, sube, sube.',
        'Aguanta el aire. ¡HIP!',
        '¡BU! ¡HIP!',
        'Respira lento, {name}. Entra. Sale.',
        '¡Pop, pop! ¡Ya no hay hipo!',
        'Mmm. Buenas noches, {name}.',
      ],
      harder: [
        'Mabel, la ballena del cielo, canta y el pueblo se duerme.',
        'Pero esta noche hace ¡HIP! ¡Tiene hipo!',
        '{name} rema en un bote por un camino de luz de luna.',
        'Mabel aguanta el aire. Se pone muy redonda. ¡HIP!',
        'Las gaviotas gritan: “¡BU!”. Mabel se ríe. ¡HIP!',
        '{name} dice: “Vamos a respirar lento. Entra y sale”.',
        'Una, dos, tres estrellas. ¡El hipo se va flotando!',
        'Mabel canta suavecito. Buenas noches, {name}.',
      ],
      challenging: [
        'Cada noche, Mabel, la ballena del cielo, le canta al pueblo para que se duerma. Mmm, mmm.',
        'Pero esta noche, su canción hace: “Mmm, ¡HIP!”. ¡Mabel tiene hipo!',
        '{name} se sube a un botecito. El bote sube flotando por un camino de luz de luna.',
        '“¡Aguanta el aire!”. Mabel se infla como un globo grande. Y luego… ¡HIP!',
        'Tres gaviotas gritan: “¡BU!”. Mabel se ríe y se ríe. Y luego… ¡HIP!',
        '{name} le acaricia la nariz a Mabel. “Vamos a respirar lento, tú y yo. Entra y sale”.',
        'Una estrella, dos estrellas, tres estrellas. ¡Pop, pop! ¡Ya no hay hipo!',
        'Mabel canta su canción más suave. {name} respira lento. Buenas noches.',
      ],
    },
    '4-5': {
      simple: [
        'Cada noche, Mabel, la gran ballena del cielo, canta una canción suave, y todo el pueblo de {name} se queda dormido.',
        'Pero esta noche su canción hace: “Mmm, ¡HIP!”. ¡Mabel tiene hipo, y todo el mundo se despierta!',
        '{name} se sube a un botecito de remos. El bote sube flotando por un camino de rayos de luna, hasta llegar a Mabel.',
        '“¡Aguanta la respiración!”, grita el guardián del faro. Mabel se infla como un globo. ¡HIP! No funcionó.',
        'Tres gaviotas gritan: “¡BU!”. Mabel se ríe muchísimo. Pero luego… ¡HIP! Tampoco funcionó.',
        '{name} le acaricia la nariz a Mabel. “Vamos a respirar lento, tú y yo, y a contar las estrellas”.',
        'Entra y sale. Una, dos, tres, cuatro, cinco estrellas. ¡El hipo se va flotando como burbujas!',
        'Mabel canta su canción más suave. El pueblo duerme, y {name} rema de vuelta a la cama. Buenas noches.',
      ],
      harder: [
        'Cada noche, una gran ballena azul llamada Mabel nada por el cielo, sobre el pueblo de {name}, y canta para que todos se duerman.',
        'Pero esta noche su canción hace: “Mmm, mmm, ¡HIP!”. ¡Mabel tiene hipo! Las estrellas tiemblan y todo el pueblo se despierta.',
        '{name} se sube a un botecito de remos. Un camino de rayos de luna levanta el bote, que sube y sube hasta llegar a Mabel.',
        '“¡Aguanta la respiración!”, grita el guardián del faro. Mabel se infla, redonda como un globo. Uno, dos, tres… ¡HIP!',
        'Tres gaviotas se acercan sin hacer ruido y graznan: “¡BU!”. Mabel se ríe tanto que se le agita la cola. Y luego… ¡HIP! Sigue con hipo.',
        '{name} le acaricia a Mabel su gran nariz. “Vamos a respirar despacito, tú y yo”, dice {name}. “Entra y sale, y contamos las estrellas”.',
        'Entra y sale, lento y suave. Una estrella, dos estrellas, tres, cuatro, cinco. ¡Pop, pop! El hipo se va flotando.',
        'Mabel canta la canción más suave del mundo. El pueblo se duerme, y {name} rema de vuelta a la cama, respirando lento y con sueño.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'Cada noche, una enorme ballena azul llamada Mabel nada despacito por el cielo, sobre el pueblito junto al mar donde vive {name}. Tararea una canción grave y suave, “Mmm, mmm”, que rueda sobre los tejados como una manta calentita, y una a una, todas las ventanas se apagan mientras el pueblo entero se queda dormido.',
        'Pero esta noche su canción de cuna hace: “Mmm, mmm, ¡HIP!”. ¡Mabel tiene hipo! Con cada hipo, las estrellas tiemblan como gelatina y los botes de pesca se mecen en el puerto, y por todo el pueblo la gente se sienta en la cama, preguntándose qué rayos será ese ruido.',
        '{name} se pone un suéter calentito, baja de puntillas a la playa y se sube a un botecito de madera. Un camino de rayos de luna se estira desde las olas hasta el cielo, y el bote se desliza por él, sube y sube, hasta llegar a la mejilla enorme y pecosa de Mabel.',
        '“¡Aguanta la respiración!”, grita desde muy abajo el guardián del faro, agitando su farol. Mabel aguanta la respiración hasta quedar tan redonda como un globo de fiesta. Uno, dos, tres, cuatro, cinco… ¡HIP! No funcionó, y ahora, encima, está un poco mareada.',
        'Tres gaviotas traviesas se le acercan por detrás sin hacer ruido. “¡BU!”, graznan. Mabel se ríe tanto que con la cola salpica las nubes y las deja en remolinos, y las gaviotas dan volteretas, con las plumas de la cola por encima de la cabeza. Por un momento, todo queda en silencio. Y luego… ¡HIP! Eso tampoco funcionó.',
        '{name} le acaricia con cuidado a Mabel su nariz grande y lisa. “Probemos algo tranquilo”, dice {name}. “Vamos a respirar despacito, tú y yo. El aire entra por la nariz, como cuando hueles una flor, y luego sale como un susurro. Y mientras tanto, podemos contar las estrellas”.',
        'Entra y sale, lento y parejo, como las olas sobre la arena. Una estrella, dos estrellas, tres estrellas, cuatro. Al llegar a la quinta estrella, el hipo se aleja de Mabel flotando como burbujitas plateadas. Pop, pop, pop. Mabel sonríe con una sonrisa enorme y soñolienta que no se acaba nunca.',
        'Mabel tararea la canción de cuna más suave que ha tarareado jamás. Por todo el pueblo, los ojos se cierran y las luces se apagan. {name} rema de vuelta a casa por los rayos de luna, se mete en la cama y sigue respirando lento y con sueño, entra y sale, entra y sale, hasta que llegan los sueños.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'Cada noche, una enorme ballena azul llamada Mabel flota despacito por el cielo, sobre el pueblito junto al mar donde vive {name}. Tararea una canción grave y suave, “Mmm, mmm”, que rueda sobre los tejados como una manta calentita, y una a una, todas las ventanas se apagan mientras el pueblo se queda dormido.',
        'Pero esta noche su canción de cuna hace: “Mmm, mmm, ¡HIP!”. ¡Mabel tiene hipo! Con cada hipo, las estrellas tiemblan como gelatina y los botes de pesca se mecen en el puerto. Por todo el pueblo, la gente se sienta en la cama, preguntándose qué rayos será ese ruido.',
        '{name} se pone un suéter calentito, baja de puntillas a la playa y se sube a un botecito de madera. Un camino de rayos de luna se estira desde las olas hasta el cielo, y el bote se desliza por él hasta llegar a la mejilla enorme y pecosa de Mabel.',
        '“¡Aguanta la respiración!”, grita desde muy abajo el guardián del faro, agitando su farol. Mabel aguanta la respiración hasta hincharse, tan redonda como un globo de fiesta. Uno, dos, tres, cuatro, cinco… ¡HIP! No funcionó, y para colmo, ahora está bastante mareada.',
        'Tres gaviotas traviesas se le acercan por detrás sin hacer ruido. “¡BU!”, graznan. Mabel se ríe tanto que con la cola salpica las nubes y las deja en remolinos, y las gaviotas dan volteretas por el aire. Por un momento, todo queda en silencio. Y luego… ¡HIP! Eso tampoco funcionó.',
        '{name} le acaricia con cuidado a Mabel su nariz grande y lisa. “Probemos algo tranquilo”, propone {name}. “Vamos a respirar despacito, tú y yo. El aire entra por la nariz, como cuando hueles una flor, y luego sale como un susurro. Y de paso, podemos contar las estrellas”.',
        'Entra y sale, lento y parejo, como las olas sobre la arena. Una estrella, dos estrellas, tres estrellas, cuatro. Al llegar a la quinta estrella, el hipo se aleja de Mabel flotando como burbujitas plateadas. Pop, pop, pop. Mabel sonríe con una sonrisa enorme y soñolienta.',
        'Mabel tararea la canción de cuna más suave que ha tarareado jamás. Por todo el pueblo, los ojos se cierran y las luces se apagan. {name} rema de vuelta a casa por los rayos de luna, se mete en la cama y sigue respirando lento y con sueño, entra y sale, hasta que llegan los sueños.',
      ],
      challenging: [
        'Cada noche, una enorme ballena azul llamada Mabel flota despacito por el cielo, sobre el pueblito junto al mar donde vive {name}. Tararea una canción grave y suave, “Mmm, mmm”, que rueda sobre los tejados como una manta calentita que alguien sacude, y una a una, todas las ventanas se apagan mientras el pueblo entero se acomoda para dormir.',
        'Pero esta noche su canción de cuna hace: “Mmm, mmm, ¡HIP!”. ¡Mabel tiene hipo! Con cada hipo, las estrellas tiemblan como gelatina en un plato y los botes de pesca se mecen en el puerto. Por todo el pueblo, la gente se sienta en la cama con su gorro de dormir, preguntándose qué rayos podrá ser ese ruido.',
        '{name} se pone un suéter calentito, baja de puntillas a la playa y se sube a un botecito de madera que huele a sal y a algas. Un camino de rayos de luna se estira desde las olas hasta el cielo, y el bote se desliza por él hasta llegar a la mejilla enorme y pecosa de Mabel.',
        '“¡Aguanta la respiración!”, grita desde muy abajo el guardián del faro, agitando su farol en grandes círculos. Mabel aguanta la respiración hasta hincharse, tan redonda como un globo de fiesta, con las aletas asomando a los lados. Uno, dos, tres, cuatro, cinco… ¡HIP! No funcionó, y para colmo, ahora está bastante mareada.',
        'Tres gaviotas traviesas se le acercan por detrás, dándose codazos y aguantándose la risa. “¡BU!”, graznan. Mabel se ríe tanto que con la cola salpica las nubes y las deja en remolinos, y las gaviotas dan volteretas por el aire, con las plumas de la cola por encima de la cabeza. Por un momento, todo queda en silencio. Y luego… ¡HIP! Eso tampoco funcionó.',
        '{name} le acaricia con cuidado a Mabel su nariz grande y lisa, que es fresca y gomosa, como la de un delfín. “Probemos algo tranquilo”, propone {name}. “Vamos a respirar despacito, tú y yo. El aire entra por la nariz, como cuando hueles una flor, y luego sale como un susurro. Y de paso, podemos contar las estrellas”.',
        'Entra y sale, lento y parejo, como las olas que suben a la arena y vuelven a bajar. Una estrella, dos estrellas, tres estrellas, cuatro. Al llegar a la quinta estrella, el hipo se aleja de Mabel flotando como burbujitas plateadas. Pop, pop, pop. Mabel sonríe con una sonrisa enorme y soñolienta que parece cruzar medio cielo.',
        'Mabel tararea la canción de cuna más suave que ha tarareado jamás, tan dulce que hasta las olas parecen andar de puntillas. Por todo el pueblo, los ojos se cierran y las luces se apagan. {name} rema de vuelta a casa por los rayos de luna, se mete en la cama y sigue respirando lento y con sueño, entra y sale, entra y sale, hasta que llegan los sueños.',
      ],
    },
  },
  choices: [
    {
      ask: '¿Cómo debería {name} saludar a Mabel: moviendo mucho los brazos o con un susurro chiquitito?',
      options: [
        {
          label: 'Con los brazos',
          line: '{name} saluda con los dos brazos, y Mabel le devuelve el saludo con una aleta gigante. ¡Fiuuu!',
        },
        {
          label: 'Con un susurro',
          line: '“Hola, Mabel”, susurra {name}, y Mabel le responde susurrando: “Hola… ¡HIP!”.',
        },
      ],
    },
    {
      ask: '¿Qué estrellas deberían contar {name} y Mabel: las que titilan o las que tienen sueño?',
      options: [
        {
          label: 'Las que titilan',
          line: '{name} elige las estrellas más titilantes, las que guiñan y parpadean.',
        },
        {
          label: 'Las dormilonas',
          line: '{name} elige las estrellas más dormilonas, las que brillan suave y lento.',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
