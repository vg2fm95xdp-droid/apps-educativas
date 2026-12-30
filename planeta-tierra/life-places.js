/* Oceans, biomes, countries, and cities. Loaded after life.js. */
LIFE.waters.PAC = pack("ocean", true,
  "The Pacific is the largest ocean. Warm parts have coral reefs. Cooler coasts have kelp forests.",
  "El Pacífico es el océano más grande. En las zonas cálidas hay arrecifes de coral. En las costas frescas hay bosques de kelp.",
  [
    S("🐋", "Blue whale", "Ballena azul", "Blue whales travel the Pacific. A blue whale is the largest animal ever known.", "Las ballenas azules recorren el Pacífico. La ballena azul es el animal más grande que se conoce."),
    S("🐢", "Sea turtle", "Tortuga marina", "Females return to the beach where they hatched to lay their eggs.", "Las hembras vuelven a la playa donde nacieron para poner los huevos."),
    S("🐠", "Clownfish", "Pez payaso", "It lives among the tentacles of a sea anemone, which is another animal.", "Vive entre los tentáculos de una anémona, que es otro animal."),
    S("🦈", "Whale shark", "Tiburón ballena", "It is the largest fish. It eats plankton and tiny animals, not people.", "Es el pez más grande. Come plancton y animalitos, no personas.")
  ],
  [
    S("🪸", "Kelp", "Kelp", "Kelp is a giant alga, not a tree. It forms underwater forests.", "El kelp es un alga gigante, no un árbol. Forma bosques bajo el agua."),
    S("🪸", "Coral", "Coral", "Coral looks like a plant or a rock, but each coral is a tiny animal. Together they build reefs.", "El coral parece una planta o una roca, pero cada coral es un animal diminuto. Juntos arman arrecifes."),
    S("🌿", "Seagrass", "Pasto marino", "Seagrass is a real plant with roots, growing on the sandy seafloor.", "El pasto marino es una planta de verdad, con raíces, en el fondo arenoso.")
  ]);

LIFE.waters.ATL = pack("ocean", true,
  "The Atlantic Ocean lies between the Americas, Europe, and Africa. Life changes from icy north to warm tropics.",
  "El océano Atlántico está entre América, Europa y África. La vida cambia del norte helado a los trópicos cálidos.",
  [
    S("🐋", "Humpback whale", "Ballena jorobada", "Humpbacks sing long songs and leap out of the water.", "Las jorobadas cantan canciones largas y saltan fuera del agua."),
    S("🐬", "Bottlenose dolphin", "Delfín mular", "Dolphins live in groups, hunt fish, and talk with clicks and whistles.", "Los delfines viven en grupos, cazan peces y se comunican con chasquidos y silbidos."),
    S("🐧", "Atlantic puffin", "Frailecillo atlántico", "Puffins nest on northern cliffs. They do not live in Antarctica.", "Los frailecillos anidan en acantilados del norte. No viven en la Antártida."),
    S("🐢", "Manatee", "Manatí", "Manatees live in warm Atlantic and Caribbean waters and eat seagrass.", "Los manatíes viven en aguas cálidas del Atlántico y del Caribe, y comen pasto marino.")
  ],
  [
    S("🌿", "Sargassum", "Sargazo", "Sargassum is an alga that floats and forms living islands in the open sea.", "El sargazo es un alga que flota y forma islas vivas en mar abierto."),
    S("🪸", "Kelp", "Kelp", "Kelp forests grow on cooler Atlantic coasts, such as parts of North America and Europe.", "Los bosques de kelp crecen en costas atlánticas más frescas, como partes de América del Norte y Europa."),
    S("🟢", "Phytoplankton", "Fitoplancton", "These tiny living things float in the sea and make a large share of Earth's oxygen.", "Estos seres diminutos flotan en el mar y producen una gran parte del oxígeno de la Tierra.")
  ]);

LIFE.waters.IND = pack("ocean", true,
  "The Indian Ocean is warm. Coral reefs, mangroves, and seagrass meadows line many of its coasts.",
  "El océano Índico es cálido. Arrecifes de coral, manglares y praderas de pasto marino bordean muchas de sus costas.",
  [
    S("🦈", "Whale shark", "Tiburón ballena", "Whale sharks visit warm Indian Ocean coasts to feed on plankton.", "Los tiburones ballena visitan costas cálidas del Índico para comer plancton."),
    S("🐢", "Sea turtle", "Tortuga marina", "Several kinds of sea turtle nest on Indian Ocean beaches.", "Varias especies de tortuga marina anidan en playas del Índico."),
    S("🐬", "Dugong", "Dugongo", "The dugong eats seagrass. It is a mammal, related to the manatee, and it is rare.", "El dugongo come pasto marino. Es un mamífero, pariente del manatí, y es escaso."),
    S("🐠", "Clownfish", "Pez payaso", "Clownfish hide in anemones on Indian Ocean reefs.", "El pez payaso se esconde en anémonas de los arrecifes del Índico.")
  ],
  [
    S("🪸", "Coral", "Coral", "Coral is an animal. Reefs it builds protect coasts and shelter fish.", "El coral es un animal. Los arrecifes que construye protegen costas y dan refugio a los peces."),
    S("🌳", "Mangrove", "Mangle", "Mangroves stand in salty water. Their roots are a nursery for young fish.", "El mangle vive en agua salada. Sus raíces son una guardería de peces pequeños."),
    S("🌿", "Seagrass", "Pasto marino", "Dugongs and sea turtles graze seagrass like cows in an underwater meadow.", "Los dugongos y las tortugas pastan el pasto marino como vacas en un prado bajo el agua.")
  ]);

LIFE.waters.ARC = pack("ice", true,
  "The Arctic Ocean is the cold ocean at the top of the world. Polar bears live here. Penguins do not.",
  "El océano Ártico es el mar frío de la parte de arriba del mundo. Aquí viven osos polares. Los pingüinos no.",
  [
    S("🐻", "Polar bear", "Oso polar", "Polar bears hunt seals on sea ice. They live in the north, not in Antarctica.", "El oso polar caza focas en el hielo marino. Vive en el norte, no en la Antártida."),
    S("🐋", "Narwhal", "Narval", "The long tusk is actually a tooth. Narwhals live in Arctic waters.", "El cuerno largo es en realidad un diente. Los narvales viven en aguas árticas."),
    S("🦭", "Walrus", "Morsa", "Walruses use their tusks to haul themselves onto ice. They eat clams from the seafloor.", "Las morsas usan los colmillos para subir al hielo. Comen almejas del fondo."),
    S("🐋", "Beluga", "Beluga", "Belugas are white whales. They can turn their heads more than most whales.", "Las belugas son ballenas blancas. Pueden girar la cabeza más que la mayoría de las ballenas.")
  ],
  [
    S("🟢", "Ice algae", "Algas del hielo", "Tiny algae grow inside and under the sea ice and feed the Arctic food web.", "Algas diminutas crecen dentro y debajo del hielo, y alimentan la cadena de vida del Ártico."),
    S("🟢", "Phytoplankton", "Fitoplancton", "When summer light returns, phytoplankton blooms in the open water.", "Cuando vuelve la luz del verano, el fitoplancton florece en el agua abierta."),
    S("🪸", "Kelp", "Kelp", "Some Arctic coasts still have kelp, a large alga, in rocky shallows.", "Algunas costas árticas también tienen kelp, un alga grande, en fondos rocosos poco profundos.")
  ]);

LIFE.waters.SOU = pack("ice", true,
  "The Southern Ocean rings Antarctica. Penguins, seals, and krill live here. Polar bears do not.",
  "El océano Austral rodea la Antártida. Aquí viven pingüinos, focas y kril. Los osos polares no.",
  [
    S("🐧", "Emperor penguin", "Pingüino emperador", "Emperor penguins raise their chicks on the Antarctic ice.", "Los pingüinos emperador crían a sus polluelos sobre el hielo antártico."),
    S("🦐", "Krill", "Kril", "Krill are small shrimp-like animals. Whales, seals, and penguins eat them.", "El kril es un animal pequeño parecido a un camarón. Lo comen ballenas, focas y pingüinos."),
    S("🦭", "Leopard seal", "Foca leopardo", "The leopard seal is a hunter of the Southern Ocean.", "La foca leopardo es una cazadora del océano Austral."),
    S("🦅", "Wandering albatross", "Albatros viajero", "It has the longest wings of any bird and glides for days over the waves.", "Tiene las alas más largas de todas las aves y planea durante días sobre las olas.")
  ],
  [
    S("🟢", "Phytoplankton", "Fitoplancton", "Summer light grows huge blooms of phytoplankton, the food that krill eat.", "La luz del verano hace crecer enormes manchas de fitoplancton, el alimento del kril."),
    S("🪨", "Algae", "Algas", "Algae grow on the underside of sea ice and on rocky shores of nearby islands.", "Las algas crecen bajo el hielo marino y en las costas rocosas de islas cercanas."),
    S("🪸", "Kelp", "Kelp", "Kelp grows in the water around some subantarctic islands, not at the South Pole.", "El kelp crece en el agua de algunas islas subantárticas, no en el Polo Sur.")
  ]);

LIFE.waters.MED = pack("reef", true,
  "The Mediterranean Sea is almost closed by land. It has seagrass meadows, turtles, and dolphins.",
  "El mar Mediterráneo está casi cerrado por tierra. Tiene praderas de pasto marino, tortugas y delfines.",
  [
    S("🐢", "Loggerhead turtle", "Tortuga boba", "Loggerheads swim the Mediterranean and nest on sandy beaches.", "La tortuga boba nada por el Mediterráneo y anida en playas de arena."),
    S("🐬", "Bottlenose dolphin", "Delfín mular", "Groups of dolphins still hunt in the Mediterranean.", "Todavía hay grupos de delfines cazando en el Mediterráneo."),
    S("🐙", "Octopus", "Pulpo", "An octopus has eight arms and can squeeze through small holes.", "El pulpo tiene ocho brazos y puede colarse por agujeros pequeños."),
    S("🦭", "Mediterranean monk seal", "Foca monje del Mediterráneo", "Very few remain. They rest in sea caves.", "Quedan muy pocas. Descansan en cuevas marinas.")
  ],
  [
    S("🌿", "Posidonia", "Posidonia", "Posidonia is a seagrass, a true plant. Its meadows shelter fish and keep the water clear.", "La posidonia es un pasto marino, una planta de verdad. Sus praderas protegen peces y mantienen el agua clara."),
    S("🪸", "Seaweed", "Algas", "Many algae grow on Mediterranean rocks and are food for sea urchins and fish.", "Muchas algas crecen en las rocas del Mediterráneo y son comida de erizos y peces."),
    S("🌳", "Coastal pine", "Pino costero", "Stone pines grow along the shore. People did not plant every one, but many groves are cared for.", "El pino piñonero crece junto a la costa. No todos los plantó la gente, pero muchos bosques sí se cuidan.")
  ]);

LIFE.waters.CAR = pack("reef", true,
  "The Caribbean Sea is warm and clear. Coral reefs, mangroves, and seagrass grow in its shallows.",
  "El mar Caribe es cálido y claro. En sus aguas poco profundas hay arrecifes, manglares y pasto marino.",
  [
    S("🐢", "Sea turtle", "Tortuga marina", "Green turtles and hawksbill turtles feed and nest around Caribbean islands.", "Las tortugas verdes y las carey se alimentan y anidan en las islas del Caribe."),
    S("🐠", "Parrotfish", "Pez loro", "Its beak scrapes algae off coral. The sand on some beaches is made of what it crunches.", "Su pico raspa algas del coral. La arena de algunas playas sale de lo que tritura."),
    S("🦈", "Reef shark", "Tiburón de arrecife", "Reef sharks patrol the coral. They are part of a healthy reef.", "Los tiburones de arrecife patrullan el coral. Forman parte de un arrecife sano."),
    S("🦭", "Manatee", "Manatí", "Antillean manatees graze seagrass in warm, shallow Caribbean water.", "El manatí antillano pasta en el pasto marino de aguas cálidas y poco profundas.")
  ],
  [
    S("🪸", "Coral", "Coral", "Coral is a tiny animal. Caribbean reefs are made by millions of them.", "El coral es un animal diminuto. Los arrecifes del Caribe los forman millones de ellos."),
    S("🌳", "Mangrove", "Mangle", "Mangrove roots stand in the sea and protect young fish from waves.", "Las raíces del mangle se meten en el mar y protegen a los peces jóvenes de las olas."),
    S("🌿", "Seagrass", "Pasto marino", "Turtles and manatees eat seagrass in quiet bays.", "Las tortugas y los manatíes comen pasto marino en bahías tranquilas.")
  ]);

LIFE.waters.RED = pack("reef", true,
  "The Red Sea is a long, warm sea between Africa and Arabia. Its coral reefs are famous.",
  "El mar Rojo es un mar largo y cálido entre África y Arabia. Sus arrecifes de coral son famosos.",
  [
    S("🐠", "Clownfish", "Pez payaso", "Clownfish live in Red Sea anemones.", "El pez payaso vive en anémonas del mar Rojo."),
    S("🐢", "Sea turtle", "Tortuga marina", "Turtles feed on seagrass and nest on Red Sea beaches.", "Las tortugas comen pasto marino y anidan en playas del mar Rojo."),
    S("🐬", "Dugong", "Dugongo", "A few dugongs still graze seagrass here. They are rare.", "Unos pocos dugongos todavía pastan aquí. Son escasos."),
    S("🐠", "Coral fish", "Peces de coral", "Thousands of colorful fish species live on Red Sea reefs.", "Miles de especies de peces de colores viven en los arrecifes del mar Rojo.")
  ],
  [
    S("🪸", "Coral", "Coral", "Red Sea corals are animals that build some of the richest reefs on Earth.", "Los corales del mar Rojo son animales que construyen algunos de los arrecifes más ricos de la Tierra."),
    S("🌿", "Seagrass", "Pasto marino", "Seagrass meadows are the pasture of turtles and dugongs.", "Las praderas de pasto marino son el pasto de tortugas y dugongos."),
    S("🌳", "Mangrove", "Mangle", "Mangroves grow in quiet corners of the Red Sea coast.", "El mangle crece en rincones tranquilos de la costa del mar Rojo.")
  ]);

LIFE.waters.SCS = pack("reef", true,
  "The South China Sea is a warm sea of reefs, islands, and busy coasts.",
  "El mar de China Meridional es un mar cálido de arrecifes, islas y costas muy pobladas.",
  [
    S("🦈", "Whale shark", "Tiburón ballena", "Whale sharks cruise these warm waters and filter plankton.", "Los tiburones ballena recorren estas aguas cálidas y filtran plancton."),
    S("🐢", "Green turtle", "Tortuga verde", "Green turtles nest on islands in this sea.", "La tortuga verde anida en islas de este mar."),
    S("🐠", "Clownfish", "Pez payaso", "Clownfish and anemones live on the reefs.", "El pez payaso y las anémonas viven en los arrecifes."),
    S("🐬", "Dugong", "Dugongo", "Dugongs are rare here. They need healthy seagrass.", "El dugongo es escaso aquí. Necesita pasto marino sano.")
  ],
  [
    S("🪸", "Coral", "Coral", "Coral animals build the reefs that shelter young fish.", "Los animales del coral construyen los arrecifes que protegen a los peces jóvenes."),
    S("🌳", "Mangrove", "Mangle", "Mangroves line muddy tropical shores and calm the waves.", "El mangle bordea costas tropicales lodosas y calma las olas."),
    S("🌿", "Seagrass", "Pasto marino", "Seagrass is food for turtles and a hiding place for small fish.", "El pasto marino es comida de tortugas y escondite de peces pequeños.")
  ]);

LIFE.waters.ARB = pack("ocean", true,
  "The Arabian Sea is the northwestern part of the Indian Ocean, between Arabia, Africa, and India.",
  "El mar Arábigo es la parte noroeste del océano Índico, entre Arabia, África e India.",
  [
    S("🦈", "Whale shark", "Tiburón ballena", "Many whale sharks gather off western India to feed.", "Muchos tiburones ballena se reúnen frente al oeste de India para alimentarse."),
    S("🐬", "Dolphin", "Delfín", "Spinner dolphins and other dolphins hunt in these waters.", "Delfines giradores y otros delfines cazan en estas aguas."),
    S("🐟", "Tuna", "Atún", "Tuna are fast fish that cross open water hunting smaller fish.", "El atún es un pez veloz que cruza mar abierto cazando peces más pequeños."),
    S("🐢", "Sea turtle", "Tortuga marina", "Sea turtles travel through the Arabian Sea between feeding grounds and nesting beaches.", "Las tortugas marinas viajan por el mar Arábigo entre zonas de comida y playas de anidación.")
  ],
  [
    S("🌳", "Mangrove", "Mangle", "Mangroves grow along sheltered Arabian Sea coasts.", "El mangle crece en costas resguardadas del mar Arábigo."),
    S("🌿", "Seagrass", "Pasto marino", "Seagrass beds support fish, turtles, and dugongs.", "Las praderas de pasto marino mantienen peces, tortugas y dugongos."),
    S("🟢", "Phytoplankton", "Fitoplancton", "Seasonal plankton blooms feed fish and whale sharks.", "Las floraciones de plancton de cada temporada alimentan peces y tiburones ballena.")
  ]);

LIFE.waters.COR = pack("reef", true,
  "The Coral Sea lies northeast of Australia. The Great Barrier Reef grows along its western edge.",
  "El mar del Coral está al noreste de Australia. La Gran Barrera de Coral crece en su borde oeste.",
  [
    S("🐠", "Clownfish", "Pez payaso", "Clownfish are at home on the Great Barrier Reef.", "El pez payaso vive en la Gran Barrera de Coral."),
    S("🐢", "Sea turtle", "Tortuga marina", "Green turtles and loggerheads feed and nest in this region.", "Las tortugas verdes y las bobas comen y anidan en esta región."),
    S("🦈", "Reef shark", "Tiburón de arrecife", "Reef sharks circle coral gardens.", "Los tiburones de arrecife dan vueltas por los jardines de coral."),
    S("🐋", "Humpback whale", "Ballena jorobada", "Humpbacks pass through on their yearly migration.", "Las ballenas jorobadas pasan por aquí en su viaje de cada año.")
  ],
  [
    S("🪸", "Coral", "Coral", "The reef is built by coral animals, not by plants.", "El arrecife lo construyen animales del coral, no plantas."),
    S("🌿", "Seagrass", "Pasto marino", "Seagrass grows in shallower, calmer water near the reef.", "El pasto marino crece en agua más baja y tranquila, cerca del arrecife."),
    S("🌳", "Mangrove", "Mangle", "Mangroves on the nearby coast filter water before it reaches the reef.", "Los manglares de la costa cercana filtran el agua antes de que llegue al arrecife.")
  ]);

LIFE.waters.NOR = pack("ocean", true,
  "The North Sea sits between Great Britain and northern Europe. It is cool, windy, and full of fish.",
  "El mar del Norte está entre Gran Bretaña y el norte de Europa. Es fresco, ventoso y lleno de peces.",
  [
    S("🐧", "Atlantic puffin", "Frailecillo atlántico", "Puffins nest on cliffs and islands and dive for small fish.", "Los frailecillos anidan en acantilados e islas, y bucean por peces pequeños."),
    S("🦭", "Harbor seal", "Foca común", "Harbor seals rest on sandbanks and hunt fish.", "La foca común descansa en bancos de arena y caza peces."),
    S("🐟", "Herring", "Arenque", "Herring swim in enormous schools.", "El arenque nada en cardúmenes enormes."),
    S("🐟", "Atlantic cod", "Bacalao", "Cod live near the seafloor and have fed people around this sea for centuries.", "El bacalao vive cerca del fondo y ha alimentado a la gente de este mar durante siglos.")
  ],
  [
    S("🪸", "Kelp", "Kelp", "Kelp is a large alga that forms forests on rocky North Sea coasts.", "El kelp es un alga grande que forma bosques en las costas rocosas del mar del Norte."),
    S("🟢", "Phytoplankton", "Fitoplancton", "Phytoplankton is the tiny base of the North Sea food web.", "El fitoplancton es la base diminuta de la cadena de comida del mar del Norte."),
    S("🌿", "Seagrass", "Pasto marino", "Seagrass still grows in some sheltered North Sea bays.", "El pasto marino todavía crece en algunas bahías resguardadas del mar del Norte.")
  ]);

LIFE.waters.CAS = pack("temperate", true,
  "The Caspian Sea is the largest lake on Earth. It is salty, but it is not an ocean.",
  "El mar Caspio es el lago más grande de la Tierra. Es salado, pero no es un océano.",
  [
    S("🦭", "Caspian seal", "Foca del Caspio", "This seal lives only in the Caspian. It is one of the few seals that live in a lake.", "Esta foca vive solo en el Caspio. Es una de las pocas focas que viven en un lago."),
    S("🐟", "Sturgeon", "Esturión", "Sturgeons are ancient fish. Some grow very large in the Caspian.", "El esturión es un pez antiquísimo. Algunos crecen mucho en el Caspio."),
    S("🐦", "Flamingo", "Flamenco", "Flamingos feed in the shallow lagoons of the Caspian shore.", "Los flamencos comen en las lagunas poco profundas de la orilla del Caspio.")
  ],
  [
    S("🌿", "Reeds", "Juncos", "Tall reeds grow in the fresher shallows and hide birds.", "Los juncos altos crecen en orillas menos saladas y esconden aves."),
    S("🟢", "Algae", "Algas", "Algae grow in the water and are food for small animals.", "Las algas crecen en el agua y son comida de animales pequeños."),
    S("🌳", "Tamarisk", "Taray", "Tamarisk shrubs can grow where the soil is salty.", "El taray puede crecer donde el suelo es salado.")
  ]);

LIFE.waters.BAI = pack("boreal", true,
  "Lake Baikal, in Russia, is the deepest and oldest lake in the world. Its water is famously clear.",
  "El lago Baikal, en Rusia, es el lago más profundo y más antiguo del mundo. Su agua es famosa por lo clara.",
  [
    S("🦭", "Baikal seal", "Foca del Baikal", "The nerpa is a freshwater seal. It lives only in Lake Baikal.", "La nerpa es una foca de agua dulce. Vive solo en el lago Baikal."),
    S("🐟", "Omul", "Ómul", "The omul is a whitefish that lives in the cold, deep lake.", "El ómul es un pez de aguas frías y profundas del lago."),
    S("🐦", "Gull", "Gaviota", "Gulls and other water birds nest around the lake.", "Las gaviotas y otras aves acuáticas anidan alrededor del lago.")
  ],
  [
    S("🌳", "Siberian pine", "Pino siberiano", "Pine forests wrap the mountains around Baikal.", "Bosques de pino rodean las montañas del Baikal."),
    S("🌿", "Birch", "Abedul", "Birch trees grow on the slopes above the shore.", "Los abedules crecen en las laderas sobre la orilla."),
    S("🟢", "Algae", "Algas", "Even in this clear lake, tiny algae feed the food web.", "Incluso en este lago tan claro, algas diminutas alimentan la cadena de vida.")
  ]);

LIFE.waters.GLK = pack("temperate", true,
  "The Great Lakes are five huge freshwater lakes between Canada and the United States.",
  "Los Grandes Lagos son cinco lagos enormes de agua dulce entre Canadá y Estados Unidos.",
  [
    S("🐦", "Common loon", "Colimbo grande", "Its lonely call carries across northern lakes. It dives for fish.", "Su canto solitario cruza los lagos del norte. Se zambulle a por peces."),
    S("🦫", "Beaver", "Castor", "Beavers build dams on streams that feed the lakes.", "Los castores arman diques en arroyos que alimentan los lagos."),
    S("🐟", "Lake trout", "Trucha de lago", "Lake trout live in the deep, cold water.", "La trucha de lago vive en el agua fría y profunda."),
    S("🦅", "Bald eagle", "Águila calva", "Eagles nest near the shore and catch fish.", "Las águilas anidan cerca de la orilla y pescan.")
  ],
  [
    S("🌿", "Wild rice", "Arroz silvestre", "Wild rice is a real water grass. It grows in quiet shallows and has long fed people and birds.", "El arroz silvestre es una hierba de agua de verdad. Crece en orillas tranquilas y desde hace mucho alimenta a personas y aves."),
    S("🌳", "White pine", "Pino blanco", "Tall white pines grow on rocky Great Lakes shores.", "Los pinos blancos, altos, crecen en orillas rocosas de los Grandes Lagos."),
    S("🌿", "Cattail", "Enea", "Cattails stand in marshes at the edge of the lakes.", "Las eneas crecen en pantanos al borde de los lagos.")
  ]);

LIFE.waters.VIC = pack("savanna", true,
  "Lake Victoria is a huge lake in East Africa, shared by Kenya, Uganda, and Tanzania.",
  "El lago Victoria es un lago enorme de África oriental, compartido por Kenia, Uganda y Tanzania.",
  [
    S("🦛", "Hippopotamus", "Hipopótamo", "Hippos spend the day in the water and graze on land at night.", "El hipopótamo pasa el día en el agua y pasta en tierra de noche."),
    S("🦅", "African fish eagle", "Águila pescadora africana", "It snatches fish from the surface with its talons.", "Arrebata peces de la superficie con las garras."),
    S("🐟", "Cichlid", "Cíclido", "The lake has hundreds of kinds of cichlid fish found nowhere else.", "El lago tiene cientos de especies de cíclidos que no viven en ningún otro lugar.")
  ],
  [
    S("🌿", "Papyrus", "Papiro", "Papyrus still grows in the swamps around the lake.", "El papiro todavía crece en los pantanos alrededor del lago."),
    S("🌿", "Water lily", "Nenúfar", "Water lilies float on quiet bays.", "Los nenúfares flotan en bahías tranquilas."),
    S("🌳", "Fig tree", "Higuera", "Fig trees grow on the shores and feed birds and monkeys.", "Las higueras crecen en las orillas y alimentan aves y monos.")
  ]);

LIFE.waters.TIT = pack("andes", true,
  "Lake Titicaca sits high in the Andes, between Peru and Bolivia. It is the highest large lake in the world.",
  "El lago Titicaca está alto en los Andes, entre Perú y Bolivia. Es el lago grande más alto del mundo.",
  [
    S("🐸", "Titicaca frog", "Rana del Titicaca", "This huge frog lives underwater and breathes through its baggy skin.", "Esta rana enorme vive bajo el agua y respira por su piel suelta."),
    S("🐦", "Andean gull", "Gaviota andina", "Gulls and other water birds feed along the shore.", "Las gaviotas y otras aves acuáticas comen a lo largo de la orilla."),
    S("🐟", "Killifish", "Orestias", "Small native fish called Orestias live in the lake.", "En el lago viven peces nativos pequeños llamados Orestias.")
  ],
  [
    S("🌿", "Totora reed", "Totora", "People build boats and even floating islands from totora reeds.", "La gente construye botes e incluso islas flotantes con totora."),
    S("🌿", "Aquatic plants", "Plantas acuáticas", "Underwater plants feed birds and native fish.", "Las plantas sumergidas alimentan aves y peces nativos."),
    S("🌸", "Cantuta", "Cantuta", "Cantuta, a bright Andean flower, grows on the slopes above the lake.", "La cantuta, una flor andina de colores vivos, crece en las laderas sobre el lago.")
  ]);

LIFE.waters.FRESH = pack("temperate", true,
  "This is a lake or a wide river, not the ocean. Fish, water birds, and shore plants live here.",
  "Esto es un lago o un río ancho, no el océano. Aquí viven peces, aves acuáticas y plantas de la orilla.",
  [
    S("🐟", "Freshwater fish", "Peces de agua dulce", "Rivers and lakes have their own fish, different from ocean fish.", "Los ríos y lagos tienen sus propios peces, distintos de los del mar."),
    S("🦆", "Duck", "Pato", "Ducks dabble or dive for plants and small animals.", "Los patos comen en la superficie o bucean por plantas y animalitos."),
    S("🐦", "Heron", "Garza", "Herons stand still in the shallows and spear fish.", "Las garzas se quedan quietas en el agua baja y arponean peces."),
    S("🐸", "Frog", "Rana", "Many frogs lay their eggs in fresh water.", "Muchas ranas ponen los huevos en agua dulce.")
  ],
  [
    S("🌿", "Reeds", "Juncos", "Reeds grow with their feet in the water and give birds a place to hide.", "Los juncos crecen con los pies en el agua y dan escondite a las aves."),
    S("🌸", "Water lily", "Nenúfar", "Water lilies float their leaves and flowers on calm water.", "Los nenúfares dejan flotar hojas y flores en agua tranquila."),
    S("🌳", "Willow", "Sauce", "Willows like wet ground beside rivers and lakes.", "A los sauces les gusta el suelo húmedo junto a ríos y lagos.")
  ]);

LIFE.biomes["af-savanna"] = pack("savanna", false,
  "This is savanna country: grass, scattered trees, and a wet season and a dry season.",
  "Esta es tierra de sabana: hierba, árboles separados, una estación de lluvias y una estación seca.",
  [
    S("🐘", "African elephant", "Elefante africano", "Elephants travel the savanna and shape the trees by feeding.", "Los elefantes recorren la sabana y dan forma a los árboles al comer."),
    S("🦁", "Lion", "León", "Lions rest in the shade and hunt mostly at night or dawn.", "Los leones descansan a la sombra y cazan sobre todo de noche o al amanecer."),
    S("🦒", "Giraffe", "Jirafa", "A giraffe's height lets it see far and eat leaves other animals cannot reach.", "La altura de la jirafa le deja ver lejos y comer hojas que otros no alcanzan."),
    S("🦓", "Zebra", "Cebra", "Zebras graze in herds. No two stripe patterns are exactly the same.", "Las cebras pastan en manadas. No hay dos patrones de rayas exactamente iguales.")
  ],
  [
    S("🌿", "Acacia", "Acacia", "Acacias have thorns and a flat top that makes shade.", "Las acacias tienen espinas y una copa plana que da sombra."),
    S("🌳", "Baobab", "Baobab", "A baobab stores water and drops its leaves in the dry season.", "El baobab guarda agua y suelta las hojas en la estación seca."),
    S("🌿", "Savanna grass", "Hierba de sabana", "The grasses feed zebras, antelope, and many insects.", "Las hierbas alimentan cebras, antílopes y muchos insectos.")
  ]);

LIFE.biomes["af-rain"] = pack("rainforest", false,
  "This is African rainforest: tall trees, heavy rain, and animals that live from the floor to the canopy.",
  "Esta es selva africana: árboles altos, mucha lluvia y animales que viven desde el suelo hasta la copa.",
  [
    S("🐵", "Chimpanzee", "Chimpancé", "Chimpanzees live in groups, use tools, and eat fruit, leaves, and insects.", "Los chimpancés viven en grupos, usan herramientas y comen fruta, hojas e insectos."),
    S("🐘", "Forest elephant", "Elefante de selva", "Forest elephants are smaller than savanna elephants and spread seeds as they walk.", "El elefante de selva es más pequeño que el de sabana y esparce semillas al caminar."),
    S("🦜", "African grey parrot", "Loro gris africano", "This parrot is famous for copying sounds. It lives in forest trees.", "Este loro es famoso por copiar sonidos. Vive en los árboles de la selva."),
    S("🐆", "Leopard", "Leopardo", "Leopards hunt alone and can drag food up into a tree.", "El leopardo caza solo y puede subir la comida a un árbol.")
  ],
  [
    S("🌴", "Oil palm", "Palma de aceite", "Wild oil palms grow in African forests. People also farm them.", "La palma de aceite silvestre crece en selvas de África. La gente también la cultiva."),
    S("🌳", "Iroko", "Iroko", "Iroko is a tall hardwood tree of West and Central African forests.", "El iroko es un árbol alto de madera dura de las selvas de África occidental y central."),
    S("🌿", "Raffia palm", "Palma de rafia", "Raffia palms like wet forest. People weave with their long leaves.", "A la palma de rafia le gusta la selva húmeda. La gente teje con sus hojas largas.")
  ]);

LIFE.biomes["af-desert"] = pack("desert", false,
  "This is dry country of the Sahara and its edges. Days are hot, nights can be cold, and water is precious.",
  "Esta es tierra seca del Sáhara y sus bordes. El día quema, la noche puede ser fría y el agua es preciosa.",
  [
    S("🦊", "Fennec fox", "Fénec", "The fennec is a small fox with huge ears that help it lose heat.", "El fénec es un zorro pequeño de orejas enormes que le ayudan a soltar calor."),
    S("🐪", "Dromedary camel", "Camello dromedario", "People keep one-humped camels in the desert. The hump stores fat, not water.", "La gente cría camellos de una joroba en el desierto. La joroba guarda grasa, no agua."),
    S("🦎", "Desert monitor", "Varano del desierto", "This large lizard hunts in the day and hides from the worst heat.", "Este lagarto grande caza de día y se esconde del calor más fuerte."),
    S("🐦", "Desert lark", "Alondra del desierto", "Larks and other small birds find seeds and insects in dry ground.", "Las alondras y otras aves pequeñas encuentran semillas e insectos en el suelo seco.")
  ],
  [
    S("🌴", "Date palm", "Palmera datilera", "Date palms grow where underground water reaches an oasis. People have tended them for thousands of years.", "La palmera datilera crece donde el agua subterránea llega a un oasis. La gente la cuida desde hace miles de años."),
    S("🌿", "Acacia", "Acacia", "Some acacias survive on very little rain at the desert's edge.", "Algunas acacias sobreviven con poquísima lluvia en el borde del desierto."),
    S("🌳", "Tamarisk", "Taray", "Tamarisk can grow in salty soil where other trees fail.", "El taray puede crecer en suelo salado donde otros árboles no pueden.")
  ]);

LIFE.biomes["af-med"] = pack("mediterranean", false,
  "Northwest Africa has a mild, wet winter and a hot, dry summer, with mountains, coast, and desert farther south.",
  "El noroeste de África tiene un invierno suave y lluvioso y un verano caluroso y seco, con montañas, costa y desierto más al sur.",
  [
    S("🐵", "Barbary macaque", "Macaco de Berbería", "These monkeys live in the Atlas Mountains and cedar forests. They are the only wild monkeys in Africa north of the Sahara.", "Estos monos viven en el Atlas y en bosques de cedro. Son los únicos monos silvestres de África al norte del Sáhara."),
    S("🦊", "Fennec fox", "Fénec", "Fennecs live in the sandy desert farther south.", "El fénec vive en el desierto de arena, más al sur."),
    S("🦅", "Bonelli's eagle", "Águila perdicera", "This eagle hunts over rocky hills and coasts.", "Esta águila caza sobre colinas rocosas y costas."),
    S("🦎", "Spiny-footed lizard", "Lagartija colirroja", "Lizards bask on warm rocks and hide when a hawk passes.", "Las lagartijas toman el sol en rocas calientes y se esconden si pasa un halcón.")
  ],
  [
    S("🌳", "Argan", "Argán", "The argan tree grows almost only in Morocco. People press oil from its fruit.", "El argán crece casi solo en Marruecos. La gente saca aceite de su fruto."),
    S("🌲", "Atlas cedar", "Cedro del Atlas", "Cedar forests cover cool slopes of the Atlas Mountains.", "Los bosques de cedro cubren laderas frescas del Atlas."),
    S("🌿", "Olive tree", "Olivo", "People have grown olives here for a very long time.", "La gente cultiva el olivo aquí desde hace muchísimo tiempo.")
  ]);

LIFE.biomes["as-desert"] = pack("desert", false,
  "These are the dry lands of Arabia and nearby deserts. Animals rest by day and move when it is cooler.",
  "Estas son las tierras secas de Arabia y los desiertos cercanos. Los animales descansan de día y se mueven cuando refresca.",
  [
    S("🦌", "Arabian oryx", "Órice de Arabia", "This white antelope lives in the desert. It almost disappeared, and people helped it return to reserves.", "Este antílope blanco vive en el desierto. Casi desapareció, y la gente lo ayudó a volver a las reservas."),
    S("🐪", "Dromedary camel", "Camello dromedario", "Camels can walk for days with little water. Most of them here are kept by people.", "Los camellos pueden caminar días con poca agua. Aquí la mayoría los cuida la gente."),
    S("🐱", "Sand cat", "Gato del desierto", "The sand cat has fur on its paws so hot sand does not burn them.", "El gato del desierto tiene pelo en las patas para que la arena caliente no las queme."),
    S("🦅", "Desert eagle", "Águila del desierto", "Large birds of prey circle above open desert looking for small animals.", "Las aves rapaces grandes dan vueltas sobre el desierto buscando animales pequeños.")
  ],
  [
    S("🌴", "Date palm", "Palmera datilera", "Dates are a key food of oasis towns.", "El dátil es un alimento clave de los pueblos de los oasis."),
    S("🌳", "Ghaf", "Ghaf", "The ghaf tree sends roots very deep to find water. It is a symbol of the Emirates.", "El ghaf hunde raíces muy profundas para encontrar agua. Es un símbolo de los Emiratos."),
    S("🌿", "Acacia", "Acacia", "Desert acacias give thin shade and feed goats and camels.", "Las acacias del desierto dan una sombra ligera y alimentan cabras y camellos.")
  ]);

LIFE.biomes.med = pack("mediterranean", false,
  "Mediterranean lands have rainy winters and dry summers. Olive trees, pines, and shrubs cover the hills.",
  "Las tierras mediterráneas tienen inviernos lluviosos y veranos secos. Olivos, pinos y arbustos cubren las colinas.",
  [
    S("🐢", "Hermann's tortoise", "Tortuga mediterránea", "This land tortoise lives in scrub and eats plants.", "Esta tortuga terrestre vive en el matorral y come plantas."),
    S("🐦", "Hoopoe", "Abubilla", "The hoopoe has a tall crest and probes the soil for insects.", "La abubilla tiene un penacho alto y escarba el suelo en busca de insectos."),
    S("🦅", "Bonelli's eagle", "Águila perdicera", "It nests on cliffs and hunts birds and rabbits.", "Anida en acantilados y caza aves y conejos."),
    S("🦎", "Wall lizard", "Lagartija", "Lizards bask on stone walls and rocks.", "Las lagartijas toman el sol en muros de piedra y rocas.")
  ],
  [
    S("🌿", "Olive tree", "Olivo", "People have cultivated the olive around this sea for thousands of years.", "La gente cultiva el olivo alrededor de este mar desde hace miles de años."),
    S("🌳", "Holm oak", "Encina", "The holm oak keeps its leaves in winter and feeds wildlife with acorns.", "La encina mantiene las hojas en invierno y alimenta a los animales con bellotas."),
    S("🌸", "Oleander", "Adelfa", "Oleander grows in dry stream beds. Its leaves are poisonous to eat.", "La adelfa crece en cauces secos. Sus hojas son venenosas si se comen.")
  ]);

LIFE.biomes["eu-temp"] = pack("temperate", false,
  "These are mild forests and fields of Europe, green in summer and cold in winter.",
  "Estos son bosques y campos templados de Europa, verdes en verano y fríos en invierno.",
  [
    S("🦊", "Red fox", "Zorro rojo", "Foxes hunt mice and also visit quiet city neighborhoods at night.", "El zorro caza ratones y también visita barrios tranquilos de noche."),
    S("🦌", "Red deer", "Ciervo rojo", "Red deer live in forests and on moors.", "El ciervo rojo vive en bosques y páramos."),
    S("🐗", "Wild boar", "Jabalí", "Wild boar root in the soil for roots and nuts. Some even enter city parks.", "El jabalí hoza la tierra en busca de raíces y nueces. Algunos incluso entran en parques de la ciudad."),
    S("🦅", "White stork", "Cigüeña blanca", "Storks build huge nests on roofs and poles.", "Las cigüeñas arman nidos enormes en tejados y postes.")
  ],
  [
    S("🌳", "Oak", "Roble", "Oak trees support more kinds of insects than almost any other European tree.", "El roble mantiene más especies de insectos que casi cualquier otro árbol europeo."),
    S("🌳", "Beech", "Haya", "Beech forests are cool and shady.", "Los hayedos son frescos y sombríos."),
    S("🌸", "Daisy", "Margarita", "Daisies bloom in meadows and along paths.", "Las margaritas florecen en prados y junto a los caminos.")
  ]);

LIFE.biomes["na-temp"] = pack("temperate", false,
  "Temperate North America has forests, prairies, and many city parks that still hold wildlife.",
  "La América del Norte templada tiene bosques, praderas y muchos parques urbanos donde todavía hay vida silvestre.",
  [
    S("🦌", "White-tailed deer", "Ciervo de cola blanca", "This deer raises its white tail like a flag when it runs.", "Este ciervo levanta la cola blanca como una bandera cuando corre."),
    S("🦝", "Raccoon", "Mapache", "Raccoons wash and feel their food with sensitive paws. They do well near people.", "El mapache toca la comida con patas muy sensibles. Le va bien cerca de las personas."),
    S("🦅", "Bald eagle", "Águila calva", "Bald eagles live near lakes and rivers and eat fish.", "El águila calva vive cerca de lagos y ríos, y come peces."),
    S("🐿️", "Gray squirrel", "Ardilla gris", "Gray squirrels bury nuts and forget some, which plants new trees.", "La ardilla gris entierra nueces y olvida algunas, y así planta árboles nuevos.")
  ],
  [
    S("🌳", "Oak", "Roble", "Oaks feed deer, squirrels, and jays with acorns.", "Los robles alimentan ciervos, ardillas y arrendajos con bellotas."),
    S("🍁", "Maple", "Arce", "Maples turn red and gold in autumn.", "Los arces se ponen rojos y dorados en otoño."),
    S("🌸", "Goldenrod", "Vara de oro", "Goldenrod blooms at the end of summer and feeds bees.", "La vara de oro florece al final del verano y alimenta abejas.")
  ]);

LIFE.biomes["na-trop"] = pack("rainforest", false,
  "Central America and the Caribbean edge are warm and wet, with rainforests, coasts, and volcanoes.",
  "Centroamérica y el borde del Caribe son cálidos y húmedos, con selvas, costas y volcanes.",
  [
    S("🐆", "Jaguar", "Jaguar", "Jaguars still roam some forests and wetlands of Central America.", "El jaguar todavía recorre algunas selvas y humedales de Centroamérica."),
    S("🦥", "Sloth", "Perezoso", "Sloths move slowly in the trees and grow algae in their fur.", "El perezoso se mueve despacio en los árboles y le crecen algas en el pelo."),
    S("🦜", "Scarlet macaw", "Guacamayo rojo", "Scarlet macaws fly in pairs over the forest canopy.", "Los guacamayos rojos vuelan en parejas sobre la copa de la selva."),
    S("🐸", "Red-eyed tree frog", "Rana de ojos rojos", "This small frog sleeps on a leaf by day and wakes at night.", "Esta rana pequeña duerme en una hoja de día y despierta de noche.")
  ],
  [
    S("🌳", "Ceiba", "Ceiba", "The ceiba is a giant tree. Many cultures treat it as sacred.", "La ceiba es un árbol gigante. Muchas culturas la tienen por sagrada."),
    S("🌸", "Orchid", "Orquídea", "Cloud forests here hold hundreds of orchids.", "Los bosques de neblina de aquí guardan cientos de orquídeas."),
    S("🌿", "Heliconia", "Heliconia", "Heliconia's bright bracts look like lobster claws and feed hummingbirds.", "Las brácteas de la heliconia parecen pinzas y alimentan colibríes.")
  ]);

LIFE.biomes["sa-rain"] = pack("rainforest", false,
  "This is tropical South America: rainforest, big rivers, and animals that swim, climb, or fly.",
  "Esta es la América del Sur tropical: selva, ríos grandes y animales que nadan, trepan o vuelan.",
  [
    S("🐆", "Jaguar", "Jaguar", "The jaguar is the top cat of the rainforest and the wetlands.", "El jaguar es el gran felino de la selva y los humedales."),
    S("🐬", "Amazon river dolphin", "Delfín rosado", "This pink dolphin lives in the Amazon and Orinoco rivers, not in the ocean.", "Este delfín rosado vive en los ríos Amazonas y Orinoco, no en el océano."),
    S("🦜", "Macaw", "Guacamayo", "Macaws nest in hollow trees and eat fruit and seeds.", "Los guacamayos anidan en huecos de árboles y comen fruta y semillas."),
    S("🦥", "Sloth", "Perezoso", "Sloths spend almost all their life hanging in trees.", "El perezoso pasa casi toda la vida colgado de los árboles.")
  ],
  [
    S("🌳", "Brazil-nut tree", "Castaño de Brasil", "Only wild forest trees make Brazil nuts. Bees and orchids help them.", "Solo los árboles silvestres de la selva dan castañas de Brasil. Las abejas y las orquídeas los ayudan."),
    S("🌸", "Giant water lily", "Nenúfar gigante", "Victoria leaves can be wider than a person. They float on calm Amazon backwaters.", "Las hojas de Victoria pueden ser más anchas que una persona. Flotan en remansos del Amazonas."),
    S("🌳", "Ceiba", "Ceiba", "The ceiba towers over the canopy.", "La ceiba se eleva por encima de la copa de la selva.")
  ]);

LIFE.biomes["sa-andes"] = pack("andes", false,
  "The Andes are a long, high mountain chain. The air is thin and the plants grow low.",
  "Los Andes son una cordillera larga y alta. El aire es fino y las plantas crecen bajas.",
  [
    S("🦅", "Andean condor", "Cóndor andino", "The condor glides on mountain winds and rarely flaps.", "El cóndor planea en los vientos de la montaña y casi no aletea."),
    S("🦙", "Vicuña", "Vicuña", "The vicuña is a wild relative of the alpaca. It lives on the high grass.", "La vicuña es pariente silvestre de la alpaca. Vive en el pajonal alto."),
    S("🐻", "Spectacled bear", "Oso de anteojos", "It is the only bear in South America. It lives in Andean cloud forests.", "Es el único oso de América del Sur. Vive en bosques de neblina de los Andes."),
    S("🐦", "Andean flicker", "Carpintero andino", "Woodpeckers and many small birds live in the high valleys.", "Los carpinteros y muchas aves pequeñas viven en los valles altos.")
  ],
  [
    S("🌳", "Queñua", "Queñua", "Polylepis trees form the highest forests in the world.", "Los árboles de queñua forman los bosques más altos del mundo."),
    S("🌸", "Cantuta", "Cantuta", "Cantuta is a bright flower of the high Andes.", "La cantuta es una flor de colores vivos de los Andes altos."),
    S("🌿", "Ichu grass", "Paja ichu", "Ichu grass covers the high plateau and feeds vicuñas.", "La paja ichu cubre el altiplano y alimenta a las vicuñas.")
  ]);

LIFE.biomes["sa-temp"] = pack("temperate", false,
  "Southern South America has grasslands, cold coasts, and the tail of the Andes.",
  "El sur de América del Sur tiene pastizales, costas frías y el final de los Andes.",
  [
    S("🦙", "Guanaco", "Guanaco", "Guanacos are wild relatives of the llama. They live on open plains and hills.", "El guanaco es pariente silvestre de la llama. Vive en llanuras y colinas abiertas."),
    S("🐦", "Rufous hornero", "Hornero", "The hornero builds a mud nest shaped like an oven. It is common even in towns.", "El hornero arma un nido de barro con forma de horno. Es común incluso en los pueblos."),
    S("🐧", "Magellanic penguin", "Pingüino de Magallanes", "These penguins nest on southern coasts, not in the tropical north.", "Estos pingüinos anidan en costas del sur, no en el norte tropical."),
    S("🦅", "Andean condor", "Cóndor andino", "Condors also soar over the southern Andes.", "El cóndor también planea sobre los Andes del sur.")
  ],
  [
    S("🌸", "Ceibo", "Ceibo", "The ceibo has red flowers. It is the national flower of Argentina and Uruguay.", "El ceibo tiene flores rojas. Es la flor nacional de Argentina y de Uruguay."),
    S("🌿", "Pampas grass", "Cortadera", "Tall plumes of pampas grass bend in the wind of the plains.", "Los plumeros de la cortadera se doblan con el viento de la llanura."),
    S("🌳", "Araucaria", "Araucaria", "The monkey-puzzle tree grows in the southern Andes of Chile and Argentina.", "La araucaria crece en los Andes del sur de Chile y Argentina.")
  ]);

LIFE.biomes["as-trop"] = pack("rainforest", false,
  "Tropical Asia has monsoon rains, forests, rice fields, and big rivers.",
  "El Asia tropical tiene lluvias de monzón, selvas, arrozales y ríos grandes.",
  [
    S("🐅", "Tiger", "Tigre", "Tigers still live in some forests and grasslands of tropical Asia.", "El tigre todavía vive en algunas selvas y praderas del Asia tropical."),
    S("🐘", "Asian elephant", "Elefante asiático", "Asian elephants live in forests and need a lot of space.", "El elefante asiático vive en selvas y necesita mucho espacio."),
    S("🦚", "Indian peafowl", "Pavo real", "Peafowl scratch for seeds and insects. Males display a fan of feathers.", "El pavo real escarba semillas e insectos. El macho muestra un abanico de plumas."),
    S("🦏", "Indian rhinoceros", "Rinoceronte indio", "It lives in tall grass near rivers in India and Nepal. It has one horn.", "Vive en hierba alta cerca de ríos de India y Nepal. Tiene un cuerno.")
  ],
  [
    S("🌳", "Banyan", "Baniano", "A banyan drops roots from its branches until one tree looks like a small forest.", "El baniano echa raíces desde las ramas hasta que un solo árbol parece un bosquecito."),
    S("🌸", "Lotus", "Loto", "Lotus flowers open on village ponds.", "Las flores de loto se abren en los estanques de los pueblos."),
    S("🥭", "Mango", "Mango", "Mango trees are native to South Asia. People have grown them for thousands of years.", "El mango es nativo del sur de Asia. La gente lo cultiva desde hace miles de años.")
  ]);

LIFE.biomes["as-temp"] = pack("temperate", false,
  "Temperate Asia has forests of pine, oak, and ginkgo, cold winters, and warm summers.",
  "El Asia templada tiene bosques de pino, roble y ginkgo, inviernos fríos y veranos cálidos.",
  [
    S("🦊", "Red fox", "Zorro rojo", "Red foxes live across northern and temperate Asia.", "El zorro rojo vive por el norte y las zonas templadas de Asia."),
    S("🦌", "Deer", "Ciervo", "Several kinds of deer browse forest edges and mountains.", "Varias especies de ciervo ramonean en bordes de bosque y montañas."),
    S("🐦", "Magpie", "Urraca", "Magpies are bold black-and-white birds of farms and cities.", "La urraca es un ave blanca y negra, atrevida, de campos y ciudades."),
    S("🦅", "Crane", "Grulla", "Cranes are tall birds of wetlands. Some kinds are rare and carefully protected.", "Las grullas son aves altas de los humedales. Algunas especies son escasas y se protegen con cuidado.")
  ],
  [
    S("🌳", "Ginkgo", "Ginkgo", "Ginkgo is an ancient Chinese tree, also planted along city streets.", "El ginkgo es un árbol antiquísimo de China, y también se planta en las calles."),
    S("🌲", "Pine", "Pino", "Pines cover many Asian mountains.", "Los pinos cubren muchas montañas de Asia."),
    S("🌸", "Peony", "Peonía", "Peonies are native to Asia. People also grow them in gardens.", "La peonía es nativa de Asia. La gente también la cultiva en jardines.")
  ]);

LIFE.biomes.boreal = pack("boreal", false,
  "The boreal forest is the cold northern woods of spruce, pine, and birch.",
  "El bosque boreal es el bosque frío del norte, de píceas, pinos y abedules.",
  [
    S("🦌", "Moose", "Alce", "The moose is a huge deer. It eats water plants and twigs.", "El alce es un ciervo enorme. Come plantas de agua y ramitas."),
    S("🐻", "Brown bear", "Oso pardo", "Brown bears eat berries, roots, fish, and sometimes larger animals.", "El oso pardo come bayas, raíces, peces y a veces animales más grandes."),
    S("🐺", "Gray wolf", "Lobo gris", "Wolves live in family packs and hunt deer and moose.", "Los lobos viven en familias y cazan ciervos y alces."),
    S("🦉", "Great gray owl", "Cárabo lapón", "This big owl hunts voles in northern forests.", "Este búho grande caza topillos en los bosques del norte.")
  ],
  [
    S("🌲", "Spruce", "Pícea", "Spruce trees keep their needles all winter.", "La pícea mantiene las agujas todo el invierno."),
    S("🌿", "Birch", "Abedul", "Birch bark is white and peels in thin sheets.", "La corteza del abedul es blanca y se desprende en láminas finas."),
    S("🟢", "Moss", "Musgo", "A deep moss carpet covers the forest floor.", "Una alfombra honda de musgo cubre el suelo del bosque.")
  ]);

LIFE.biomes.tundra = pack("ice", false,
  "Tundra is too cold for forests. The ground stays frozen underneath, and plants stay short.",
  "La tundra es demasiado fría para los bosques. El suelo sigue helado por debajo y las plantas se quedan bajitas.",
  [
    S("🦊", "Arctic fox", "Zorro ártico", "Its coat turns white in winter and brown in summer.", "Su pelaje se vuelve blanco en invierno y pardo en verano."),
    S("🦌", "Reindeer", "Reno", "Reindeer, also called caribou, travel in herds and dig through snow for food.", "El reno, también llamado caribú, viaja en manadas y escarba la nieve para comer."),
    S("🦉", "Snowy owl", "Búho nival", "Snowy owls hunt in the open, even in daylight.", "El búho nival caza en campo abierto, incluso de día."),
    S("🐦", "Ptarmigan", "Perdiz nival", "Ptarmigan turn white in winter so they match the snow.", "La perdiz nival se vuelve blanca en invierno para confundirse con la nieve.")
  ],
  [
    S("🌿", "Arctic willow", "Sauce ártico", "This willow creeps along the ground instead of growing tall.", "Este sauce se arrastra por el suelo en vez de crecer alto."),
    S("🟢", "Moss", "Musgo", "Moss and lichen cover the tundra and feed reindeer.", "El musgo y el liquen cubren la tundra y alimentan a los renos."),
    S("🪨", "Lichen", "Liquen", "Lichen grows on rocks and soil where trees cannot.", "El liquen crece en rocas y suelo donde los árboles no pueden.")
  ]);

LIFE.biomes.hawaii = pack("island", false,
  "These are the Hawaiian Islands, part of the United States in the Pacific. Many native animals live nowhere else.",
  "Estas son las islas de Hawái, parte de Estados Unidos en el Pacífico. Muchos animales nativos no viven en ningún otro lugar.",
  [
    S("🦭", "Hawaiian monk seal", "Foca monje de Hawái", "This rare seal rests on Hawaiian beaches. Give it lots of space.", "Esta foca escasa descansa en playas de Hawái. Hay que dejarle mucho espacio."),
    S("🐢", "Green turtle", "Tortuga verde", "Green turtles graze algae off the reefs.", "La tortuga verde come algas en los arrecifes."),
    S("🐋", "Humpback whale", "Ballena jorobada", "Humpbacks spend the winter in Hawaiian waters.", "Las ballenas jorobadas pasan el invierno en aguas de Hawái."),
    S("🐦", "Nene", "Nene", "The nene is Hawaii's goose. It lives on lava slopes and grasslands.", "El nene es el ganso de Hawái. Vive en laderas de lava y pastizales.")
  ],
  [
    S("🌺", "Hibiscus", "Hibisco", "Yellow hibiscus is Hawaii's state flower.", "El hibisco amarillo es la flor del estado de Hawái."),
    S("🌴", "Coconut palm", "Palma de coco", "Coconut palms line the warm shore. People spread them across the islands long ago.", "Las palmas de coco bordean la costa cálida. Las personas las extendieron por las islas hace mucho."),
    S("🌳", "Koa", "Koa", "Koa is a native tree of the Hawaiian forests.", "El koa es un árbol nativo de los bosques de Hawái.")
  ]);

LIFE.biomes["oc-island"] = pack("island", false,
  "These Pacific islands are warm. Reefs circle many of them, and flying foxes roost in the trees.",
  "Estas islas del Pacífico son cálidas. Los arrecifes rodean muchas de ellas, y los zorros voladores duermen en los árboles.",
  [
    S("🦇", "Flying fox", "Zorro volador", "A flying fox is a big fruit bat, not a fox. It spreads seeds.", "El zorro volador es un murciélago frugívoro grande, no un zorro. Esparce semillas."),
    S("🐢", "Sea turtle", "Tortuga marina", "Turtles nest on island beaches.", "Las tortugas anidan en las playas de las islas."),
    S("🐠", "Clownfish", "Pez payaso", "Clownfish live in the reefs just offshore.", "El pez payaso vive en los arrecifes junto a la costa."),
    S("🐦", "Frigatebird", "Fragata", "Frigatebirds soar for days and snatch fish near the surface.", "Las fragatas planean durante días y arrebatan peces cerca de la superficie.")
  ],
  [
    S("🌴", "Coconut palm", "Palma de coco", "Coconut palms are the classic tree of Pacific shores.", "La palma de coco es el árbol clásico de las costas del Pacífico."),
    S("🌳", "Mangrove", "Mangle", "Mangroves grow in muddy island lagoons.", "El mangle crece en lagunas lodosas de las islas."),
    S("🌺", "Hibiscus", "Hibisco", "Hibiscus flowers are common in Pacific gardens and wild edges.", "El hibisco es común en jardines y bordes silvestres del Pacífico.")
  ]);

LIFE.biomes["oc-temp"] = pack("temperate", false,
  "Southern Australia and New Zealand have cooler forests, coasts, and mountains. Their animals are not the same.",
  "El sur de Australia y Nueva Zelanda tienen bosques, costas y montañas más frescos. Sus animales no son los mismos.",
  [
    S("🥝", "Kiwi", "Kiwi", "Kiwis live only in New Zealand. They sniff out food with nostrils at the tip of a long beak.", "El kiwi vive solo en Nueva Zelanda. Huele la comida con los orificios en la punta de un pico largo."),
    S("🦜", "Kea", "Kea", "The kea is a clever mountain parrot of New Zealand.", "El kea es un loro de montaña, muy listo, de Nueva Zelanda."),
    S("🐬", "Hector's dolphin", "Delfín de Héctor", "It is one of the smallest marine dolphins, and it lives only around New Zealand.", "Es uno de los delfines marinos más pequeños, y vive solo alrededor de Nueva Zelanda."),
    S("🐦", "Tui", "Tui", "The tui is a honeyeater with a white tuft at its throat and a loud, mixed song.", "El tui come néctar, tiene un copo blanco en la garganta y un canto fuerte y variado.")
  ],
  [
    S("🌿", "Silver fern", "Helecho plateado", "The silver fern is a symbol of New Zealand.", "El helecho plateado es un símbolo de Nueva Zelanda."),
    S("🌳", "Kauri", "Kauri", "Kauri are giant native trees of northern New Zealand.", "Los kauri son árboles nativos gigantes del norte de Nueva Zelanda."),
    S("🌸", "Pohutukawa", "Pohutukawa", "Pohutukawa blooms red near the coast around December.", "El pohutukawa florece rojo cerca de la costa alrededor de diciembre.")
  ]);

LIFE.biomes.polar = LIFE.continents.AN;

LIFE.continents.IO = pack("ice", false,
  "These cold, windy islands sit in the Southern Ocean. Seabirds, penguins, and seals crowd the shores.",
  "Estas islas frías y ventosas están en el océano Austral. Aves marinas, pingüinos y focas llenan las costas.",
  [
    S("🐧", "King penguin", "Pingüino rey", "Huge colonies of king penguins raise their chicks on subantarctic beaches.", "Colonias enormes de pingüinos rey crían a sus polluelos en playas subantárticas."),
    S("🦅", "Wandering albatross", "Albatros viajero", "Albatrosses nest on grassy island slopes and glide across the ocean.", "Los albatros anidan en laderas con pasto de las islas y planean sobre el océano."),
    S("🦭", "Southern elephant seal", "Elefante marino del sur", "It is the largest seal. It dives very deep to hunt squid and fish.", "Es la foca más grande. Bucea muy hondo para cazar calamares y peces.")
  ],
  [
    S("🌿", "Tussock grass", "Pasto tussock", "Thick clumps of tussock grass shelter nesting birds from the wind.", "Las matas espesas de pasto tussock protegen del viento a las aves que anidan."),
    S("🪸", "Kelp", "Kelp", "Giant kelp forests sway in the cold sea around the islands.", "Bosques de kelp gigante se mecen en el mar frío alrededor de las islas."),
    S("🟢", "Moss", "Musgo", "Moss cushions cover wet rocks and peat.", "Almohadillas de musgo cubren las rocas húmedas y la turba.")
  ]);
