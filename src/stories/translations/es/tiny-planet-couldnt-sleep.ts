import type { PageTexts } from '../../starter/types';
import type { StoryTranslation } from '../types';

/** Ages 2-3 at the simplest level. */
const step1: PageTexts = [
  'Nube suave, {name}.',
  '¡Gira, gira, gira!',
  'Dormilitos con sueño.',
  'Luna lo intenta. ¡Fiuuu!',
  'Lumi lo intenta. ¡Ji, ji!',
  'Nova canta. Shhh…',
  'Dream escucha.',
  '¡Una estrellita!',
  'Atascada y con cosquillas.',
  'Libro mágico. A flotar…',
  'Mueve, mueve. ¡Libre!',
  '“Perdón”, dice la estrellita.',
  'Gira… despacio… quieto.',
  'A dormir, Dormilitos.',
  'Buenas noches, planeta.',
];

/** Ages 2-3 harder and ages 4-5 simple. */
const step2: PageTexts = [
  '{name} va a casa en una nube suave. También van Lumi con su colita de zorro, la conejita Dream, la gatita Nova y la lobita Luna.',
  'Ven un planetita. Da vueltas y vueltas, muy rápido. “Tengo mucho sueño”, dice. “¡Pero no puedo dejar de girar!”',
  'Ahí viven unas personitas redondas. Se llaman Dormilitos. ¡Sus camas también dan vueltas! “Por favor, ayúdennos”, dicen. “¡No podemos dormir!”',
  'Luna tiene patas grandes. Trata de detener el planeta. ¡Pero va muy rápido! ¡Fiuuu! Se le escapa de las patas.',
  'Después, Lumi le hace caras chistosas al planeta. El planeta se ríe y se ríe. ¡Y por eso gira todavía más rápido!',
  'Luego, Nova canta una canción suave. El planeta empieza a cerrar los ojos. Y entonces, ¡zas! Los abre otra vez.',
  'Dream tiene orejas largas, así que oye muy bien. Escucha el planeta. ¡Ji, ji, ji! “¡Se está riendo!”, dice. “¡Algo le hace cosquillas!”',
  '{name} mira debajo del planeta. ¡Hay una estrellita dorada atascada ahí! Sus puntas le hacen cosquillas al planeta. ¡Por eso no puede dejar de girar!',
  'Tienen que sacar la estrellita. Pero el planeta es muy redondo y se mueve mucho. Nadie alcanza a llegar por debajo.',
  '{name} tiene un libro mágico. Cuando {name} lo lee en voz alta, las palabras salen y brillan. ¡Flotan debajo del planeta y lo levantan!',
  'Ahora Dream sí alcanza la estrellita. La mueve con mucho cuidado. Mueve, mueve, ¡y sale! ¡La estrellita está libre!',
  '“Perdón”, dice la estrellita. “¡Estaba jugando a perseguir cometas y me quedé atascada!” Luego vuelve volando a su casa en el cielo.',
  'Ahora nada le hace cosquillas al planeta. Gira más y más despacio. Gira, gira, se detiene.',
  'Las camas de los Dormilitos también dejan de girar. Los Dormilitos se tapan con sus mantas. Bostezan, y todos se duermen.',
  'El planetita cierra los ojos. Ahora también puede dormir. Los amigos le dicen adiós con la mano, y la nube los lleva a casa. Buenas noches, planetita.',
];

/** Ages 2-3 challenging, ages 4-5 harder and ages 6-7 simple. */
const step3: PageTexts = [
  'Una noche suave y tranquila, {name}, Lumi con su colita de zorro, la conejita Dream, la gatita Nova y la loba Luna flotan de regreso a casa en una nube lila y esponjosa.',
  'A lo lejos, un planetita da vueltas y vueltas, tan rápido que da mareo verlo. “Tengo muuucho sueño”, susurra. “Pero no puedo dejar de girar”.',
  'En el planeta viven unos Dormilitos chiquitos y redondos, con gorros de dormir. Sus almohadas se resbalan, sus mantas dan vueltas y sus camas giran, giran, giran. “¡Por favor, ayúdennos a dormir!”',
  '“Te vamos a ayudar”, dice {name}. Luna sostiene el planetita con mucho cuidado entre sus patas grandes. Pero ¡fiuuu! Se le escapa girando.',
  'Después, Lumi hace las caras más chistosas para que el planeta se olvide de girar. El planeta se ríe… ¡y gira todavía más rápido!',
  'Luego, Nova canta la canción de cuna más suave. Al planeta se le cierran los ojos, poco a poco… y entonces, ¡ZAS! Los abre otra vez.',
  'Todos suspiran. Pero Dream apunta sus orejas largas hacia el planeta y escucha. Debajo del zumbido se oye un sonidito: ji, ji, ji. “Algo le hace cosquillas”.',
  '{name} se acuesta en la orilla de la nube y mira por debajo. Ahí, atascada bajo el planeta, hay una estrellita dorada que le hace cosquillas, cosquillas, cosquillas con sus puntas.',
  'Pero el planeta es redondo y tambaleante, y la estrellita está bien atascada. Nadie la alcanza.',
  'Entonces {name} se acuerda del libro mágico. Lo abre y lee las palabras muy bajito. Las palabras brillantes salen flotando y levantan el planeta, despacito, despacito.',
  'Luna sostiene el libro. La colita de Lumi ilumina el camino. Dream mete sus patitas suaves por debajo, y mueve, y mueve… ¡y la estrellita sale libre!',
  '“¡Perdón!”, dice la estrellita entre risitas. “Estaba jugando a perseguir cometas y me quedé atascada”. Nova le da un empujoncito suave, y la estrellita sube brillando a su casa en el cielo.',
  'El planetita va más despacio. Gira… gira… gi-i-ra. Sus nubes se acomodan como mantas. Sus mares se quedan lisos y quietos.',
  'Por todo el planeta, las camas de los Dormilitos se detienen. Se tapan con sus mantas, dan bostecitos y se quedan dormidos.',
  'El planetita cierra los ojos y sueña bajo una manta de estrellas. Los amigos dicen adiós con la mano, y la nube lleva a todos a casa. Buenas noches.',
];

/** Ages 4-5 challenging, ages 6-7 harder and ages 8-9 simple. */
const step4: PageTexts = [
  'Una noche suave y tranquila, {name}, Lumi con su colita de zorro, la conejita Dream, la gatita Nova y la loba Luna flotan de regreso a casa en una nube lila y esponjosa. Lumi bosteza. A Dream se le caen las orejas.',
  'Entonces Luna señala algo. A lo lejos, un planetita da vueltas y vueltas y vueltas, tan rápido que da mareo solo verlo. “Tengo muuucho sueño”, susurra. “Pero no puedo dejar de girar”.',
  'En el planeta viven unas criaturitas redondas llamadas Dormilitos, con gorritos de dormir. A los Dormilitos les encanta dormir más que nada. Pero esta noche sus almohadas se resbalan, sus mantas dan vueltas y sus camas giran, giran, giran.',
  '“Te vamos a ayudar”, dice {name}. Primero, Luna sostiene el planetita con mucho cuidado entre sus patas grandes y fuertes. Pero ¡fiuuu! Se le escapa girando, como un trompo.',
  'Después, Lumi hace las caras más chistosas para que el planeta se olvide de girar: una cara bizca, una cara de cachetes inflados, una cara de nariz que se menea. El planeta se ríe… ¡y gira todavía más rápido!',
  'Luego, Nova se queda muy quieta y canta la canción de cuna más suave: “Arrorró, planetita, despacito y redondito…”. Al planeta se le cierran los ojos, poco a poco… y entonces, ¡ZAS! Los abre otra vez.',
  'Todos suspiran. Pero Dream no suspira. Apunta sus orejas largas hacia el planeta y escucha con mucha atención. Debajo del zumbido se oye un sonidito: ji, ji, ji. “Algo”, dice Dream, “le está haciendo cosquillas”.',
  '{name} se acuesta en la mismísima orilla de la nube y mira por debajo. Ahí, atascada bajo el planeta, hay una estrellita dorada, y sus cinco puntas le hacen cosquillas, cosquillas, cosquillas. ¡Con razón no puede parar!',
  'Pero el planeta es muy redondo y muy tambaleante, y la estrellita está bien atascada. Cada vez que alguien intenta alcanzarla, el planeta se aleja tambaleándose.',
  'Entonces {name} se acuerda del libro mágico de las palabras flotantes. Lo abre y lee muy bajito: “Flota, planetita, suave y despacito”. Las palabras brillantes salen como cintas y levantan el planeta, despacito, despacito.',
  'Luna sostiene el libro sin moverlo. La colita brillante de Lumi ilumina el camino. Y Dream mete sus patitas suaves por debajo, y mueve, y mueve… ¡y la estrellita sale libre!',
  '“¡Perdón!”, dice la estrellita entre risitas. “Estaba jugando a perseguir cometas y me quedé atascada”. Nova le da un empujoncito suave con la pata, y la estrellita sube brillando a su lugar en el cielo.',
  'El planetita va más despacio. Gira… gira… gi-i-ra… y se detiene. Sus nubes se acomodan a su alrededor como mantas suaves. Sus mares se quedan lisos y quietos.',
  'Por todo el planeta, las camas de los Dormilitos dejan de girar. Se tapan con sus mantas, esponjan sus almohadas, dan bostecitos y se quedan dormidos, uno por uno.',
  'El planetita cierra los ojos y sueña bajo una manta de estrellas. Los amigos dicen adiós con la mano, y la nube lila lleva a todos a casa, suavecito. {name} también bosteza. Buenas noches.',
];

/** Ages 6-7 challenging and ages 8-9 harder. */
const step5: PageTexts = [
  'Una noche suave y tranquila, {name}, Lumi con su colita de zorro, la conejita Dream, la gatita Nova y la loba Luna flotan de regreso a casa en una nube lila y esponjosa, después de un largo día de aventuras. Lumi da un gran bostezo. A Dream se le caen las orejas.',
  'Entonces Luna señala algo. A lo lejos, un planetita con un anillo lila da vueltas y vueltas y vueltas, tan rápido que da mareo solo verlo. “Tengo muuucho sueño”, susurra. “Pero no puedo dejar de girar”.',
  'En el planeta viven unas criaturitas redondas llamadas Dormilitos, con gorritos de dormir a rayas. A los Dormilitos les encanta dormir más que nada en el mundo. Pero esta noche sus almohadas se resbalan, sus mantas dan vueltas y sus camas giran, giran, giran.',
  '“Te vamos a ayudar”, dice {name}. Primero, Luna sostiene el planetita con mucho cuidado entre sus patas grandes y fuertes, para frenarlo. Pero ¡fiuuu! Se le escapa girando, como un trompo.',
  'Después, Lumi hace las caras más chistosas para que el planeta se olvide de girar: una cara bizca, una cara de cachetes inflados, una cara de nariz que se menea. El planeta se ríe y se ríe… ¡y gira todavía más rápido!',
  'Luego, Nova se queda muy quieta sobre la nube y canta la canción de cuna más suave: “Arrorró, planetita, despacito y redondito, las estrellas ya se duermen a tu ladito…”. Al planeta se le cierran los ojos, poco a poco… y entonces, ¡ZAS! Los abre otra vez.',
  'Todos suspiran. Pero Dream no suspira. Apunta sus orejas largas hacia el planeta y escucha con mucha, mucha atención. Debajo del zumbido se oye un sonidito: ji, ji, ji. “Shhh”, dice Dream. “Algo le está haciendo cosquillas”.',
  '{name} se acuesta en la mismísima orilla de la nube y mira por debajo. Ahí, atascada bajo el planeta, hay una estrellita dorada, y sus cinco puntas le hacen cosquillas, cosquillas, cosquillas. ¡Con razón el planeta no puede dejar de girar!',
  'Pero el planeta es muy redondo y muy tambaleante, y la estrellita está bien atascada. Cada vez que alguien intenta alcanzarla, el planeta se ríe y se aleja tambaleándose.',
  'Entonces {name} se acuerda del libro mágico de las palabras flotantes, guardado en un bolsillo. Lo abre y lee muy bajito: “Flota, planetita, suave y despacito”. Las palabras brillantes salen como cintas plateadas y levantan el planeta, despacito, despacito.',
  'Luna sostiene el libro abierto, sin moverlo. La colita brillante de Lumi ilumina el camino como un farolito. Y Dream mete sus patitas suaves por debajo, y mueve, y mueve… ¡y la estrellita sale libre!',
  '“¡Perdón!”, dice la estrellita entre risitas. “Estaba jugando a perseguir cometas y me quedé atascada”. Nova le da un empujoncito suave con la pata, y la estrellita sube brillando a su lugar en el cielo, donde debe estar.',
  'El planetita va más despacio. Gira… gira… gi-i-ra… y se detiene. Sus nubes esponjosas se acomodan a su alrededor como mantas suaves. Sus mares chiquitos se quedan lisos y quietos, como un espejo.',
  'Por todo el planeta, las camas de los Dormilitos dejan de girar. Se tapan con sus mantas, esponjan sus almohadas, dan bostecitos y se quedan dormidos, uno por uno, roncando bajito.',
  'El planetita cierra los ojos y sueña bajo una manta de estrellas. Los amigos dicen adiós con la mano, y la nube lila lleva a todos a casa, despacio y suavecito. {name} también da un gran bostezo. Buenas noches, planetita.',
];

/** Ages 8-9 at the most challenging level. */
const step6: PageTexts = [
  'Una noche suave y tranquila, {name}, Lumi con su colita de zorro, la conejita Dream, la gatita Nova y la loba Luna flotan de regreso a casa en una nube lila y esponjosa, después de un largo día de aventuras. Lumi da un bostezo enorme. A Dream se le caen las orejas sobre los ojos, de puro sueño.',
  'Entonces Luna señala algo. A lo lejos, un planetita con un anillo lila da vueltas y vueltas y vueltas, tan rápido que da mareo solo verlo. Se acercan flotando. “Tengo muuucho sueño”, susurra. “Pero no puedo dejar de girar”.',
  'En el planeta viven unas criaturitas redondas llamadas Dormilitos, con gorritos de dormir a rayas. A los Dormilitos les encanta dormir más que nada en el mundo entero. Pero esta noche sus almohadas se resbalan, sus mantas dan vueltas y sus camas giran, giran, giran por todo el piso.',
  '“Te vamos a ayudar”, dice {name}. Primero, Luna sostiene el planetita con mucho cuidado entre sus patas grandes y fuertes, para intentar frenarlo. Pero ¡fiuuu! Se le escapa girando, como un trompo que no quiere parar.',
  'Después, Lumi hace las caras más chistosas para que el planeta se olvide de girar: una cara bizca, una cara de cachetes inflados, una cara de nariz que se menea y una cara que nadie podría describir. El planeta se ríe y se ríe… ¡y gira todavía más rápido!',
  'Luego, Nova se queda muy quieta sobre la nube, enrosca la cola alrededor de sus patitas y canta la canción de cuna más suave: “Arrorró, planetita, despacito y redondito, las estrellas ya se duermen a tu ladito…”. Al planeta se le cierran los ojos, poco a poco… y entonces, ¡ZAS! Los abre otra vez.',
  'Todos suspiran. Pero Dream no suspira. Apunta sus orejas largas hacia el planeta y escucha con mucha, mucha atención, como solo una conejita sabe hacerlo. Debajo del zumbido se oye un sonidito: ji, ji, ji. “Shhh”, dice Dream. “Algo le está haciendo cosquillas”.',
  '{name} se acuesta bocabajo en la mismísima orilla de la nube y mira por debajo. Ahí, atascada bajo el planeta, hay una estrellita dorada, y sus cinco puntas le hacen cosquillas, cosquillas, cosquillas. ¡Con razón el pobre planeta no puede dejar de girar!',
  'Pero el planeta es muy redondo y muy tambaleante, y la estrellita está bien atascada. Cada vez que alguien intenta alcanzarla, el planeta se ríe sin poder parar y se aleja tambaleándose, fuera del alcance de todos.',
  'Entonces {name} se acuerda del libro mágico de las palabras flotantes, bien guardado en un bolsillo. Lo abre y lee muy bajito, para no asustar a nadie: “Flota, planetita, suave y despacito”. Las palabras brillantes salen como cintas plateadas y levantan el planeta, despacito, despacito.',
  'Luna sostiene el libro abierto, sin moverlo, con sus patas grandes. La colita brillante de Lumi ilumina el camino como un farolito. Y Dream mete sus patitas suaves por debajo, y mueve, y mueve, con mucha paciencia… ¡y la estrellita sale libre!',
  '“¡Perdón!”, dice la estrellita entre risitas. “Estaba jugando a perseguir cometas, me escondí aquí abajo y me quedé atascada”. Nova le da un empujoncito suave con la pata, y la estrellita sube brillando a su propio lugar en el cielo, donde debe estar.',
  'El planetita va más despacio. Gira… gira… gi-i-ra… y se detiene. Sus nubes esponjosas se acomodan a su alrededor como mantas suaves y pesaditas. Sus mares chiquitos se quedan lisos y quietos, como un espejo que refleja las estrellas.',
  'Por todo el planeta, las camas de los Dormilitos dejan de girar por fin. Se tapan con sus mantas, esponjan sus almohadas, dan bostecitos y se quedan dormidos, uno por uno, con los ronquidos más suavecitos.',
  'El planetita cierra los ojos y sueña bajo una manta de estrellas. Los amigos dicen adiós con la mano, y la nube lila lleva a todos a casa, despacio y suavecito, por el silencio del espacio. {name} también da un gran bostezo. Buenas noches, planetita.',
];

export default {
  title: 'El planetita que no podía dormir',
  blurb:
    'Un planetita gira tan rápido que no se puede dormir, y sus Dormilitos tienen mareo y mucho sueño, hasta que Dream oye una risita y {name} descubre qué le hace cosquillas.',
  lesson:
    'Escuchar con atención y tener paciencia y cuidado puede resolver grandes problemas, y todos necesitamos descansar.',
  text: {
    '2-3': { simple: step1, harder: step2, challenging: step3 },
    '4-5': { simple: step2, harder: step3, challenging: step4 },
    '6-7': { simple: step3, harder: step4, challenging: step5 },
    '8-9': { simple: step4, harder: step5, challenging: step6 },
  },
  choices: [
    {
      ask: '¿Qué debería decirle {name} al planetita con sueño: “Hola, planetita” o “No te preocupes, venimos a ayudarte”?',
      options: [
        {
          label: 'Hola',
          line: '“Hola, planetita”, dice {name} bajito. El planeta parpadea, mareado y con sueño.',
        },
        {
          label: 'Venimos a ayudarte',
          line: '“No te preocupes, venimos a ayudarte”, dice {name}. El planeta sonríe con una sonrisita cansada.',
        },
      ],
    },
    {
      ask: '¿Qué debería decirle {name} a la estrellita atascada allá abajo: “¡Aguanta, ya vamos!” o “¿Estás bien ahí abajo?”?',
      options: [
        {
          label: '¡Aguanta!',
          line: '“¡Aguanta, estrellita, ya vamos!”, dice {name} en voz bajita.',
        },
        {
          label: '¿Estás bien?',
          line: '“¿Estás bien ahí abajo?”, susurra {name}. “¡Ji, ji, me hace cosquillas!”, dice la estrellita.',
        },
      ],
    },
  ],
} satisfies StoryTranslation;
