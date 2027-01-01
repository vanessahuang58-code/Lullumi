import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  '¿Quién sigue a Tansy?',
  '¡La luna!',
  'Tansy camina. La luna también.',
  'Tansy corre. La luna también.',
  'Tansy se esconde. ¡Te vi!',
  'De puntitas. La luna también.',
  'Patitas cansadas.',
  'Hola, {name}.',
  '{name} camina. ¡La luna también!',
  'Es una amiga.',
  'A casa. La luna también.',
  'Buenas noches, Tansy.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  'La zorrita Tansy siempre cree que alguien la sigue.',
  'Esta noche mira hacia arriba. Ahí está la luna, redonda y blanca.',
  'Tansy cruza el prado. Y la luna camina también.',
  'Tansy corre por el camino. Y la luna corre también.',
  'Tansy se esconde en un tronco hueco. ¡Te vi! La luna la encuentra.',
  'Tansy camina hacia atrás de puntitas, muy sigilosa. Y la luna camina de puntitas también.',
  'Pobre Tansy. Patitas cansadas, la cola llena de polvo, y la luna sigue ahí.',
  'En la puerta del jardín, conoce a {name}, en pijama.',
  '“A mí también me sigue”, dice {name}, y camina. ¡La luna camina también!',
  '“Sigue a todo el mundo”, dice {name}. “Es una amiga que nos cuida”.',
  'Tansy trota a casa. Y la luna va también. A Tansy no le importa.',
  'Tansy se acurruca, con la cola sobre la nariz. Buenas noches, luna. Buenas noches, {name}.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'La zorrita Tansy siempre estaba segura de que alguien la seguía. Una vez, fue su propia cola. Averiguarlo le llevó toda la tarde.',
  'Esa noche, Tansy miró hacia arriba. Y ahí estaba, redonda y blanca, brillando justo hacia ella. La luna.',
  'Tansy cruzó el prado, entre la hierba alta y mojada. Miró hacia atrás. Y la luna caminó también.',
  'Tansy corrió por el camino, junto a la puerta de madera y las vacas dormidas. Miró hacia atrás. Y la luna corrió también.',
  'Tansy se escondió en un tronco hueco y aguantó la respiración. Contó hasta diez. Se asomó. La luna la había encontrado.',
  'Entonces Tansy caminó hacia atrás de puntitas, muy despacio, muy sigilosa, hasta llegar al arroyo. Y la luna caminó de puntitas también.',
  'Pobre Tansy. Tenía las patitas cansadas. Tenía la cola llena de polvo. Tenía las orejas caídas. Y la luna seguía ahí mismo.',
  'Al fondo de un jardín, junto a una puertita azul, alguien en pijama descansaba en el escalón de atrás. Era {name}.',
  '“La luna me está siguiendo”, susurró Tansy. “A mí también me sigue”, dijo {name}. “Mira”. {name} caminó a lo largo de la cerca. Y la luna caminó también.',
  '“Sigue a todo el mundo”, dijo {name}. “Está tan lejos que puede mirarnos a todos a la vez. No nos persigue. Nos cuida”.',
  'Así que Tansy trotó a casa, despacito y con sueño, junto al arroyo y colina arriba. Y la luna fue también. Esta vez, a Tansy no le importó.',
  'Tansy se acurrucó en su madriguera, con la cola sobre la nariz, y no volteó a ver la luna ni una sola vez. La luna la cuidaba. Buenas noches, Tansy. Buenas noches, {name}.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'La zorrita Tansy siempre estaba segura de que alguien la seguía. Un escarabajo. Una mariposa. Una vez, su propia cola. Averiguar eso le llevó toda la tarde.',
  'Esa noche, a la orilla del bosque, Tansy miró hacia arriba. Y ahí estaba, redonda y blanca, brillando justo hacia ella, como un gran ojo redondo. La luna.',
  'Tansy cruzó el prado, entre la hierba alta y mojada, donde cantaban los grillos. Miró hacia atrás por encima del hombro. Y la luna caminó también.',
  'Tansy corrió por el camino, junto a la puerta de madera, el granero y las vacas dormidas, tan rápido como podían sus cuatro patas. Miró hacia atrás. Y la luna corrió también.',
  'Tansy se metió apretadita en un tronco hueco y aguantó la respiración. Contó hasta diez, que es muchísimo para una zorrita. Se asomó. La luna la había encontrado.',
  'Entonces Tansy caminó hacia atrás de puntitas, muy despacio, muy sigilosa, una pata a la vez, hasta la orilla del arroyo. Miró hacia arriba. Y la luna caminó de puntitas también.',
  'Pobre Tansy. Tenía las patitas cansadas. Tenía la cola llena de polvo. Tenía las orejas caídas como dos hojas marchitas. Y la luna seguía ahí mismo, brillando, sin pizca de cansancio.',
  'Al fondo de un jardín, junto a una puertita azul, alguien en pijama descansaba en el escalón de atrás con una taza de leche tibia. Era {name}, que también miraba la luna.',
  '“La luna me está siguiendo”, susurró Tansy. “A mí también me sigue”, dijo {name}. “Mira”. {name} caminó despacio a lo largo de la cerca, hasta el cobertizo. Y la luna caminó también.',
  '“Sigue a todo el mundo”, dijo {name}. “Está tan lejos que puede mirarnos a todos a la vez, a cada zorro y a cada niño. No te está persiguiendo. Te está cuidando”.',
  'Así que Tansy trotó a casa, despacito y con sueño, junto al arroyo, colina arriba y bajo el gran roble. Y la luna fue también, todo el camino. Esta vez, a Tansy no le importó para nada.',
  'Tansy se acurrucó en su madriguera, con la cola sobre la nariz, y por una vez no se fijó si la luna la seguía. La luna la cuidaba. Buenas noches, Tansy. Buenas noches, {name}.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'La zorrita Tansy siempre estaba segura de que alguien la seguía. Un escarabajo. Una mariposa. Un caracol muy, muy lento. Una vez, su propia cola. Averiguar eso le llevó toda la tarde.',
  'Esa noche, a la orilla del bosque, Tansy miró hacia arriba. Y ahí estaba, redonda y blanca, brillando justo hacia ella, como un gran ojo redondo que nunca parpadeaba. La luna.',
  'Tansy cruzó el prado, entre la hierba alta y mojada, donde los grillos cantaban su canción chirriante. Miró hacia atrás por encima del hombro. Y la luna caminó también.',
  'Tansy corrió por el camino, junto a la puerta de madera, el granero y las vacas dormidas, tan rápido como podían sus cuatro patas. Se detuvo, jadeando. Miró hacia atrás. Y la luna corrió también.',
  'Tansy se metió apretadita en un tronco hueco y aguantó la respiración. Contó hasta diez, que es muchísimo para una zorrita. Luego se asomó, muy despacito. La luna la había encontrado.',
  'Entonces Tansy caminó hacia atrás de puntitas, muy despacio, muy sigilosa, una patita cuidadosa a la vez, hasta la orilla del arroyo. Miró hacia arriba. Y la luna caminó de puntitas también.',
  'Pobre Tansy. Tenía las patitas cansadas. Tenía la cola llena de polvo y de abrojos. Tenía las orejas caídas como dos hojas marchitas. Y la luna seguía ahí mismo, brillando, sin una pizca de cansancio.',
  'Al fondo de un jardín, junto a una puertita azul, alguien en pijama descansaba en el escalón de atrás con una taza de leche tibia, mirando la mismísima luna. Era {name}.',
  '“La luna me está siguiendo”, susurró Tansy. “A mí también me sigue”, dijo {name}. “Mira”. {name} caminó despacio a lo largo de la cerca, hasta el cobertizo, y miró hacia arriba. Y la luna caminó también.',
  '“Sigue a todo el mundo”, dijo {name}. “Está tan lejos que puede mirarnos a todos a la vez, a cada zorro, a cada niño y a cada vaca. No te está persiguiendo, Tansy. Te está cuidando”.',
  'Así que Tansy trotó a casa, despacito y con sueño, junto al arroyo, colina arriba y bajo el gran roble. Y la luna fue también, todo el camino a casa. Esta vez, a Tansy no le importó ni un poquito.',
  'Tansy se acurrucó en su madriguera, con la cola sobre la nariz, y por una vez no se fijó si la luna la seguía. Afuera, la luna vigilaba. Buenas noches, Tansy. Buenas noches, luna. Buenas noches, {name}.',
];

/** Ages 8-9 challenging. */
const step6: PageTexts = [
  'La zorrita Tansy siempre estaba segura de que alguien la seguía. Un escarabajo. Una mariposa. Un caracol muy, muy lento que, en realidad, no iba a ningún lado. Una vez, su propia cola. Averiguar eso le llevó toda la tarde.',
  'Esa noche, a la orilla del bosque, Tansy miró hacia arriba. Y ahí estaba, redonda y blanca, brillando justo hacia ella, como un gran ojo redondo que nunca, jamás parpadeaba. La luna. “Mmm”, dijo Tansy, entrecerrando los ojos.',
  'Tansy cruzó el prado, entre la hierba alta y mojada, donde los grillos cantaban su chirriante cancioncita. Miró hacia atrás por encima del hombro, como quien no quiere la cosa. Y la luna caminó también.',
  'Tansy corrió por el camino, junto a la puerta de madera, el granero y las vacas dormidas, tan rápido como podían sus cuatro patas. Se detuvo, jadeando, y se dio la vuelta de golpe. Miró hacia arriba. Y la luna también había corrido.',
  'Tansy se metió apretadita en un tronco hueco que olía a hongos y aguantó la respiración. Contó hasta diez, que es muchísimo para una zorrita. Luego se asomó, muy, muy despacito. La luna la había encontrado.',
  'Entonces Tansy caminó hacia atrás de puntitas, muy despacio, muy sigilosa, una patita cuidadosa a la vez, hasta la orilla del arroyo, donde el agua estaba llena de luz plateada. Miró hacia arriba. Y la luna caminó de puntitas también.',
  'Pobre Tansy. Tenía las patitas cansadas. Tenía la cola llena de polvo y de abrojos. Tenía las orejas caídas como dos hojas marchitas. Y la luna seguía ahí mismo, brillando, tranquila y luminosa, sin una pizca de cansancio.',
  'Al fondo de un jardín, junto a una puertita azul, alguien en pijama descansaba en el escalón de atrás con una taza de leche tibia, mirando la mismísima luna. Era {name}, que a esa hora también debía estar durmiendo.',
  '“La luna me está siguiendo”, susurró Tansy. “A mí también me sigue”, dijo {name}. “Mira”. {name} caminó despacio a lo largo de la cerca, junto a las macetas, hasta el cobertizo, y miró hacia arriba. Y la luna caminó también.',
  '“Sigue a todo el mundo”, dijo {name}. “Está tan lejos que puede mirarnos a todos a la vez, a cada zorro, a cada niño y a cada vaca dormida. No te está persiguiendo, Tansy. Te está cuidando. Es como una lamparita de noche para todos”.',
  'Así que Tansy trotó a casa, despacito y con sueño, junto al arroyo, colina arriba y bajo el gran roble. Y la luna fue también, paso a paso, todo el camino a casa. Esta vez, a Tansy no le importó ni un poquito. Hasta la esperó.',
  'Tansy se acurrucó en su madriguera, con la cola sobre la nariz, y por una vez no se fijó si su cola la seguía. Afuera, la luna vigilaba el prado, el jardín y la madriguera. Buenas noches, Tansy. Buenas noches, luna. Buenas noches, {name}.',
];

export default {
  title: 'La zorrita que seguía a la luna',
  blurb:
    'La zorrita Tansy está segurísima de que la luna la sigue. Si camina, la luna camina. Si corre, la luna corre. Entonces conoce a {name}, que sabe que la luna sigue a todo el mundo.',
  lesson: 'Algunas cosas que parecen perseguirnos en realidad están ahí para cuidarnos.',
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      ask: 'A lo lejos, {name} también ve la luna. ¿Debería {name} saludarla con la mano o mandarle un beso?',
      options: [
        {
          label: 'Saludarla',
          line: 'A lo lejos, en un jardín: {name}, saludando a la luna con la mano.',
        },
        {
          label: 'Mandar un beso',
          line: 'A lo lejos, en un jardín: {name}, mandándole un beso a la luna.',
        },
      ],
    },
    {
      ask: '¿Qué debería hacer {name} por Tansy, que está tan cansada: compartir una cobija o sentarse cerquita?',
      options: [
        {
          label: 'Compartir cobija',
          line: 'Una cobija suave, compartida. Una esquina para Tansy y una esquina para {name}.',
        },
        {
          label: 'Sentarse cerquita',
          line: 'Un lugarcito en el escalón, justo al lado de {name}.',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
