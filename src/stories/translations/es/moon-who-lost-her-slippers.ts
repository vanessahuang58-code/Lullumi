import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'A la hora de dormir, la luna se asoma a la ventana de {name}. Se ve tambaleante y un poco gruñona. “No puedo dormirme”, susurra. “¡Se me cayeron las pantuflas!”',
  '“Iba de puntitas por los tejados”, suspira la luna, “y, ¡plop, plop!, se me cayeron. Tengo los dedos de los pies fríos, y cuando la luna no puede dormir, todo el cielo se queda despierto”. Las estrellas bostezan.',
  '{name} se envuelve en una manta calentita y sale de puntitas al jardín. Ahí está la primera pantufla plateada, debajo de un arbusto. Pero hay un erizo acurrucado adentro, roncando.',
  '“Es la cama más calentita que he tenido”, murmura el erizo. Así que {name} le da un calcetín peludito a cambio. El erizo se mete adentro, y {name} se lleva la pantufla.',
  'La segunda pantufla flota en el estanque, y hay una rana sentada en ella como en un barquito. “¡Rema, rema, rema!”, croa. {name} le busca una hoja de nenúfar, y la rana salta encima, muy contenta.',
  'Ahora {name} tiene las dos pantuflas. Pero ¿cómo van a subir hasta la luna? La luna sonríe y baja un rayo de luna largo y brillante, como un hilo.',
  '{name} cuelga las pantuflas en el rayo de luna, y suben flotando. La luna se las pone y mueve los deditos. “Aaah”, suspira. Una por una, las estrellas empiezan a bostezar.',
  'La luna se arropa bajo una manta de nubes esponjosas. “Gracias, {name}”, susurra. “Dulces sueños”. {name} también se acurruca en la cama, con los deditos calentitos.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'A la hora de dormir, la luna se asoma a la ventana de {name}. Esta noche se ve tambaleante y un poco gruñona, y su luz no deja de parpadear. “No puedo dormirme”, susurra. “¡Se me cayeron las pantuflas a la Tierra!”',
  '“Iba de puntitas por los tejados”, explica la luna, “y, ¡plop, plop!, se me resbalaron. ¡Ahora tengo los dedos de los pies congelados! Y cuando la luna no puede dormir, todo el cielo se queda despierto”. Arriba, cien estrellas bostezan al mismo tiempo.',
  '{name} se envuelve en una manta calentita y sale de puntitas al jardín iluminado por la luna. Debajo del rosal está la primera pantufla plateada. Pero hay un erizo acurrucado adentro, roncando como una teterita.',
  '“Es la cama más calentita que he tenido”, murmura el erizo sin abrir los ojos. {name} lo piensa un momento y luego le ofrece a cambio un calcetín de rayas peludito. El erizo se mete adentro, suspira feliz, y {name} se lleva la pantufla.',
  'La segunda pantufla va flotando por el estanque, y hay una rana sentada en ella como un capitán en su barco. “¡Rema, rema, rema tu pantufla!”, croa. {name} le acerca una hoja de nenúfar, y la rana sube a bordo de su nuevo barco.',
  'Ahora {name} tiene las dos pantuflas, algo húmedas y con unas cuantas espinitas. Pero ¿cómo van a llegar hasta la luna, que está tan, tan lejos? La luna sonríe y baja un rayo de luna largo y reluciente, como un hilo de plata que cuelga del cielo.',
  '{name} engancha las pantuflas en el rayo de luna, y suben flotando, más y más alto. La luna se las pone y mueve los deditos. “Aaah”, suspira, y su luz se vuelve suave y tranquila. Una por una, las estrellas empiezan a bostezar.',
  'La luna se arropa bajo una manta de nubes esponjosas. “Gracias, {name}”, susurra. “Dulces sueños”. De vuelta en la cama, {name} mueve los deditos calentitos bajo las sábanas, y todo el cielo se queda dormido.',
];

export default {
  title: 'La luna que perdió sus pantuflas',
  blurb:
    'La luna no puede dormir porque sus pantuflas se cayeron a la Tierra. Una es la cama de un erizo; la otra, el barco de una rana. Solo un intercambio amable podrá recuperarlas.',
  lesson: 'Compartir un poquito de comodidad ayuda a que todos descansen.',
  text: {
    '2-3': {
      simple: [
        '¡Hola, luna! ¡Hola, {name}!',
        '¡Ay, no! Se le cayeron las pantuflas.',
        '¡Un erizo en una pantufla!',
        'Toma, un calcetín.',
        '¡Una rana en una pantufla-barco!',
        '¡Arriba, arriba por el rayo de luna!',
        'Deditos calentitos. Aaah.',
        'Buenas noches, luna. Buenas noches, {name}.',
      ],
      harder: [
        'La luna se asoma a ver a {name}. Se ve triste y con sueño.',
        '“Se me cayeron las pantuflas”, dice. “¡Tengo frío en los pies!”',
        '{name} encuentra una pantufla. ¡Un erizo duerme adentro!',
        '{name} le da al erizo un calcetín peludito. ¡Qué calentito!',
        'La otra pantufla está en el estanque. ¡Hay una rana adentro!',
        'La luna baja un rayo de luna. ¡Arriba van las pantuflas!',
        'La luna se las pone y mueve los deditos. Aaah.',
        'La luna se va a dormir. Buenas noches, {name}. Buenas noches, luna.',
      ],
      challenging: [
        'A la hora de dormir, la luna se asoma a ver a {name}. Está tambaleante y gruñona.',
        '“Se me cayeron las pantuflas”, susurra. “Tengo frío en los pies. ¡No puedo dormir!”',
        '{name} sale de puntitas al jardín. ¡Un erizo duerme en una pantufla plateada!',
        '{name} le da al erizo un calcetín peludito. El erizo se acurruca y sonríe.',
        'La otra pantufla flota en el estanque. ¡Una rana la usa como barco!',
        '{name} le da a la rana una hoja de nenúfar. Luego la luna baja un rayo de luna, como un hilo.',
        '¡Suben flotando las pantuflas! La luna mueve los deditos. Las estrellas empiezan a bostezar.',
        'La luna se acurruca bajo una nube. “Gracias, {name}”. Buenas noches, deditos calentitos.',
      ],
    },
    '4-5': {
      simple: [
        'A la hora de dormir, la luna se asoma a la ventana de {name}. “No puedo dormir”, susurra. “Iba de puntitas por encima de las casas, ¡y se me cayeron las pantuflas!”',
        '“Ahora tengo los pies fríos”, dice la luna. “Y cuando yo no puedo dormir, las estrellas tampoco pueden. ¡Por eso todo el cielo está despierto!”',
        '{name} sale de puntitas al jardín a buscar. Debajo de un arbusto hay una pantufla plateada. ¡Un pequeño erizo está dormido adentro!',
        '“Aquí adentro está muy calentito”, dice el erizo. Entonces {name} le da un calcetín peludito para dormir. ¡Le gusta! Ahora {name} puede llevarse la pantufla.',
        'La otra pantufla está en el estanque. ¡Una rana la usa como barco! {name} le busca una hoja grande para flotar, y la rana devuelve la pantufla.',
        'Ahora {name} tiene las dos pantuflas. ¡Pero la luna está muy arriba! Entonces ella baja un rayo de luna largo y brillante, como un hilo hecho de luz.',
        '{name} cuelga las pantuflas en el rayo de luna, ¡y suben flotando! La luna se las pone y mueve los deditos. “Aaah”. Las estrellas empiezan a bostezar.',
        'La luna se tapa con una nube, como si fuera una manta. “Gracias, {name}. Dulces sueños”. Ahora todos tienen los pies calentitos, y todos pueden dormir.',
      ],
      harder: [
        'A la hora de dormir, la luna se asoma a la ventana de {name}. Está tambaleante y gruñona. “No puedo dormir”, susurra. “¡Se me cayeron las pantuflas!”',
        '“Iba de puntitas por los tejados y se me resbalaron”, suspira. “Ahora tengo los pies fríos, y cuando yo no puedo dormir, las estrellas tampoco pueden”.',
        '{name} se envuelve en una manta y sale de puntitas al jardín. Debajo de un arbusto hay una pantufla plateada, ¡con un erizo roncando adentro!',
        '“Está tan calentita”, murmura el erizo. Entonces {name} le da a cambio un calcetín peludito. El erizo se acurruca adentro, feliz de la vida.',
        'La otra pantufla flota en el estanque, y una rana va sentada en ella como en un barco. {name} le busca una hoja de nenúfar para navegar.',
        'Ahora {name} tiene las dos pantuflas. ¡Pero la luna está tan lejos! La luna sonríe y baja un rayo de luna largo y brillante, como un hilo. “Cuélgalas aquí”, dice.',
        'Ahora las pantuflas pueden volver a casa. {name} las cuelga en el rayo de luna, y suben flotando. La luna mueve los deditos. “Aaah”, suspira. Las estrellas empiezan a bostezar.',
        'La luna se arropa bajo una nube esponjosa. “Gracias, {name}. Dulces sueños”. {name} también se acurruca en la cama, con los deditos calentitos.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'A la hora de dormir, la luna se asoma a la ventana de {name}. Esta noche se ve tambaleante y bastante gruñona, y su luz plateada no deja de parpadear como una lámpara cansada. “No puedo dormirme”, susurra. “¡Se me cayeron las pantuflas hasta la Tierra!”',
        '“Iba de puntitas por los tejados, tratando de no despertar a nadie”, explica la luna, “y, ¡plop, plop!, se me resbalaron. ¡Ahora tengo los dedos de los pies congelados! Y ya sabes: cuando la luna no puede dormir, todo el cielo se queda despierto”. Arriba, cien estrellas bostezan al mismo tiempo.',
        '{name} se envuelve en una manta calentita y sale de puntitas al jardín iluminado por la luna. Debajo del rosal está la primera pantufla plateada, suave como una nube. Pero hay un erizo acurrucado adentro, roncando como una teterita.',
        '“Es la cama más calentita que he tenido”, murmura el erizo, sin abrir siquiera los ojos. {name} lo piensa un momento y luego le ofrece un calcetín de rayas peludito del tendedero. El erizo se mete adentro, suspira feliz, y {name} se lleva la pantufla con cuidado.',
        'La segunda pantufla va flotando por el estanque, y hay una rana sentada en ella como un capitán muy orgulloso. “¡Rema, rema, rema tu pantufla!”, croa. Con un palito, {name} le acerca una hoja de nenúfar bien ancha, y la rana salta a bordo de su espléndido barco nuevo.',
        'Ahora {name} tiene las dos pantuflas, algo húmedas y con unas cuantas espinitas. Pero ¿cómo van a llegar hasta la luna, que está tan, tan lejos? La luna sonríe y baja un rayo de luna largo y reluciente, como un hilo de plata que cuelga desde el cielo.',
        '{name} engancha las pantuflas en el rayo de luna, y suben flotando, más y más alto, más allá de la chimenea y de las copas de los árboles. La luna se las pone y mueve los deditos. “Aaah”, suspira, y su luz se vuelve suave y tranquila. Una por una, las estrellas empiezan a bostezar.',
        'La luna se arropa bajo una manta de nubes esponjosas. “Gracias, {name}”, susurra. “Dulces sueños”. De vuelta en la cama, {name} mueve los deditos calentitos bajo las sábanas, mientras el erizo ronca en su calcetín, la rana flota en su hoja de nenúfar y todo el cielo se queda dormido.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'A la hora de dormir, la luna se asoma a la ventana de {name}. Esta noche se ve tambaleante y bastante gruñona, y su luz plateada no deja de parpadear como una lámpara cansada. “No hay manera de que pueda dormir”, susurra. “¡Mis pantuflas se cayeron hasta la Tierra!”',
        '“Iba de puntitas por los tejados, tratando de no despertar a nadie”, explica la luna, “cuando, ¡plop, plop!, se me resbalaron. ¡Ahora tengo los dedos de los pies congelados! Y cuando la luna no puede dormir, nadie en el cielo puede”. Arriba, cien estrellas bostezan al mismo tiempo, como para demostrarlo.',
        '{name} se envuelve en una manta calentita y sale de puntitas al jardín iluminado por la luna. Bajo el rosal yace la primera pantufla plateada, suave como una nube. Por desgracia, hay un erizo acurrucado adentro, roncando como una teterita.',
        '“Es la cama más calentita que he tenido”, murmura el erizo, sin abrir ni un ojo. {name} piensa en el problema y luego le ofrece un calcetín de rayas peludito del tendedero. El erizo se mete adentro, suspira satisfecho, y {name} se lleva la pantufla.',
        'La segunda pantufla va a la deriva por el estanque, y una rana está posada en ella como el orgulloso capitán de un barco. “¡Rema, rema, rema tu pantufla!”, croa. Con un palito, {name} empuja hacia la rana una hoja de nenúfar bien ancha, y ella salta a bordo de su espléndida embarcación nueva.',
        'Ahora {name} tiene las dos pantuflas, un poco húmedas y un poco espinosas. Pero ¿cómo van a llegar hasta la luna, que está tan increíblemente lejos? La luna sonríe y baja un rayo de luna largo y reluciente, como un hilo de plata que cuelga del cielo.',
        '{name} engancha las pantuflas en el rayo de luna, y suben flotando, más y más alto, más allá de las chimeneas y las copas de los árboles. La luna se las calza y mueve los deditos. “Aaah”, suspira, y su luz se vuelve suave y serena. Una por una, las estrellas empiezan a bostezar.',
        'La luna se arropa bajo una manta de nubes esponjosas. “Gracias, {name}”, susurra. “Dulces sueños”. De vuelta en la cama, {name} mueve los deditos calentitos bajo las sábanas, mientras el erizo ronca en su calcetín, la rana se mece en su hoja de nenúfar y todo el cielo se duerme suavemente.',
      ],
      challenging: [
        'A la hora de dormir, la luna se asoma a la ventana de {name}. Esta noche se ve tambaleante y bastante gruñona, y su luz plateada no deja de parpadear como una lámpara que necesita un buen descanso. “No hay manera de que pueda dormir”, susurra con tristeza. “¡Mis pantuflas se cayeron hasta la Tierra!”',
        '“Iba de puntitas por los tejados, haciendo todo lo posible por no despertar a nadie”, explica la luna, “cuando, ¡plop, plop!, se me resbalaron. ¡Ahora tengo los dedos de los pies congelados! Y todo el mundo sabe que cuando la luna no puede dormir, nadie en el cielo puede”. Arriba, cien estrellas bostezan al mismo tiempo, como para darle la razón.',
        '{name} se envuelve en una manta calentita y sale de puntitas al jardín iluminado por la luna, donde el pasto está fresco y los grillos cantan bajito. Bajo el rosal yace la primera pantufla plateada, suave como una nube. Por desgracia, hay un erizo acurrucado adentro, roncando como una teterita.',
        '“Es la cama más calentita que he tenido”, murmura el erizo, sin abrir ni un ojo. {name} piensa en el problema con calma y luego le ofrece un calcetín de rayas peludito del tendedero. El erizo se mete adentro, suspira satisfecho y declara que es todavía más calentito. {name} se lleva la pantufla.',
        'La segunda pantufla va a la deriva por el estanque, y una rana está posada en ella como el orgulloso capitán de un barco que contempla los mares. “¡Rema, rema, rema tu pantufla!”, croa. Con un palito, {name} empuja hacia la rana una hoja de nenúfar bien ancha, y ella salta a bordo de su espléndida embarcación nueva sin pensarlo dos veces.',
        'Ahora {name} tiene las dos pantuflas, un poco húmedas y un poco espinosas. Pero ¿cómo podría alguien llegar hasta la luna, que está tan increíblemente lejos? La luna sonríe y baja un rayo de luna largo y reluciente, como un hilo de plata que cuelga del cielo y se mece suavemente con la brisa de la noche.',
        '{name} engancha las pantuflas en el rayo de luna, y suben flotando, más y más alto, más allá de las chimeneas, las copas de los árboles y un búho muy sorprendido. La luna se las calza y mueve los deditos. “Aaah”, suspira, y su luz se vuelve suave y serena. Una por una, las estrellas empiezan a bostezar.',
        'La luna se arropa bajo una manta de nubes esponjosas y se la sube hasta la barbilla. “Gracias, {name}”, susurra. “Dulces sueños”. De vuelta en la cama, {name} mueve los deditos calentitos bajo las sábanas, mientras el erizo ronca en su calcetín, la rana se mece en su hoja de nenúfar y todo el cielo se duerme suave, suavemente.',
      ],
    },
  },
  choices: [
    {
      ask: '¿Qué debería llevar {name} al jardín oscuro: una linterna o un frasco de luciérnagas?',
      options: [
        {
          label: 'Una linterna',
          line: '{name} enciende una linterna, y un circulito de luz va mostrando el camino.',
        },
        {
          label: 'Un frasco de luciérnagas',
          line: '{name} lleva un frasco de luciérnagas que parpadean: hola, hola, hola.',
        },
      ],
    },
    {
      ask: '¿Cómo debería {name} mandar las pantuflas hacia arriba: con un deseo suave o con un tirón suavecito?',
      options: [
        {
          label: 'Un deseo suave',
          line: '{name} cierra los ojos y pide un deseo suave: que la luna tenga los deditos calentitos.',
        },
        {
          label: 'Un tirón suavecito',
          line: '{name} le da al rayo de luna un tirón suavecito, como si tocara una campana muy bajito.',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
