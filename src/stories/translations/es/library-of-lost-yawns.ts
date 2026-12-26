import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 4-5 at the hardest level and ages 6-7 at the easiest share these words. */
const fourToFiveChallenging: PageTexts = [
  'Es hora de dormir, pero {name} no puede bostezar. {name} abre bien grande la boca y lo intenta una y otra vez, pero no sale nada. “Ay, no”, susurra Osito. “Creo que se te perdió el bostezo”.',
  '¡Toc, toc! Una polillita de papel revolotea en la ventana. “Todos los bostezos perdidos van al mismo lugar”, susurra. “¡Síganme, arriba, hasta las nubes!”',
  'Allá arriba, entre las nubes, hay una biblioteca llena de frascos de vidrio. Dentro de cada frasco flota un bostezo: grandes bostezos de león, chiquitos bostezos de gatito y un bostezo de abuelito que no se acaba nunca.',
  'La bibliotecaria es la señora Silencio, una lechuza muy viejita con lentes redondos. “Shhh”, dice antes de cada palabra. “Shhh. ¿Un bostezo perdido? Shhh. Busquen en los estantes”.',
  '{name} y Osito se asoman a los frascos. Un bostezo de hipopótamo huele a pasto. Un bostezo de bebé chilla bajito. Un bostezo de dragón echa un anillito de humo. Ninguno es de {name}.',
  'Entonces Osito señala el estante más alto. ¡Ahí hay un frasco con el nombre de {name}! Adentro, un bostezo pequeñito está acurrucado y bien dormido. ¡Se cansó de esperar!',
  '{name} abre el frasco con mucho cuidado. El bostezo sale flotando, se estira y vuelve a su lugar de un saltito. Entonces {name} da el bostezo más grande de todos. La señora Silencio también bosteza, y todos los frascos bostezan con ella.',
  'La polilla de papel lleva a {name} y a Osito de vuelta a la cama. {name} bosteza una vez más, despacito y a gusto, y abraza fuerte a Osito. Shhh. Buenas noches.',
];

/** Ages 6-7 at the middle level and ages 8-9 at the easiest share these words. */
const sixToSevenHarder: PageTexts = [
  'Es hora de dormir, pero algo anda mal: {name} no puede bostezar. {name} abre bien grande la boca, se estira y vuelve a intentarlo, pero no sale ni un bostecito. “Ay, no”, susurra Osito desde la almohada. “Creo que tu bostezo se perdió”.',
  '¡Toc, toc, toc! Una polillita de papel doblado revolotea en la ventana. “Los bostezos perdidos siempre flotan hasta el mismo lugar”, susurra. “Yo les enseño el camino: más allá de las chimeneas y hasta las nubes”.',
  'Allá arriba, entre las nubes, hay una biblioteca silenciosa con estantes que suben y suben sin fin. En vez de libros, los estantes tienen frascos de vidrio, y dentro de cada frasco flota un bostezo: enormes bostezos de león, chiquititos bostezos de gatito y un bostezo de abuelito que parece no terminar nunca.',
  'La bibliotecaria es la señora Silencio, una lechuza muy viejita con lentes redondos en la punta del pico. “Shhh”, dice antes de cada palabra. “Shhh. ¿Un bostezo perdido? Shhh. Busquen en los estantes y, por favor, shhh, no sacudan los frascos”.',
  '{name} y Osito caminan de puntitas junto a los estantes y se asoman a un frasco tras otro. Un bostezo de hipopótamo huele a pasto de río. Un bostezo de bebé da un chillidito. Un bostezo de dragón echa un anillo de humo con forma de corazón. Pero ninguno es de {name}.',
  'Entonces Osito señala el estante más alto. ¡Ahí hay un frasquito con el nombre de {name} en la etiqueta! Adentro, un bostezo pequeñito está acurrucado como una nube soñolienta, bien dormido. ¡Esperó tanto que se cansó solito!',
  '{name} sube por la escalera y abre la tapa con mucho cuidado. El bostezo sale flotando, se estira y vuelve a casa de un saltito. Entonces {name} da el bostezo más grande y más lento del mundo. La señora Silencio también bosteza y, uno por uno, todos los frascos de la biblioteca bostezan con ella.',
  'La polilla de papel lleva a {name} y a Osito a casa por el cielo oscuro y suave. En la cama, {name} bosteza una vez más, despacito y a gusto, y abraza a Osito. En algún lugar sobre las nubes, la señora Silencio susurra: “Shhh. Buenas noches”.',
];

export default {
  title: 'La biblioteca de los bostezos perdidos',
  blurb:
    'Es hora de dormir y no sale ni un bostezo. Una polilla de papel enseña el camino hasta una biblioteca en las nubes, donde una lechuza bibliotecaria guarda en frascos todos los bostezos que se han perdido.',
  lesson: 'Cuando es hora de descansar, ir más despacio ayuda a que el sueño te encuentre.',
  text: {
    '2-3': {
      simple: [
        '¡{name} no puede bostezar!',
        '¡Una polilla de papel! ¡Vamos!',
        '¡Una biblioteca de bostezos!',
        'Shhh, dice la lechuza.',
        'Bostezo grande. Bostezo chiquito.',
        '¡Ahí está el bostezo de {name}!',
        '¡Aaah! Todos bostezan.',
        'Buenas noches, {name}. Buenas noches, Osito.',
      ],
      harder: [
        'Es hora de dormir, ¡pero {name} no puede bostezar!',
        'Una polilla de papel toca la ventana. “¡Síganme!”',
        'Arriba, en las nubes, hay una biblioteca llena de bostezos.',
        'Una lechuza viejita dice: “¡Shhh! Busquen en los estantes”.',
        '¡Un bostezo de hipopótamo, uno de bebé, uno de dragón!',
        'Osito encuentra un frasco. ¡Dice {name}!',
        '{name} abre el frasco. ¡Aaah! Todos bostezan.',
        '{name} y Osito vuelan a casa, a la cama. ¡Buenas noches!',
      ],
      challenging: [
        'Es hora de dormir, pero {name} no puede bostezar. “Se te perdió el bostezo”, dice Osito.',
        'Una polilla de papel toca la ventana. “¡Los bostezos perdidos suben a las nubes!”',
        'Arriba, en las nubes, hay una biblioteca. ¡Cada frasco tiene un bostezo adentro!',
        'La bibliotecaria es una lechuza viejita. “Shhh”, dice. “Busquen en los estantes”.',
        'Un bostezo grande de hipopótamo. Un bostezo chiquito de bebé. ¡Un bostezo de dragón que echa humo!',
        'Osito encuentra un frasco con el nombre de {name}. ¡Adentro, el bostezo está dormido!',
        '{name} abre el frasco. ¡Aaah! La lechuza bosteza. Todos los frascos bostezan también.',
        'La polilla lleva a {name} y a Osito a casa. Un bostezo más. Buenas noches, {name}.',
      ],
    },
    '4-5': {
      simple: [
        'Es hora de dormir, ¡pero {name} no puede bostezar! “Creo que se te perdió el bostezo”, susurra Osito.',
        'Una polillita de papel toca la ventana. “Los bostezos perdidos suben a las nubes”, dice. “¡Síganme!”',
        'Arriba, en las nubes, hay una biblioteca llena de frascos de vidrio. ¡Dentro de cada frasco flota un bostezo!',
        'La bibliotecaria es una lechuza viejita que se llama señora Silencio. “Shhh”, dice. “Busquen en los estantes”.',
        '{name} y Osito encuentran un bostezo grande de hipopótamo, un bostezo chiquito de bebé y un bostezo de dragón con humo. Pero no el de {name}.',
        'Osito señala el estante de arriba. ¡Ahí hay un frasco con el nombre de {name}! El bostezo de adentro está dormido.',
        '{name} abre el frasco con cuidado. ¡Aaah! La señora Silencio también bosteza, y todos los frascos también.',
        'La polilla lleva a {name} y a Osito a la cama. Un bostezo más, calentito. Shhh. Buenas noches.',
      ],
      harder: [
        'Es hora de dormir, pero {name} no puede bostezar. {name} abre bien grande la boca y lo intenta, ¡pero no sale nada! “Se te perdió el bostezo”, susurra Osito.',
        '¡Toc, toc! Una polillita de papel revolotea en la ventana. “Todos los bostezos perdidos suben a las nubes”, susurra. “¡Síganme!”',
        'Allá arriba, entre las nubes, hay una biblioteca llena de frascos de vidrio. Dentro de cada frasco flota un bostezo: grandes, chiquitos, larguísimos.',
        'La bibliotecaria es la señora Silencio, una lechuza muy viejita con lentes redondos. “Shhh”, dice. “¿Un bostezo perdido? Busquen en los estantes”.',
        '{name} y Osito se asoman a los frascos. Un bostezo de hipopótamo, un bostezo de bebé que chilla, un bostezo de dragón con un anillo de humo. Ninguno es de {name}.',
        'Entonces Osito señala el estante de arriba. ¡Un frasco tiene el nombre de {name}! Adentro, un bostezo pequeñito está acurrucado y bien dormido.',
        '{name} abre el frasco con cuidado. Sale el bostezo flotando, y {name} da un bostezo gigante. La señora Silencio bosteza, ¡y todos los frascos bostezan también!',
        'La polilla de papel lleva a {name} y a Osito a casa. {name} bosteza una vez más, despacito y a gusto, y abraza fuerte a Osito. Shhh. Buenas noches.',
      ],
      challenging: fourToFiveChallenging,
    },
    '6-7': {
      simple: fourToFiveChallenging,
      harder: sixToSevenHarder,
      challenging: [
        'Es hora de dormir, pero algo anda muy mal: {name} no puede bostezar. {name} abre bien grande la boca, estira los dos brazos y lo intenta una y otra vez, pero no sale ni un bostecito chiquitito. “Ay, no”, susurra Osito desde la almohada. “Creo que tu bostezo se perdió”.',
        '¡Toc, toc, toc! Una polillita de papel doblado revolotea en la ventana, con un brillo suave como de lamparita de noche. “Los bostezos perdidos siempre flotan hasta el mismo lugar”, susurra. “Yo les enseño el camino: más allá de las chimeneas y hasta las nubes”.',
        'Allá arriba, entre las nubes, hay una biblioteca silenciosa con estantes que se curvan hacia arriba sin fin. En vez de libros, los estantes tienen frascos de vidrio, y dentro de cada frasco flota un bostezo: enormes bostezos de león, chiquititos bostezos de gatito y un bostezo de abuelito tan largo que se sale de su frasco.',
        'La bibliotecaria es la señora Silencio, una lechuza muy viejita con lentes redondos en equilibrio sobre la punta del pico. “Shhh”, dice antes de cada palabra. “Shhh. ¿Un bostezo perdido? Shhh. Busquen en los estantes y, por favor, shhh, no sacudan los frascos. Están descansando”.',
        '{name} y Osito caminan de puntitas junto a los estantes y se asoman a un frasco brillante tras otro. Un bostezo de hipopótamo huele a pasto de río. Un bostezo de bebé da un chillidito. Un bostezo de dragón echa un anillo de humo con forma de corazón. Pero ninguno es de {name}.',
        'Entonces Osito señala el estante más alto. ¡Ahí hay un frasquito con el nombre de {name} escrito con letra bonita en la etiqueta! Adentro, un bostezo pequeñito está acurrucado como una nube soñolienta, bien dormido. ¡Esperó tanto a que lo encontraran que se cansó solito!',
        '{name} sube por la escalera con rueditas y abre la tapa con mucho, mucho cuidado. El bostezo sale flotando, se estira y vuelve a casa de un saltito. Entonces {name} da el bostezo más grande y más lento del mundo. La señora Silencio también bosteza y, uno por uno, todos los frascos de la biblioteca bostezan con ella.',
        'La polilla de papel lleva a {name} y a Osito a casa por el cielo oscuro y suave. En la cama, {name} bosteza una vez más, despacito y a gusto, y abraza a Osito. En algún lugar muy por encima de las nubes, la señora Silencio baja la luz de su farol y susurra: “Shhh. Buenas noches”.',
      ],
    },
    '8-9': {
      simple: sixToSevenHarder,
      harder: [
        'Es hora de dormir, pero algo anda muy mal: {name} no puede bostezar. {name} abre bien grande la boca, estira los dos brazos y lo intenta una y otra vez, pero no aparece ni el bostezo más pequeño. “Ay, no”, susurra Osito desde la almohada. “Creo que tu bostezo se fue a pasear”.',
        '¡Toc, toc, toc! Una polillita de papel doblado revolotea en la ventana, con un brillo suave como de lamparita de noche. “Los bostezos perdidos siempre van a parar al mismo lugar”, susurra. “Yo les enseño el camino: más allá de las chimeneas y hasta las nubes”.',
        'Allá arriba, entre las nubes, se alza una biblioteca silenciosa con estantes que se curvan hacia arriba sin fin. En vez de libros, los estantes guardan frascos de vidrio, y dentro de cada frasco flota un bostezo: enormes bostezos de león, chiquititos bostezos de gatito y un bostezo de abuelito tan largo que se sale de su frasco.',
        'La bibliotecaria es la señora Silencio, una lechuza antiquísima con lentes redondos en equilibrio sobre la punta del pico. “Shhh”, dice antes de cada palabra. “Shhh. ¿Un bostezo perdido? Shhh. Revisen los estantes y, por favor, shhh, no sacudan los frascos. Están descansando”.',
        '{name} y Osito caminan de puntitas junto a los estantes y observan un frasco brillante tras otro. Un bostezo de hipopótamo huele a pasto de río. Un bostezo de bebé suelta un chillidito. Un bostezo de dragón echa un anillo de humo con forma de corazón. Ninguno es de {name}.',
        'Entonces Osito señala el estante más alto. ¡Ahí hay un frasquito con el nombre de {name} escrito con letra bonita en la etiqueta! Adentro, un bostezo pequeñito está acurrucado como una nube soñolienta. Esperó tanto a que lo encontraran que se quedó dormido solito.',
        '{name} sube por la escalera con rueditas y levanta la tapa con mucho, mucho cuidado. El bostezo sale flotando, se estira y vuelve a casa de un saltito. Entonces {name} da el bostezo más grande y más lento de la historia. La señora Silencio también bosteza y, uno por uno, todos los frascos de la biblioteca se unen.',
        'La polilla de papel lleva a {name} y a Osito a casa por el cielo oscuro y suave. En la cama, {name} bosteza una vez más, despacito y a gusto, y abraza a Osito. En algún lugar muy por encima de las nubes, la señora Silencio baja la luz de su farol y susurra: “Shhh. Buenas noches”.',
      ],
      challenging: [
        'Es hora de dormir, pero algo anda muy mal: {name} no puede bostezar. {name} abre bien grande la boca, estira los dos brazos por encima de la almohada y lo intenta una y otra vez, pero no aparece ni el bostezo más pequeño y ligerito. “Ay, no”, susurra Osito desde la almohada. “Creo que tu bostezo se fue a pasear por ahí”.',
        '¡Toc, toc, toc! Una polillita de papel doblado revolotea en la ventana, con un brillo suave como de lamparita de noche. “Los bostezos perdidos siempre van a parar al mismo lugar”, susurra con una voz que cruje como papel. “Yo les enseño el camino: más allá de las chimeneas, por encima de las copas de los árboles y hasta las nubes”.',
        'Allá arriba, entre las nubes, se alza una biblioteca silenciosa con estantes que se curvan hacia arriba hasta desaparecer. En vez de libros, los estantes guardan frascos de vidrio, y dentro de cada frasco flota un bostezo: enormes bostezos de león, chiquititos bostezos de gatito y un bostezo de abuelito tan largo que se sale de su frasco y se arrastra por el piso.',
        'La bibliotecaria es la señora Silencio, una lechuza antiquísima con lentes redondos en equilibrio sobre la mismísima punta del pico. “Shhh”, dice antes de cada palabra. “Shhh. ¿Un bostezo perdido? Shhh. Revisen los estantes y, por favor, shhh, no sacudan los frascos. Están descansando, y un bostezo asustado es muy difícil de atrapar”.',
        '{name} y Osito caminan de puntitas junto a los estantes y observan un frasco brillante tras otro. Un bostezo de hipopótamo huele a pasto de río. Un bostezo de bebé suelta un chillidito. Un bostezo de dragón echa un anillo de humo con forma de corazón, y luego pone cara de vergüenza. Ninguno es de {name}.',
        'Entonces Osito señala el estante más alto. ¡Ahí hay un frasquito con el nombre de {name} escrito con letra bonita en la etiqueta! Adentro, un bostezo pequeñito está acurrucado como una nube soñolienta, que sube y baja con cada respiración. Esperó tanto a que lo encontraran que se quedó dormido solito.',
        '{name} sube por la escalera con rueditas y levanta la tapa con mucho, mucho cuidado. El bostezo sale flotando, se estira y vuelve de un saltito a casa, donde debe estar. Entonces {name} da el bostezo más grande y más lento de toda la historia. La señora Silencio también bosteza y, uno por uno, todos los frascos de la biblioteca se unen, como un coro de susurros soñolientos.',
        'La polilla de papel lleva a {name} y a Osito a casa por el cielo oscuro y suave, junto a las estrellas adormiladas. En la cama, {name} bosteza una vez más, despacito y a gusto, y abraza a Osito. En algún lugar muy por encima de las nubes, la señora Silencio baja la luz de su farol, endereza un último frasco y susurra: “Shhh. Buenas noches”.',
      ],
    },
  },
  choices: [
    {
      ask: '¿Cómo debería {name} subir a las nubes: en la polilla de papel o por una escalera de almohadas?',
      options: [
        {
          label: 'En la polilla',
          line: '{name} y Osito se agarran de la polilla de papel, que sube revoloteando suavecito.',
        },
        {
          label: 'Por las almohadas',
          line: '{name} y Osito suben por una escalera de almohadas, un escalón blandito a la vez.',
        },
      ],
    },
    {
      ask: '¿Cómo debería {name} despertar al bostezo dormido: con un toquecito suave o con una canción bajita?',
      options: [
        {
          label: 'Un toquecito',
          line: '{name} toca el frasco, toc, toc, tan suave como una gota de lluvia.',
        },
        {
          label: 'Una canción',
          line: '{name} tararea una canción bajita, y el bostezo soñoliento empieza a moverse.',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
