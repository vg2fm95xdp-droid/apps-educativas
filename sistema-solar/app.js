const CATALOG = {
  sol: {
    name: "Sol",
    emoji: "☀️",
    tone: "#ffd23a",
    rows: [
      ["Tamaño", "109 veces más ancho que la Tierra"],
      ["Lugar", "En el centro del Sistema Solar"],
      ["Su luz", "Tarda 8 minutos en llegar a la Tierra"]
    ],
    fun: "El Sol es una estrella: una bola gigante de luz y calor."
  },
  mercurio: {
    name: "Mercurio",
    emoji: "🪨",
    tone: "#c9bba8",
    rows: [
      ["Tamaño", "Cabe unas 3 veces en el ancho de la Tierra"],
      ["Distancia al Sol", "58 millones de km"],
      ["Una vuelta al Sol", "88 días"]
    ],
    fun: "De día quema muchísimo y de noche está helado."
  },
  venus: {
    name: "Venus",
    emoji: "🟡",
    tone: "#f0c44e",
    rows: [
      ["Tamaño", "Casi igual que la Tierra"],
      ["Distancia al Sol", "108 millones de km"],
      ["Una vuelta al Sol", "225 días"]
    ],
    fun: "Gira al revés. Un día allí dura más que su año."
  },
  tierra: {
    name: "Tierra",
    emoji: "🌍",
    tone: "#3b82f6",
    rows: [
      ["Tamaño", "Es nuestra medida: 1 Tierra"],
      ["Distancia al Sol", "150 millones de km"],
      ["Una vuelta al Sol", "365 días"]
    ],
    fun: "Tiene agua, aire y es el hogar de las personas."
  },
  marte: {
    name: "Marte",
    emoji: "🔴",
    tone: "#ef4d2f",
    rows: [
      ["Tamaño", "Como la mitad del ancho de la Tierra"],
      ["Distancia al Sol", "228 millones de km"],
      ["Una vuelta al Sol", "687 días"]
    ],
    fun: "Es rojo por el polvo oxidado."
  },
  jupiter: {
    name: "Júpiter",
    emoji: "🟠",
    tone: "#e8b56a",
    rows: [
      ["Tamaño", "11 veces más ancho que la Tierra"],
      ["Distancia al Sol", "778 millones de km"],
      ["Una vuelta al Sol", "12 años"]
    ],
    fun: "Su día dura unas 10 horas. Tiene una tormenta enorme."
  },
  saturno: {
    name: "Saturno",
    emoji: "🪐",
    tone: "#f0d09a",
    rows: [
      ["Tamaño", "9 veces más ancho que la Tierra"],
      ["Distancia al Sol", "1.400 millones de km"],
      ["Una vuelta al Sol", "29 años"]
    ],
    fun: "Sus anillos están hechos de trozos de hielo y roca."
  },
  urano: {
    name: "Urano",
    emoji: "🔵",
    tone: "#7ee0dc",
    rows: [
      ["Tamaño", "4 veces más ancho que la Tierra"],
      ["Distancia al Sol", "2.900 millones de km"],
      ["Una vuelta al Sol", "84 años"]
    ],
    fun: "Está tumbado de lado, como si rodara por el espacio."
  },
  neptuno: {
    name: "Neptuno",
    emoji: "🔷",
    tone: "#3d5afe",
    rows: [
      ["Tamaño", "4 veces más ancho que la Tierra"],
      ["Distancia al Sol", "4.500 millones de km"],
      ["Una vuelta al Sol", "165 años"]
    ],
    fun: "Tiene los vientos más rápidos de todo el Sistema Solar."
  },
  pluton: {
    name: "Plutón",
    emoji: "🤍",
    tone: "#eadccb",
    rows: [
      ["Tamaño", "Cabe unas 5 veces en el ancho de la Tierra"],
      ["Distancia al Sol", "5.900 millones de km"],
      ["Una vuelta al Sol", "248 años"]
    ],
    fun: "Es un planeta enano. En su superficie hay un corazón de hielo."
  },
  luna: {
    name: "Luna",
    emoji: "🌙",
    tone: "#e7e2d8",
    rows: [
      ["Tamaño", "Cabe unas 4 veces en el ancho de la Tierra"],
      ["Gira alrededor de", "La Tierra"],
      ["Una vuelta", "27 días"]
    ],
    fun: "Siempre nos enseña la misma cara."
  },
  io: {
    name: "Ío",
    emoji: "🌋",
    tone: "#f0c43a",
    rows: [
      ["Tamaño", "Un poco más grande que la Luna"],
      ["Gira alrededor de", "Júpiter"],
      ["Una vuelta", "2 días"]
    ],
    fun: "Tiene muchísimos volcanes que lanzan lava."
  },
  europa: {
    name: "Europa",
    emoji: "🧊",
    tone: "#d7e7f6",
    rows: [
      ["Tamaño", "Un poco más pequeña que la Luna"],
      ["Gira alrededor de", "Júpiter"],
      ["Una vuelta", "3 días y medio"]
    ],
    fun: "Está cubierta de hielo. Debajo puede haber un océano."
  },
  titan: {
    name: "Titán",
    emoji: "🌕",
    tone: "#e39b45",
    rows: [
      ["Tamaño", "Más grande que nuestra Luna"],
      ["Gira alrededor de", "Saturno"],
      ["Una vuelta", "16 días"]
    ],
    fun: "Tiene lagos, pero no son de agua."
  },
  asteroides: {
    name: "Cinturón de asteroides",
    emoji: "💫",
    tone: "#d9c7a6",
    rows: [
      ["Qué es", "Muchas rocas de distintos tamaños"],
      ["Dónde está", "Entre Marte y Júpiter"],
      ["Una vuelta al Sol", "Cada roca tarda un tiempo distinto"]
    ],
    fun: "Son restos que no llegaron a formar un planeta."
  },
  halley: {
    name: "Cometa Halley",
    emoji: "☄️",
    tone: "#d7ecff",
    rows: [
      ["Tamaño", "Mucho más pequeño que la Luna"],
      ["Camino", "Se acerca al Sol y luego se va muy lejos"],
      ["Una vuelta al Sol", "76 años"]
    ],
    fun: "Es hielo y polvo. Cerca del Sol le sale una cola brillante."
  },
  "eclipse-sol": {
    name: "Eclipse de Sol",
    emoji: "🌑",
    tone: "#ffd23a",
    rows: [
      ["Qué pasa", "La Luna se pone delante del Sol"],
      ["Cuándo", "De día, unas pocas veces al año"],
      ["Cómo se ve", "El día se oscurece un ratito"]
    ],
    fun: "No mires el Sol a simple vista. Hay que usar lentes especiales."
  },
  "eclipse-luna": {
    name: "Eclipse de Luna",
    emoji: "🟠",
    tone: "#e39b45",
    rows: [
      ["Qué pasa", "La Tierra tapa la luz que iba a la Luna"],
      ["Cuándo", "De noche, con la Luna llena"],
      ["Cómo se ve", "La Luna se pone roja o naranja"]
    ],
    fun: "Este eclipse sí se puede mirar sin lentes. Es seguro."
  },
  "luna-llena": {
    name: "Luna llena",
    emoji: "🌕",
    tone: "#e7e2d8",
    rows: [
      ["Qué pasa", "Vemos toda la cara iluminada de la Luna"],
      ["Cuándo", "Más o menos cada 29 días"],
      ["Cómo se ve", "Un círculo brillante en la noche"]
    ],
    fun: "La Luna no tiene luz propia. Brilla con la luz del Sol."
  },
  perseidas: {
    name: "Lluvia de meteoros",
    emoji: "✨",
    tone: "#d7ecff",
    rows: [
      ["Qué pasa", "Piedritas del espacio entran en el aire y brillan"],
      ["Cuándo", "Las Perseidas se ven cerca de agosto"],
      ["Cómo se ve", "Muchas rayas de luz en el cielo"]
    ],
    fun: "No son estrellas de verdad. Son trocitos de polvo y roca."
  },
  estaciones: {
    name: "Estaciones",
    emoji: "🍂",
    tone: "#e8b56a",
    rows: [
      ["Qué pasa", "La Tierra está un poco inclinada"],
      ["Cuándo", "Hay primavera, verano, otoño e invierno"],
      ["Cómo se ve", "En verano los días son más largos y calurosos"]
    ],
    fun: "Cuando aquí es verano, en el otro lado del mundo es invierno."
  },
  auroras: {
    name: "Auroras",
    emoji: "💚",
    tone: "#3ddc78",
    rows: [
      ["Qué pasa", "El viento solar choca con la atmósfera de la Tierra"],
      ["Dónde", "Cerca del Polo Norte y del Polo Sur"],
      ["Cómo se ve", "Cortinas de luz verde, azul o roja"]
    ],
    fun: "Júpiter y Saturno también tienen auroras."
  },
  alineacion: {
    name: "Alineación planetaria",
    emoji: "🪐",
    tone: "#7ee0dc",
    rows: [
      ["Qué pasa", "Varios planetas se ven juntos en el cielo"],
      ["Cuándo", "En algunas noches especiales"],
      ["Cómo se ve", "Puntos brillantes casi en fila"]
    ],
    fun: "En el espacio no chocan. Solo se ven cerca desde aquí."
  },
  transito: {
    name: "Tránsito",
    emoji: "🔆",
    tone: "#ffb703",
    rows: [
      ["Qué pasa", "Mercurio o Venus pasan delante del Sol"],
      ["Cuándo", "Muy de vez en cuando"],
      ["Cómo se ve", "Un puntito oscuro cruzando el Sol"]
    ],
    fun: "También hay que mirarlo con lentes especiales, nunca a simple vista."
  },
  orion: {
    name: "Orión",
    emoji: "✨",
    tone: "#9ecbff",
    rows: [
      ["Forma", "Un cazador con tres estrellas en el cinturón"],
      ["Cuándo", "En invierno si vives al norte, y en verano si vives al sur"],
      ["Estrella", "Betelgeuse, la roja de un hombro"]
    ],
    fun: "Las tres del centro se llaman las Tres Marías. La foto es la nebulosa de Orión, en la espada."
  },
  osa: {
    name: "Osa Mayor",
    emoji: "🥄",
    tone: "#9ecbff",
    rows: [
      ["Forma", "Un cazo de siete estrellas"],
      ["Dónde", "Solo en el cielo del norte"],
      ["Sirve", "Dos estrellas del cazo apuntan a la estrella Polar"]
    ],
    fun: "Si vives muy al norte, no se pone nunca. La foto es la galaxia del Molinillo, cerca del cazo."
  },
  cruz: {
    name: "Cruz del Sur",
    emoji: "➕",
    tone: "#9ecbff",
    rows: [
      ["Forma", "Una cruz de cuatro estrellas"],
      ["Dónde", "En el cielo del sur"],
      ["Sirve", "Ayuda a encontrar el sur"]
    ],
    fun: "Está en la bandera de varios países del sur. La foto es el cúmulo Joyero, junto a la cruz."
  },
  escorpion: {
    name: "Escorpio",
    emoji: "🦂",
    tone: "#ef4d2f",
    rows: [
      ["Forma", "Un escorpión, con un gancho largo"],
      ["Estrella", "Antares, roja y enorme"],
      ["Cuándo", "En verano si vives al norte, y en invierno si vives al sur"]
    ],
    fun: "Antares es una de las estrellas más grandes que se ven. La foto es la nebulosa de la Mariposa, dentro de Escorpio."
  },
  leo: {
    name: "Leo",
    emoji: "🦁",
    tone: "#ffd23a",
    rows: [
      ["Forma", "Un león, o un signo de pregunta al revés"],
      ["Cuándo", "En primavera si vives al norte, y en otoño si vives al sur"],
      ["Estrella", "Régulo, la del pecho"]
    ],
    fun: "Parece un león caminando por el cielo. La foto es una galaxia espiral dentro de Leo."
  },
  canmayor: {
    name: "Can Mayor",
    emoji: "🐶",
    tone: "#9ecbff",
    rows: [
      ["Forma", "El perro que sigue a Orión"],
      ["Estrella", "Sirio, la más brillante de la noche"],
      ["Cuándo", "Cerca de Orión, en las mismas noches"]
    ],
    fun: "La foto es Sirio. Al abrirla se ve un puntito: su compañera."
  },
  casiopea: {
    name: "Casiopea",
    emoji: "👑",
    tone: "#c9bba8",
    rows: [
      ["Forma", "Una W o una M"],
      ["Dónde", "En el cielo del norte"],
      ["Cuándo", "Casi todo el año, si vives al norte"]
    ],
    fun: "Queda al otro lado de la estrella Polar, frente a la Osa Mayor. La foto es lo que quedó de una estrella que explotó."
  },
  oumuamua: {
    name: "1I/'Oumuamua",
    emoji: "🪨",
    tone: "#c9bba8",
    rows: [
      ["Qué es", "Una roca llegada de otra estrella"],
      ["Cuándo", "Pasó en 2017"],
      ["Tamaño", "Tan largo como un edificio alto"]
    ],
    fun: "Su nombre quiere decir mensajero que llega de lejos. No se pudo fotografiar de cerca."
  },
  borisov: {
    name: "2I/Borisov",
    emoji: "☄️",
    tone: "#9ecbff",
    rows: [
      ["Qué es", "Un cometa llegado de otra estrella"],
      ["Cuándo", "Pasó en 2019"],
      ["Cómo se vio", "Con cola, como los cometas de aquí"]
    ],
    fun: "Lo encontró Gennadiy Borisov con su telescopio."
  },
  atlas: {
    name: "3I/ATLAS",
    emoji: "☄️",
    tone: "#ffb703",
    rows: [
      ["Qué es", "Un cometa helado llegado de otra estrella"],
      ["Cuándo", "Lo vieron el 1 de julio de 2025"],
      ["La Tierra", "No se acerca. Pasó muy lejos"]
    ],
    fun: "Es el tercero que viene de otra estrella. Es de verdad un cometa, no una nave."
  },
  supernova: {
    name: "Supernova",
    emoji: "💥",
    tone: "#ffb703",
    rows: [
      ["Qué es", "Una estrella gigante que explota"],
      ["Qué pasa", "Se queda sin combustible, colapsa y brilla muchísimo"],
      ["Hipernova", "Si es aún más fuerte, se llama hipernova"]
    ],
    fun: "La foto es la nube que quedó: la nebulosa del Cangrejo. Casi todo el oro viene de una kilonova."
  },
  kilonova: {
    name: "Kilonova",
    emoji: "✨",
    tone: "#ffd23a",
    rows: [
      ["Qué es", "El choque de dos estrellas de neutrones"],
      ["Qué pasa", "Al juntarse sueltan un destello y crean oro y otros metales"],
      ["El oro", "Mucho del oro del universo sale de aquí"]
    ],
    fun: "En la foto, el punto amarillo es esa luz. Se apagó en pocos días."
  },
  grb: {
    name: "Brote de rayos gamma",
    emoji: "⚡",
    tone: "#7ee0dc",
    rows: [
      ["Qué es", "El fogonazo más brillante del universo"],
      ["Qué pasa", "Dura unos segundos y suelta muchísima energía"],
      ["La foto", "El punto brillante es el destello. Los anillos son su luz"]
    ],
    fun: "En unos segundos puede soltar tanta energía como el Sol en toda su vida."
  },
  cuasar: {
    name: "Cuásar",
    emoji: "🌌",
    tone: "#9ecbff",
    rows: [
      ["Qué es", "Un agujero negro gigante que atrae mucho gas"],
      ["Qué pasa", "Ese gas se calienta, brilla y a veces lanza chorros"],
      ["La foto", "Es el chorro: una fila de puntos de luz"]
    ],
    fun: "Brilla tanto que se ve desde miles de millones de años luz."
  },
  galaxias: {
    name: "Colisión de galaxias",
    emoji: "🌀",
    tone: "#c9bba8",
    rows: [
      ["Qué es", "Dos galaxias que se atraen y se cruzan"],
      ["Qué pasa", "Las estrellas casi no chocan. Las nubes de gas sí"],
      ["Estrellas nuevas", "El gas apretado enciende muchas estrellas"]
    ],
    fun: "La Vía Láctea y Andrómeda se cruzarán dentro de muchísimo tiempo."
  },
  tde: {
    name: "Disrupción de marea",
    emoji: "🌟",
    tone: "#e8b56a",
    rows: [
      ["Qué es", "Una estrella que pasa demasiado cerca de un agujero negro"],
      ["Qué pasa", "La gravedad la estira y la desgarra"],
      ["Después", "Parte de la estrella cae y brilla"]
    ],
    fun: "En la foto, el puntito de arriba es la estrella desgarrada."
  },
  magnetar: {
    name: "Magnetar",
    emoji: "🧲",
    tone: "#3b82f6",
    rows: [
      ["Qué es", "Una estrella de neutrones con un campo magnético enorme"],
      ["Qué pasa", "Su corteza se rompe, como un temblor"],
      ["El destello", "En un instante suelta rayos X y rayos gamma"]
    ],
    fun: "Es pequeña como una ciudad y pesa más que el Sol."
  },
  frb: {
    name: "Ráfaga rápida de radio",
    emoji: "📡",
    tone: "#9ee6ff",
    rows: [
      ["Qué es", "Un pulso de radio muy fuerte y muy corto"],
      ["Qué pasa", "Dura menos que un parpadeo"],
      ["La foto", "La espiral del centro es la galaxia de la ráfaga"]
    ],
    fun: "Muchos parecen venir de magnetares. Todavía se estudian."
  },
  tormenta: {
    name: "Tormenta solar",
    emoji: "☀️",
    tone: "#ffd23a",
    rows: [
      ["Qué es", "El Sol lanza una nube de gas caliente"],
      ["Qué pasa", "Esa nube viaja con un campo magnético"],
      ["Si llega aquí", "Puede pintar auroras y molestar a los satélites"]
    ],
    fun: "En el suelo nos protegen el aire y el campo magnético de la Tierra."
  },
  impacto: {
    name: "Impacto",
    emoji: "🌑",
    tone: "#ef4d2f",
    rows: [
      ["Qué es", "Un asteroide o un cometa choca con un planeta"],
      ["Qué pasa", "Abre un cráter y puede cambiar la atmósfera"],
      ["En la Luna", "Se ven muchos cráteres, porque no hay atmósfera que los borre"]
    ],
    fun: "Los impactos grandes son muy raros. Hay telescopios vigilando el cielo."
  },
  agujero: {
    name: "Agujero negro",
    emoji: "⚫",
    tone: "#ffd23a",
    rows: [
      ["Qué es", "Un lugar con mucha gravedad"],
      ["La luz", "Ni la luz puede salir"],
      ["Nuestro Sol", "El Sol no se va a volver uno"]
    ],
    fun: "La foto es de uno de verdad, en la galaxia M87. No hay uno comiéndose nuestro Sistema Solar."
  }
};

const MENU = [
  {
    titleKey: "planets",
    ids: ["sol", "mercurio", "venus", "tierra", "marte", "jupiter", "saturno", "urano", "neptuno", "pluton", "luna", "io", "europa", "titan", "asteroides", "halley"]
  },
  {
    titleKey: "constellations",
    ids: ["orion", "osa", "cruz", "escorpion", "leo", "canmayor", "casiopea"]
  },
  {
    titleKey: "visitors",
    ids: ["oumuamua", "borisov", "atlas"]
  },
  {
    titleKey: "cosmos",
    ids: ["agujero", "supernova", "kilonova", "grb", "cuasar", "galaxias", "tde", "magnetar", "frb", "tormenta", "impacto"]
  },
  {
    titleKey: "events",
    ids: ["eclipse-sol", "eclipse-luna", "luna-llena", "perseidas", "estaciones", "auroras", "alineacion", "transito"]
  }
];

const EN = {
  sol: {
    name: "Sun",
    rows: [
      ["Size", "109 times wider than Earth"],
      ["Place", "At the center of the Solar System"],
      ["Its light", "Takes 8 minutes to reach Earth"]
    ],
    fun: "The Sun is a star: a giant ball of light and heat."
  },
  mercurio: {
    name: "Mercury",
    rows: [
      ["Size", "About one third as wide as Earth"],
      ["Distance from the Sun", "58 million km"],
      ["One trip around the Sun", "88 days"]
    ],
    fun: "It is burning hot by day and freezing at night."
  },
  venus: {
    name: "Venus",
    rows: [
      ["Size", "Almost the same size as Earth"],
      ["Distance from the Sun", "108 million km"],
      ["One trip around the Sun", "225 days"]
    ],
    fun: "It spins backward. A day there lasts longer than its year."
  },
  tierra: {
    name: "Earth",
    rows: [
      ["Size", "This is our measuring stick: 1 Earth"],
      ["Distance from the Sun", "150 million km"],
      ["One trip around the Sun", "365 days"]
    ],
    fun: "It has water and air, and it is home to people."
  },
  marte: {
    name: "Mars",
    rows: [
      ["Size", "About half as wide as Earth"],
      ["Distance from the Sun", "228 million km"],
      ["One trip around the Sun", "687 days"]
    ],
    fun: "It is red because of rusty dust."
  },
  jupiter: {
    name: "Jupiter",
    rows: [
      ["Size", "11 times wider than Earth"],
      ["Distance from the Sun", "778 million km"],
      ["One trip around the Sun", "12 years"]
    ],
    fun: "Its day lasts about 10 hours. It has a huge storm."
  },
  saturno: {
    name: "Saturn",
    rows: [
      ["Size", "9 times wider than Earth"],
      ["Distance from the Sun", "1,400 million km"],
      ["One trip around the Sun", "29 years"]
    ],
    fun: "Its rings are made of chunks of ice and rock."
  },
  urano: {
    name: "Uranus",
    rows: [
      ["Size", "4 times wider than Earth"],
      ["Distance from the Sun", "2,900 million km"],
      ["One trip around the Sun", "84 years"]
    ],
    fun: "It is tipped on its side, like it is rolling through space."
  },
  neptuno: {
    name: "Neptune",
    rows: [
      ["Size", "4 times wider than Earth"],
      ["Distance from the Sun", "4,500 million km"],
      ["One trip around the Sun", "165 years"]
    ],
    fun: "It has the fastest winds in the whole Solar System."
  },
  pluton: {
    name: "Pluto",
    rows: [
      ["Size", "About one fifth as wide as Earth"],
      ["Distance from the Sun", "5,900 million km"],
      ["One trip around the Sun", "248 years"]
    ],
    fun: "It is a dwarf planet. Its surface has a heart made of ice."
  },
  luna: {
    name: "Moon",
    rows: [
      ["Size", "About one quarter as wide as Earth"],
      ["Orbits", "Earth"],
      ["One trip", "27 days"]
    ],
    fun: "It always shows us the same face."
  },
  io: {
    name: "Io",
    rows: [
      ["Size", "A little bigger than our Moon"],
      ["Orbits", "Jupiter"],
      ["One trip", "2 days"]
    ],
    fun: "It has lots of volcanoes that shoot lava."
  },
  europa: {
    name: "Europa",
    rows: [
      ["Size", "A little smaller than the Moon"],
      ["Orbits", "Jupiter"],
      ["One trip", "3 and a half days"]
    ],
    fun: "It is covered in ice. There may be an ocean underneath."
  },
  titan: {
    name: "Titan",
    rows: [
      ["Size", "Bigger than our Moon"],
      ["Orbits", "Saturn"],
      ["One trip", "16 days"]
    ],
    fun: "It has lakes, but they are not made of water."
  },
  asteroides: {
    name: "Asteroid belt",
    rows: [
      ["What it is", "Many rocks of different sizes"],
      ["Where it is", "Between Mars and Jupiter"],
      ["One trip around the Sun", "Each rock takes a different amount of time"]
    ],
    fun: "They are leftovers that never formed a planet."
  },
  halley: {
    name: "Halley's Comet",
    rows: [
      ["Size", "Much smaller than the Moon"],
      ["Path", "It comes close to the Sun and then goes very far away"],
      ["One trip around the Sun", "76 years"]
    ],
    fun: "It is ice and dust. Near the Sun it grows a bright tail."
  },
  "eclipse-sol": {
    name: "Solar eclipse",
    rows: [
      ["What happens", "The Moon moves in front of the Sun"],
      ["When", "In the daytime, a few times a year"],
      ["How it looks", "Daytime gets dark for a little while"]
    ],
    fun: "Never look at the Sun with just your eyes. You need special glasses."
  },
  "eclipse-luna": {
    name: "Lunar eclipse",
    rows: [
      ["What happens", "Earth blocks the light that was going to the Moon"],
      ["When", "At night, during a full moon"],
      ["How it looks", "The Moon turns red or orange"]
    ],
    fun: "You can watch this eclipse without glasses. It is safe."
  },
  "luna-llena": {
    name: "Full moon",
    rows: [
      ["What happens", "We see the whole lit face of the Moon"],
      ["When", "About every 29 days"],
      ["How it looks", "A bright circle in the night sky"]
    ],
    fun: "The Moon does not make its own light. It shines with light from the Sun."
  },
  perseidas: {
    name: "Meteor shower",
    rows: [
      ["What happens", "Tiny space rocks hit the air and glow"],
      ["When", "The Perseids show up around August"],
      ["How it looks", "Lots of streaks of light in the sky"]
    ],
    fun: "They are not real stars. They are bits of dust and rock."
  },
  estaciones: {
    name: "Seasons",
    rows: [
      ["What happens", "Earth is tilted a little"],
      ["When", "There is spring, summer, autumn, and winter"],
      ["How it looks", "In summer the days are longer and warmer"]
    ],
    fun: "When it is summer here, it is winter on the other side of the world."
  },
  auroras: {
    name: "Auroras",
    rows: [
      ["What happens", "Solar wind hits Earth's atmosphere"],
      ["Where", "Near the North Pole and the South Pole"],
      ["How it looks", "Curtains of green, blue, or red light"]
    ],
    fun: "Jupiter and Saturn have auroras too."
  },
  alineacion: {
    name: "Planetary alignment",
    rows: [
      ["What happens", "Several planets appear close together in the sky"],
      ["When", "On some special nights"],
      ["How it looks", "Bright dots almost in a line"]
    ],
    fun: "They do not crash in space. They only look close from here."
  },
  transito: {
    name: "Transit",
    rows: [
      ["What happens", "Mercury or Venus passes in front of the Sun"],
      ["When", "Only once in a long while"],
      ["How it looks", "A tiny dark dot crossing the Sun"]
    ],
    fun: "You also need special glasses for this. Never look with just your eyes."
  },
  orion: {
    name: "Orion",
    rows: [
      ["Shape", "A hunter with three stars in his belt"],
      ["When", "In winter if you live in the north, and in summer if you live in the south"],
      ["Star", "Betelgeuse, the red one on a shoulder"]
    ],
    fun: "The three stars in the middle are called Orion's Belt. The photo is the Orion Nebula, in the sword."
  },
  osa: {
    name: "Ursa Major",
    rows: [
      ["Shape", "The Big Dipper, a ladle"],
      ["Where", "Only in the northern sky"],
      ["Use", "Two stars in the bowl point to the North Star"]
    ],
    fun: "If you live very far north, it never sets. The photo is the Pinwheel galaxy, near the ladle."
  },
  cruz: {
    name: "Southern Cross",
    rows: [
      ["Shape", "A cross made of four stars"],
      ["Where", "In the southern sky"],
      ["Use", "It helps you find south"]
    ],
    fun: "It is on the flag of several countries in the south. The photo is the Jewel Box cluster, next to the cross."
  },
  escorpion: {
    name: "Scorpius",
    rows: [
      ["Shape", "A scorpion with a long hook"],
      ["Star", "Antares, red and huge"],
      ["When", "In summer if you live in the north, and in winter if you live in the south"]
    ],
    fun: "Antares is one of the biggest stars you can see. The photo is the Butterfly Nebula, inside Scorpius."
  },
  leo: {
    name: "Leo",
    rows: [
      ["Shape", "A lion, or a backwards question mark"],
      ["When", "In spring if you live in the north, and in autumn if you live in the south"],
      ["Star", "Regulus, the one on the chest"]
    ],
    fun: "It looks like a lion walking across the sky. The photo is a spiral galaxy inside Leo."
  },
  canmayor: {
    name: "Canis Major",
    rows: [
      ["Shape", "The dog that follows Orion"],
      ["Star", "Sirius, the brightest star of the night"],
      ["When", "Near Orion, on the same nights"]
    ],
    fun: "The photo is Sirius. Open it and a tiny dot shows: its companion."
  },
  casiopea: {
    name: "Cassiopeia",
    rows: [
      ["Shape", "A W or an M"],
      ["Where", "In the northern sky"],
      ["When", "Almost all year, if you live in the north"]
    ],
    fun: "It sits on the other side of the North Star, across from the Big Dipper. The photo is what a star left behind after it exploded."
  },
  oumuamua: {
    name: "1I/'Oumuamua",
    rows: [
      ["What it is", "A rock that came from another star"],
      ["When", "It passed by in 2017"],
      ["Size", "About as long as a tall building"]
    ],
    fun: "Its name means a messenger from far away. Nobody got a close photo."
  },
  borisov: {
    name: "2I/Borisov",
    rows: [
      ["What it is", "A comet that came from another star"],
      ["When", "It passed by in 2019"],
      ["How it looked", "It had a tail, like comets from here"]
    ],
    fun: "Gennadiy Borisov found it with his telescope."
  },
  atlas: {
    name: "3I/ATLAS",
    rows: [
      ["What it is", "An icy comet that came from another star"],
      ["When", "It was spotted on July 1, 2025"],
      ["Earth", "It does not come close. It passed very far away"],
    ],
    fun: "It is the third visitor from another star. It really is a comet, not a spaceship."
  },
  supernova: {
    name: "Supernova",
    rows: [
      ["What it is", "A giant star that explodes"],
      ["What happens", "It runs out of fuel, collapses, and shines very brightly"],
      ["Hypernova", "An even stronger one is called a hypernova"]
    ],
    fun: "The photo is the cloud left behind, the Crab Nebula. Gold comes mostly from a kilonova."
  },
  kilonova: {
    name: "Kilonova",
    rows: [
      ["What it is", "Two neutron stars crashing together"],
      ["What happens", "They flash and make gold and other metals"],
      ["The gold", "Much of the universe's gold comes from here"]
    ],
    fun: "In the photo, the yellow dot is that light. It faded in a few days."
  },
  grb: {
    name: "Gamma-ray burst",
    rows: [
      ["What it is", "The brightest flash in the universe"],
      ["What happens", "It lasts a few seconds and releases a huge amount of energy"],
      ["The photo", "The bright dot is the flash. The rings are its light"]
    ],
    fun: "In a few seconds it can release as much energy as the Sun will in its whole life."
  },
  cuasar: {
    name: "Quasar",
    rows: [
      ["What it is", "A giant black hole pulling in a lot of gas"],
      ["What happens", "That gas gets very hot, shines, and can shoot jets"],
      ["The photo", "It is the jet: a line of bright dots"]
    ],
    fun: "It shines so much that we can see it from billions of light-years away."
  },
  galaxias: {
    name: "Galaxy collision",
    rows: [
      ["What it is", "Two galaxies pulling toward each other"],
      ["What happens", "Stars almost never crash. Gas clouds do"],
      ["New stars", "Squeezed gas lights up many new stars"]
    ],
    fun: "The Milky Way and Andromeda will pass through each other a very long time from now."
  },
  tde: {
    name: "Tidal disruption",
    rows: [
      ["What it is", "A star that passes too close to a black hole"],
      ["What happens", "Gravity stretches it and pulls it apart"],
      ["After", "Some of the star falls in and shines"]
    ],
    fun: "In the photo, the small dot above is the torn star."
  },
  magnetar: {
    name: "Magnetar",
    rows: [
      ["What it is", "A neutron star with a huge magnetic field"],
      ["What happens", "Its crust cracks, like a quake"],
      ["The flash", "In an instant it releases X-rays and gamma rays"]
    ],
    fun: "It is about as small as a city and heavier than the Sun."
  },
  frb: {
    name: "Fast radio burst",
    rows: [
      ["What it is", "A very strong, very short radio pulse"],
      ["What happens", "It lasts less than a blink"],
      ["The photo", "The center spiral is the galaxy of the burst"],
    ],
    fun: "Many seem to come from magnetars. Scientists are still studying them."
  },
  tormenta: {
    name: "Solar storm",
    rows: [
      ["What it is", "The Sun throws out a cloud of hot gas"],
      ["What happens", "That cloud travels with a magnetic field"],
      ["If it gets here", "It can paint auroras and disturb satellites"]
    ],
    fun: "On the ground, the air and Earth's magnetic field protect us."
  },
  impacto: {
    name: "Impact",
    rows: [
      ["What it is", "An asteroid or a comet hits a planet"],
      ["What happens", "It makes a crater and can change the atmosphere"],
      ["On the Moon", "Many craters show, because no atmosphere erases them"]
    ],
    fun: "Big impacts are very rare. Telescopes keep watch on the sky."
  },
  agujero: {
    name: "Black hole",
    rows: [
      ["What it is", "A place with very strong gravity"],
      ["Light", "Even light cannot get out"],
      ["Our Sun", "The Sun will not become one"]
    ],
    fun: "The photo is a real one, in galaxy M87. No black hole is eating our Solar System."
  }
};

const PHOTOS = {
  sol: { file: "fotos/sol.jpg", credit: "NASA / SDO" },
  mercurio: { file: "fotos/mercurio.jpg", credit: "NASA" },
  venus: { file: "fotos/venus.jpg", credit: "NASA / JPL" },
  tierra: { file: "fotos/tierra.jpg", credit: "NASA / Apollo 17" },
  marte: { file: "fotos/marte.jpg", credit: "NASA / ESA" },
  jupiter: { file: "fotos/jupiter.jpg", credit: "NASA / ESA" },
  saturno: { file: "fotos/saturno.jpg", credit: "NASA / Cassini" },
  urano: { file: "fotos/urano.jpg", credit: "NASA / Voyager 2" },
  neptuno: { file: "fotos/neptuno.jpg", credit: "NASA / Voyager 2" },
  pluton: { file: "fotos/pluton.jpg", credit: "NASA / New Horizons" },
  luna: { file: "fotos/luna.jpg", credit: "NASA / LRO" },
  io: { file: "fotos/io.jpg", credit: "NASA / Galileo" },
  europa: { file: "fotos/europa.jpg", credit: "NASA / Galileo" },
  titan: { file: "fotos/titan.jpg", credit: "NASA / Cassini" },
  asteroides: { file: "fotos/asteroides.jpg", credit: "NASA / Dawn" },
  halley: { file: "fotos/halley.jpg", credit: "NASA / ESA" },
  "eclipse-sol": { file: "fotos/eclipse-sol.jpg", credit: "NASA" },
  "eclipse-luna": { file: "fotos/eclipse-luna.jpg", credit: "NASA" },
  "luna-llena": { file: "fotos/luna.jpg", credit: "NASA / LRO" },
  perseidas: { file: "fotos/perseidas.jpg", credit: "NASA" },
  estaciones: { file: "fotos/tierra.jpg", credit: "NASA / Apollo 17" },
  auroras: { file: "fotos/auroras.jpg", credit: "NASA" },
  alineacion: { file: "fotos/alineacion.jpg", credit: "Tatters, CC BY-SA" },
  transito: { file: "fotos/transito.jpg", credit: "NASA / SDO" },
  agujero: { file: "fotos/agujero.jpg", credit: "Colaboración EHT", creditEn: "EHT Collaboration" },
  supernova: { file: "fotos/supernova.jpg", credit: "NASA / ESA / Hubble" },
  kilonova: { file: "fotos/kilonova.jpg", credit: "NASA / ESA / Hubble" },
  grb: { file: "fotos/grb.jpg", credit: "NASA / Swift" },
  cuasar: { file: "fotos/cuasar.jpg", credit: "NASA / ESA / Hubble" },
  galaxias: { file: "fotos/galaxias.jpg", credit: "NASA / ESA / Hubble" },
  tde: { file: "fotos/tde.jpg", credit: "NASA / ESA / Hubble" },
  magnetar: { file: "fotos/magnetar.jpg", credit: "NASA / Chandra" },
  frb: { file: "fotos/frb.jpg", credit: "NASA / ESA / Hubble" },
  tormenta: { file: "fotos/tormenta.jpg", credit: "NASA / SDO" },
  impacto: { file: "fotos/impacto.jpg", credit: "NASA / LRO" },
  orion: { file: "fotos/orion.jpg", credit: "NASA / ESA / Hubble" },
  osa: { file: "fotos/osa.jpg", credit: "NASA / ESA / Hubble" },
  cruz: { file: "fotos/cruz.jpg", credit: "NASA / ESA / Hubble" },
  escorpion: { file: "fotos/escorpion.jpg", credit: "NASA / ESA / Hubble" },
  leo: { file: "fotos/leo.jpg", credit: "NASA / ESA / Hubble" },
  canmayor: { file: "fotos/canmayor.jpg", credit: "NASA / ESA / Hubble" },
  casiopea: { file: "fotos/casiopea.jpg", credit: "NASA / Chandra" }
};

const MISSION = {
  es: {
    sol: "La sonda solar Parker se acercó muchísimo al Sol.",
    mercurio: "La sonda MESSENGER dio vueltas alrededor de Mercurio.",
    venus: "Las sondas Venera llegaron al suelo de Venus.",
    tierra: "La Estación Espacial Internacional da vueltas alrededor de la Tierra.",
    marte: "Curiosity y Perseverance exploran el suelo de Marte.",
    jupiter: "La sonda Juno da vueltas alrededor de Júpiter.",
    saturno: "La sonda Cassini dio vueltas alrededor de Saturno.",
    urano: "La Voyager 2 pasó cerca de Urano en 1986.",
    neptuno: "La Voyager 2 pasó cerca de Neptuno en 1989.",
    pluton: "New Horizons pasó cerca de Plutón en 2015.",
    luna: "Las misiones Apolo llevaron personas a la Luna.",
    io: "Las sondas Voyager y Galileo pasaron cerca de Ío.",
    europa: "Galileo pasó cerca. La sonda Europa Clipper va en camino.",
    titan: "La sonda Huygens aterrizó en Titán en 2005.",
    asteroides: "La sonda Dawn visitó Ceres, una roca grande del cinturón.",
    halley: "La sonda Giotto se acercó al cometa en 1986.",
    "eclipse-sol": "Aviones de la NASA fotografiaron el eclipse de 2017.",
    "eclipse-luna": "La NASA fotografía estos eclipses desde la Tierra.",
    "luna-llena": "La sonda LRO sigue sacando fotos de la Luna.",
    perseidas: "Se ven desde la Tierra. La NASA las fotografía en agosto.",
    estaciones: "Desde la Estación Espacial Internacional se ve la Tierra en cada estación.",
    auroras: "Los astronautas las fotografían desde la Estación Espacial Internacional.",
    alineacion: "No hace falta una nave: los planetas solo se ven en fila desde aquí.",
    transito: "El satélite SDO fotografió a Venus cruzando el Sol.",
    orion: "Busca las tres estrellas en fila. El cazador está alrededor.",
    osa: "Mira al norte. El cazo gira alrededor de la estrella Polar.",
    cruz: "Mira al sur, lejos de las luces de la ciudad.",
    escorpion: "Busca la estrella roja Antares y sigue el gancho.",
    leo: "En primavera, busca el signo de pregunta al revés.",
    canmayor: "Está junto a Orión. Sirio es el punto más brillante.",
    casiopea: "Busca una W en el norte, al otro lado de la Osa Mayor.",
    oumuamua: "Pasó en 2017. Ninguna nave pudo alcanzarlo y ya se fue.",
    borisov: "Pasó en 2019. Los telescopios vieron su cola y ya se fue.",
    atlas: "Lo vio el telescopio ATLAS, en Chile. Ahora se está alejando.",
    agujero: "En este juego los planetas se acercan y caen al centro.",
    supernova: "Nuestro Sol es demasiado pequeño para explotar así.",
    kilonova: "Pasa en otras estrellas, muy lejos de la Tierra.",
    grb: "No se ve a simple vista. Lo captan telescopios del espacio.",
    cuasar: "Es el centro brillante de una galaxia. Aquí no hay uno ahora.",
    galaxias: "La foto es de las galaxias de las Antenas. La nuestra tardará muchísimo.",
    tde: "Pasa muy lejos. Nuestro Sol no está cerca de uno así.",
    magnetar: "Ese temblor se llama terremoto de estrella. El centro brillante es el magnetar.",
    frb: "No se oye con los oídos. Lo captan radiotelescopios.",
    tormenta: "Esa nube se llama eyección de masa coronal.",
    impacto: "La foto es el cráter Copérnico, en la Luna. El polvo pequeño está en Eventos."
  },
  en: {
    sol: "The Parker Solar Probe flew very close to the Sun.",
    mercurio: "The MESSENGER spacecraft orbited Mercury.",
    venus: "The Venera probes reached the ground on Venus.",
    tierra: "The International Space Station circles Earth.",
    marte: "Curiosity and Perseverance explore the ground on Mars.",
    jupiter: "The Juno spacecraft orbits Jupiter.",
    saturno: "The Cassini spacecraft orbited Saturn.",
    urano: "Only Voyager 2 has flown past Uranus, in 1986.",
    neptuno: "Only Voyager 2 has flown past Neptune, in 1989.",
    pluton: "New Horizons flew past Pluto in 2015.",
    luna: "The Apollo missions carried people to the Moon.",
    io: "The Voyager and Galileo spacecraft flew close to Io.",
    europa: "Galileo flew close by. Europa Clipper is on the way.",
    titan: "The Huygens probe landed on Titan in 2005.",
    asteroides: "The Dawn spacecraft visited Ceres, a big rock in the belt.",
    halley: "The Giotto spacecraft flew close to the comet in 1986.",
    "eclipse-sol": "NASA airplanes photographed the 2017 eclipse.",
    "eclipse-luna": "NASA photographs these eclipses from Earth.",
    "luna-llena": "The LRO spacecraft is still taking pictures of the Moon.",
    perseidas: "You see them from Earth. NASA photographs them in August.",
    estaciones: "From the International Space Station you can see Earth in every season.",
    auroras: "Astronauts photograph them from the International Space Station.",
    alineacion: "No spacecraft goes there. The planets only look lined up from here.",
    transito: "The SDO satellite photographed Venus crossing the Sun.",
    orion: "Look for three stars in a row. The hunter is around them.",
    osa: "Look north. The ladle turns around the North Star.",
    cruz: "Look south, away from city lights.",
    escorpion: "Find the red star Antares and follow the hook.",
    leo: "In spring, look for the backwards question mark.",
    canmayor: "It is next to Orion. Sirius is the brightest dot.",
    casiopea: "Look for a W in the north, across from the Big Dipper.",
    oumuamua: "It passed in 2017. No spacecraft could catch it, and it is gone.",
    borisov: "It passed in 2019. Telescopes saw its tail, and it is gone.",
    atlas: "The ATLAS telescope in Chile spotted it. It is heading away now.",
    agujero: "In this game the planets fall toward the center.",
    supernova: "Our Sun is too small to explode this way.",
    kilonova: "It happens around other stars, very far from Earth.",
    grb: "You cannot see it by eye. Space telescopes catch it.",
    cuasar: "It is a galaxy's bright center. There is not one here right now.",
    galaxias: "The photo shows the Antennae galaxies. Ours will wait a very long time.",
    tde: "It happens very far away. Our Sun is not near one like that.",
    magnetar: "That quake is called a starquake. The bright center is the magnetar.",
    frb: "Ears cannot hear it. Radio telescopes catch it.",
    tormenta: "That cloud is called a coronal mass ejection.",
    impacto: "The photo is Copernicus crater, on the Moon. Tiny dust is under Events."
  }
};

const UI = {
  es: {
    pageTitle: "Sistema Solar",
    title: "Sistema Solar",
    subtitle: "Para niños de 5 a 10 años",
    pause: "Pausar",
    resume: "Reanudar",
    showPluto: "Ver Plutón",
    hidePluto: "Ocultar Plutón",
    planets: "Planetas",
    constellations: "Constelaciones",
    visitors: "Visitantes",
    cosmos: "Universo",
    backPlanets: "Ver planetas",
    events: "Eventos",
    far: "Muy lejos",
    hint: "Haz clic en el cielo o elige uno en el menú.",
    curiosity: "Curiosidad",
    mission: "Misión",
    where: "Dónde verla",
    visit: "Visita",
    photo: "Foto",
    drawing: "Dibujo",
    close: "Cerrar",
    zoom: "Ver la foto completa",
    zoomDraw: "Ver el dibujo completo",
    whatIf: "¿Y si...?",
    noscript: "Activa JavaScript para ver el Sistema Solar.",
    menuAria: "Planetas, constelaciones, visitantes, universo y eventos",
    otherLang: "English",
    langAria: "Cambiar el idioma a inglés"
  },
  en: {
    pageTitle: "Solar System",
    title: "Solar System",
    subtitle: "For kids ages 5 to 10",
    pause: "Pause",
    resume: "Resume",
    showPluto: "Show Pluto",
    hidePluto: "Hide Pluto",
    planets: "Planets",
    constellations: "Constellations",
    visitors: "Visitors",
    cosmos: "Universe",
    backPlanets: "See planets",
    events: "Events",
    far: "Far away",
    hint: "Click the sky or pick one in the menu.",
    curiosity: "Fun fact",
    mission: "Mission",
    where: "Where to look",
    visit: "Visit",
    photo: "Photo",
    drawing: "Drawing",
    close: "Close",
    zoom: "See the whole photo",
    zoomDraw: "See the whole drawing",
    whatIf: "What if...?",
    noscript: "Turn on JavaScript to see the Solar System.",
    menuAria: "Planets, constellations, visitors, universe, and events",
    otherLang: "Español",
    langAria: "Switch language to Spanish"
  }
};

function storedLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "es") return q;
  try {
    return localStorage.getItem("ss-lang") === "en" ? "en" : "es";
  } catch (err) {
    return "es";
  }
}

let lang = storedLang();

function t(key) {
  const pack = UI[lang] || UI.es;
  return pack[key];
}

const ROW_KIND = {
  orion: "where",
  osa: "where",
  cruz: "where",
  escorpion: "where",
  leo: "where",
  canmayor: "where",
  casiopea: "where",
  oumuamua: "visit",
  borisov: "visit",
  atlas: "visit",
  agujero: "whatIf",
  supernova: "far",
  kilonova: "far",
  grb: "far",
  cuasar: "far",
  galaxias: "far",
  tde: "far",
  magnetar: "far",
  frb: "far",
  tormenta: "far",
  impacto: "far"
};

const FIGURES = {
  oumuamua: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="fgOum" cx="35%" cy="35%" r="70%"><stop offset="0%" stop-color="#f3e6d3"/><stop offset="55%" stop-color="#b98a63"/><stop offset="100%" stop-color="#5d3d28"/></radialGradient></defs><rect width="320" height="180" fill="#071222"/><circle cx="42" cy="34" r="1.6" fill="#fff"/><circle cx="95" cy="146" r="1.2" fill="#9ecbff"/><circle cx="268" cy="40" r="1.8" fill="#ffd23a"/><circle cx="242" cy="138" r="1.4" fill="#fff"/><circle cx="152" cy="24" r="1.1" fill="#d7ecff"/><path d="M24 148 Q160 112 296 42" fill="none" stroke="#e7d7c4" stroke-width="2" stroke-dasharray="6 6" opacity="0.55"/><g transform="translate(164 90) rotate(-22)"><ellipse cx="0" cy="0" rx="68" ry="15" fill="url(#fgOum)" stroke="#eadccb" stroke-width="1.4"/><ellipse cx="-18" cy="-3" rx="14" ry="4" fill="#7a5337" opacity="0.45"/><ellipse cx="26" cy="4" rx="10" ry="3.2" fill="#7a5337" opacity="0.45"/></g></svg>`,
  borisov: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fgBorT" x1="0%" y1="50%" x2="100%" y2="50%"><stop offset="0%" stop-color="#9ecbff" stop-opacity="0"/><stop offset="72%" stop-color="#9ecbff" stop-opacity="0.55"/><stop offset="100%" stop-color="#ffffff" stop-opacity="0.95"/></linearGradient><radialGradient id="fgBorH" cx="40%" cy="40%" r="60%"><stop offset="0%" stop-color="#ffffff"/><stop offset="55%" stop-color="#bde0ff"/><stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="#071222"/><circle cx="58" cy="32" r="1.5" fill="#fff"/><circle cx="140" cy="150" r="1.2" fill="#fff"/><circle cx="272" cy="46" r="1.7" fill="#ffd23a"/><circle cx="288" cy="136" r="1.3" fill="#9ecbff"/><g transform="translate(198 86) rotate(-14)"><polygon points="-155,-20 0,-6 0,6 -155,20" fill="url(#fgBorT)"/><circle cx="0" cy="0" r="24" fill="url(#fgBorH)"/><circle cx="0" cy="0" r="7" fill="#ffffff"/></g></svg>`,
  atlas: `<svg viewBox="0 0 320 180" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="fgAtlT" x1="0%" y1="50%" x2="100%" y2="50%"><stop offset="0%" stop-color="#ffb703" stop-opacity="0"/><stop offset="70%" stop-color="#ffd23a" stop-opacity="0.55"/><stop offset="100%" stop-color="#fff8d6" stop-opacity="0.95"/></linearGradient><radialGradient id="fgAtlH" cx="40%" cy="40%" r="60%"><stop offset="0%" stop-color="#ffffff"/><stop offset="52%" stop-color="#ffe082"/><stop offset="100%" stop-color="#fb8500" stop-opacity="0"/></radialGradient></defs><rect width="320" height="180" fill="#071222"/><circle cx="48" cy="142" r="1.4" fill="#fff"/><circle cx="88" cy="36" r="1.3" fill="#9ecbff"/><circle cx="276" cy="132" r="1.6" fill="#fff"/><circle cx="250" cy="30" r="1.4" fill="#d7ecff"/><g transform="translate(204 92) rotate(12)"><polygon points="-160,-22 0,-7 0,7 -160,22" fill="url(#fgAtlT)"/><circle cx="0" cy="0" r="26" fill="url(#fgAtlH)"/><circle cx="0" cy="0" r="7.5" fill="#fffceb"/></g></svg>`
};

const CONSTELLATIONS = {
  orion: {
    stars: [
      { x: 35, y: 24, r: 2.8, c: "#ff8c52", es: "Betelgeuse", en: "Betelgeuse", lx: -2, ly: -5, anchor: "end" },
      { x: 64, y: 27, r: 2.0, c: "#bfe0ff", es: "Bellatrix", en: "Bellatrix", lx: 4, ly: -3 },
      { x: 44, y: 52, r: 2.0, c: "#e6f2ff" },
      { x: 50, y: 50, r: 2.1, c: "#ffffff", es: "Cinturón", en: "Belt", lx: 8, ly: 5 },
      { x: 56, y: 48, r: 2.0, c: "#e6f2ff" },
      { x: 38, y: 78, r: 1.9, c: "#d7ecff" },
      { x: 64, y: 76, r: 2.7, c: "#9ecbff", es: "Rigel", en: "Rigel", lx: 4, ly: 4 },
      { x: 50, y: 17, r: 1.4, c: "#fff6cf" }
    ],
    lines: [[7,0],[7,1],[0,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6],[5,6]]
  },
  osa: {
    stars: [
      { x: 16, y: 46, r: 1.9, c: "#e6f2ff" },
      { x: 30, y: 44, r: 2.0, c: "#e6f2ff" },
      { x: 42, y: 50, r: 1.9, c: "#e6f2ff" },
      { x: 54, y: 56, r: 1.8, c: "#d7ecff" },
      { x: 58, y: 72, r: 2.0, c: "#e6f2ff" },
      { x: 76, y: 70, r: 2.2, c: "#ffffff" },
      { x: 78, y: 53, r: 2.3, c: "#ffd23a" },
      { x: 82, y: 18, r: 2.6, c: "#ffe566", es: "Estrella Polar", en: "North Star", lx: -4, ly: -1, anchor: "end" }
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]],
    guides: [[5,6],[6,7]]
  },
  cruz: {
    stars: [
      { x: 50, y: 20, r: 2.4, c: "#ff9b6a", es: "Gacrux", en: "Gacrux", lx: 4, ly: -2 },
      { x: 50, y: 76, r: 2.8, c: "#9ecbff", es: "Acrux", en: "Acrux", lx: 4, ly: 3 },
      { x: 30, y: 44, r: 2.3, c: "#d7ecff" },
      { x: 70, y: 42, r: 2.5, c: "#bfe0ff", es: "Mimosa", en: "Mimosa", lx: 4, ly: -2 },
      { x: 59, y: 54, r: 1.3, c: "#fff6cf" }
    ],
    lines: [[0,1],[2,3]]
  },
  escorpion: {
    stars: [
      { x: 78, y: 22, r: 2.0, c: "#d7ecff" },
      { x: 82, y: 31, r: 2.1, c: "#e6f2ff" },
      { x: 77, y: 40, r: 1.9, c: "#d7ecff" },
      { x: 64, y: 35, r: 2.9, c: "#ff6b4a", es: "Antares", en: "Antares", lx: -4, ly: -4, anchor: "end" },
      { x: 55, y: 46, r: 1.8, c: "#ffd23a" },
      { x: 52, y: 60, r: 1.9, c: "#e6f2ff" },
      { x: 46, y: 74, r: 2.0, c: "#d7ecff" },
      { x: 34, y: 79, r: 2.1, c: "#e6f2ff" },
      { x: 24, y: 72, r: 2.0, c: "#d7ecff" },
      { x: 26, y: 61, r: 2.4, c: "#bfe0ff", es: "Shaula", en: "Shaula", lx: -3, ly: -4, anchor: "end" }
    ],
    lines: [[0,3],[1,3],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]
  },
  leo: {
    stars: [
      { x: 76, y: 30, r: 1.7, c: "#ffe566" },
      { x: 68, y: 24, r: 1.9, c: "#fff6cf" },
      { x: 60, y: 31, r: 2.0, c: "#ffe566" },
      { x: 63, y: 42, r: 2.2, c: "#ffd23a" },
      { x: 72, y: 49, r: 1.9, c: "#e6f2ff" },
      { x: 72, y: 66, r: 2.7, c: "#9ecbff", es: "Régulo", en: "Regulus", lx: 4, ly: 3 },
      { x: 40, y: 50, r: 2.0, c: "#e6f2ff" },
      { x: 43, y: 65, r: 1.9, c: "#d7ecff" },
      { x: 20, y: 60, r: 2.4, c: "#ffffff", es: "Denébola", en: "Denebola", lx: 0, ly: -5, anchor: "middle" }
    ],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[3,6],[6,8],[8,7],[7,5],[6,7]]
  },
  canmayor: {
    stars: [
      { x: 46, y: 26, r: 3.3, c: "#b8e2ff", es: "Sirio", en: "Sirius", lx: 5, ly: -2 },
      { x: 66, y: 36, r: 2.1, c: "#d7ecff" },
      { x: 32, y: 36, r: 1.8, c: "#e6f2ff" },
      { x: 44, y: 52, r: 2.2, c: "#ffe566" },
      { x: 56, y: 74, r: 2.4, c: "#9ecbff", es: "Adhara", en: "Adhara", lx: 4, ly: 3 },
      { x: 34, y: 78, r: 1.9, c: "#d7ecff" },
      { x: 22, y: 64, r: 2.0, c: "#e6f2ff" }
    ],
    lines: [[2,0],[0,1],[0,3],[3,4],[3,5],[3,6]]
  },
  casiopea: {
    stars: [
      { x: 16, y: 36, r: 2.2, c: "#ffd23a" },
      { x: 34, y: 64, r: 2.4, c: "#ffe566", es: "Schedar", en: "Schedar", lx: 0, ly: 6, anchor: "middle" },
      { x: 52, y: 46, r: 2.5, c: "#9ecbff" },
      { x: 68, y: 66, r: 2.2, c: "#d7ecff" },
      { x: 84, y: 34, r: 2.1, c: "#e6f2ff" }
    ],
    lines: [[0,1],[1,2],[2,3],[3,4]]
  }
};

function infoOf(id) {
  const base = CATALOG[id];
  if (!base) return null;
  const pack = lang === "en" && EN[id] ? EN[id] : null;
  const photo = PHOTOS[id] || { file: "", credit: "" };
  const missions = MISSION[lang] || MISSION.es;
  const kind = ROW_KIND[id] || "mission";
  return {
    emoji: base.emoji,
    tone: base.tone,
    name: pack ? pack.name : base.name,
    rows: pack ? pack.rows : base.rows,
    fun: pack ? pack.fun : base.fun,
    mission: missions[id] || "",
    missionLabel: t(kind),
    photo: photo.file,
    credit: (lang === "en" && photo.creditEn) ? photo.creditEn : photo.credit,
    figure: FIGURES[id] || ""
  };
}

const PLANETS = [
  { id: "mercurio", r: 9.2, size: 14, dur: 8, angle: 36 },
  { id: "venus", r: 13.6, size: 20, dur: 12, angle: 150 },
  { id: "tierra", r: 18.5, size: 22, dur: 17, angle: 245, moons: [
    { id: "luna", mr: 19, size: 10, dur: 4.5, angle: 50 }
  ] },
  { id: "marte", r: 23.4, size: 16, dur: 23, angle: 18 },
  { id: "jupiter", r: 32, size: 32, dur: 36, angle: 205, spot: true, moons: [
    { id: "io", mr: 23, size: 9, dur: 3.4, angle: 90 },
    { id: "europa", mr: 28, size: 8, dur: 6, angle: 210 }
  ] },
  { id: "saturno", r: 37.6, size: 26, dur: 46, angle: 78, ring: true, moons: [
    { id: "titan", mr: 24, size: 10, dur: 8, angle: 30 }
  ] },
  { id: "urano", r: 43, size: 22, dur: 58, angle: 300 },
  { id: "neptuno", r: 47.6, size: 20, dur: 72, angle: 165 },
  { id: "pluton", r: 53, size: 12, dur: 90, angle: 12, dwarf: true }
];

const BELT_R = 27.4;

function hitBorder(x, y, dx, dy) {
  const hits = [];
  if (Math.abs(dx) > 0.0001) {
    [0, 100].forEach((edge) => {
      const t = (edge - x) / dx;
      const yy = y + t * dy;
      if (t > 0.5 && yy >= -0.5 && yy <= 100.5) hits.push({ t: t, x: edge, y: yy });
    });
  }
  if (Math.abs(dy) > 0.0001) {
    [0, 100].forEach((edge) => {
      const t = (edge - y) / dy;
      const xx = x + t * dx;
      if (t > 0.5 && xx >= -0.5 && xx <= 100.5) hits.push({ t: t, x: xx, y: edge });
    });
  }
  hits.sort((a, b) => a.t - b.t);
  return hits[0];
}

function flyby(scale, r, a1, a2) {
  const rad = Math.PI / 180;
  const pt = (deg) => [50 + r * Math.cos(deg * rad), 50 + r * Math.sin(deg * rad)];
  const dir = (deg) => [-Math.sin(deg * rad), Math.cos(deg * rad)];
  const p1 = pt(a1);
  const p2 = pt(a2);
  const d1 = dir(a1);
  const d2 = dir(a2);
  const start = hitBorder(p1[0], p1[1], -d1[0], -d1[1]);
  const end = hitBorder(p2[0], p2[1], d2[0], d2[1]);
  const s = (n) => (n * scale).toFixed(1);
  return "M " + s(start.x) + " " + s(start.y) + " L " + s(p1[0]) + " " + s(p1[1]) + " A " + s(r) + " " + s(r) + " 0 0 1 " + s(p2[0]) + " " + s(p2[1]) + " L " + s(end.x) + " " + s(end.y);
}

const VISITOR_ROUTES = {
  oumuamua: { color: "#e7d7c4", dur: 17, delay: -8.5, tail: false, draw: (scale) => flyby(scale, 7, 200, 340) },
  borisov: { color: "#9ecbff", dur: 21, delay: -10.5, tail: true, draw: (scale) => flyby(scale, 26, 230, 310) },
  atlas: { color: "#ffd23a", dur: 18, delay: -9, tail: true, draw: (scale) => flyby(scale, 21, 60, 160) }
};

const stage = document.getElementById("stage");
const system = document.getElementById("system");
const constSvg = document.getElementById("constSvg");
const pauseBtn = document.getElementById("pauseBtn");
const plutoBtn = document.getElementById("plutoBtn");

const cardEmoji = document.getElementById("cardEmoji");
const cardName = document.getElementById("cardName");
const cardPhoto = document.getElementById("cardPhoto");
const photoBtn = document.getElementById("photoBtn");
const figureSlot = document.getElementById("figureSlot");
const cardCredit = document.getElementById("cardCredit");
const zoomDialog = document.getElementById("zoomDialog");
const zoomPhoto = document.getElementById("zoomPhoto");
const zoomFigure = document.getElementById("zoomFigure");
const zoomCredit = document.getElementById("zoomCredit");
const zoomTitle = document.getElementById("zoomTitle");
const zoomClose = document.getElementById("zoomClose");
const missionK = document.getElementById("missionK");
const missionV = document.getElementById("missionV");
const cardFun = document.getElementById("cardFun");
const card = document.getElementById("card");
const cardStatus = document.getElementById("cardStatus");
const keys = [0, 1, 2].map((i) => document.getElementById("k" + i));
const vals = [0, 1, 2].map((i) => document.getElementById("v" + i));

let pinned = "sol";
let hover = null;
let timer = 0;
let skyList = "planets";
const lastInList = { planets: "sol", constellations: "orion", visitors: "atlas", cosmos: "supernova" };

function el(tag, className) {
  const node = document.createElement(tag);
  node.className = className;
  return node;
}

function delayOf(seconds, angle) {
  return (-(seconds * angle) / 360).toFixed(2) + "s";
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function skyButton(id, className) {
  const info = infoOf(id);
  const btn = el("button", className + " sky-btn id-" + id);
  btn.type = "button";
  btn.dataset.id = id;
  btn.setAttribute("aria-label", info.name);
  return btn;
}

function addBody(parent, id, className, size) {
  const btn = skyButton(id, className);
  btn.style.setProperty("--size", size + "px");
  const ball = el("span", "ball");
  ball.setAttribute("aria-hidden", "true");
  btn.append(ball);
  const name = el("span", "name");
  name.textContent = infoOf(id).name;
  name.setAttribute("aria-hidden", "true");
  btn.append(name);
  parent.append(btn);
  return btn;
}

function addRing(r, extra) {
  const ring = el("div", "ring" + (extra ? " " + extra : ""));
  ring.style.setProperty("--r", r + "%");
  system.append(ring);
}

function addPlanet(planet) {
  const extra = planet.dwarf ? " only-pluto dwarf" : "";
  addRing(planet.r, extra.trim());
}

function addSpinner(planet) {
  const spin = el("div", "spin mover" + (planet.dwarf ? " only-pluto" : ""));
  spin.style.setProperty("--r", planet.r + "%");
  spin.style.setProperty("--dur", planet.dur + "s");
  spin.style.setProperty("--delay", delayOf(planet.dur, planet.angle));

  const anchor = el("div", "anchor mover");
  const btn = addBody(anchor, planet.id, "body", planet.size);
  if (planet.ring) btn.insertBefore(el("span", "rings"), btn.firstChild);
  if (planet.spot) {
    const spot = el("span", "spot");
    spot.setAttribute("aria-hidden", "true");
    btn.append(spot);
  }
  (planet.moons || []).forEach(addMoon.bind(null, anchor));
  spin.append(anchor);
  system.append(spin);
}

function addMoon(anchor, moon) {
  const orbit = el("div", "moon-orbit mover");
  orbit.style.setProperty("--mr", moon.mr + "px");
  orbit.style.setProperty("--mdur", moon.dur + "s");
  orbit.style.setProperty("--mdelay", delayOf(moon.dur, moon.angle));
  addBody(orbit, moon.id, "moon", moon.size);
  anchor.append(orbit);
}

function addBelt() {
  const rand = mulberry32(7);
  const belt = el("div", "rocks mover");
  for (let i = 0; i < 48; i++) {
    const angle = (i / 48) * 360 + rand() * 6;
    const radius = BELT_R + (rand() - 0.5) * 1.6;
    const rad = angle * Math.PI / 180;
    const rock = el("span", "rock");
    rock.style.left = (50 + Math.cos(rad) * radius).toFixed(2) + "%";
    rock.style.top = (50 + Math.sin(rad) * radius).toFixed(2) + "%";
    rock.style.background = rand() > 0.5 ? "#d9c7a6" : "#a89478";
    if (rand() > 0.85) rock.style.width = rock.style.height = "4px";
    belt.append(rock);
  }
  [25, 115, 205, 300].forEach((angle, index) => {
    const rad = angle * Math.PI / 180;
    const btn = skyButton("asteroides", "rock hot");
    btn.style.left = (50 + Math.cos(rad) * BELT_R).toFixed(2) + "%";
    btn.style.top = (50 + Math.sin(rad) * BELT_R).toFixed(2) + "%";
    if (index > 0) {
      btn.tabIndex = -1;
      btn.setAttribute("aria-hidden", "true");
    }
    belt.append(btn);
  });
  system.append(belt);
}

function addSun() {
  const halo = el("div", "halo");
  const sun = skyButton("sol", "sun");
  ["l", "r"].forEach((side) => {
    const eye = el("span", "eye " + side);
    eye.setAttribute("aria-hidden", "true");
    sun.append(eye);
  });
  const smile = el("span", "smile");
  smile.setAttribute("aria-hidden", "true");
  sun.append(smile);
  const name = el("span", "name");
  name.textContent = infoOf("sol").name;
  name.setAttribute("aria-hidden", "true");
  sun.append(name);
  system.append(halo, sun);
}

let routeSvg = null;
let routeLine = null;
let visitor = null;

function makeVisitor() {
  routeSvg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  routeSvg.setAttribute("class", "visit-route");
  routeSvg.setAttribute("viewBox", "0 0 100 100");
  routeSvg.setAttribute("aria-hidden", "true");
  routeLine = document.createElementNS("http://www.w3.org/2000/svg", "path");
  routeSvg.appendChild(routeLine);
  visitor = el("button", "visitor sky-btn mover id-atlas");
  visitor.type = "button";
  visitor.dataset.id = "atlas";
  visitor.setAttribute("aria-label", infoOf("atlas").name);
  const head = el("span", "head");
  const tail = el("span", "tail");
  head.setAttribute("aria-hidden", "true");
  tail.setAttribute("aria-hidden", "true");
  visitor.append(head, tail);
  system.append(routeSvg, visitor);
}

function makeComet() {
  const comet = skyButton("halley", "comet mover");
  const head = el("span", "head");
  const tail = el("span", "tail");
  head.setAttribute("aria-hidden", "true");
  tail.setAttribute("aria-hidden", "true");
  comet.append(head, tail);
  return comet;
}

function paintStars() {
  const rand = mulberry32(20261021);
  const bits = [];
  for (let i = 0; i < 56; i++) {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 100).toFixed(2);
    const spread = rand() > 0.88 ? "1.6px" : "0.7px";
    const color = rand() > 0.84 ? "rgba(190,220,255,.95)" : "rgba(255,255,255,.92)";
    bits.push(x + "vw " + y + "vh 0 " + spread + " " + color);
  }
  document.getElementById("stars").style.boxShadow = bits.join(",");
}

function fillZoom(info) {
  zoomTitle.textContent = info.name;
  zoomClose.textContent = t("close");
  if (info.photo) {
    if (zoomPhoto.getAttribute("src") !== info.photo) zoomPhoto.src = info.photo;
    zoomPhoto.alt = t("photo") + " " + info.name + ". " + info.credit;
    zoomPhoto.hidden = false;
    zoomFigure.hidden = true;
    zoomFigure.replaceChildren();
    zoomCredit.textContent = t("photo") + ": " + info.credit;
    return;
  }
  zoomPhoto.hidden = true;
  zoomPhoto.removeAttribute("src");
  zoomFigure.hidden = false;
  zoomFigure.innerHTML = info.figure;
  zoomCredit.textContent = t("drawing");
}

function fitVisitorPath() {
  if (!visitor || !stage.classList.contains("show-visitor")) return;
  const route = VISITOR_ROUTES[visitor.dataset.id];
  if (!route) return;
  const size = system.offsetWidth;
  if (size < 40) return;
  visitor.style.offsetPath = 'path("' + route.draw(size / 100) + '")';
}

function showVisitor(id) {
  const activeId = (hover && VISITOR_ROUTES[pinned]) ? pinned : id;
  const route = VISITOR_ROUTES[activeId];
  stage.classList.toggle("show-visitor", !!route);
  if (!route || !visitor) return;
  if (stage.dataset.route === activeId && visitor.dataset.id === activeId) {
    fitVisitorPath();
    return;
  }
  stage.dataset.route = activeId;
  visitor.dataset.id = activeId;
  visitor.classList.remove("id-oumuamua", "id-borisov", "id-atlas");
  visitor.classList.add("id-" + activeId);
  visitor.setAttribute("aria-label", infoOf(activeId).name);
  visitor.querySelector(".tail").hidden = !route.tail;
  routeLine.setAttribute("d", route.draw(1));
  routeSvg.style.setProperty("--route", route.color);
  visitor.style.setProperty("--vdur", route.dur + "s");
  visitor.style.setProperty("--vdelay", route.delay + "s");
  fitVisitorPath();
}

function showConstellation(id) {
  const data = CONSTELLATIONS[id];
  const on = !!data;
  stage.classList.toggle("show-const", on);
  if (!on || !constSvg) return;
  const parts = [];
  const rand = mulberry32(id.length * 997 + id.charCodeAt(0) * 31);
  for (let i = 0; i < 28; i++) {
    const bx = (8 + rand() * 84).toFixed(1);
    const by = (8 + rand() * 84).toFixed(1);
    const br = (0.35 + rand() * 0.45).toFixed(2);
    parts.push(`<circle cx="${bx}" cy="${by}" r="${br}" fill="#cfe2ff" opacity="0.45"/>`);
  }
  (data.guides || []).forEach(([a, b]) => {
    const s1 = data.stars[a];
    const s2 = data.stars[b];
    parts.push(`<line class="const-guide" x1="${s1.x}" y1="${s1.y}" x2="${s2.x}" y2="${s2.y}"/>`);
  });
  data.lines.forEach(([a, b]) => {
    const s1 = data.stars[a];
    const s2 = data.stars[b];
    parts.push(`<line class="const-line" x1="${s1.x}" y1="${s1.y}" x2="${s2.x}" y2="${s2.y}"/>`);
  });
  data.stars.forEach((s, i) => {
    const delay = (-i * 0.45).toFixed(2);
    parts.push(`<circle cx="${s.x}" cy="${s.y}" r="${(s.r * 2.1).toFixed(1)}" fill="${s.c}" opacity="0.22"/>`);
    parts.push(`<circle class="const-star mover" style="--tdelay:${delay}s" cx="${s.x}" cy="${s.y}" r="${s.r}" fill="${s.c}" stroke="#ffffff" stroke-width="0.35"/>`);
    const label = lang === "en" ? s.en : s.es;
    if (label) {
      const tx = s.x + (s.lx || 0);
      const ty = s.y + (s.ly || 0);
      parts.push(`<text class="const-label" x="${tx}" y="${ty}" text-anchor="${s.anchor || "start"}">${label}</text>`);
    }
  });
  constSvg.setAttribute("aria-label", infoOf(id).name);
  constSvg.innerHTML = parts.join("");
}

function showCosmos(id) {
  const on = listOf(id) === "cosmos";
  const hole = id === "agujero";
  const isConst = !!CONSTELLATIONS[id];
  stage.classList.toggle("show-hole", hole);
  stage.classList.toggle("show-cosmos", on && !hole);
  if (on) stage.dataset.cosmos = id;
  system.inert = on || isConst;
  system.setAttribute("aria-hidden", (on || isConst) ? "true" : "false");
}

function show(id) {
  const info = infoOf(id);
  if (!info) return;
  showVisitor(id);
  showConstellation(id);
  showCosmos(id);
  const usePhoto = !!info.photo;
  const useFigure = !usePhoto && !!info.figure;
  cardPhoto.hidden = !usePhoto;
  if (usePhoto) {
    if (cardPhoto.getAttribute("src") !== info.photo) cardPhoto.src = info.photo;
    cardPhoto.alt = t("photo") + " " + info.name + ". " + info.credit;
  } else {
    cardPhoto.removeAttribute("src");
    cardPhoto.alt = "";
  }
  figureSlot.hidden = !useFigure;
  if (useFigure) figureSlot.innerHTML = info.figure;
  else figureSlot.replaceChildren();
  photoBtn.hidden = !(usePhoto || useFigure);
  photoBtn.setAttribute("aria-label", (useFigure ? t("zoomDraw") : t("zoom")) + " " + info.name);
  cardCredit.hidden = !(usePhoto || useFigure);
  cardCredit.textContent = useFigure ? t("drawing") : (usePhoto ? (t("photo") + ": " + info.credit) : "");
  cardEmoji.textContent = info.emoji;
  cardName.textContent = info.name;
  info.rows.forEach((row, i) => {
    keys[i].textContent = row[0];
    vals[i].textContent = row[1];
  });
  missionK.textContent = info.missionLabel;
  missionV.textContent = info.mission;
  const label = document.createElement("span");
  label.textContent = t("curiosity");
  cardFun.replaceChildren(label, document.createTextNode(info.fun));
  card.style.setProperty("--tone", info.tone);
  if (card.dataset.shown !== id) {
    card.scrollTop = 0;
    card.dataset.shown = id;
  }
  document.querySelectorAll("[data-id]").forEach((node) => {
    const on = node.dataset.id === id;
    node.classList.toggle("is-on", on);
    if (node.classList.contains("sky-btn") || node.classList.contains("menu-btn")) {
      node.setAttribute("aria-pressed", on ? "true" : "false");
    }
  });
}

function pickBody(x, y) {
  let best = null;
  let bestDist = Infinity;
  system.querySelectorAll("[data-id]").forEach((node) => {
    const rect = node.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    const dist = Math.hypot(x - (rect.left + rect.width / 2), y - (rect.top + rect.height / 2));
    const reach = Math.max(rect.width, rect.height) / 2 + 18;
    if (dist <= reach && dist < bestDist) {
      best = node;
      bestDist = dist;
    }
  });
  return best;
}

function buildMenu() {
  const menu = document.getElementById("menu");
  MENU.forEach((group) => {
    const col = el("section", "menu-col");
    col.dataset.group = group.titleKey;
    const title = el("h2", "menu-title");
    title.dataset.titleKey = group.titleKey;
    title.textContent = t(group.titleKey);
    const grid = el("div", "menu-grid");
    group.ids.forEach((id) => {
      const info = infoOf(id);
      const btn = el("button", "menu-btn");
      btn.type = "button";
      btn.dataset.id = id;
      btn.textContent = info.emoji + " " + info.name;
      grid.append(btn);
    });
    col.append(title, grid);
    menu.append(col);
  });
}

function listOf(id) {
  for (let i = 0; i < MENU.length; i++) {
    if (MENU[i].ids.indexOf(id) !== -1) return MENU[i].titleKey;
  }
  return "";
}

function menuButton(id) {
  const buttons = document.querySelectorAll(".menu-btn");
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].dataset.id === id) return buttons[i];
  }
  return null;
}

function revealMenu(id) {
  const btn = menuButton(id);
  if (!btn) return;
  const scroller = btn.closest(".menu-col");
  if (!scroller || getComputedStyle(scroller).display === "none") return;
  const btnRect = btn.getBoundingClientRect();
  const box = scroller.getBoundingClientRect();
  if (btnRect.top < box.top) scroller.scrollTop -= box.top - btnRect.top + 4;
  else if (btnRect.bottom > box.bottom) scroller.scrollTop += btnRect.bottom - box.bottom + 4;
}

function announce(id) {
  const info = infoOf(id);
  if (!info) return;
  cardStatus.textContent = info.name + ". " + info.rows.map((row) => row[0] + ": " + row[1]).join(". ") + ". " + info.missionLabel + ": " + info.mission + ". " + info.fun;
}

function pin(id) {
  if (!CATALOG[id]) return;
  const list = listOf(id);
  if (list && list !== "events" && list !== skyList) {
    skyList = list;
    paintSkyList();
  } else if (list === "events" && (skyList === "cosmos" || skyList === "constellations")) {
    skyList = "planets";
    paintSkyList();
  }
  if (list && lastInList[list] !== undefined) lastInList[list] = id;
  pinned = id;
  hover = null;
  clearTimeout(timer);
  show(id);
  announce(id);
  revealMenu(id);
}

function preview(id) {
  if (!CATALOG[id]) return;
  clearTimeout(timer);
  hover = id;
  show(id);
}

function scheduleClear(id) {
  clearTimeout(timer);
  timer = setTimeout(() => {
    if (hover === id) {
      hover = null;
      show(pinned);
    }
  }, 90);
}

function setPaused(on) {
  stage.classList.toggle("is-paused", on);
  pauseBtn.setAttribute("aria-pressed", on ? "true" : "false");
  pauseBtn.textContent = on ? t("resume") : t("pause");
}

function setPluto(on) {
  stage.classList.toggle("show-pluto", on);
  plutoBtn.setAttribute("aria-pressed", on ? "true" : "false");
  plutoBtn.textContent = on ? t("hidePluto") : t("showPluto");
  if (!on && (pinned === "pluton" || hover === "pluton")) pin("sol");
}

function paintSkyList() {
  document.body.classList.toggle("show-constellations", skyList === "constellations");
  document.body.classList.toggle("show-visitors", skyList === "visitors");
  document.body.classList.toggle("show-cosmos", skyList === "cosmos");
  const constBtn = document.getElementById("constBtn");
  const visitBtn = document.getElementById("visitBtn");
  const cosmosBtn = document.getElementById("cosmosBtn");
  const onConst = skyList === "constellations";
  const onVisit = skyList === "visitors";
  const onCosmos = skyList === "cosmos";
  constBtn.setAttribute("aria-pressed", onConst ? "true" : "false");
  visitBtn.setAttribute("aria-pressed", onVisit ? "true" : "false");
  cosmosBtn.setAttribute("aria-pressed", onCosmos ? "true" : "false");
  constBtn.textContent = onConst ? t("backPlanets") : t("constellations");
  visitBtn.textContent = onVisit ? t("backPlanets") : t("visitors");
  cosmosBtn.textContent = onCosmos ? t("backPlanets") : t("cosmos");
}

function setSkyList(next) {
  const current = hover || pinned;
  const from = listOf(current);
  if (from && lastInList[from] !== undefined) lastInList[from] = current;
  const target = next === "constellations" || next === "visitors" || next === "cosmos" ? next : "planets";
  if (target === skyList) {
    paintSkyList();
    return;
  }
  skyList = target;
  paintSkyList();
  pin(lastInList[target]);
}

function applyLang() {
  document.documentElement.lang = lang;
  document.title = t("pageTitle");
  document.querySelector(".brand h1").textContent = t("title");
  document.querySelector(".brand p").textContent = t("subtitle");
  document.getElementById("menu").setAttribute("aria-label", t("menuAria"));
  document.querySelector(".hint").textContent = t("hint");
  const noscript = document.querySelector(".noscript");
  if (noscript) noscript.textContent = t("noscript");
  const langBtn = document.getElementById("langBtn");
  langBtn.textContent = t("otherLang");
  langBtn.setAttribute("aria-label", t("langAria"));
  document.querySelectorAll(".menu-title").forEach((node) => {
    node.textContent = t(node.dataset.titleKey);
  });
  document.querySelectorAll(".menu-btn").forEach((btn) => {
    const info = infoOf(btn.dataset.id);
    btn.textContent = info.emoji + " " + info.name;
  });
  document.querySelectorAll(".sky-btn").forEach((btn) => {
    const info = infoOf(btn.dataset.id);
    btn.setAttribute("aria-label", info.name);
    const name = btn.querySelector(".name");
    if (name) name.textContent = info.name;
  });
  hover = null;
  clearTimeout(timer);
  setPaused(stage.classList.contains("is-paused"));
  setPluto(stage.classList.contains("show-pluto"));
  paintSkyList();
  show(pinned);
  announce(pinned);
  if (zoomDialog.open) fillZoom(infoOf(pinned));
}

function setLang(next) {
  lang = next === "en" ? "en" : "es";
  try { localStorage.setItem("ss-lang", lang); } catch (err) { /* keep this visit */ }
  applyLang();
}

function bodyFrom(event) {
  const target = event.target;
  if (!target || !target.closest) return null;
  return target.closest("[data-id]");
}

function bind() {
  let moveFrame = 0;
  let moveX = 0;
  let moveY = 0;
  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    if (stage.classList.contains("show-hole") || stage.classList.contains("show-cosmos") || stage.classList.contains("show-const")) return;
    moveX = event.clientX;
    moveY = event.clientY;
    if (moveFrame) return;
    moveFrame = requestAnimationFrame(() => {
      moveFrame = 0;
      const btn = pickBody(moveX, moveY);
      if (!btn) {
        if (hover) scheduleClear(hover);
        return;
      }
      if (hover !== btn.dataset.id) preview(btn.dataset.id);
    });
  });
  stage.addEventListener("pointerleave", (event) => {
    if (event.pointerType && event.pointerType !== "mouse") return;
    const next = event.relatedTarget;
    if (hover && next && card.contains(next)) return;
    if (hover) scheduleClear(hover);
  });
  card.addEventListener("pointerleave", (event) => {
    if (!hover) return;
    const next = event.relatedTarget;
    if (next && (stage.contains(next) || card.contains(next))) return;
    scheduleClear(hover);
  });
  stage.addEventListener("click", (event) => {
    if (stage.classList.contains("show-hole") || stage.classList.contains("show-cosmos") || stage.classList.contains("show-const")) return;
    const direct = event.target && event.target.closest && event.target.closest("[data-id]");
    if (direct && system.contains(direct)) {
      pin(direct.dataset.id);
      return;
    }
    const btn = pickBody(event.clientX, event.clientY);
    if (btn) pin(btn.dataset.id);
  });
  document.getElementById("menu").addEventListener("click", (event) => {
    const btn = event.target.closest("[data-id]");
    if (!btn) return;
    if (btn.dataset.id === "pluton") setPluto(true);
    pin(btn.dataset.id);
  });
  system.addEventListener("focusin", (event) => {
    const btn = bodyFrom(event);
    if (btn) preview(btn.dataset.id);
  });
  system.addEventListener("focusout", (event) => {
    const btn = bodyFrom(event);
    if (!btn) return;
    const next = event.relatedTarget;
    if (next && photoBtn.contains(next)) return;
    scheduleClear(btn.dataset.id);
  });
  pauseBtn.addEventListener("click", () => {
    setPaused(!stage.classList.contains("is-paused"));
  });
  plutoBtn.addEventListener("click", () => {
    setPluto(!stage.classList.contains("show-pluto"));
  });
  document.getElementById("langBtn").addEventListener("click", () => {
    setLang(lang === "en" ? "es" : "en");
  });
  document.getElementById("constBtn").addEventListener("click", () => {
    setSkyList(skyList === "constellations" ? "planets" : "constellations");
  });
  document.getElementById("visitBtn").addEventListener("click", () => {
    setSkyList(skyList === "visitors" ? "planets" : "visitors");
  });
  document.getElementById("cosmosBtn").addEventListener("click", () => {
    setSkyList(skyList === "cosmos" ? "planets" : "cosmos");
  });
  photoBtn.addEventListener("click", () => {
    const id = hover || pinned;
    if (id !== pinned) pin(id);
    const info = infoOf(pinned);
    if (!info || (!info.photo && !info.figure)) return;
    fillZoom(info);
    if (!zoomDialog.open) zoomDialog.showModal();
  });
  zoomClose.addEventListener("click", () => zoomDialog.close());
  zoomDialog.addEventListener("click", (event) => {
    if (event.target === zoomDialog) zoomDialog.close();
  });
}

function build() {
  PLANETS.forEach(addPlanet);
  addRing(BELT_R, "belt");
  system.append(el("div", "comet-path"));
  addBelt();
  PLANETS.forEach(addSpinner);
  addSun();
  system.append(makeComet());
  makeVisitor();
  paintStars();
  if (window.ResizeObserver) new ResizeObserver(fitVisitorPath).observe(stage);
}

build();
buildMenu();
bind();
show("sol");

const params = new URLSearchParams(location.search);
const cuerpo = params.get("cuerpo");
if (params.get("pluton") === "1" || cuerpo === "pluton") setPluto(true);
if (params.get("pausa") === "1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
if (cuerpo) pin(cuerpo);
if (cuerpo && ROW_KIND[cuerpo] === "where") skyList = "constellations";
if (cuerpo && ROW_KIND[cuerpo] === "visit") skyList = "visitors";
if (cuerpo && (ROW_KIND[cuerpo] === "far" || ROW_KIND[cuerpo] === "whatIf")) skyList = "cosmos";
applyLang();
