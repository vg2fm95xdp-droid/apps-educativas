/* Planeta Tierra
   Canvas 2D only, for a laptop with AMD Radeon integrated graphics.
   Crisp land texture, aspect-corrected map projection, responsive menus, no WebGL. */
window.onerror = function (msg, src, line) {
  document.title = "ERR " + msg + " @" + line;
  if (document.body) document.body.setAttribute("data-test", document.title);
};
(function () {
  "use strict";

  var RAD = Math.PI / 180;
  var DEG = 180 / Math.PI;
  var GUIDE_TROP = 23.44;
  var GUIDE_POLAR = 66.56;
  var ICE = "rgb(228,242,252)";
  var BASE = {
    NA: [62, 188, 108],
    SA: [142, 204, 68],
    EU: [158, 122, 238],
    AF: [242, 184, 52],
    AS: [238, 120, 68],
    OC: [228, 96, 152],
    AN: [228, 242, 252],
    IO: [152, 206, 226]
  };
  var CHIP_WATER = {
    PAC: "#1A9BF0",
    ATL: "#1478E0",
    IND: "#1298C4",
    ARC: "#49C6F2",
    SOU: "#1A6EB8",
    MED: "#14B4C8",
    CAR: "#12C4D0",
    RED: "#E07030"
  };
  var CONT = {
    AF: ["Africa", "África"],
    EU: ["Europe", "Europa"],
    AS: ["Asia", "Asia"],
    NA: ["North America", "América del Norte"],
    SA: ["South America", "América del Sur"],
    OC: ["Oceania", "Oceanía"],
    AN: ["Antarctica", "Antártida"],
    IO: ["Southern islands", "Islas australes"]
  };
  var WATER = {
    PAC: ["Pacific Ocean", "Océano Pacífico"],
    ATL: ["Atlantic Ocean", "Océano Atlántico"],
    IND: ["Indian Ocean", "Océano Índico"],
    ARC: ["Arctic Ocean", "Océano Ártico"],
    SOU: ["Southern Ocean", "Océano Austral"],
    MED: ["Mediterranean Sea", "Mar Mediterráneo"],
    CAR: ["Caribbean Sea", "Mar Caribe"],
    RED: ["Red Sea", "Mar Rojo"],
    SCS: ["South China Sea", "Mar de China Meridional"],
    ARB: ["Arabian Sea", "Mar Arábigo"],
    COR: ["Coral Sea", "Mar del Coral"],
    NOR: ["North Sea", "Mar del Norte"],
    BLA: ["Black Sea", "Mar Negro"],
    CAS: ["Caspian Sea", "Mar Caspio"],
    BAI: ["Lake Baikal", "Lago Baikal"],
    GLK: ["Great Lakes", "Grandes Lagos"],
    VIC: ["Lake Victoria", "Lago Victoria"],
    TIT: ["Lake Titicaca", "Lago Titicaca"],
    FRESH: ["Inland water", "Agua dulce"]
  };
  var LAKES = { CAS: 1, BAI: 1, GLK: 1, VIC: 1, TIT: 1, FRESH: 1 };
  var SEAS = { MED: 1, CAR: 1, RED: 1, SCS: 1, ARB: 1, COR: 1, NOR: 1, BLA: 1 };
  var SEA_PARENT = { MED: "ATL", CAR: "ATL", NOR: "ATL", BLA: "ATL", RED: "IND", ARB: "IND", SCS: "PAC", COR: "PAC" };
  var CHIP_CONT_IDS = ["NA", "SA", "EU", "AF", "AS", "OC", "AN"];
  var CHIP_WATER_IDS = ["PAC", "ATL", "IND", "ARC", "SOU", "MED", "CAR", "RED"];
  var CHIP_IDS = CHIP_CONT_IDS.concat(CHIP_WATER_IDS);
  var CHIP_VIEW = {
    NA: { lon: -98, lat: 43, w: 112, h: 65, span: 95 },
    SA: { lon: -60, lat: -21, w: 54, h: 72, span: 72 },
    EU: { lon: 14, lat: 53, w: 60, h: 38, span: 48 },
    AF: { lon: 19, lat: 1.5, w: 74, h: 76, span: 76 },
    AS: { lon: 92, lat: 33, w: 120, h: 74, span: 105 },
    OC: { lon: 146, lat: -23, w: 76, h: 54, span: 76 },
    AN: { lon: 0, lat: -89.5, w: 48, h: 48, span: 48, projection: "stereoS" },
    IO: { lon: 70.2, lat: -49.3, w: 28, h: 20, span: 28 },
    PAC: { lon: -150, lat: 0, w: 130, h: 90, span: 118 },
    ATL: { lon: -30, lat: 14, w: 96, h: 96, span: 105 },
    IND: { lon: 78, lat: -16, w: 92, h: 80, span: 96 },
    ARC: { lon: 0, lat: 89.5, w: 46, h: 46, span: 46, projection: "stereoN" },
    SOU: { lon: 0, lat: -89.5, w: 68, h: 68, span: 68, projection: "stereoS" },
    MED: { lon: 16, lat: 36, w: 42, h: 18, span: 36 },
    CAR: { lon: -74, lat: 16, w: 32, h: 18, span: 28 },
    RED: { lon: 38, lat: 21, w: 16, h: 20, span: 20 },
    SCS: { lon: 114, lat: 12, w: 24, h: 26, span: 26 },
    ARB: { lon: 64, lat: 16, w: 30, h: 24, span: 30 },
    COR: { lon: 153, lat: -18, w: 24, h: 20, span: 24 },
    NOR: { lon: 3, lat: 56.5, w: 18, h: 13, span: 18 },
    BLA: { lon: 34.5, lat: 43.5, w: 17, h: 9, span: 16 },
    CAS: { lon: 50.5, lat: 41.5, w: 12, h: 13, span: 15 },
    BAI: { lon: 107.5, lat: 53.5, w: 9, h: 7, span: 9 },
    GLK: { lon: -84, lat: 45, w: 18, h: 10, span: 16 },
    VIC: { lon: 33, lat: -1.2, w: 8, h: 7, span: 8 },
    TIT: { lon: -69.2, lat: -15.8, w: 6, h: 5, span: 6 }
  };

  /* Real Antarctic mainland coastline ring (Natural Earth simplified) so Antarctica
     renders accurately on both the 3D globe and the South Polar projection. */
  var ATA_MAIN = [
    [-180, -78.1], [-174, -78.3], [-166, -78.2], [-158, -77.3], [-150, -76.3],
    [-142, -75.2], [-134, -74.3], [-126, -73.7], [-118, -74.0], [-110, -74.7],
    [-103, -73.4], [-97, -72.4], [-90, -73.1], [-82, -73.4], [-75, -72.8],
    [-72, -71.0], [-69, -68.8], [-66.5, -66.8], [-64, -65.1], [-61, -63.9],
    [-58.2, -63.3], [-57, -63.5], [-58, -64.4], [-60.5, -65.5], [-62, -67.2],
    [-61.5, -69.5], [-61, -72.0], [-61.2, -74.4], [-59, -76.2], [-53, -77.5],
    [-45, -78.0], [-38, -77.7], [-34, -76.2], [-29, -74.5], [-23, -73.0],
    [-16, -71.7], [-9, -70.7], [-2, -70.2], [5, -70.0], [12, -69.9],
    [19, -70.0], [26, -70.2], [32, -69.4], [38, -69.5], [43, -68.3],
    [48, -67.0], [53, -66.0], [58, -66.7], [64, -67.6], [69, -68.2],
    [72, -69.8], [75, -69.2], [80, -67.8], [86, -66.6], [93, -66.5],
    [100, -66.2], [107, -66.5], [113, -66.2], [119, -66.8], [126, -66.6],
    [133, -66.3], [140, -66.5], [146, -67.4], [152, -68.6], [158, -69.7],
    [164, -70.7], [170.3, -71.5], [170, -73.2], [166, -75.2], [164.5, -77.2],
    [168, -78.1], [175, -78.2], [180, -78.1],
    [180, -89.9], [165, -89.9], [150, -89.9], [135, -89.9], [120, -89.9],
    [105, -89.9], [90, -89.9], [75, -89.9], [60, -89.9], [45, -89.9],
    [30, -89.9], [15, -89.9], [0, -89.9], [-15, -89.9], [-30, -89.9],
    [-45, -89.9], [-60, -89.9], [-75, -89.9], [-90, -89.9], [-105, -89.9],
    [-120, -89.9], [-135, -89.9], [-150, -89.9], [-165, -89.9], [-180, -89.9],
    [-180, -78.1]
  ];

  var ANCHORS = [
    { k: "NA", lon: -100, lat: 46 },
    { k: "SA", lon: -59, lat: -16 },
    { k: "EU", lon: 15, lat: 50 },
    { k: "AF", lon: 20, lat: 6 },
    { k: "AS", lon: 90, lat: 36 },
    { k: "OC", lon: 135, lat: -24 },
    { k: "AN", lon: 15, lat: -79 }
  ];
  var OCEAN_ANCHORS = [
    { id: "PAC", lon: -145, lat: 0 },
    { id: "PAC", lon: 168, lat: 4 },
    { id: "ATL", lon: -32, lat: 18 },
    { id: "IND", lon: 76, lat: -20 },
    { id: "ARC", lon: 0, lat: 82 },
    { id: "SOU", lon: 20, lat: -61 }
  ];
  var DOTS = [
    { id: "SGP", k: "AS", lon: 103.82, lat: 1.35 },
    { id: "MDV", k: "AS", lon: 73.51, lat: 4.18 },
    { id: "MLT", k: "EU", lon: 14.51, lat: 35.9 },
    { id: "BHR", k: "AS", lon: 50.55, lat: 26.07 },
    { id: "MUS", k: "AF", lon: 57.5, lat: -20.16 },
    { id: "AND", k: "EU", lon: 1.52, lat: 42.51 }
  ];
  var FEATURED = ["PRI", "ESP", "MEX", "USA", "BRA", "ARG", "FRA", "ITA", "EGY", "KEN", "JPN", "CHN", "IND", "AUS"];
  var UI = {
    title: ["Planet Earth", "Planeta Tierra"],
    sub: ["Animals and plants of the world", "Animales y plantas del mundo"],
    home: ["Earth", "Tierra"],
    homeAria: ["See the whole Earth", "Ver la Tierra"],
    zoomIn: ["Zoom in", "Acercar"],
    zoomOut: ["Zoom out", "Alejar"],
    find: ["Search country, city, continent or ocean", "Busca país, ciudad, continente u océano"],
    ph: ["Ex: Spain, Tokyo, Africa, Caribbean...", "Ej: España, Tokio, África, Caribe..."],
    clearAria: ["Clear search", "Limpiar búsqueda"],
    noMatches: ["No places matched your search.", "No se encontraron lugares con ese nombre."],
    picksFeatured: ["Featured countries", "Países destacados"],
    picksResults: ["Results ({n})", "Resultados ({n})"],
    picksCountries: ["Countries in {name} ({n})", "Países de {name} ({n})"],
    picksCities: ["Places in {name} ({n})", "Ciudades y lugares de {name} ({n})"],
    picksWaters: ["Oceans and seas", "Océanos y mares"],
    backTo: ["← {name}", "← {name}"],
    animals: ["Animals", "Animales"],
    plants: ["Plants", "Plantas"],
    algae: ["Plants and algae", "Plantas y algas"],
    credit: [
      "Simplified map from Natural Earth, public domain. Animal and plant notes are a learning sample.",
      "Mapa simplificado a partir de Natural Earth, dominio público. Las notas de animales y plantas son una muestra para aprender."
    ],
    hintG: ["Click any continent, country or ocean. Drag to rotate.", "Haz clic en un continente, país u océano. Arrastra para girar."],
    hintM: ["Click any country, city or sea. Drag to move, wheel to zoom.", "Haz clic en cualquier país, ciudad o mar. Arrastra o usa la rueda."],
    pause: ["Pause", "Pausar"],
    spin: ["Spin", "Girar"],
    pauseAria: ["Pause the Earth", "Pausar la Tierra"],
    spinAria: ["Spin the Earth", "Girar la Tierra"],
    linesBtn: ["Lines", "Líneas"],
    linesAria: ["Toggle Earth's imaginary lines", "Mostrar u ocultar las líneas imaginarias"],
    closeAria: ["Close", "Cerrar"],
    sun: ["Sun", "Sol"],
    moon: ["Moon", "Luna"],
    week: [
      ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
    ],
    months: [
      ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]
    ],
    season: {
      spring: ["Spring", "Primavera"],
      summer: ["Summer", "Verano"],
      autumn: ["Autumn", "Otoño"],
      winter: ["Winter", "Invierno"]
    },
    seasonFact: {
      spring: ["Plants wake up and the days grow longer.", "Las plantas despiertan y los días se alargan."],
      summer: ["The days are long and the Sun climbs high.", "Los días son largos y el Sol sube alto."],
      autumn: ["The days grow shorter.", "Los días se hacen más cortos."],
      winter: ["The days are short and the Sun stays lower.", "Los días son cortos y el Sol va más bajo."]
    },
    phase: {
      new: ["New moon", "Luna nueva"],
      wax: ["Waxing moon", "Luna creciente"],
      full: ["Full moon", "Luna llena"],
      wan: ["Waning moon", "Luna menguante"]
    },
    phase8: [
      ["New moon", "Luna nueva"],
      ["Waxing crescent", "Luna creciente"],
      ["First quarter", "Cuarto creciente"],
      ["Waxing gibbous", "Gibosa creciente"],
      ["Full moon", "Luna llena"],
      ["Waning gibbous", "Gibosa menguante"],
      ["Last quarter", "Cuarto menguante"],
      ["Waning crescent", "Luna menguante"]
    ],
    sunOver: ["The Sun is over {place}.", "El Sol está sobre {place}."],
    moonOver: ["{phase}. The Moon is over {place}.", "{phase}. La Luna está sobre {place}."],
    linesTitle: ["Lines on Earth", "Las líneas de la Tierra"],
    linesAxis: [
      "Earth's axis: an imaginary line, tilted a little. Earth spins around it.",
      "Eje terrestre: es la línea imaginaria, un poco inclinada, sobre la cual la Tierra gira."
    ],
    linesPoles: [
      "Geographic poles: the North Pole and the South Pole. The axis meets the surface at those two points.",
      "Polos geográficos: el Polo Norte y el Polo Sur. Son los dos puntos donde el eje toca la superficie."
    ],
    linesPar: [
      "Parallels: imaginary circles perpendicular to the axis and parallel to the equator. The equator is the main parallel.",
      "Paralelos: círculos imaginarios perpendiculares al eje y paralelos al ecuador. El ecuador es el paralelo principal."
    ],
    linesTrop: [
      "Tropics: the Tropic of Cancer, in the north, and the Tropic of Capricorn, in the south. They mark where the Sun's rays can fall straight down.",
      "Trópicos: el Trópico de Cáncer, en el hemisferio norte, y el Trópico de Capricornio, en el hemisferio sur. Marcan hasta dónde los rayos del Sol caen completamente verticales."
    ],
    linesPolar: [
      "Polar circles: the Arctic Circle, in the north, and the Antarctic Circle, in the south. There, the Sun stays up or stays down for at least one whole day each year.",
      "Círculos polares: el Círculo Polar Ártico, al norte, y el Círculo Polar Antártico, al sur. Ahí hay al menos un día al año en el que el Sol no se pone o no sale."
    ],
    linesHemi: [
      "Hemispheres: the equator splits Earth into North and South. The Greenwich meridian, at zero degrees, splits it into East and West.",
      "Hemisferios: el ecuador divide la Tierra en los hemisferios Norte y Sur. El meridiano de Greenwich, el grado cero, la divide en Oriental (Este) y Occidental (Oeste)."
    ],
    mark: {
      axis: ["Axis", "Eje"],
      north: ["North Pole", "Polo Norte"],
      south: ["South Pole", "Polo Sur"],
      equator: ["Equator", "Ecuador"],
      cancer: ["Cancer", "Cáncer"],
      capricorn: ["Capricorn", "Capricornio"],
      arctic: ["Arctic", "Ártico"],
      antarctic: ["Antarctic", "Antártico"],
      greenwich: ["Greenwich", "Greenwich"]
    },
    layers: ["Layers", "Capas"],
    layersBack: ["Globe", "Globo"],
    layersAria: ["Show the layers inside Earth", "Ver las capas por dentro de la Tierra"],
    layersBackAria: ["Go back to the planet", "Volver al planeta"],
    layersEyebrow: ["Layers", "Capas"],
    layersTitle: ["Inside Earth", "Dentro de la Tierra"],
    layersLead: [
      "Earth has four layers. Deeper in, it gets hotter and redder. The crust is drawn thicker so you can see it.",
      "La Tierra tiene cuatro capas. Mientras más adentro, más caliente y más roja. La corteza se dibuja más gruesa para que la veas."
    ],
    hintL: ["Tap a layer to read it. Globe goes back to the planet.", "Toca una capa para leerla. Globo vuelve al planeta."],
    layerName: {
      crust: ["Crust", "Corteza"],
      mantle: ["Mantle", "Manto"],
      outer: ["Outer core", "Núcleo externo"],
      inner: ["Inner core", "Núcleo interno"]
    },
    layerFact: {
      crust: [
        "The rock we live on. It is the least hot, and it holds the continents and the ocean floor.",
        "Roca donde vivimos. Es la menos caliente y sostiene los continentes y el fondo del mar."
      ],
      mantle: [
        "The thickest layer. Hot rock, hotter than the crust, that moves very slowly.",
        "La capa más gruesa. Es roca caliente, más que la corteza, y se mueve despacito."
      ],
      outer: [
        "Melted iron and nickel. It is hotter than the mantle and, as it moves, it makes Earth's magnet.",
        "Hierro y níquel derretidos. Está más caliente que el manto y, al moverse, crea el imán de la Tierra."
      ],
      inner: [
        "A solid ball of iron and nickel. It is the hottest part. The weight above keeps it solid.",
        "Una bola sólida de hierro y níquel. Es la parte más caliente. El peso de arriba la mantiene sólida."
      ]
    },
    langAria: ["Switch language to Spanish", "Cambiar el idioma a inglés"],
    chipsAria: ["Continents and oceans", "Continentes y océanos"],
    level: {
      world: ["World", "Mundo"],
      continent: ["Continent", "Continente"],
      country: ["Country", "País"],
      city: ["City", "Ciudad"],
      ocean: ["Ocean", "Océano"],
      sea: ["Sea", "Mar"],
      lake: ["Lake", "Lago"]
    },
    cityPrefix: [
      "You are in {city}, {country}. These animals and plants live in this region.",
      "Estás en {city}, {country}. Estos animales y plantas viven en esta región."
    ],
    farPrefix: [
      "This place is part of {country}. The animals and plants here belong to this region.",
      "Este lugar es parte de {country}. Los animales y plantas de aquí son de esta región."
    ]
  };

  var canvas = document.getElementById("map");
  var ctx = canvas.getContext("2d", { alpha: true });
  var stage = document.getElementById("stage");
  var panel = document.getElementById("panel");
  var hoverTip = document.getElementById("hoverTip");
  var lang = "es";
  var cssW = 800;
  var cssH = 500;
  var cx = 400;
  var cy = 250;
  var mode = "globe";
  var projection = "equirect";
  var rotLon = -30;
  var rotLat = 15;
  var globeZoom = 1;
  var camLon = -30;
  var camLat = 15;
  var scale = 3;
  var countries = [];
  var countriesByArea = [];
  var byId = {};
  var dots = [];
  var cities = [];
  var citiesByCountry = {};
  var focus = null;
  var focusKey = "";
  var hoverCountryId = "";
  var hoverCityId = "";
  var linesOpen = false;
  var tweening = false;
  var tweenGen = 0;
  var tex = null;
  var texWrap = null;
  var globePhoto = null;
  var viewDpr = 1;
  var backdropGrad = null;
  var backdropKey = "";
  var limbGrad = null;
  var limbKey = "";
  var dayShade = null;
  var dayGlow = null;
  var dayKey = "";
  var sunSprite = null;
  var moonSprite = null;
  var moonRockSprite = null;
  var moonShadeSprite = null;
  var sunAnimT = 0;
  var moonOrbitDeg = null;
  var grain = null;
  var TW = 1200;
  var TH = 600;
  var starSpots = [];
  var reduced = false;
  var spinning = true;
  var spinRaf = 0;
  var lastSpin = 0;
  var skyTimer = 0;
  var modeBefore = "globe";
  var layerRaf = 0;
  var layerLast = 0;
  var layerOpen = 1;
  var layerT = 0;
  var layerPlay = false;
  var layerHold = null;
  var layerFreeze = -1;
  var layerShown = -2;
  var layerView = null;
  var LAYERS = [
    { id: "crust", r0: 0.92, r1: 1, fill: "#d2b48c", outer: "#e8dcc4", inner: "#e0a868", hotOuter: "#f4ead8", hotInner: "#f0c080" },
    { id: "mantle", r0: 0.55, r1: 0.92, fill: "#e07a28", outer: "#f09838", inner: "#f06020", hotOuter: "#ffb050", hotInner: "#ff7030" },
    { id: "outer", r0: 0.19, r1: 0.55, fill: "#e02818", outer: "#f04018", inner: "#ff3010", hotOuter: "#ff5840", hotInner: "#ff2810" },
    { id: "inner", r0: 0, r1: 0.19, fill: "#ff3a18", outer: "#ff3814", inner: "#ff5c28", hotOuter: "#ff5030", hotInner: "#ff7038" }
  ];
  try {
    reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (err) { reduced = false; }
  spinning = !reduced;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function normLon(lon) {
    var x = ((lon + 180) % 360 + 360) % 360 - 180;
    return x === -180 ? 180 : x;
  }
  function angDelta(from, to) {
    return (((to - from) % 360 + 540) % 360) - 180;
  }
  function fold(s) {
    var out = String(s || "").toLowerCase();
    return out.normalize ? out.normalize("NFD").replace(/[\u0300-\u036f]/g, "") : out;
  }
  function li(pair) { return lang === "en" ? pair[0] : pair[1]; }
  function names(id) {
    var n = (typeof NAMES !== "undefined" && NAMES[id]) || null;
    if (!n) return { en: id, es: id };
    return { en: n[0], es: n[1] };
  }
  function nameOf(id) {
    var n = names(id);
    return lang === "en" ? n.en : n.es;
  }
  function waterName(id) {
    var w = WATER[id];
    return w ? li(w) : id;
  }
  function contName(id) {
    var c = CONT[id];
    return c ? li(c) : id;
  }

  function wrap360(v) {
    v = v % 360;
    if (v < 0) v += 360;
    return v;
  }

  function julianDays(date) {
    return date.getTime() / 86400000 - 10957.5;
  }

  function seasonNorth(date) {
    var md = (date.getMonth() + 1) * 100 + date.getDate();
    if (md >= 320 && md <= 620) return "spring";
    if (md >= 621 && md <= 922) return "summer";
    if (md >= 923 && md <= 1220) return "autumn";
    return "winter";
  }

  function southHemi() {
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (err) { return false; }
    if (tz.indexOf("Australia/") === 0 || tz.indexOf("Antarctica/") === 0) return true;
    return tz === "Pacific/Auckland" || tz === "Pacific/Chatham" || tz === "Pacific/Fiji" ||
      tz === "Pacific/Apia" || tz === "Pacific/Tongatapu" || tz === "Pacific/Efate" ||
      tz === "Pacific/Noumea" || tz === "Pacific/Guadalcanal" || tz === "Pacific/Port_Moresby" ||
      tz === "Pacific/Bougainville" || tz === "Pacific/Norfolk" || tz === "Pacific/Easter" ||
      tz === "Indian/Antananarivo" || tz === "Indian/Mauritius" || tz === "Indian/Reunion" ||
      tz === "Africa/Johannesburg" || tz === "Africa/Maseru" || tz === "Africa/Mbabane" ||
      tz === "Africa/Maputo" || tz === "Africa/Harare" || tz === "Africa/Lusaka" ||
      tz === "Africa/Gaborone" || tz === "Africa/Windhoek" || tz === "Africa/Blantyre" ||
      tz === "America/Buenos_Aires" || tz === "America/Argentina/Buenos_Aires" ||
      tz === "America/Catamarca" || tz === "America/Cordoba" || tz === "America/Jujuy" ||
      tz === "America/Mendoza" || tz === "America/Salta" || tz === "America/Tucuman" ||
      tz === "America/Ushuaia" || tz === "America/La_Rioja" || tz === "America/Rio_Gallegos" ||
      tz === "America/San_Juan" || tz === "America/San_Luis" || tz === "America/Santiago" ||
      tz === "America/Punta_Arenas" || tz === "America/Asuncion" || tz === "America/Montevideo" ||
      tz === "America/Sao_Paulo" || tz === "America/Bahia" || tz === "America/Fortaleza" ||
      tz === "America/Recife" || tz === "America/Belem" || tz === "America/Boa_Vista" ||
      tz === "America/Campo_Grande" || tz === "America/Cuiaba" || tz === "America/Maceio" ||
      tz === "America/Manaus" || tz === "America/Noronha" || tz === "America/Porto_Velho" ||
      tz === "America/Rio_Branco" || tz === "America/Santarem" || tz === "America/Araguaina" ||
      tz === "Atlantic/Stanley" || tz.indexOf("America/Argentina/") === 0;
  }

  function seasonHere(date) {
    var key = seasonNorth(date);
    if (!southHemi()) return key;
    if (key === "spring") return "autumn";
    if (key === "autumn") return "spring";
    if (key === "summer") return "winter";
    return "summer";
  }

  function sunGeo(date) {
    var start = Date.UTC(date.getUTCFullYear(), 0, 0);
    var doy = (date.getTime() - start) / 86400000;
    var decl = -23.44 * Math.cos(2 * Math.PI * (doy + 10) / 365.242);
    var hours = date.getUTCHours() + date.getUTCMinutes() / 60 + date.getUTCSeconds() / 3600;
    return { lon: normLon(-15 * (hours - 12)), lat: decl };
  }

  function sunEcliptic(date) {
    var d = julianDays(date);
    var L = wrap360(280.460 + 0.9856474 * d);
    var g = wrap360(357.528 + 0.9856003 * d) * RAD;
    return wrap360(L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g));
  }

  function moonGeo(date) {
    var d = julianDays(date);
    var L = wrap360(218.316 + 13.176396 * d);
    var M = wrap360(134.963 + 13.064993 * d) * RAD;
    var F = wrap360(93.272 + 13.229350 * d) * RAD;
    var lonE = wrap360(L + 6.289 * Math.sin(M));
    var latE = 5.128 * Math.sin(F);
    var eps = 23.439 * RAD;
    var lr = lonE * RAD;
    var br = latE * RAD;
    var ra = Math.atan2(Math.sin(lr) * Math.cos(eps) - Math.tan(br) * Math.sin(eps), Math.cos(lr));
    var dec = Math.asin(Math.sin(br) * Math.cos(eps) + Math.cos(br) * Math.sin(eps) * Math.sin(lr));
    var gst = wrap360(280.46061837 + 360.98564736629 * d);
    return {
      lon: normLon(ra * DEG - gst),
      lat: clamp(dec * DEG, -89, 89),
      elong: wrap360(lonE - sunEcliptic(date))
    };
  }

  function phaseKey(elong) {
    if (elong < 45 || elong >= 315) return "new";
    if (elong < 135) return "wax";
    if (elong < 225) return "full";
    return "wan";
  }

  function clockText(date) {
    var days = lang === "en" ? UI.week[0] : UI.week[1];
    var months = lang === "en" ? UI.months[0] : UI.months[1];
    var hour12 = true;
    try {
      var cycle = new Intl.DateTimeFormat(undefined, { hour: "numeric" }).resolvedOptions().hourCycle;
      if (cycle === "h23" || cycle === "h24") hour12 = false;
    } catch (err) { hour12 = true; }
    var time;
    try {
      time = new Intl.DateTimeFormat(lang === "en" ? "en-US" : "es", {
        hour: "numeric",
        minute: "2-digit",
        hour12: hour12
      }).format(date);
    } catch (err2) {
      var h = date.getHours();
      var m = date.getMinutes();
      time = h + ":" + (m < 10 ? "0" : "") + m;
    }
    if (lang === "en") return days[date.getDay()] + ", " + months[date.getMonth()] + " " + date.getDate() + " · " + time;
    return days[date.getDay()] + " " + date.getDate() + " de " + months[date.getMonth()] + " · " + time;
  }

  function placeUnder(lon, lat) {
    var hit = hitCountry(lon, lat);
    if (hit) return nameOf(hit.country.id);
    return waterPhrase(waterId(lon, lat));
  }

  function waterPhrase(w) {
    if (w === "FRESH") return lang === "en" ? "a lake" : "un lago";
    if (w === "GLK") return lang === "en" ? "the Great Lakes" : "los Grandes Lagos";
    var n = waterName(w);
    if (lang === "es") n = n.charAt(0).toLowerCase() + n.slice(1);
    return (lang === "en" ? "the " : "el ") + n;
  }

  function putSky(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text;
  }

  function paintSky() {
    var now = new Date();
    var key = seasonHere(now);
    var sun = sunGeo(now);
    var moon = moonGeo(now);
    var phase = li(UI.phase[phaseKey(moon.elong)]);
    putSky("skyWhen", clockText(now));
    putSky("skySeason", li(UI.season[key]) + ". " + li(UI.seasonFact[key]));
    putSky("skySun", li(UI.sunOver).replace("{place}", placeUnder(sun.lon, sun.lat)));
    putSky("skyMoon", li(UI.moonOver).replace("{phase}", phase).replace("{place}", placeUnder(moon.lon, moon.lat)));
  }

  function startSkyClock() {
    if (skyTimer) return;
    skyTimer = window.setInterval(function () {
      paintSky();
      if (mode === "globe" && !spinning && !tweening) draw();
    }, 15000);
  }

  function mulberry32(a) {
    return function () {
      a |= 0;
      a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function rgbFor(id, k) {
    if (id === "ATA" || id === "GRL" || k === "AN") return ICE;
    var base = BASE[k] || BASE.AS;
    var h = 2166136261;
    for (var i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    var lum = ((h % 31) - 15) / 88;
    var shift = (((h >>> 6) % 19) - 9);
    function ch(v, off) {
      var n = v * (1 + lum) + off;
      if (n < 52) n = 52;
      if (n > 248) n = 248;
      return n | 0;
    }
    return "rgb(" + ch(base[0], shift) + "," + ch(base[1], -shift * 0.5) + "," + ch(base[2], shift * 0.6) + ")";
  }

  function roughContinent(lon, lat) {
    lon = normLon(lon);
    if (lat <= -58) return "AN";
    if (lat >= 15 && lon <= -30 && lon >= -168) return "NA";
    if (lat < 15 && lat > -56 && lon <= -34 && lon >= -82) return "SA";
    if (lat >= 35 && lat < 72 && lon >= -25 && lon <= 40) return "EU";
    if (lat > -36 && lat < 37 && lon >= -20 && lon <= 51) return "AF";
    if (lat > -36 && lat < 15 && lon > 51 && lon < 60) return "AF";
    if (lat <= 1 && lon >= 110) return "OC";
    return "AS";
  }

  function biomeKey(lon, lat, k) {
    lon = normLon(lon);
    if (k === "AN" || lat < -60) return "polar";
    if (lon < -150 && lat < 30 && lat > 15) return "hawaii";
    if (lat > 66) return "tundra";
    if (lat > 55) return "boreal";
    if (k === "EU") return lat < 45 && lon > -11 ? "med" : "eu-temp";
    if (k === "AF") {
      if (lat >= 30 && lat <= 38 && lon < 15) return "af-med";
      if (lat >= 16 && lat <= 32) return "af-desert";
      if (lat > -8 && lat < 8 && lon > 7 && lon < 32) return "af-rain";
      if (lat > 4 && lat < 10 && lon > -16 && lon < 10) return "af-rain";
      return "af-savanna";
    }
    if (k === "NA") return lat < 24 && lon > -110 ? "na-trop" : "na-temp";
    if (k === "SA") {
      if (lat < -38) return "sa-temp";
      if (lon < -68 && lat <= 5 && lat > -55) return "sa-andes";
      if (lat < -28) return "sa-temp";
      return "sa-rain";
    }
    if (k === "AS") {
      if (lat < 44 && lat > 30 && lon > 26 && lon < 42) return "med";
      if (lat > 12 && lat < 36 && lon > 34 && lon < 62) return "as-desert";
      if (lat < 28 && lon > 68) return "as-trop";
      return "as-temp";
    }
    if (k === "OC") return lat < -30 ? "oc-temp" : "oc-island";
    if (k === "IO") return "subantarctic";
    return "eu-temp";
  }

  function shoelace(ring) {
    var a = 0;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      a += (ring[j][0] - ring[i][0]) * (ring[j][1] + ring[i][1]);
    }
    return Math.abs(a / 2);
  }

  function boundsOf(rings) {
    var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (var r = 0; r < rings.length; r++) {
      var ring = rings[r];
      for (var i = 0; i < ring.length; i++) {
        var x = ring[i][0], y = ring[i][1];
        if (x < x0) x0 = x;
        if (y < y0) y0 = y;
        if (x > x1) x1 = x;
        if (y > y1) y1 = y;
      }
    }
    return { x0: x0, y0: y0, x1: x1, y1: y1 };
  }

  function interiorPoint(part) {
    if (pointInPart(part.cx, part.cy, part)) return { lon: normLon(part.cx), lat: part.cy };
    var bb = part.bb;
    var best = null;
    var bestScore = -1;
    var steps = 12;
    for (var s = 1; s < steps; s++) {
      var t = s / steps;
      var lat = bb.y0 + (bb.y1 - bb.y0) * t;
      var xs = [];
      for (var r = 0; r < part.rings.length; r++) {
        var ring = part.rings[r];
        for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          var yi = ring[i][1], yj = ring[j][1];
          if ((yi > lat) === (yj > lat)) continue;
          var xi = ring[i][0], xj = ring[j][0];
          xs.push((xj - xi) * (lat - yi) / (yj - yi) + xi);
        }
      }
      xs.sort(function (a, b) { return a - b; });
      var centerWeight = 1 - Math.abs(t - 0.5) * 0.7;
      for (var k = 0; k + 1 < xs.length; k += 2) {
        var score = (xs[k + 1] - xs[k]) * centerWeight;
        if (score > bestScore) {
          bestScore = score;
          best = { lon: normLon((xs[k] + xs[k + 1]) / 2), lat: lat };
        }
      }
    }
    return best || { lon: normLon(part.cx), lat: part.cy };
  }

  function computeHomeBox(id, parts) {
    if (!parts.length) return { x0: -5, x1: 5, y0: -5, y1: 5, cx: 0, cy: 0 };
    if (id === "RUS") return { x0: 27, x1: 180, y0: 41, y1: 75, cx: 96, cy: 60 };
    var main = parts[0];
    var x0 = main.bb.x0, x1 = main.bb.x1, y0 = main.bb.y0, y1 = main.bb.y1;
    for (var i = 1; i < parts.length; i++) {
      var pt = parts[i];
      if (Math.abs(pt.cx - main.cx) <= 26 && Math.abs(pt.cy - main.cy) <= 18) {
        if (pt.bb.x0 < x0) x0 = pt.bb.x0;
        if (pt.bb.x1 > x1) x1 = pt.bb.x1;
        if (pt.bb.y0 < y0) y0 = pt.bb.y0;
        if (pt.bb.y1 > y1) y1 = pt.bb.y1;
      }
    }
    return { x0: x0, x1: x1, y0: y0, y1: y1, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
  }

  function prepareGeo() {
    countries = [];
    byId = {};
    var src = (typeof GEO !== "undefined" && GEO) || [];
    for (var i = 0; i < src.length; i++) {
      var g = src[i];
      var parts = [];
      var polys = (g.p || []).slice();
      if (g.id === "ATA") polys.push([ATA_MAIN]);
      for (var p = 0; p < polys.length; p++) {
        var rings = polys[p];
        if (!rings || !rings[0] || rings[0].length < 4) continue;
        var bb = boundsOf(rings);
        parts.push({
          rings: rings,
          bb: bb,
          area: shoelace(rings[0]),
          cx: (bb.x0 + bb.x1) / 2,
          cy: (bb.y0 + bb.y1) / 2
        });
      }
      parts.sort(function (a, b) { return b.area - a.area; });
      var main = parts[0];
      var label = g.id === "ATA"
        ? { lon: 15, lat: -80 }
        : (main ? interiorPoint(main) : { lon: 0, lat: 0 });
      var totalArea = 0;
      for (var ai = 0; ai < parts.length; ai++) totalArea += parts[ai].area;
      var country = {
        id: g.id,
        k: g.k || "AS",
        parts: parts,
        homeBB: computeHomeBox(g.id, parts),
        totalArea: totalArea,
        label: label,
        dot: false
      };
      for (var pi = 0; pi < parts.length; pi++) {
        var part = parts[pi];
        var k = country.k;
        var dlon = Math.abs(angDelta(label.lon, part.cx));
        var dlat = Math.abs(label.lat - part.cy);
        if (dlon > 25 || dlat > 22) k = roughContinent(part.cx, part.cy);
        if (country.id === "ATA") k = "AN";
        if (country.id === "GRL") k = "NA";
        part.k = k;
        part.color = rgbFor(country.id, k);
        part.ice = part.color === ICE;
      }
      countries.push(country);
      byId[country.id] = country;
    }
    dots = [];
    for (var d = 0; d < DOTS.length; d++) {
      var dot = DOTS[d];
      if (byId[dot.id] && byId[dot.id].parts.length) continue;
      var rec = {
        id: dot.id,
        k: dot.k,
        parts: [],
        homeBB: { x0: dot.lon - 2, x1: dot.lon + 2, y0: dot.lat - 2, y1: dot.lat + 2, cx: dot.lon, cy: dot.lat },
        totalArea: 0.01,
        label: { lon: dot.lon, lat: dot.lat },
        dot: true,
        color: rgbFor(dot.id, dot.k)
      };
      dots.push(rec);
      byId[rec.id] = rec;
      countries.push(rec);
    }
    countriesByArea = countries.slice().sort(function (a, b) { return b.totalArea - a.totalArea; });
  }

  function prepareCities() {
    cities = [];
    citiesByCountry = {};
    var lines = (typeof CITY_TEXT !== "undefined" && CITY_TEXT) || [];
    for (var i = 0; i < lines.length; i++) {
      var bits = lines[i].split("|");
      if (bits.length < 6) continue;
      var city = {
        cc: bits[0],
        id: bits[1],
        en: bits[2],
        es: bits[3],
        lat: +bits[4],
        lon: +bits[5]
      };
      cities.push(city);
      if (!citiesByCountry[city.cc]) citiesByCountry[city.cc] = [];
      citiesByCountry[city.cc].push(city);
    }
  }

  function ensureBlackSea() {
    if (typeof LIFE === "undefined" || !LIFE.waters || LIFE.waters.BLA) return;
    LIFE.waters.BLA = pack("ocean", true,
      "The Black Sea sits between Europe and Asia. It is salty, though less salty than the ocean, and it joins the Mediterranean through a narrow strait.",
      "El mar Negro está entre Europa y Asia. Es salado, aunque menos que el océano, y se une al Mediterráneo por un estrecho angosto.",
      [
        S("🐬", "Harbour porpoise", "Marsopa común", "This small whale lives in the Black Sea and stays near the coast.", "Esta ballena pequeña vive en el mar Negro y se queda cerca de la costa."),
        S("🐬", "Common dolphin", "Delfín común", "Groups of common dolphins hunt fish in the open water.", "Los grupos de delfines comunes cazan peces en aguas abiertas."),
        S("🐟", "Sturgeon", "Esturión", "This huge fish is famous here. It is rare and needs clean rivers to lay eggs.", "Este pez enorme es famoso aquí. Es escaso y necesita ríos limpios para poner huevos.")
      ],
      [
        S("🟢", "Sea lettuce", "Lechuga de mar", "This green alga grows on rocks in shallow, sunny water.", "Esta alga verde crece en las rocas donde el agua es poco profunda y soleada."),
        S("🌿", "Seagrass", "Pasto marino", "Seagrass is a true plant. Fish and crabs hide in it.", "El pasto marino es una planta de verdad. Peces y cangrejos se esconden en él."),
        S("🌾", "Reed", "Carrizo", "Reeds grow in the marshes along the edge of the sea.", "El carrizo crece en los pantanos del borde del mar.")
      ]);
  }

  function paintRing(g, ring) {
    var prev = null;
    var started = false;
    var broke = false;
    for (var i = 0; i < ring.length; i++) {
      var lon = ring[i][0];
      var lat = ring[i][1];
      if (prev !== null && Math.abs(lon - prev) > 40) {
        started = false;
        broke = true;
      }
      var x = (lon + 180) / 360 * TW;
      var y = (90 - lat) / 180 * TH;
      if (!started) g.moveTo(x, y);
      else g.lineTo(x, y);
      started = true;
      prev = lon;
    }
    if (!broke) g.closePath();
  }

  function paintCountries(g, stroke) {
    g.lineJoin = "round";
    g.lineCap = "round";
    for (var i = 0; i < countries.length; i++) {
      var c = countries[i];
      for (var p = 0; p < c.parts.length; p++) {
        var part = c.parts[p];
        for (var s = -1; s <= 1; s++) {
          g.save();
          g.translate(s * TW, 0);
          g.beginPath();
          for (var r = 0; r < part.rings.length; r++) paintRing(g, part.rings[r]);
          if (stroke) {
            g.lineWidth = 2.6;
            g.strokeStyle = "rgba(14, 36, 56, 0.42)";
            g.stroke();
            g.lineWidth = 1.35;
            g.strokeStyle = "#122b40";
            g.stroke();
          } else {
            g.fillStyle = part.color;
            g.fill("evenodd");
          }
          g.restore();
        }
      }
    }
  }

  function buildTexture() {
    var s = 2;
    var hi = document.createElement("canvas");
    hi.width = TW * s;
    hi.height = TH * s;
    var g = hi.getContext("2d", { alpha: false });
    g.setTransform(s, 0, 0, s, 0, 0);
    var grd = g.createLinearGradient(0, 0, 0, TH);
    grd.addColorStop(0, "#178AE0");
    grd.addColorStop(0.5, "#126EC0");
    grd.addColorStop(1, "#0E589E");
    g.fillStyle = grd;
    g.fillRect(0, 0, TW, TH);
    paintCountries(g, false);
    tex = document.createElement("canvas");
    tex.width = TW;
    tex.height = TH;
    var out = tex.getContext("2d", { alpha: false });
    out.imageSmoothingEnabled = true;
    out.imageSmoothingQuality = "high";
    out.drawImage(hi, 0, 0, TW, TH);
    paintGrain(out, TW, TH, 0.12);
    var ink = document.createElement("canvas");
    ink.width = TW * s;
    ink.height = TH * s;
    var ig = ink.getContext("2d");
    ig.setTransform(s, 0, 0, s, 0, 0);
    paintCountries(ig, true);
    out.drawImage(ink, 0, 0, TW, TH);
  }

  function makeGrain() {
    if (grain) return grain;
    grain = document.createElement("canvas");
    grain.width = 64;
    grain.height = 64;
    var g = grain.getContext("2d");
    var rnd = mulberry32(11);
    for (var i = 0; i < 64; i++) {
      g.fillStyle = rnd() > 0.45 ? "rgba(255,255,255,0.45)" : "rgba(12,36,58,0.32)";
      var sz = rnd() * 1.3 + 0.5;
      g.fillRect(rnd() * 64, rnd() * 64, sz, sz);
    }
    return grain;
  }

  function paintGrain(g, w, h, alpha) {
    makeGrain();
    g.save();
    g.globalAlpha = alpha;
    g.fillStyle = g.createPattern(grain, "repeat");
    g.fillRect(0, 0, w, h);
    g.restore();
  }

  function makeStars() {
    var host = document.getElementById("stars");
    var rnd = mulberry32(20261024);
    starSpots = [];
    for (var i = 0; i < 36; i++) {
      var spot = { x: rnd(), y: rnd(), s: rnd() * 1.6 + 0.8, a: 0.35 + rnd() * 0.55 };
      starSpots.push(spot);
      if (!host) continue;
      var el2 = document.createElement("i");
      el2.style.width = spot.s.toFixed(2) + "px";
      el2.style.height = spot.s.toFixed(2) + "px";
      el2.style.left = (spot.x * 100).toFixed(2) + "%";
      el2.style.top = (spot.y * 100).toFixed(2) + "%";
      el2.style.opacity = spot.a.toFixed(2);
      host.appendChild(el2);
    }
  }

  function globeBaseR() {
    return Math.min(cssW * 0.275, cssH * 0.38);
  }
  function globeRadius() {
    return globeBaseR() * globeZoom;
  }
  function eqCosAt(lat) {
    return Math.max(0.28, Math.cos(clamp(lat, -78, 78) * RAD));
  }
  function eqCos() {
    return projection === "equirect" ? eqCosAt(camLat) : 1;
  }
  function minScale() { return Math.min(cssW / 240, cssH / 145); }
  function maxScale() { return Math.max(cssW, cssH) / 2.2; }
  function fitScale(lonSpan, latSpan, atLat, proj) {
    var c = (proj || "equirect") === "equirect" ? eqCosAt(atLat || 0) : 1;
    var sx = (cssW * 0.82) / Math.max(2.0, lonSpan * c);
    var sy = (cssH * 0.82) / Math.max(1.8, latSpan);
    return clamp(Math.min(sx, sy), minScale() * 1.04, maxScale());
  }
  function currentSpan() {
    if (mode === "globe") {
      var r = Math.max(20, globeRadius());
      return cssH / (r * RAD);
    }
    var s = Math.max(0.05, scale);
    return Math.max(cssH / s, (cssW / (s * eqCos())) * 0.68);
  }
  function pxPerDeg() {
    if (mode === "globe") return Math.max(20, globeRadius()) * RAD;
    return scale;
  }

  function sizeCanvas() {
    var rect = canvas.getBoundingClientRect();
    cssW = rect.width;
    cssH = rect.height;
    if (cssW < 2 || cssH < 2) {
      cssW = Math.max(320, window.innerWidth || 800);
      cssH = Math.max(280, (window.innerHeight || 700) - 150);
    }
    var pixels = cssW * cssH;
    var cap = pixels > 900000 ? 1.25 : 1.5;
    var dpr = Math.min(window.devicePixelRatio || 1, cap);
    viewDpr = dpr;
    canvas.width = Math.max(2, Math.round(cssW * dpr));
    canvas.height = Math.max(2, Math.round(cssH * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx = cssW / 2;
    cy = cssH / 2;
  }

  function unprojectDisc(xx, yy) {
    var r2 = xx * xx + yy * yy;
    if (r2 > 1) return null;
    var zz = Math.sqrt(1 - r2);
    var rl = rotLat * RAD;
    var sLat = zz * Math.sin(rl) + yy * Math.cos(rl);
    sLat = clamp(sLat, -1, 1);
    var zg = zz * Math.cos(rl) - yy * Math.sin(rl);
    return {
      lon: normLon(rotLon + Math.atan2(xx, zg) * DEG),
      lat: Math.asin(sLat) * DEG,
      z: zz
    };
  }

  function projectGlobe(lon, lat) {
    var dlon = angDelta(rotLon, lon) * RAD;
    var la = lat * RAD;
    var rl = rotLat * RAD;
    var xg = Math.cos(la) * Math.sin(dlon);
    var yg = Math.sin(la);
    var zg = Math.cos(la) * Math.cos(dlon);
    var yy = yg * Math.cos(rl) - zg * Math.sin(rl);
    var zz = yg * Math.sin(rl) + zg * Math.cos(rl);
    if (zz <= 0.02) return null;
    var R = globeRadius();
    return { x: cx + xg * R, y: cy - yy * R, z: zz };
  }

  function projectEq(lon, lat) {
    var L = camLon + angDelta(camLon, lon);
    return { x: cx + (L - camLon) * scale * eqCos(), y: cy - (lat - camLat) * scale };
  }

  function unprojectEq(x, y) {
    return {
      lon: normLon(camLon + (x - cx) / (scale * eqCos())),
      lat: clamp(camLat - (y - cy) / scale, -89.5, 89.5)
    };
  }

  function projectAz(lon, lat) {
    var φ1 = camLat * RAD;
    var φ2 = lat * RAD;
    var dλ = angDelta(camLon, lon) * RAD;
    var cosc = Math.sin(φ1) * Math.sin(φ2) + Math.cos(φ1) * Math.cos(φ2) * Math.cos(dλ);
    cosc = clamp(cosc, -1, 1);
    var c = Math.acos(cosc);
    if (c > 2.15) return null;
    var θ = Math.atan2(
      Math.cos(φ2) * Math.sin(dλ),
      Math.cos(φ1) * Math.sin(φ2) - Math.sin(φ1) * Math.cos(φ2) * Math.cos(dλ)
    );
    var rho = c * DEG * scale;
    return { x: cx + rho * Math.sin(θ), y: cy - rho * Math.cos(θ) };
  }

  function unprojectAz(x, y) {
    var dx = x - cx;
    var north = cy - y;
    var rho = Math.hypot(dx, north);
    var c = (rho / scale) * RAD;
    if (c > 2.15) return null;
    var θ = Math.atan2(dx, north);
    var φ1 = camLat * RAD;
    var s = Math.sin(φ1) * Math.cos(c) + Math.cos(φ1) * Math.sin(c) * Math.cos(θ);
    var φ2 = Math.asin(clamp(s, -1, 1));
    var λ = camLon * RAD + Math.atan2(
      Math.sin(θ) * Math.sin(c) * Math.cos(φ1),
      Math.cos(c) - Math.sin(φ1) * Math.sin(φ2)
    );
    return { lon: normLon(λ * DEG), lat: φ2 * DEG };
  }

  function projectMap(lon, lat) {
    if (projection === "equirect") return projectEq(lon, lat);
    return projectAz(lon, lat);
  }

  function screenToLonLat(x, y) {
    if (mode === "globe") {
      var R = Math.max(20, globeRadius());
      return unprojectDisc((x - cx) / R, (cy - y) / R);
    }
    if (projection === "equirect") return unprojectEq(x, y);
    return unprojectAz(x, y);
  }

  function travel(lat, lon, bearing, distDeg) {
    var c = distDeg * RAD;
    var φ1 = lat * RAD;
    var φ2 = Math.asin(clamp(Math.sin(φ1) * Math.cos(c) + Math.cos(φ1) * Math.sin(c) * Math.cos(bearing), -1, 1));
    var λ2 = lon * RAD + Math.atan2(
      Math.sin(bearing) * Math.sin(c) * Math.cos(φ1),
      Math.cos(c) - Math.sin(φ1) * Math.sin(φ2)
    );
    return { lat: φ2 * DEG, lon: normLon(λ2 * DEG) };
  }

  function pip(lon, lat, ring) {
    var inside = false;
    for (var i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      var yi = ring[i][1], yj = ring[j][1];
      if ((yi > lat) === (yj > lat)) continue;
      var xi = ring[i][0], xj = ring[j][0];
      var x = (xj - xi) * (lat - yi) / (yj - yi) + xi;
      if (lon < x) inside = !inside;
    }
    return inside;
  }

  function pointInPart(lon, lat, part) {
    var inside = false;
    for (var r = 0; r < part.rings.length; r++) {
      if (pip(lon, lat, part.rings[r])) inside = !inside;
    }
    return inside;
  }

  function hitCountry(lon, lat) {
    var best = null;
    var bestArea = Infinity;
    for (var i = 0; i < countries.length; i++) {
      var c = countries[i];
      if (c.dot) continue;
      for (var p = 0; p < c.parts.length; p++) {
        var part = c.parts[p];
        var bb = part.bb;
        if (lat < bb.y0 || lat > bb.y1) continue;
        var use = null;
        for (var s = -1; s <= 1; s++) {
          var L = lon + s * 360;
          if (L >= bb.x0 && L <= bb.x1) { use = L; break; }
        }
        if (use === null) continue;
        if (!pointInPart(use, lat, part)) continue;
        if (part.area < bestArea) {
          bestArea = part.area;
          best = { country: c, part: part };
        }
      }
    }
    return best;
  }

  function nearestDot(lon, lat, maxDeg) {
    var best = null;
    var bestD = maxDeg;
    for (var i = 0; i < dots.length; i++) {
      var d = dots[i];
      var dist = Math.hypot(angDelta(lon, d.label.lon) * Math.cos(lat * RAD), d.label.lat - lat);
      if (dist < bestD) {
        bestD = dist;
        best = d;
      }
    }
    return best;
  }

  function nearestCity(lon, lat, maxDeg) {
    var best = null;
    var bestD = maxDeg;
    for (var i = 0; i < cities.length; i++) {
      var c = cities[i];
      var dist = Math.hypot(angDelta(lon, c.lon) * Math.cos(lat * RAD), c.lat - lat);
      if (dist < bestD) {
        bestD = dist;
        best = c;
      }
    }
    return best;
  }

  function box(lon, lat, x0, x1, y0, y1) {
    return lon >= x0 && lon <= x1 && lat >= y0 && lat <= y1;
  }

  function oceanBasin(lon, lat) {
    lon = normLon(lon);
    if (lon <= -68) {
      if (lat >= 18 && lat <= 31 && lon > -98) return "ATL";
      if (lat >= 7 && lat <= 24 && lon > -90) return "ATL";
      return "PAC";
    }
    if (lon < 20) return "ATL";
    if ((lon < 100 && lat < 30) || (lat < 0 && lon < 125)) return "IND";
    if (lon >= 100) return "PAC";
    return "IND";
  }

  function waterId(lon, lat) {
    lon = normLon(lon);
    if (box(lon, lat, 46, 55, 36, 47)) return "CAS";
    if (box(lon, lat, 103, 110, 51.5, 56)) return "BAI";
    if (box(lon, lat, -92, -76, 41, 49)) return "GLK";
    if (box(lon, lat, 31.5, 34.8, -3, 0.6)) return "VIC";
    if (box(lon, lat, -69.6, -68.4, -16.4, -15.2)) return "TIT";
    if (box(lon, lat, -6, 36.5, 30, 45.8)) return "MED";
    if (box(lon, lat, -90, -58, 8, 23)) return "CAR";
    if (box(lon, lat, 32, 44, 12.2, 30)) return "RED";
    if (box(lon, lat, 105, 122, -2, 23)) return "SCS";
    if (box(lon, lat, 48, 76, 5, 25)) return "ARB";
    if (box(lon, lat, 143, 162, -28, -10)) return "COR";
    if (box(lon, lat, -4, 9.5, 51, 62)) return "NOR";
    if (box(lon, lat, 27, 42, 40.5, 47.5)) return "BLA";
    if (lat > 66) return "ARC";
    if (lat < -58) return "SOU";
    var land = 0;
    var samples = [[1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]];
    for (var i = 0; i < 4; i++) {
      if (hitCountry(normLon(lon + samples[i][0]), lat + samples[i][1])) land++;
    }
    if (land >= 3) return "FRESH";
    return oceanBasin(lon, lat);
  }

  function farFromHome(country, lon, lat) {
    if (!country || country.dot) return false;
    var hb = country.homeBB;
    if (hb && lon >= hb.x0 - 2 && lon <= hb.x1 + 2 && lat >= hb.y0 - 2 && lat <= hb.y1 + 2) return false;
    return Math.abs(angDelta(country.label.lon, lon)) > 24 || Math.abs(country.label.lat - lat) > 19;
  }

  function continentAt(country, lon, lat) {
    if (!country) return roughContinent(lon, lat);
    if (country.id === "RUS") return lon < 60 ? "EU" : "AS";
    if (country.id === "TUR") return lon < 29 ? "EU" : "AS";
    if (farFromHome(country, lon, lat)) return roughContinent(lon, lat);
    return country.k || roughContinent(lon, lat);
  }

  function centerOfView() {
    if (mode === "globe") return { lon: normLon(rotLon), lat: rotLat };
    return { lon: normLon(camLon), lat: camLat };
  }

  function describe(lon, lat, span) {
    lon = normLon(lon);
    var worldish = (mode === "globe" && globeZoom < 1.22) || span > 155;
    if (worldish) return { level: "world", id: "world", lon: lon, lat: lat };
    var ppd = Math.max(0.2, pxPerDeg());
    var city = span < 18 ? nearestCity(lon, lat, 18 / ppd) : null;
    var dot = span < 28 ? nearestDot(lon, lat, 16 / ppd) : null;
    var hit = dot ? { country: dot, part: null } : hitCountry(lon, lat);
    if (!hit && lat < -75) {
      return {
        level: span < 70 ? "country" : "continent",
        id: span < 70 ? "ATA" : "AN",
        countryId: span < 70 ? "ATA" : null,
        continent: "AN",
        lon: lon,
        lat: lat
      };
    }
    if (city) {
      var cc = city.cc;
      var country = byId[cc] || (hit && hit.country);
      return {
        level: "city",
        id: city.id,
        city: city,
        countryId: country ? country.id : cc,
        continent: country ? continentAt(country, lon, lat) : roughContinent(lon, lat),
        lon: lon,
        lat: lat,
        far: country ? farFromHome(country, lon, lat) : false
      };
    }
    if (hit) {
      var k = continentAt(hit.country, lon, lat);
      if (span >= 85) {
        return { level: "continent", id: k, continent: k, lon: lon, lat: lat };
      }
      return {
        level: "country",
        id: hit.country.id,
        countryId: hit.country.id,
        continent: k,
        lon: lon,
        lat: lat,
        far: farFromHome(hit.country, lon, lat) || (hit.country.id === "USA" && lon < -150 && lat < 30 && lat > 15)
      };
    }
    var water = waterId(lon, lat);
    var level = LAKES[water] ? "lake" : (SEAS[water] && span < 80 ? "sea" : "ocean");
    if (!SEAS[water] && !LAKES[water]) level = "ocean";
    return { level: level, id: water, water: water, lon: lon, lat: lat };
  }

  function normalizePack(p) {
    var animals = [];
    var plants = [];
    var listA = (p && p.animals) || [];
    var listP = (p && p.plants) || [];
    for (var i = 0; i < listA.length; i++) if (listA[i] && listA[i].n) animals.push(listA[i]);
    for (var j = 0; j < listP.length; j++) {
      var s = listP[j];
      if (!s || !s.n) continue;
      if (String(s.n.en).toLowerCase() === "coral") animals.push(s);
      else plants.push(s);
    }
    var blurb = (p && p.blurb) || { en: "", es: "" };
    return {
      kind: (p && p.kind) || "world",
      water: !!(p && p.water),
      blurb: { en: blurb.en || "", es: blurb.es || "" },
      animals: animals,
      plants: plants
    };
  }

  function withPrefix(pack0, en, es) {
    var p = normalizePack(pack0);
    p.blurb = { en: en + " " + p.blurb.en, es: es + " " + p.blurb.es };
    return p;
  }

  function fill(template, city, country) {
    return template.replace("{city}", city).replace("{country}", country);
  }

  function resolvePack(f) {
    if (!f || f.level === "world" || typeof LIFE === "undefined") return normalizePack(LIFE.world);
    if (f.level === "continent") return normalizePack(LIFE.continents[f.continent] || LIFE.world);
    if (f.water) return normalizePack(LIFE.waters[f.water] || LIFE.world);
    var country = f.countryId ? byId[f.countryId] : null;
    var k = f.continent || (country && country.k) || roughContinent(f.lon, f.lat);
    var biome = biomeKey(f.lon, f.lat, k);
    var base = (LIFE.biomes && LIFE.biomes[biome]) || (LIFE.continents && LIFE.continents[k]) || LIFE.world;
    if (f.city && LIFE.cities && LIFE.cities[f.city.id]) return normalizePack(LIFE.cities[f.city.id]);
    if (f.city) {
      var countryPack = country && LIFE.countries && LIFE.countries[country.id] && !f.far;
      var src = countryPack ? LIFE.countries[country.id] : base;
      return withPrefix(src, fill(UI.cityPrefix[0], f.city.en, country ? names(country.id).en : ""), fill(UI.cityPrefix[1], f.city.es, country ? names(country.id).es : ""));
    }
    if (country && LIFE.countries && LIFE.countries[country.id] && !f.far) return normalizePack(LIFE.countries[country.id]);
    if (country && f.far) {
      return withPrefix(base, fill(UI.farPrefix[0], "", names(country.id).en), fill(UI.farPrefix[1], "", names(country.id).es));
    }
    return normalizePack(base);
  }

  function placeTitle(f) {
    if (!f || f.level === "world") return li(["Earth", "La Tierra"]);
    if (f.city) return lang === "en" ? f.city.en : f.city.es;
    if (f.countryId) return nameOf(f.countryId);
    if (f.water) return waterName(f.water);
    if (f.continent) return contName(f.continent);
    return "";
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function wipe(n) {
    if (!n) return;
    while (n.firstChild) n.removeChild(n.firstChild);
  }

  function renderCards(host, list) {
    wipe(host);
    for (var i = 0; i < list.length; i++) {
      var s = list[i];
      var card = el("article", "card");
      var avatar = el("div", "avatar", s.e || "•");
      avatar.setAttribute("aria-hidden", "true");
      var body = el("div");
      body.appendChild(el("h4", null, lang === "en" ? s.n.en : s.n.es));
      body.appendChild(el("p", null, lang === "en" ? s.f.en : s.f.es));
      card.appendChild(avatar);
      card.appendChild(body);
      host.appendChild(card);
    }
  }

  function clearSearchInput() {
    var find = document.getElementById("find");
    var clr = document.getElementById("clearFind");
    if (find && find.value) find.value = "";
    if (clr) clr.hidden = true;
  }

  function setFocus(f) {
    focus = f;
    var key = [f.level, f.id || "", f.countryId || "", f.water || "", f.city ? f.city.id : ""].join("|");
    var changed = key !== focusKey;
    focusKey = key;
    renderChrome();
    if (changed) {
      panel.scrollTop = 0;
      var live = document.getElementById("live");
      if (live) live.textContent = placeTitle(f);
    }
  }

  function updateBackBtn() {
    var btn = document.getElementById("backBtn");
    if (!btn) return;
    if (!focus || focus.level === "world") {
      btn.hidden = true;
      btn.onclick = null;
      return;
    }
    btn.hidden = false;
    if (focus.level === "city" && focus.countryId && byId[focus.countryId]) {
      var cid = focus.countryId;
      btn.textContent = li(UI.backTo).replace("{name}", nameOf(cid));
      btn.onclick = function () { openCountry(cid); };
      return;
    }
    if (focus.level === "country" && focus.continent && CONT[focus.continent]) {
      var ck = focus.continent;
      btn.textContent = li(UI.backTo).replace("{name}", contName(ck));
      btn.onclick = function () { flyChip(ck); };
      return;
    }
    if (focus.water && SEA_PARENT[focus.water] && SEA_PARENT[focus.water] !== focus.water) {
      var pid = SEA_PARENT[focus.water];
      btn.textContent = li(UI.backTo).replace("{name}", waterName(pid));
      btn.onclick = function () { flyChip(pid); };
      return;
    }
    btn.textContent = li(UI.backTo).replace("{name}", li(UI.home));
    btn.onclick = showWorld;
  }

  function renderChrome() {
    paintSpinBtn();
    paintLinesBtn();
    if (mode === "layers") {
      fillLayerCopy();
      document.getElementById("hint").textContent = li(UI.hintL);
      document.getElementById("levelPill").textContent = li(UI.layersEyebrow);
      return;
    }
    var pack = resolvePack(focus);
    document.getElementById("levelPill").textContent = li(UI.level[focus.level] || UI.level.world);
    document.getElementById("hint").textContent = mode === "globe" ? li(UI.hintG) : li(UI.hintM);
    document.getElementById("eyebrow").textContent = li(UI.level[focus.level] || UI.level.world);
    document.getElementById("placeName").textContent = placeTitle(focus);
    document.getElementById("blurb").textContent = lang === "en" ? pack.blurb.en : pack.blurb.es;
    document.getElementById("animalHead").textContent = li(UI.animals);
    document.getElementById("plantHead").textContent = pack.water ? li(UI.algae) : li(UI.plants);
    var banner = document.getElementById("banner");
    banner.className = "banner " + (pack.kind || "world");
    wipe(banner);
    var shown = pack.animals.slice(0, 4);
    for (var i = 0; i < shown.length; i++) banner.appendChild(el("span", null, shown[i].e || ""));
    updateBackBtn();
    renderCards(document.getElementById("animals"), pack.animals);
    renderCards(document.getElementById("plants"), pack.plants);
    renderCrumbs();
    renderPicks();
    var chips = document.querySelectorAll("#chips .chip");
    for (var c = 0; c < chips.length; c++) {
      var id = chips[c].getAttribute("data-id");
      var on = false;
      if (id === "WORLD") {
        on = !focus || focus.level === "world";
      } else if (focus && focus.level !== "world") {
        if (focus.water === id || (focus.water && SEA_PARENT[focus.water] === id && !CHIP_WATER[focus.water])) on = true;
        else if (!focus.water && focus.continent === id) on = true;
      }
      chips[c].classList.toggle("is-on", on);
      chips[c].setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  function toneOf(country) {
    if (!country) return "#3EBc6C";
    if (country.parts && country.parts[0]) return country.parts[0].color;
    if (country.color) return country.color;
    return rgbFor(country.id, country.k || "AS");
  }

  function chipColor(id) {
    if (id === "WORLD") return "#2ea4f2";
    if (BASE[id]) {
      var c = BASE[id];
      return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")";
    }
    return CHIP_WATER[id] || "#1A9BF0";
  }

  function addCrumb(nav, label, fn, dotColor, isCurrent) {
    if (nav.firstChild) {
      var arr = el("span", "crumb-arrow", "›");
      arr.setAttribute("aria-hidden", "true");
      nav.appendChild(arr);
    }
    var b = el("button", isCurrent ? "is-current" : "");
    b.type = "button";
    if (dotColor) {
      var dot = el("span", "crumb-dot");
      dot.style.background = dotColor;
      b.appendChild(dot);
    }
    b.appendChild(el("span", null, label));
    b.addEventListener("click", function () { fn(); });
    nav.appendChild(b);
  }

  function renderCrumbs() {
    var nav = document.getElementById("crumbs");
    wipe(nav);
    var isWorld = !focus || focus.level === "world";
    addCrumb(nav, li(UI.home), showWorld, "#2ea4f2", isWorld);
    if (isWorld) return;
    if (focus.water) {
      var parent = SEA_PARENT[focus.water];
      var hasSub = focus.level !== "ocean" || !parent;
      if (parent && parent !== focus.water) {
        addCrumb(nav, waterName(parent), function () { flyChip(parent); }, chipColor(parent), !hasSub);
      }
      if (hasSub) {
        var wid = focus.water;
        var wf = focus;
        addCrumb(nav, waterName(wid), function () {
          if (CHIP_VIEW[wid]) flyChip(wid);
          else flyToView({ lon: wf.lon, lat: wf.lat, w: 20, h: 16, projection: wf.lat > 78 ? "stereoN" : (wf.lat < -68 ? "stereoS" : "equirect") }, wf);
        }, chipColor(wid), true);
      }
      return;
    }
    if (focus.continent && CONT[focus.continent]) {
      var ck = focus.continent;
      addCrumb(nav, contName(ck), function () { flyChip(ck); }, chipColor(ck), focus.level === "continent");
    }
    if (focus.countryId && focus.level !== "continent") {
      var id = focus.countryId;
      addCrumb(nav, nameOf(id), function () { openCountry(id); }, toneOf(byId[id]), focus.level === "country");
    }
    if (focus.city && focus.level === "city") {
      var city = focus.city;
      addCrumb(nav, lang === "en" ? city.en : city.es, function () { openCity(city); }, toneOf(byId[city.cc]), true);
    }
  }

  function pickButton(label, dotColor, isOn, onClick) {
    var b = el("button", isOn ? "is-on" : "");
    b.type = "button";
    if (dotColor) {
      var d = el("span", "pick-dot");
      d.style.background = dotColor;
      b.appendChild(d);
    }
    b.appendChild(el("span", null, label));
    b.addEventListener("click", onClick);
    return b;
  }

  function openCity(city) {
    if (!city) return;
    clearSearchInput();
    var c = byId[city.cc];
    var f = {
      level: "city",
      id: city.id,
      city: city,
      countryId: city.cc,
      continent: c ? continentAt(c, city.lon, city.lat) : roughContinent(city.lon, city.lat),
      lon: city.lon,
      lat: city.lat,
      far: c ? farFromHome(c, city.lon, city.lat) : false
    };
    var proj = city.lat < -68 ? "stereoS" : (city.lat > 78 ? "stereoN" : "equirect");
    flyToView({ lon: city.lon, lat: city.lat, w: 7.5, h: 6, projection: proj }, f);
  }

  function renderPicks() {
    var host = document.getElementById("picks");
    var head = document.getElementById("picksHead");
    var rawQ = (document.getElementById("find").value || "").trim();
    var clr = document.getElementById("clearFind");
    if (clr) clr.hidden = !rawQ;
    var q = fold(rawQ);
    wipe(host);

    if (q) {
      var results = [];
      // 1. Continents
      Object.keys(CONT).forEach(function (ck) {
        if (fold(CONT[ck][0]).indexOf(q) >= 0 || fold(CONT[ck][1]).indexOf(q) >= 0) {
          results.push({
            label: contName(ck),
            color: chipColor(ck),
            prio: fold(contName(ck)).indexOf(q) === 0 ? 0 : 1,
            act: function () { clearSearchInput(); flyChip(ck); }
          });
        }
      });
      // 2. Oceans, Seas, Lakes
      Object.keys(WATER).forEach(function (wk) {
        if (wk === "FRESH") return;
        if (fold(WATER[wk][0]).indexOf(q) >= 0 || fold(WATER[wk][1]).indexOf(q) >= 0) {
          results.push({
            label: waterName(wk),
            color: chipColor(wk),
            prio: fold(waterName(wk)).indexOf(q) === 0 ? 1 : 2,
            act: function () { clearSearchInput(); flyChip(wk); }
          });
        }
      });
      // 3. Countries
      for (var i = 0; i < countries.length; i++) {
        var c = countries[i];
        var n = names(c.id);
        var fe = fold(n.en), fs = fold(n.es);
        if (fe.indexOf(q) >= 0 || fs.indexOf(q) >= 0) {
          var disp = nameOf(c.id);
          results.push({
            label: disp,
            color: toneOf(c),
            prio: fold(disp).indexOf(q) === 0 ? 0 : 2,
            act: (function (cid) { return function () { clearSearchInput(); openCountry(cid); }; })(c.id)
          });
        }
      }
      // 4. Cities
      for (var ci = 0; ci < cities.length; ci++) {
        var ct = cities[ci];
        if (fold(ct.en).indexOf(q) >= 0 || fold(ct.es).indexOf(q) >= 0) {
          var cname = lang === "en" ? ct.en : ct.es;
          results.push({
            label: cname + " · " + nameOf(ct.cc),
            color: toneOf(byId[ct.cc]),
            prio: fold(cname).indexOf(q) === 0 ? 1 : 3,
            act: (function (cityObj) { return function () { openCity(cityObj); }; })(ct)
          });
        }
      }
      results.sort(function (a, b) {
        if (a.prio !== b.prio) return a.prio - b.prio;
        return a.label.localeCompare(b.label, lang === "es" ? "es" : "en");
      });
      if (head) head.textContent = li(UI.picksResults).replace("{n}", String(results.length));
      if (!results.length) {
        host.appendChild(el("p", "picks-empty", li(UI.noMatches)));
        return;
      }
      var shown = results.slice(0, 48);
      for (var r = 0; r < shown.length; r++) {
        host.appendChild(pickButton(shown[r].label, shown[r].color, false, shown[r].act));
      }
      return;
    }

    // Contextual menu when search is empty
    if (focus && (focus.level === "country" || focus.level === "city") && focus.countryId) {
      var cityList = (citiesByCountry[focus.countryId] || []).slice();
      if (cityList.length) {
        cityList.sort(function (a, b) {
          var an = lang === "en" ? a.en : a.es;
          var bn = lang === "en" ? b.en : b.es;
          return an.localeCompare(bn, lang === "es" ? "es" : "en");
        });
        if (head) head.textContent = li(UI.picksCities).replace("{name}", nameOf(focus.countryId)).replace("{n}", String(cityList.length));
        for (var j = 0; j < cityList.length; j++) {
          (function (city) {
            var isOn = !!(focus.city && focus.city.id === city.id);
            host.appendChild(pickButton(lang === "en" ? city.en : city.es, toneOf(byId[city.cc]), isOn, function () {
              openCity(city);
            }));
          })(cityList[j]);
        }
        return;
      }
    }

    if (focus && focus.water) {
      if (head) head.textContent = li(UI.picksWaters);
      var wKeys = ["PAC", "ATL", "IND", "ARC", "SOU", "MED", "CAR", "RED", "SCS", "COR", "NOR", "BLA", "CAS", "BAI", "GLK", "VIC", "TIT"];
      for (var w = 0; w < wKeys.length; w++) {
        (function (wk) {
          host.appendChild(pickButton(waterName(wk), chipColor(wk), focus.water === wk, function () { flyChip(wk); }));
        })(wKeys[w]);
      }
      return;
    }

    var targetCont = focus && focus.continent && CONT[focus.continent] ? focus.continent : null;
    if (targetCont) {
      var cItems = [];
      for (var k = 0; k < countries.length; k++) {
        if (countries[k].k === targetCont || (targetCont === "AS" && countries[k].id === "RUS") || (targetCont === "EU" && countries[k].id === "TUR")) {
          cItems.push(countries[k]);
        }
      }
      cItems.sort(function (a, b) { return nameOf(a.id).localeCompare(nameOf(b.id), lang === "es" ? "es" : "en"); });
      if (head) head.textContent = li(UI.picksCountries).replace("{name}", contName(targetCont)).replace("{n}", String(cItems.length));
      for (var m = 0; m < cItems.length; m++) {
        (function (country) {
          host.appendChild(pickButton(nameOf(country.id), toneOf(country), focus.countryId === country.id, function () {
            openCountry(country.id);
          }));
        })(cItems[m]);
      }
      return;
    }

    if (head) head.textContent = li(UI.picksFeatured);
    for (var f = 0; f < FEATURED.length; f++) {
      var fc = byId[FEATURED[f]];
      if (!fc) continue;
      (function (country) {
        host.appendChild(pickButton(nameOf(country.id), toneOf(country), false, function () {
          openCountry(country.id);
        }));
      })(fc);
    }
  }

  function chipLabel(id) {
    if (id === "WORLD") return li(UI.home);
    if (CONT[id] && id !== "IO") return contName(id);
    if (id === "PAC") return lang === "en" ? "Pacific" : "Pacífico";
    if (id === "ATL") return lang === "en" ? "Atlantic" : "Atlántico";
    if (id === "IND") return lang === "en" ? "Indian" : "Índico";
    if (id === "ARC") return lang === "en" ? "Arctic" : "Ártico";
    if (id === "SOU") return lang === "en" ? "Southern" : "Austral";
    if (id === "MED") return lang === "en" ? "Mediterranean" : "Mediterráneo";
    if (id === "CAR") return lang === "en" ? "Caribbean" : "Caribe";
    if (id === "RED") return lang === "en" ? "Red Sea" : "Mar Rojo";
    return id;
  }

  function makeChipEl(id, onClick) {
    var b = el("button", "chip");
    b.type = "button";
    b.setAttribute("data-id", id);
    var sw = el("span", "swatch");
    sw.style.background = chipColor(id);
    b.appendChild(sw);
    b.appendChild(el("span", "lab", chipLabel(id)));
    b.addEventListener("click", onClick);
    return b;
  }

  function buildChips() {
    var host = document.getElementById("chips");
    wipe(host);
    host.appendChild(makeChipEl("WORLD", function () { clearSearchInput(); showWorld(); }));
    var sep1 = el("span", "chip-sep");
    sep1.setAttribute("aria-hidden", "true");
    host.appendChild(sep1);
    for (var i = 0; i < CHIP_CONT_IDS.length; i++) {
      (function (id) {
        host.appendChild(makeChipEl(id, function () { clearSearchInput(); flyChip(id); }));
      })(CHIP_CONT_IDS[i]);
    }
    var sep2 = el("span", "chip-sep");
    sep2.setAttribute("aria-hidden", "true");
    host.appendChild(sep2);
    for (var j = 0; j < CHIP_WATER_IDS.length; j++) {
      (function (id) {
        host.appendChild(makeChipEl(id, function () { clearSearchInput(); flyChip(id); }));
      })(CHIP_WATER_IDS[j]);
    }
  }

  function refreshChipLabels() {
    var chips = document.querySelectorAll("#chips .chip");
    for (var i = 0; i < chips.length; i++) {
      var lab = chips[i].querySelector(".lab");
      if (lab) lab.textContent = chipLabel(chips[i].getAttribute("data-id"));
    }
  }

  function applyStatic() {
    document.documentElement.lang = lang;
    document.title = li(UI.title);
    document.getElementById("title").textContent = li(UI.title);
    document.getElementById("subtitle").textContent = li(UI.sub);
    document.getElementById("homeLab").textContent = li(UI.home);
    document.getElementById("homeBtn").setAttribute("aria-label", li(UI.homeAria));
    document.getElementById("zoomIn").setAttribute("aria-label", li(UI.zoomIn));
    document.getElementById("zoomOut").setAttribute("aria-label", li(UI.zoomOut));
    document.getElementById("findLab").textContent = li(UI.find);
    document.getElementById("find").setAttribute("placeholder", li(UI.ph));
    var clr = document.getElementById("clearFind");
    if (clr) clr.setAttribute("aria-label", li(UI.clearAria));
    var lc = document.getElementById("linesClose");
    if (lc) lc.setAttribute("aria-label", li(UI.closeAria));
    document.getElementById("credit").textContent = li(UI.credit);
    document.getElementById("langBtn").setAttribute("aria-label", li(UI.langAria));
    document.getElementById("chips").setAttribute("aria-label", li(UI.chipsAria));
    var spans = document.querySelectorAll("#langBtn span[data-l]");
    for (var i = 0; i < spans.length; i++) {
      spans[i].classList.toggle("is-on", spans[i].getAttribute("data-l") === lang);
    }
    refreshChipLabels();
    paintSpinBtn();
    paintLayersBtn();
    paintLinesBtn();
    paintSky();
    fillLines();
  }

  function fillLines() {
    var ids = ["linesTitle", "linesAxis", "linesPoles", "linesPar", "linesTrop", "linesPolar", "linesHemi"];
    for (var i = 0; i < ids.length; i++) {
      var node = document.getElementById(ids[i]);
      if (node) node.textContent = li(UI[ids[i]]);
    }
  }

  function paintLinesBtn() {
    var b = document.getElementById("linesBtn");
    var box = document.getElementById("lines");
    if (box) box.hidden = !linesOpen || mode === "layers";
    if (!b) return;
    b.textContent = li(UI.linesBtn);
    b.setAttribute("aria-label", li(UI.linesAria));
    b.setAttribute("aria-pressed", linesOpen ? "true" : "false");
  }

  function toggleLines(force) {
    linesOpen = typeof force === "boolean" ? force : !linesOpen;
    paintLinesBtn();
    if (linesOpen && panel) panel.scrollTop = 0;
    draw();
  }

  function paintSpinBtn() {
    var b = document.getElementById("spinBtn");
    if (!b) return;
    b.hidden = mode === "map";
    var on = mode === "layers" ? layerPlay : spinning;
    b.textContent = on ? li(UI.pause) : li(UI.spin);
    b.setAttribute("aria-label", on ? li(UI.pauseAria) : li(UI.spinAria));
    b.setAttribute("aria-pressed", on ? "false" : "true");
  }

  function paintLayersBtn() {
    var b = document.getElementById("layersBtn");
    if (!b) return;
    var on = mode === "layers";
    b.textContent = on ? li(UI.layersBack) : li(UI.layers);
    b.setAttribute("aria-label", on ? li(UI.layersBackAria) : li(UI.layersAria));
    b.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function shownLayer() {
    if (layerHold != null) return layerHold;
    if (!layerPlay) return layerFreeze;
    if (layerOpen < 1) return -1;
    return Math.floor(layerT / 2.4) % 4;
  }

  function syncLayerCards() {
    var idx = shownLayer();
    if (idx === layerShown) return;
    layerShown = idx;
    var cards = document.querySelectorAll("#layerList .layer-card");
    for (var i = 0; i < cards.length; i++) {
      var on = i === idx;
      cards[i].classList.toggle("is-on", on);
      if (on) cards[i].setAttribute("aria-current", "true");
      else cards[i].removeAttribute("aria-current");
    }
    var live = document.getElementById("live");
    if (live && idx >= 0 && idx < LAYERS.length) live.textContent = li(UI.layerName[LAYERS[idx].id]);
  }

  function fillLayerCopy() {
    var box = document.getElementById("layersBox");
    if (!box) return;
    document.getElementById("layersEyebrow").textContent = li(UI.layersEyebrow);
    document.getElementById("layersTitle").textContent = li(UI.layersTitle);
    document.getElementById("layersLead").textContent = li(UI.layersLead);
    var host = document.getElementById("layerList");
    wipe(host);
    for (var i = 0; i < LAYERS.length; i++) {
      (function (index) {
        var item = LAYERS[index];
        var card = el("button", "layer-card");
        card.type = "button";
        var dot = el("span", "layer-dot");
        dot.style.background = item.fill;
        var body = el("span", "layer-copy");
        body.appendChild(el("strong", null, li(UI.layerName[item.id])));
        body.appendChild(el("span", null, li(UI.layerFact[item.id])));
        card.appendChild(dot);
        card.appendChild(body);
        card.addEventListener("click", function () { selectLayer(index); });
        host.appendChild(card);
      })(i);
    }
    layerShown = -2;
    syncLayerCards();
  }

  function selectLayer(index) {
    if (mode !== "layers") return;
    layerHold = index;
    layerFreeze = index;
    layerPlay = false;
    paintSpinBtn();
    haltLayerLoop();
    layerShown = -2;
    draw();
    syncLayerCards();
  }

  function layerGeom() {
    var reserve = 92;
    var want = Math.min(150, Math.max(112, cssW * 0.26));
    var R = Math.min(cssH * 0.36, (cssW - want - reserve - 18) * 0.5);
    var narrow = cssW < 560 || R < 86;
    if (narrow) {
      var legendH = 58;
      var band = 108;
      R = Math.min((cssW - 28) * 0.42, Math.max(52, (cssH - legendH - band) * 0.5));
      var oy = R + 10;
      var limit = cssH - band - legendH - 6;
      if (oy + R > limit) oy = Math.max(R * 0.15 + 8, limit - R);
      return { R: R, ox: Math.min(cssW * 0.42, cssW - R - 12), oy: oy, a0: -0.75, a1: 1.05, narrow: true, labelX: 8, labelW: cssW - 16 };
    }
    var ox = R + 18;
    var labelX = ox + R + 16;
    return { R: R, ox: ox, oy: cy - 6, a0: -0.62, a1: 0.92, narrow: false, labelX: labelX, labelW: Math.max(96, cssW - reserve - labelX) };
  }

  function haltLayerLoop() {
    if (layerRaf) cancelAnimationFrame(layerRaf);
    layerRaf = 0;
    layerLast = 0;
  }

  function layerFrame(now) {
    layerRaf = 0;
    if (mode !== "layers") return;
    var dt = layerLast ? Math.min(0.12, (now - layerLast) / 1000) : 0;
    layerLast = now;
    var wasOpen = layerOpen >= 1;
    var before = shownLayer();
    if (dt > 0 && layerOpen < 1) layerOpen = Math.min(1, layerOpen + dt / 0.65);
    if (dt > 0 && layerPlay && layerHold == null && layerOpen >= 1) layerT += dt;
    if (dt > 0 && (!wasOpen || shownLayer() !== before)) {
      draw();
      syncLayerCards();
    }
    if (layerOpen < 1 || (layerPlay && layerHold == null)) layerRaf = requestAnimationFrame(layerFrame);
  }

  function kickLayerLoop() {
    if (layerRaf || mode !== "layers") return;
    layerLast = 0;
    layerRaf = requestAnimationFrame(layerFrame);
  }

  function hideHover() {
    if (hoverTip) hoverTip.hidden = true;
    canvas.classList.remove("can-pick");
    if (hoverCountryId || hoverCityId) {
      hoverCountryId = "";
      hoverCityId = "";
      if (mode === "map" && !tweening) draw();
    }
  }

  function enterLayers() {
    if (mode === "layers") return;
    hideHover();
    stopTween();
    haltSpinLoop();
    modeBefore = mode;
    mode = "layers";
    layerOpen = reduced ? 1 : 0;
    layerT = 0;
    layerHold = null;
    layerFreeze = reduced ? -1 : 0;
    layerPlay = !reduced;
    layerShown = -2;
    document.body.classList.add("show-layers");
    document.getElementById("layersBox").hidden = false;
    fillLayerCopy();
    paintLayersBtn();
    paintSpinBtn();
    paintLinesBtn();
    document.getElementById("hint").textContent = li(UI.hintL);
    document.getElementById("levelPill").textContent = li(UI.layersEyebrow);
    var live = document.getElementById("live");
    if (live) live.textContent = li(UI.layersTitle);
    panel.scrollTop = 0;
    draw();
    kickLayerLoop();
  }

  function closeLayers(resumeSpin) {
    if (mode !== "layers") return;
    haltLayerLoop();
    mode = modeBefore === "map" ? "map" : "globe";
    document.body.classList.remove("show-layers");
    var box = document.getElementById("layersBox");
    if (box) box.hidden = true;
    paintLayersBtn();
    paintSpinBtn();
    paintLinesBtn();
    if (focus) renderChrome();
    draw();
    if (resumeSpin && mode === "globe") kickSpin();
  }

  function hitLayer(x, y) {
    if (!layerView) return null;
    var boxes = layerView.boxes || [];
    for (var i = 0; i < boxes.length; i++) {
      var bx = boxes[i];
      if (x >= bx.x && x <= bx.x + bx.w && y >= bx.y && y <= bx.y + bx.h) return bx.idx;
    }
    if (layerView.open < 0.45) return null;
    var dx = x - layerView.ox;
    var dy = y - layerView.oy;
    var dist = Math.hypot(dx, dy);
    var R = layerView.R;
    if (dist > R + 8) return null;
    if (dist <= R * 0.19) return 3;
    var ang = Math.atan2(dy, dx);
    if (ang < layerView.a0 || ang > layerView.a1) return null;
    var t = dist / R;
    if (t >= 0.92) return 0;
    if (t >= 0.55) return 1;
    return 2;
  }

  function haltSpinLoop() {
    if (spinRaf) cancelAnimationFrame(spinRaf);
    spinRaf = 0;
    lastSpin = 0;
  }

  function spinFrame(now) {
    spinRaf = 0;
    if (!spinning || mode !== "globe" || tweening) return;
    var dt = lastSpin ? Math.min(0.12, (now - lastSpin) / 1000) : 0;
    lastSpin = now;
    if (dt > 0) {
      // Prograde West-to-East Earth rotation (continents move Left -> Right toward sunrise/noon)
      rotLon = normLon(rotLon - 8.5 * dt);
      // Prograde counter-clockwise 3D lunar orbit around Earth
      if (moonOrbitDeg == null) moonOrbitDeg = moonGeo(new Date()).elong;
      moonOrbitDeg = wrap360(moonOrbitDeg + 7.5 * dt);
      sunAnimT += dt;
      draw();
    }
    spinRaf = requestAnimationFrame(spinFrame);
  }

  function kickSpin() {
    if (spinRaf || !spinning || mode !== "globe" || tweening) return;
    lastSpin = 0;
    spinRaf = requestAnimationFrame(spinFrame);
  }

  function setLang(next, save) {
    if (next !== "en" && next !== "es") return;
    lang = next;
    applyStatic();
    if (focus) renderChrome();
    draw();
    if (save) {
      try { localStorage.setItem("tierra-lang", lang); } catch (err) { /* private mode */ }
    }
  }

  function stopTween() {
    tweenGen++;
    tweening = false;
  }

  function ease(u) {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }

  function flyToView(view, focusNow) {
    if (mode === "layers") closeLayers(false);
    hideHover();
    stopTween();
    haltSpinLoop();
    var lon = normLon(view.lon);
    var lat = view.lat;
    var targetProj = view.projection || (lat > 78 ? "stereoN" : lat < -68 ? "stereoS" : "equirect");
    var wSpan = view.w != null ? view.w : (view.span || 30);
    var hSpan = view.h != null ? view.h : (wSpan * 0.72);
    var targetScale = fitScale(wSpan, hSpan, lat, targetProj);
    if (focusNow) setFocus(focusNow);
    var alive = (function () {
      var gen = ++tweenGen;
      tweening = true;
      return function () { return gen === tweenGen; };
    })();
    if (reduced) {
      mode = "map";
      projection = targetProj;
      camLon = lon;
      camLat = targetProj === "equirect" ? clamp(lat, -82, 82) : lat;
      scale = targetScale;
      tweening = false;
      renderChrome();
      draw();
      return;
    }
    var fromGlobe = mode === "globe";
    var startLon = fromGlobe ? rotLon : camLon;
    var startLat = fromGlobe ? rotLat : camLat;
    var startZoom = globeZoom;
    var startScale = fromGlobe ? Math.max(0.2, globeRadius() * RAD) : scale;
    var phase = fromGlobe ? 0 : 1;
    var t0 = performance.now();
    function frame(now) {
      if (!alive()) return;
      var dur = phase === 0 ? 360 : 440;
      var u = clamp((now - t0) / dur, 0, 1);
      var e = ease(u);
      if (phase === 0) {
        mode = "globe";
        rotLon = normLon(startLon + angDelta(startLon, lon) * e);
        rotLat = startLat + (clamp(lat, -62, 62) - startLat) * e;
        globeZoom = clamp(startZoom + (1.78 - startZoom) * e, 0.9, 1.88);
        if (u >= 1) {
          mode = "map";
          projection = targetProj;
          camLon = rotLon;
          camLat = rotLat;
          scale = Math.max(0.2, globeRadius() * RAD);
          phase = 1;
          startLon = camLon;
          startLat = camLat;
          startScale = scale;
          t0 = now;
          paintSpinBtn();
        }
      } else {
        mode = "map";
        projection = targetProj;
        camLon = normLon(startLon + angDelta(startLon, lon) * e);
        var latTo = targetProj === "equirect" ? clamp(lat, -82, 82) : lat;
        camLat = startLat + (latTo - startLat) * e;
        var ratio = targetScale / Math.max(0.0001, startScale);
        scale = startScale * Math.pow(ratio, e);
        if (u >= 1) {
          tweening = false;
          if (focusNow) {
            renderChrome();
          } else {
            var c = centerOfView();
            setFocus(describe(c.lon, c.lat, currentSpan()));
          }
          draw();
          return;
        }
      }
      draw();
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function flyToPoint(lon, lat, span, focusNow, proj) {
    flyToView({ lon: lon, lat: lat, w: span, h: span * 0.72, span: span, projection: proj }, focusNow);
  }

  function showWorld() {
    if (mode === "layers") closeLayers(false);
    hideHover();
    stopTween();
    haltSpinLoop();
    setFocus({ level: "world", id: "world", lon: normLon(rotLon), lat: rotLat });
    if (reduced) {
      mode = "globe";
      projection = "equirect";
      rotLon = -30;
      rotLat = 15;
      globeZoom = 1;
      renderChrome();
      draw();
      kickSpin();
      return;
    }
    var alive = (function () {
      var gen = ++tweenGen;
      tweening = true;
      return function () { return gen === tweenGen; };
    })();
    var startMode = mode;
    var startScale = scale;
    var startLon = mode === "globe" ? rotLon : camLon;
    var startLat = mode === "globe" ? rotLat : camLat;
    var startZoom = globeZoom;
    var phase = mode === "map" ? 0 : 1;
    var t0 = performance.now();
    function frame(now) {
      if (!alive()) return;
      var u = clamp((now - t0) / 400, 0, 1);
      var e = ease(u);
      if (phase === 0) {
        mode = "map";
        scale = startScale + (minScale() * 1.12 - startScale) * e;
        if (u >= 1) {
          mode = "globe";
          rotLon = normLon(camLon);
          rotLat = clamp(camLat, -62, 62);
          var R = scale * DEG;
          globeZoom = clamp(R / globeBaseR(), 0.9, 1.7);
          phase = 1;
          startLon = rotLon;
          startLat = rotLat;
          startZoom = globeZoom;
          t0 = now;
          paintSpinBtn();
        }
      } else {
        mode = "globe";
        projection = "equirect";
        rotLon = normLon(startLon + angDelta(startLon, -30) * e);
        rotLat = startLat + (15 - startLat) * e;
        globeZoom = startZoom + (1 - startZoom) * e;
        if (u >= 1) {
          tweening = false;
          rotLon = -30;
          rotLat = 15;
          globeZoom = 1;
          setFocus({ level: "world", id: "world", lon: -30, lat: 15 });
          draw();
          kickSpin();
          return;
        }
      }
      draw();
      requestAnimationFrame(frame);
    }
    if (startMode === "globe") phase = 1;
    requestAnimationFrame(frame);
  }

  function flyChip(id) {
    var v = CHIP_VIEW[id];
    if (!v) return;
    var focusNow;
    if (CONT[id]) focusNow = { level: "continent", id: id, continent: id, lon: v.lon, lat: v.lat };
    else {
      var level = LAKES[id] ? "lake" : (SEAS[id] ? "sea" : "ocean");
      focusNow = { level: level, id: id, water: id, lon: v.lon, lat: v.lat };
    }
    flyToView(v, focusNow);
  }

  function openCountry(id, optPart, clickLon, clickLat) {
    var country = byId[id];
    if (!country) return;
    clearSearchInput();
    var isFar = false;
    var viewLon = country.label.lon;
    var viewLat = country.label.lat;
    if (clickLon != null && clickLat != null && farFromHome(country, clickLon, clickLat)) {
      isFar = true;
      viewLon = clickLon;
      viewLat = clickLat;
    }
    var focusNow = {
      level: "country",
      id: id,
      countryId: id,
      continent: isFar ? continentAt(country, viewLon, viewLat) : (country.id === "RUS" ? "EU" : (country.k || "AS")),
      lon: viewLon,
      lat: viewLat,
      far: isFar
    };
    if (country.dot) {
      flyToView({ lon: country.label.lon, lat: country.label.lat, w: 4.5, h: 3.8, projection: "equirect" }, focusNow);
      return;
    }
    if (country.id === "ATA") {
      flyToView({ lon: 0, lat: -89.5, w: 48, h: 48, projection: "stereoS" }, focusNow);
      return;
    }
    var bb = isFar && optPart ? optPart.bb : country.homeBB;
    var cxLon = normLon((bb.x0 + bb.x1) / 2);
    var cyLat = (bb.y0 + bb.y1) / 2;
    var w = Math.max(2.2, (bb.x1 - bb.x0) * 1.24);
    var h = Math.max(2.0, (bb.y1 - bb.y0) * 1.24);
    if (w > 130) w = 122;
    if (h > 85) h = 76;
    var proj = cyLat < -68 ? "stereoS" : (cyLat > 78 ? "stereoN" : "equirect");
    flyToView({ lon: cxLon, lat: cyLat, w: w, h: h, projection: proj }, focusNow);
  }

  function openHit(lon, lat) {
    var span = currentSpan();
    var ppd = Math.max(0.2, pxPerDeg());
    if (span < 48 || (focus && focus.countryId)) {
      var cityRadius = Math.min(2.2, 16 / ppd);
      var city = nearestCity(lon, lat, cityRadius);
      if (city && (span < 48 || (focus && focus.countryId === city.cc))) {
        openCity(city);
        return;
      }
    }
    if (span < 35) {
      var dot = nearestDot(lon, lat, Math.min(2.0, 15 / ppd));
      if (dot) { openCountry(dot.id); return; }
    }
    var hit = hitCountry(lon, lat);
    if (hit) {
      openCountry(hit.country.id, hit.part, lon, lat);
      return;
    }
    var water = waterId(lon, lat);
    if (CHIP_VIEW[water]) {
      flyChip(water);
      return;
    }
    var level = LAKES[water] ? "lake" : (SEAS[water] ? "sea" : "ocean");
    var wSpan = SEAS[water] || LAKES[water] ? 24 : 72;
    flyToView({
      lon: lon,
      lat: lat,
      w: wSpan,
      h: wSpan * 0.75,
      projection: lat > 78 ? "stereoN" : (lat < -68 ? "stereoS" : "equirect")
    }, { level: level, id: water, water: water, lon: lon, lat: lat });
  }

  function enterMapFromGlobe() {
    var R = globeRadius();
    mode = "map";
    projection = rotLat > 74 ? "stereoN" : rotLat < -64 ? "stereoS" : "equirect";
    camLon = normLon(rotLon);
    camLat = clamp(rotLat, -82, 82);
    scale = Math.max(minScale() * 1.08, R * RAD);
    haltSpinLoop();
    paintSpinBtn();
    document.getElementById("hint").textContent = li(UI.hintM);
  }

  function leaveMapToGlobe() {
    mode = "globe";
    projection = "equirect";
    rotLon = normLon(camLon);
    rotLat = clamp(camLat, -62, 62);
    var R = scale * DEG;
    globeZoom = clamp(R / globeBaseR(), 0.9, 1.72);
    setFocus({ level: "world", id: "world", lon: rotLon, lat: rotLat });
    paintSpinBtn();
    document.getElementById("hint").textContent = li(UI.hintG);
    kickSpin();
  }

  function zoomBy(factor, x, y) {
    if (mode === "layers") return;
    stopTween();
    if (x == null) { x = cx; y = cy; }
    if (mode === "globe") {
      var R = Math.max(20, globeRadius());
      var hit = unprojectDisc((x - cx) / R, (cy - y) / R);
      globeZoom = clamp(globeZoom * factor, 0.9, 2.02);
      if (hit && factor > 1 && globeZoom > 1.15) {
        rotLon = normLon(rotLon + angDelta(rotLon, hit.lon) * 0.16);
        rotLat = clamp(rotLat + (hit.lat - rotLat) * 0.16, -62, 62);
      }
      if (globeZoom >= 1.95 && factor > 1) enterMapFromGlobe();
    } else {
      var before = screenToLonLat(x, y);
      scale = clamp(scale * factor, minScale() * 0.96, maxScale());
      if (scale <= minScale() && factor < 1) {
        leaveMapToGlobe();
      } else if (before && projection === "equirect") {
        camLat = clamp(before.lat + (y - cy) / scale, -82, 82);
        camLon = normLon(before.lon - (x - cx) / (scale * eqCos()));
        if (camLat > 76 && currentSpan() < 70) projection = "stereoN";
        if (camLat < -68 && currentSpan() < 80) projection = "stereoS";
      } else if (before) {
        var dx = x - cx;
        var north = cy - y;
        var distDeg = Math.hypot(dx, north) / scale;
        var bearing = Math.atan2(dx, north);
        var center = travel(before.lat, before.lon, bearing + Math.PI, distDeg);
        camLat = center.lat;
        camLon = center.lon;
        if (projection === "stereoS" && camLat > -56) projection = "equirect";
        if (projection === "stereoN" && camLat < 58) projection = "equirect";
      }
    }
    draw();
    if (mode === "globe") kickSpin();
  }

  function viewBox() {
    if (projection !== "equirect") {
      var reach = Math.hypot(cssW, cssH) / 2 / Math.max(0.05, scale) + 4;
      if (Math.abs(camLat) > 65) return { lon0: -540, lon1: 540, lat0: camLat - reach, lat1: camLat + reach };
      var halfLon = reach / Math.max(0.28, Math.cos(camLat * RAD));
      return { lon0: camLon - halfLon, lon1: camLon + halfLon, lat0: camLat - reach, lat1: camLat + reach };
    }
    var hw = cssW / 2 / (scale * eqCos()) + 2;
    var hh = cssH / 2 / scale + 2;
    return { lon0: camLon - hw, lon1: camLon + hw, lat0: camLat - hh, lat1: camLat + hh };
  }

  function bboxHits(bb, view) {
    if (bb.y1 < view.lat0 || bb.y0 > view.lat1) return false;
    for (var s = -360; s <= 360; s += 360) {
      if (bb.x0 <= view.lon1 + s && bb.x1 >= view.lon0 + s) return true;
    }
    return false;
  }

  function projectRaw(lon, lat) {
    return { x: cx + (lon - camLon) * scale * eqCos(), y: cy - (lat - camLat) * scale };
  }

  function traceProjected(ring, shift) {
    var prev = null;
    var prevX = 0;
    var started = false;
    var broke = false;
    var any = false;
    var off = shift || 0;
    var useRaw = projection === "equirect";
    var jump = Math.max(110, cssW * 0.55);
    for (var i = 0; i < ring.length; i++) {
      var raw = ring[i][0];
      var lon = raw + off;
      var lat = ring[i][1];
      if (prev !== null && Math.abs(raw - prev) > 40) {
        started = false;
        broke = true;
      }
      var p = useRaw ? projectRaw(lon, lat) : projectMap(raw, lat);
      if (!p || !isFinite(p.x) || !isFinite(p.y)) {
        started = false;
        broke = true;
        prev = raw;
        continue;
      }
      if (started && Math.abs(p.x - prevX) > jump) {
        started = false;
        broke = true;
      }
      if (!started) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
      started = true;
      any = true;
      prevX = p.x;
      prev = raw;
    }
    if (any && !broke) ctx.closePath();
    return any;
  }

  function tracePart(part) {
    var any = false;
    if (projection !== "equirect") {
      for (var r = 0; r < part.rings.length; r++) {
        if (traceProjected(part.rings[r], 0)) any = true;
      }
      return any;
    }
    var view = viewBox();
    for (var s = -360; s <= 360; s += 360) {
      if (part.bb.x1 + s < view.lon0 || part.bb.x0 + s > view.lon1) continue;
      if (part.bb.y1 < view.lat0 || part.bb.y0 > view.lat1) continue;
      for (var r2 = 0; r2 < part.rings.length; r2++) {
        if (traceProjected(part.rings[r2], s)) any = true;
      }
    }
    return any;
  }

  function strokeCoast(part, color, width) {
    ctx.beginPath();
    var shifts = projection === "equirect" ? [-360, 0, 360] : [0];
    var view = projection === "equirect" ? viewBox() : null;
    for (var s = 0; s < shifts.length; s++) {
      var off = shifts[s];
      if (view && (part.bb.x1 + off < view.lon0 || part.bb.x0 + off > view.lon1 || part.bb.y1 < view.lat0 || part.bb.y0 > view.lat1)) continue;
      for (var r = 0; r < part.rings.length; r++) {
        var ring = part.rings[r];
        var prev = null;
        var started = false;
        for (var k = 0; k < ring.length; k++) {
          var lon = ring[k][0];
          var lat = ring[k][1];
          var jump = false;
          if (prev) {
            if (Math.abs(lat - prev[1]) > 13 || Math.abs(lon - prev[0]) > 28) jump = true;
            var edgeA = Math.abs(Math.abs(normLon(lon)) - 180);
            var edgeB = Math.abs(Math.abs(normLon(prev[0])) - 180);
            if (edgeA < 1.5 && edgeB < 1.5 && Math.abs(lat - prev[1]) > 1) jump = true;
            if (lat <= -89.5 && prev[1] <= -89.5) jump = true;
          }
          var p = projection === "equirect" ? projectRaw(lon + off, lat) : projectMap(lon, lat);
          if (!p || jump || !isFinite(p.x) || !isFinite(p.y)) {
            started = false;
            prev = ring[k];
            continue;
          }
          if (!started) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
          started = true;
          prev = ring[k];
        }
      }
    }
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function strokeParts(parts, color, width) {
    for (var i = 0; i < parts.length; i++) strokeCoast(parts[i], color, width);
  }

  var labelBoxes = [];
  function drawLabel(text, x, y, ice, priority) {
    if (x < 10 || y < 14 || x > cssW - 10 || y > cssH - 12) return false;
    var w = ctx.measureText(text).width;
    var b = { x: x - w / 2 - 4, y: y - 11, w: w + 8, h: 20 };
    if (b.x < 4 || b.y < 4 || b.x + b.w > cssW - 4 || b.y + b.h > cssH - 4) return false;
    if (!priority) {
      for (var i = 0; i < labelBoxes.length; i++) {
        var o = labelBoxes[i];
        if (b.x < o.x + o.w && b.x + b.w > o.x && b.y < o.y + o.h && b.y + b.h > o.y) return false;
      }
    }
    labelBoxes.push(b);
    ctx.lineWidth = 3.8;
    ctx.lineJoin = "round";
    ctx.strokeStyle = ice ? "rgba(255,255,255,0.92)" : "rgba(6,20,34,0.88)";
    ctx.fillStyle = ice ? "#102838" : "#ffffff";
    ctx.strokeText(text, x, y);
    ctx.fillText(text, x, y);
    return true;
  }

  function phase8Label(elong) {
    var idx = Math.floor(((wrap360(elong) + 22.5) % 360) / 45);
    return li(UI.phase8[idx] || UI.phase8[0]);
  }

  function computeOrbitRadius(R, baseMoonR) {
    var maxFit = (cssW * 0.5 - baseMoonR - 10) * 0.82;
    return Math.max(R + baseMoonR + 12, Math.min(R * 1.33, maxFit));
  }

  function moonOrbitPoint3D(elongDeg, declDeg, rlRad) {
    var a = elongDeg * RAD;
    var tiltSun = (declDeg * 0.28) * RAD;
    // Camera views the lunar orbital plane from ~42 deg above so the back pass (90 deg)
    // skims behind Earth's upper limb (true 3D occlusion without vanishing completely!)
    var viewPitch = clamp(rlRad + 0.48, -0.85, 0.92);
    var mx = Math.cos(a);
    var mz = -Math.sin(a);
    var my = Math.cos(a) * Math.sin(tiltSun);
    return {
      x: mx,
      y: my * Math.cos(viewPitch) - mz * Math.sin(viewPitch),
      z: my * Math.sin(viewPitch) + mz * Math.cos(viewPitch)
    };
  }

  function computeSun3D(declDeg, R, orbitR, sunR) {
    var d = declDeg * RAD;
    var rl = rotLat * RAD;
    var Sx = Math.cos(d);
    var Sy = Math.sin(d) * Math.cos(rl);
    var Sz = Math.sin(d) * Math.sin(rl);
    var minX = cx + Math.max(orbitR + sunR * 1.85 + 14, R * 1.56);
    var maxX = cssW - sunR * 1.7 - 8;
    var x = maxX >= cx + R + sunR + 8 ? clamp(minX, cx + R + sunR + 8, maxX) : Math.min(cssW - sunR - 4, cx + R + sunR + 10);
    var y = clamp(cy - Sy * R * 1.04, sunR * 1.7 + 8, cssH - sunR * 1.7 - 20);
    return { x: x, y: y, Sx: Sx, Sy: Sy, Sz: Sz };
  }

  function computeMoon3D(elongDeg, declDeg, R, baseMoonR) {
    var orbitR = computeOrbitRadius(R, baseMoonR);
    var pt = moonOrbitPoint3D(elongDeg, declDeg, rotLat * RAD);
    var x = cx + pt.x * orbitR;
    var y = cy - pt.y * orbitR;
    var r = baseMoonR * (1 + pt.z * 0.13);
    var distCenter = Math.hypot(x - cx, y - cy);
    return {
      x: x,
      y: y,
      r: r,
      z: pt.z,
      orbitR: orbitR,
      occluded: pt.z < 0 && distCenter < R - r * 0.3
    };
  }

  function drawMoonOrbitArc(frontHalf, declDeg, orbitR, alpha) {
    if (alpha <= 0.02) return;
    var rl = rotLat * RAD;
    ctx.save();
    ctx.globalAlpha = alpha * (frontHalf ? 0.36 : 0.20);
    ctx.strokeStyle = frontHalf ? "#9ad8ff" : "#6ea8d0";
    ctx.lineWidth = frontHalf ? 1.5 : 1.2;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    var started = false;
    for (var deg = 0; deg <= 360; deg += 4) {
      var pt = moonOrbitPoint3D(deg, declDeg, rl);
      var isFront = pt.z >= 0;
      if (isFront !== frontHalf) {
        started = false;
        continue;
      }
      var px = cx + pt.x * orbitR;
      var py = cy - pt.y * orbitR;
      if (!started) {
        ctx.moveTo(px, py);
        started = true;
      } else {
        ctx.lineTo(px, py);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  function traceLatLine(project, lat, step) {
    ctx.beginPath();
    var started = false;
    var prev = null;
    for (var lon = -180; lon <= 180; lon += step) {
      var p = project(lon, lat);
      if (!p || p.x < -40 || p.y < -40 || p.x > cssW + 40 || p.y > cssH + 40) {
        started = false;
        prev = null;
        continue;
      }
      if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) > 64) started = false;
      if (!started) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
      started = true;
      prev = p;
    }
  }

  function traceLonLine(project, lon, step) {
    ctx.beginPath();
    var started = false;
    var prev = null;
    for (var lat = -80; lat <= 80; lat += step) {
      var p = project(lon, lat);
      if (!p || p.x < -40 || p.y < -40 || p.x > cssW + 40 || p.y > cssH + 40) {
        started = false;
        prev = null;
        continue;
      }
      if (prev && Math.hypot(p.x - prev.x, p.y - prev.y) > 64) started = false;
      if (!started) ctx.moveTo(p.x, p.y);
      else ctx.lineTo(p.x, p.y);
      started = true;
      prev = p;
    }
  }

  function strokeImaginary(build, color, width, dashed) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    if (dashed) ctx.setLineDash([6, 5]);
    build();
    ctx.strokeStyle = "rgba(4, 16, 24, 0.78)";
    ctx.lineWidth = width + 2;
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  }

  function paintAxis(R) {
    var extra = 24;
    var y0 = cy - R - extra;
    var y1 = cy + R + extra;
    ctx.save();
    ctx.lineCap = "round";
    ctx.setLineDash([2, 7]);
    ctx.beginPath();
    ctx.moveTo(cx, y0);
    ctx.lineTo(cx, y1);
    ctx.strokeStyle = "rgba(4, 16, 24, 0.75)";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, y0);
    ctx.lineTo(cx, y1);
    ctx.strokeStyle = "#fff1b0";
    ctx.lineWidth = 2.2;
    ctx.stroke();
    var c = Math.cos(rotLat * RAD);
    var yPole = rotLat >= 0 ? cy - c * R : cy + c * R;
    ctx.setLineDash([]);
    ctx.beginPath();
    ctx.arc(cx, yPole, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = "#fff6c8";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "#143028";
    ctx.stroke();
    ctx.restore();
  }

  function paintGlobeGuides(R) {
    if (!linesOpen || R < 70) return;
    function project(lon, lat) { return projectGlobe(lon, lat); }
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R - 1, 0, Math.PI * 2);
    ctx.clip();
    strokeImaginary(function () { traceLatLine(project, 0, 3); }, "#ffe08a", 1.7, true);
    strokeImaginary(function () { traceLatLine(project, GUIDE_TROP, 3); }, "#f0c14a", 1.5, true);
    strokeImaginary(function () { traceLatLine(project, -GUIDE_TROP, 3); }, "#f0c14a", 1.5, true);
    strokeImaginary(function () { traceLatLine(project, GUIDE_POLAR, 3); }, "#7ecbff", 1.8, true);
    strokeImaginary(function () { traceLatLine(project, -GUIDE_POLAR, 3); }, "#7ecbff", 1.8, true);
    strokeImaginary(function () { traceLonLine(project, 0, 2); }, "#3ddec8", 1.6, false);
    ctx.restore();
    paintAxis(R);
  }

  function labelOnGlobe(lon, lat, text) {
    var p = projectGlobe(lon, lat);
    if (!p || p.z < 0.1) return;
    var y = p.y;
    if (lat < -60) y -= 12;
    drawLabel(text, p.x, y, lat < -60, false);
  }

  function labelGlobeGuides(R) {
    if (!linesOpen || R < 70) return;
    ctx.font = "700 12px Segoe UI, Trebuchet MS, sans-serif";
    var lon = normLon(rotLon + 18);
    labelOnGlobe(lon, 0, li(UI.mark.equator));
    labelOnGlobe(lon, GUIDE_TROP, li(UI.mark.cancer));
    labelOnGlobe(lon, -GUIDE_TROP, li(UI.mark.capricorn));
    labelOnGlobe(rotLon, GUIDE_POLAR, li(UI.mark.arctic));
    labelOnGlobe(rotLon, -GUIDE_POLAR, li(UI.mark.antarctic));
    labelOnGlobe(0, clamp(rotLat + 8, -50, 50), li(UI.mark.greenwich));
    var northFront = rotLat >= 0;
    var yFar = northFront ? cy + R + 16 : cy - R - 16;
    var yTip = northFront ? cy - R - 14 : cy + R + 14;
    drawLabel(northFront ? li(UI.mark.north) : li(UI.mark.south), cx - 72, yTip, false, false);
    drawLabel(northFront ? li(UI.mark.south) : li(UI.mark.north), cx, yFar, false, false);
    drawLabel(li(UI.mark.axis), cx + 50, yTip, false, false);
  }

  function paintMapGuides() {
    if (!linesOpen) return;
    function project(lon, lat) { return projectMap(lon, lat); }
    strokeImaginary(function () { traceLatLine(project, 0, 2); }, "#ffe08a", 1.6, true);
    strokeImaginary(function () { traceLatLine(project, GUIDE_TROP, 2); }, "#f0c14a", 1.4, true);
    strokeImaginary(function () { traceLatLine(project, -GUIDE_TROP, 2); }, "#f0c14a", 1.4, true);
    strokeImaginary(function () { traceLatLine(project, GUIDE_POLAR, 2); }, "#7ecbff", 1.4, true);
    strokeImaginary(function () { traceLatLine(project, -GUIDE_POLAR, 2); }, "#7ecbff", 1.4, true);
    strokeImaginary(function () { traceLonLine(project, 0, 2); }, "#3ddec8", 1.5, false);
  }

  function labelMapGuides() {
    if (!linesOpen) return;
    ctx.font = "700 12px Segoe UI, Trebuchet MS, sans-serif";
    function at(lon, lat, text, ice) {
      var p = projectMap(lon, lat);
      if (!p || p.x < 16 || p.y < 14 || p.x > cssW - 16 || p.y > cssH - 14) return;
      drawLabel(text, p.x, p.y, ice, false);
    }
    at(camLon, 0, li(UI.mark.equator), false);
    at(camLon, GUIDE_TROP, li(UI.mark.cancer), false);
    at(camLon, -GUIDE_TROP, li(UI.mark.capricorn), false);
    at(camLon, GUIDE_POLAR, li(UI.mark.arctic), false);
    at(camLon, -GUIDE_POLAR, li(UI.mark.antarctic), true);
    at(0, clamp(camLat, -55, 55), li(UI.mark.greenwich), false);
  }

  function fillMoonPhase(radius, elong, g) {
    var a = wrap360(elong) * RAD;
    var limb = Math.cos(a);
    g.save();
    g.beginPath();
    g.arc(0, 0, radius, 0, Math.PI * 2);
    g.clip();
    g.fillStyle = "#1b2836";
    g.fillRect(-radius - 1, -radius - 1, radius * 2 + 2, radius * 2 + 2);
    g.fillStyle = "#f6f3ec";
    g.beginPath();
    if (a <= Math.PI) {
      g.arc(0, 0, radius, -Math.PI / 2, Math.PI / 2, false);
      g.ellipse(0, 0, Math.max(0.35, Math.abs(limb) * radius), radius, 0, Math.PI / 2, -Math.PI / 2, limb > 0);
    } else {
      g.arc(0, 0, radius, Math.PI / 2, -Math.PI / 2, false);
      g.ellipse(0, 0, Math.max(0.35, Math.abs(limb) * radius), radius, 0, -Math.PI / 2, Math.PI / 2, limb > 0);
    }
    g.fill();
    g.restore();
  }

  function spriteCanvas(css) {
    var px = Math.max(8, Math.round(css * viewDpr));
    var cvs = document.createElement("canvas");
    cvs.width = px;
    cvs.height = px;
    var g = cvs.getContext("2d");
    g.setTransform(px / css, 0, 0, px / css, 0, 0);
    g.translate(css / 2, css / 2);
    return { canvas: cvs, g: g, css: css };
  }

  function ensureSunDisc(radius) {
    var rq = Math.round(radius * 2) / 2;
    if (sunSprite && sunSprite.r === rq && sunSprite.dpr === viewDpr) return sunSprite;
    var css = Math.ceil((rq + 2) * 2);
    var made = spriteCanvas(css);
    var glow = made.g.createRadialGradient(-rq * 0.25, -rq * 0.28, rq * 0.08, 0, 0, rq);
    glow.addColorStop(0, "#fffdf0");
    glow.addColorStop(0.38, "#ffe27a");
    glow.addColorStop(0.78, "#f5a623");
    glow.addColorStop(1, "#e06d12");
    made.g.beginPath();
    made.g.arc(0, 0, rq, 0, Math.PI * 2);
    made.g.fillStyle = glow;
    made.g.fill();
    sunSprite = { canvas: made.canvas, r: rq, dpr: viewDpr, css: css };
    return sunSprite;
  }

  function ensureMoonRockSprite(radius) {
    var rq = Math.round(radius * 2) / 2;
    if (moonRockSprite && moonRockSprite.r === rq && moonRockSprite.dpr === viewDpr) return moonRockSprite;
    var css = Math.ceil((rq + 2) * 2);
    var made = spriteCanvas(css);
    var g = made.g;
    g.save();
    g.beginPath();
    g.arc(0, 0, rq, 0, Math.PI * 2);
    g.clip();
    var rock = g.createRadialGradient(-rq * 0.2, -rq * 0.22, rq * 0.1, 0, 0, rq);
    rock.addColorStop(0, "#faf8f2");
    rock.addColorStop(0.65, "#dde4ec");
    rock.addColorStop(1, "#aebbc9");
    g.fillStyle = rock;
    g.fillRect(-rq - 1, -rq - 1, rq * 2 + 2, rq * 2 + 2);
    // Subtle lunar maria (craters) that stay upright as the Moon orbits
    g.fillStyle = "rgba(110, 124, 142, 0.34)";
    g.beginPath(); g.arc(-rq * 0.26, -rq * 0.16, rq * 0.22, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(rq * 0.16, -rq * 0.22, rq * 0.17, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(rq * 0.22, rq * 0.18, rq * 0.14, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(120, 134, 150, 0.24)";
    g.beginPath(); g.arc(-rq * 0.08, rq * 0.28, rq * 0.15, 0, Math.PI * 2); g.fill();
    g.restore();
    moonRockSprite = { canvas: made.canvas, r: rq, dpr: viewDpr, css: css };
    return moonRockSprite;
  }

  function ensureMoonShadeSprite(radius) {
    var rq = Math.round(radius * 2) / 2;
    if (moonShadeSprite && moonShadeSprite.r === rq && moonShadeSprite.dpr === viewDpr) return moonShadeSprite;
    var css = Math.ceil((rq + 2) * 2);
    var made = spriteCanvas(css);
    var g = made.g;
    g.save();
    g.beginPath();
    g.arc(0, 0, rq, 0, Math.PI * 2);
    g.clip();
    // +X faces the Sun (lit), -X faces away from the Sun (night shadow with soft earthshine)
    var shade = g.createLinearGradient(-rq, 0, rq, 0);
    shade.addColorStop(0, "rgba(12, 22, 38, 0.86)");
    shade.addColorStop(0.42, "rgba(14, 24, 42, 0.74)");
    shade.addColorStop(0.52, "rgba(20, 32, 50, 0.22)");
    shade.addColorStop(0.64, "rgba(255, 248, 220, 0)");
    shade.addColorStop(1, "rgba(255, 244, 196, 0.18)");
    g.fillStyle = shade;
    g.fillRect(-rq - 1, -rq - 1, rq * 2 + 2, rq * 2 + 2);
    g.strokeStyle = "rgba(10, 24, 38, 0.55)";
    g.lineWidth = 1.2;
    g.beginPath();
    g.arc(0, 0, rq - 0.5, 0, Math.PI * 2);
    g.stroke();
    g.restore();
    moonShadeSprite = { canvas: made.canvas, r: rq, dpr: viewDpr, css: css };
    return moonShadeSprite;
  }

  function drawSunBody(x, y, radius, alpha) {
    if (alpha <= 0.02) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    var pulse = 1 + Math.sin(sunAnimT * 2.4) * 0.06;
    var coronaR = radius * 2.25 * pulse;
    var corona = ctx.createRadialGradient(0, 0, radius * 0.75, 0, 0, coronaR);
    corona.addColorStop(0, "rgba(255, 220, 100, 0.42)");
    corona.addColorStop(0.5, "rgba(245, 166, 35, 0.16)");
    corona.addColorStop(1, "rgba(245, 150, 20, 0)");
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(0, 0, coronaR, 0, Math.PI * 2);
    ctx.fill();

    ctx.lineCap = "round";
    var rayBase = sunAnimT * 0.55;
    for (var i = 0; i < 12; i++) {
      var a = rayBase + i * (Math.PI / 6);
      var longRay = (i % 2) === 0;
      var r0 = radius * 1.18;
      var r1 = radius * (longRay ? 1.66 * pulse : 1.42);
      ctx.strokeStyle = longRay ? "#ffd460" : "rgba(255, 200, 80, 0.82)";
      ctx.lineWidth = Math.max(1.8, radius * (longRay ? 0.13 : 0.095));
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.stroke();
    }
    var sun = ensureSunDisc(radius);
    ctx.drawImage(sun.canvas, -sun.css / 2, -sun.css / 2, sun.css, sun.css);
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = alpha;
    var name = li(UI.sun);
    var ly = y + radius * 1.68 + 8;
    if (ly > cssH - 10) ly = y - radius * 1.68 - 8;
    ctx.font = "700 13px Segoe UI, Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = "rgba(4, 16, 24, 0.88)";
    ctx.fillStyle = "#fff7d6";
    ctx.strokeText(name, x, ly);
    ctx.fillText(name, x, ly);
    ctx.restore();
  }

  function drawMoonBody(moonAt, sunAt, elongDeg, alpha) {
    if (alpha <= 0.02) return;
    var r = moonAt.r;
    var angleToSun = Math.atan2(sunAt.y - moonAt.y, sunAt.x - moonAt.x);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(moonAt.x, moonAt.y);
    // Soft outer halo so Moon stands out cleanly both in space and in front of Earth
    ctx.beginPath();
    ctx.arc(0, 0, r + 3.5, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(8, 22, 38, 0.42)";
    ctx.fill();
    var rock = ensureMoonRockSprite(r);
    ctx.drawImage(rock.canvas, -rock.css / 2, -rock.css / 2, rock.css, rock.css);
    ctx.rotate(angleToSun);
    var shade = ensureMoonShadeSprite(r);
    ctx.drawImage(shade.canvas, -shade.css / 2, -shade.css / 2, shade.css, shade.css);
    ctx.restore();
  }

  function drawMoonCaption(moonAt, elongDeg, alpha) {
    if (alpha <= 0.02 || moonAt.occluded) return;
    ctx.save();
    ctx.globalAlpha = alpha;
    var r = moonAt.r;
    var lx = clamp(moonAt.x, 68, cssW - 68);
    var above = moonAt.z < 0 && moonAt.y < cy;
    var ly = above ? (moonAt.y - r - 27) : (moonAt.y + r + 12);
    if (ly < 14) ly = moonAt.y + r + 12;
    if (ly > cssH - 26) ly = moonAt.y - r - 27;
    ctx.font = "700 12.5px Segoe UI, Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = "rgba(4, 16, 24, 0.9)";
    ctx.fillStyle = "#f7fffb";
    var title = li(UI.moon);
    ctx.strokeText(title, lx, ly);
    ctx.fillText(title, lx, ly);

    // Compact Earth-view lunar phase badge ("[mini phase disc] Fase")
    var pText = phase8Label(elongDeg);
    ctx.font = "700 11px Segoe UI, Trebuchet MS, sans-serif";
    var tw = ctx.measureText(pText).width;
    var iconR = 5;
    var pillW = tw + iconR * 2 + 15;
    var pillH = 17;
    var px = clamp(lx - pillW / 2, 6, cssW - pillW - 6);
    var py = ly + 15;
    ctx.fillStyle = "rgba(8, 28, 46, 0.88)";
    ctx.strokeStyle = "rgba(154, 216, 255, 0.5)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(px, py - pillH / 2, pillW, pillH, 9);
    else ctx.rect(px, py - pillH / 2, pillW, pillH);
    ctx.fill();
    ctx.stroke();

    ctx.save();
    ctx.translate(px + iconR + 5, py);
    fillMoonPhase(iconR, elongDeg, ctx);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, iconR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.textAlign = "left";
    ctx.fillStyle = "#ffe8a3";
    ctx.fillText(pText, px + iconR * 2 + 9, py + 0.5);
    ctx.restore();
  }

  function paintBackdrop() {
    ctx.clearRect(0, 0, cssW, cssH);
    var key = viewDpr + "@" + cssW + "x" + cssH;
    if (key !== backdropKey) {
      backdropKey = key;
      backdropGrad = ctx.createRadialGradient(cx, cy * 0.7, 20, cx, cy, Math.max(cssW, cssH) * 0.72);
      backdropGrad.addColorStop(0, "#153650");
      backdropGrad.addColorStop(1, "#060e16");
    }
    ctx.fillStyle = backdropGrad;
    ctx.fillRect(0, 0, cssW, cssH);
    for (var s = 0; s < starSpots.length; s++) {
      var star = starSpots[s];
      ctx.globalAlpha = star.a;
      ctx.fillStyle = "#fff";
      ctx.fillRect(star.x * cssW, star.y * cssH, star.s, star.s);
    }
    ctx.globalAlpha = 1;
  }

  function paintDayNight(R, sun3D) {
    var vx = sun3D.Sx;
    var vy = -sun3D.Sy;
    var vl = Math.hypot(vx, vy) || 1;
    var ux = vx / vl;
    var uy = vy / vl;
    var shift = clamp(-sun3D.Sz * 0.42, -0.22, 0.22);
    var key = viewDpr + "@" + (R * 4 | 0) + "@" + (cx | 0) + "x" + (cy | 0) + "@" + Math.round(ux * 100) + "x" + Math.round(uy * 100) + "@" + Math.round(shift * 100);
    if (key !== dayKey) {
      dayKey = key;
      var offX = ux * shift * R;
      var offY = uy * shift * R;
      dayShade = ctx.createLinearGradient(cx - ux * R + offX, cy - uy * R + offY, cx + ux * R + offX, cy + uy * R + offY);
      dayShade.addColorStop(0, "rgba(3, 10, 26, 0.46)");
      dayShade.addColorStop(0.41, "rgba(4, 14, 30, 0.32)");
      dayShade.addColorStop(0.51, "rgba(8, 18, 36, 0.10)");
      dayShade.addColorStop(0.60, "rgba(4, 14, 32, 0)");
      dayGlow = ctx.createRadialGradient(cx + ux * R * 0.56, cy + uy * R * 0.56, R * 0.08, cx + ux * R * 0.22, cy + uy * R * 0.22, R * 0.88);
      dayGlow.addColorStop(0, "rgba(255, 226, 136, 0.17)");
      dayGlow.addColorStop(0.45, "rgba(255, 200, 100, 0.05)");
      dayGlow.addColorStop(1, "rgba(255, 196, 90, 0)");
    }
    ctx.fillStyle = dayShade;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.fillStyle = dayGlow;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  }

  function paintLimb(R) {
    var key = viewDpr + "@" + (R * 4 | 0) + "@" + (cx | 0) + "x" + (cy | 0);
    if (key !== limbKey) {
      limbKey = key;
      limbGrad = ctx.createRadialGradient(cx - R * 0.28, cy - R * 0.32, R * 0.12, cx, cy, R);
      limbGrad.addColorStop(0, "rgba(255,255,255,0.14)");
      limbGrad.addColorStop(0.55, "rgba(255,255,255,0)");
      limbGrad.addColorStop(1, "rgba(0,0,0,0.24)");
    }
    ctx.fillStyle = limbGrad;
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
  }

  function drawGlobe() {
    paintBackdrop();
    var R = globeRadius();
    if (!tex || R < 8) return;
    var nowSky = new Date();
    var sunNow = sunGeo(nowSky);
    var moonNow = moonGeo(nowSky);
    if (moonOrbitDeg == null) moonOrbitDeg = moonNow.elong;
    var sunR = clamp(Math.min(cssW, cssH) * 0.042, 14, 26);
    var baseMoonR = sunR * 0.64;
    var moonAt = computeMoon3D(moonOrbitDeg, sunNow.lat, R, baseMoonR);
    var sun3D = computeSun3D(sunNow.lat, R, moonAt.orbitR, sunR);
    var spaceAlpha = clamp((1.66 - globeZoom) / 0.34, 0, 1);

    // 1. Back half of the 3D lunar orbit + Moon when behind Earth (z < 0 -> naturally occluded by Earth!)
    drawMoonOrbitArc(false, sunNow.lat, moonAt.orbitR, spaceAlpha);
    if (moonAt.z < 0) {
      drawMoonBody(moonAt, sun3D, moonOrbitDeg, spaceAlpha);
    }

    // 2. 3D Earth sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#126EC0";
    ctx.fillRect(cx - R, cy - R, R * 2, R * 2);
    ctx.imageSmoothingEnabled = true;
    paintGlobePhoto(R);
    paintLimb(R);
    paintDayNight(R, sun3D);
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, R + 4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(120, 202, 244, 0.34)";
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(8, 24, 38, 0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();

    paintGlobeGuides(R);

    // 3. Front half of the 3D lunar orbit + Moon when in front of Earth (z >= 0) + Sun
    drawMoonOrbitArc(true, sunNow.lat, moonAt.orbitR, spaceAlpha);
    if (moonAt.z >= 0) {
      drawMoonBody(moonAt, sun3D, moonOrbitDeg, spaceAlpha);
    }
    drawSunBody(sun3D.x, sun3D.y, sunR, spaceAlpha);

    // 4. Labels on Earth + Moon phase caption
    labelBoxes = [];
    ctx.font = "700 15px Segoe UI, Trebuchet MS, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (var a = 0; a < ANCHORS.length; a++) {
      var an = ANCHORS[a];
      var pt = projectGlobe(an.lon, an.lat);
      if (!pt || pt.z < 0.26) continue;
      drawLabel(contName(an.k), pt.x, pt.y, an.k === "AN", false);
    }
    if (globeZoom < 1.45) {
      ctx.font = "700 12.5px Segoe UI, Trebuchet MS, sans-serif";
      var seenOcean = {};
      for (var o = 0; o < OCEAN_ANCHORS.length; o++) {
        var oc = OCEAN_ANCHORS[o];
        if (seenOcean[oc.id]) continue;
        var op = projectGlobe(oc.lon, oc.lat);
        if (!op || op.z < 0.42) continue;
        if (drawLabel(waterName(oc.id), op.x, op.y, false, false)) seenOcean[oc.id] = 1;
      }
    }
    labelGlobeGuides(R);
    drawMoonCaption(moonAt, moonOrbitDeg, spaceAlpha);

    var markId = (focus && focus.countryId) || hoverCountryId;
    if (markId && byId[markId]) {
      var marker = projectGlobe(byId[markId].label.lon, byId[markId].label.lat);
      if (marker && marker.z > 0.15) {
        ctx.beginPath();
        ctx.arc(marker.x, marker.y, 7, 0, Math.PI * 2);
        ctx.strokeStyle = markId === hoverCountryId ? "#ffffff" : "#f0c14a";
        ctx.lineWidth = 3;
        ctx.stroke();
      }
    }
  }

  function spherePoint(xn, yn) {
    var r2 = xn * xn + yn * yn;
    if (r2 > 1) return null;
    var zz = Math.sqrt(1 - r2);
    var rl = rotLat * RAD;
    var sLat = zz * Math.sin(rl) + yn * Math.cos(rl);
    if (sLat > 1) sLat = 1;
    else if (sLat < -1) sLat = -1;
    var zg = zz * Math.cos(rl) - yn * Math.sin(rl);
    return { dlon: Math.atan2(xn, zg), lat: Math.asin(sLat) * DEG };
  }

  function grabTexWrap() {
    if (texWrap || !tex) return;
    var snap = tex.getContext("2d").getImageData(0, 0, TW, TH);
    var src = snap.data;
    var W = TW + 1;
    texWrap = new Uint8ClampedArray(W * TH * 4);
    for (var y = 0; y < TH; y++) {
      var from = y * TW * 4;
      var to = y * W * 4;
      texWrap.set(src.subarray(from, from + TW * 4), to);
      texWrap[to + TW * 4] = src[from];
      texWrap[to + TW * 4 + 1] = src[from + 1];
      texWrap[to + TW * 4 + 2] = src[from + 2];
      texWrap[to + TW * 4 + 3] = src[from + 3];
    }
  }

  function globeSide(R) {
    var raw = Math.round(2 * R * viewDpr);
    if (raw > 512) raw = 512;
    raw -= raw % 4;
    if (raw < 96) raw = 96;
    return raw;
  }

  function ensureGlobePhoto(R) {
    grabTexWrap();
    if (!texWrap) return null;
    var side = globeSide(R);
    var latQ = Math.round(rotLat * 10) / 10;
    if (globePhoto && globePhoto.side === side && globePhoto.latQ === latQ) return globePhoto;
    if (!globePhoto) {
      var cvs = document.createElement("canvas");
      globePhoto = { canvas: cvs, ctx: cvs.getContext("2d", { alpha: true }), side: 0, latQ: 999 };
    }
    if (globePhoto.side !== side) {
      globePhoto.canvas.width = side;
      globePhoto.canvas.height = side;
      globePhoto.img = globePhoto.ctx.createImageData(side, side);
      globePhoto.side = side;
    }
    var rad = side * 0.5;
    var rl = latQ * RAD;
    var srl = Math.sin(rl);
    var crl = Math.cos(rl);
    var srcW = TW + 1;
    var max = side * side;
    var ox = new Float32Array(max);
    var row = new Uint32Array(max);
    var pix = new Uint32Array(max);
    var n = 0;
    for (var y = 0; y < side; y++) {
      var yn = -((y + 0.5 - rad) / rad);
      var sp = 1 - yn * yn;
      if (sp <= 0) continue;
      sp = Math.sqrt(sp);
      var x0 = Math.ceil(rad - sp * rad - 0.5);
      var x1 = Math.floor(rad + sp * rad - 0.5);
      if (x0 < 0) x0 = 0;
      if (x1 >= side) x1 = side - 1;
      for (var x = x0; x <= x1; x++) {
        var xn = (x + 0.5 - rad) / rad;
        var r2 = xn * xn + yn * yn;
        if (r2 > 1) continue;
        var zz = Math.sqrt(1 - r2);
        var sLat = zz * srl + yn * crl;
        if (sLat > 1) sLat = 1;
        else if (sLat < -1) sLat = -1;
        var zg = zz * crl - yn * srl;
        var dlon = Math.atan2(xn, zg);
        var lat = Math.asin(sLat);
        var iy = (0.5 - lat / Math.PI) * TH;
        iy = iy | 0;
        if (iy < 0) iy = 0;
        if (iy > TH - 1) iy = TH - 1;
        ox[n] = dlon / (Math.PI * 2) * TW;
        row[n] = (iy * srcW) << 2;
        pix[n] = (y * side + x) << 2;
        n++;
      }
    }
    globePhoto.ox = ox;
    globePhoto.row = row;
    globePhoto.pix = pix;
    globePhoto.n = n;
    globePhoto.latQ = latQ;
    globePhoto.srcW = srcW;
    return globePhoto;
  }

  function paintGlobePhoto(R, atX, atY) {
    var map = ensureGlobePhoto(R);
    if (!map || !map.n) return;
    var base = (rotLon + 180) * (TW / 360);
    base = base % TW;
    if (base < 0) base += TW;
    var src = texWrap;
    var dst = map.img.data;
    var ox = map.ox;
    var row = map.row;
    var pix = map.pix;
    var n = map.n;
    for (var i = 0; i < n; i++) {
      var sx = base + ox[i];
      if (sx >= TW) sx -= TW;
      else if (sx < 0) sx += TW;
      var x0 = sx | 0;
      var fx = sx - x0;
      if (x0 >= TW) x0 = 0;
      if (x0 < 0) x0 = 0;
      var p = row[i] + (x0 << 2);
      var q = p + 4;
      var di = pix[i];
      dst[di] = src[p] + (src[q] - src[p]) * fx;
      dst[di + 1] = src[p + 1] + (src[q + 1] - src[p + 1]) * fx;
      dst[di + 2] = src[p + 2] + (src[q + 2] - src[p + 2]) * fx;
      dst[di + 3] = 255;
    }
    map.ctx.putImageData(map.img, 0, 0);
    var dx = atX == null ? cx : atX;
    var dy = atY == null ? cy : atY;
    ctx.drawImage(map.canvas, dx - R, dy - R, R * 2, R * 2);
  }

  function partMatchesContinent(country, part, cont) {
    if (part.k === cont) return true;
    if (cont === "AS" && country.id === "RUS") return true;
    return false;
  }

  function drawCityMarker(city, isSelected, isHover, span) {
    var cp = projectMap(city.lon, city.lat);
    if (!cp || cp.x < 10 || cp.y < 18 || cp.x > cssW - 10 || cp.y > cssH - 10) return;
    var r = isSelected ? 6 : (isHover ? 5.2 : 3.8);
    var cname = lang === "en" ? city.en : city.es;
    ctx.font = isSelected ? "800 13.5px Segoe UI, Trebuchet MS, sans-serif" : "700 12.5px Segoe UI, Trebuchet MS, sans-serif";
    var drew = drawLabel(cname, cp.x, cp.y - r - 9, false, isSelected || isHover);
    if (!drew && !isSelected && !isHover && (span || 20) > 10) return;
    if (isSelected) {
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 224, 138, 0.32)";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(cp.x, cp.y, r, 0, Math.PI * 2);
    ctx.fillStyle = isSelected ? "#ffe08a" : "#ffffff";
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = "#0a2236";
    ctx.stroke();
  }

  function drawMap() {
    ctx.clearRect(0, 0, cssW, cssH);
    var ocean = ctx.createLinearGradient(0, 0, 0, cssH);
    ocean.addColorStop(0, "#1582D8");
    ocean.addColorStop(0.55, "#1068B8");
    ocean.addColorStop(1, "#0C5296");
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, cssW, cssH);

    // Subtle lat/lon graticule on flat map for clean geographic orientation
    if (projection === "equirect") {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      var v0 = viewBox();
      var stepG = currentSpan() > 60 ? 15 : (currentSpan() > 20 ? 5 : 2);
      var lonStart = Math.floor(v0.lon0 / stepG) * stepG;
      ctx.beginPath();
      for (var gx = lonStart; gx <= v0.lon1; gx += stepG) {
        var px0 = projectRaw(gx, 0).x;
        ctx.moveTo(px0, 0);
        ctx.lineTo(px0, cssH);
      }
      var latStart = Math.max(-80, Math.floor(v0.lat0 / stepG) * stepG);
      var latEnd = Math.min(80, v0.lat1);
      for (var gy = latStart; gy <= latEnd; gy += stepG) {
        var py0 = projectRaw(0, gy).y;
        ctx.moveTo(0, py0);
        ctx.lineTo(cssW, py0);
      }
      ctx.stroke();
      ctx.restore();
    }

    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    var view = viewBox();
    var selCountryId = focus && focus.countryId ? focus.countryId : "";
    var selCont = !selCountryId && focus && focus.level === "continent" ? focus.continent : "";

    for (var i = 0; i < countries.length; i++) {
      var c = countries[i];
      var isSelCountry = selCountryId && c.id === selCountryId;
      for (var p = 0; p < c.parts.length; p++) {
        var part = c.parts[p];
        if (!bboxHits(part.bb, view)) continue;
        ctx.beginPath();
        if (!tracePart(part)) continue;
        ctx.fillStyle = part.color;
        ctx.fill("evenodd");
        var dim = false;
        if (selCountryId && !isSelCountry) dim = true;
        else if (selCont && !partMatchesContinent(c, part, selCont)) dim = true;
        if (dim) {
          ctx.fillStyle = "rgba(8, 26, 44, 0.30)";
          ctx.fill("evenodd");
        }
        strokeCoast(part, dim ? "rgba(14, 38, 60, 0.55)" : "#102a40", isSelCountry ? 1.5 : 1.1);
      }
    }

    if (hoverCountryId && hoverCountryId !== selCountryId && byId[hoverCountryId] && byId[hoverCountryId].parts.length) {
      strokeParts(byId[hoverCountryId].parts, "rgba(255, 255, 255, 0.88)", 2.2);
    }
    if (selCountryId && byId[selCountryId] && byId[selCountryId].parts.length) {
      strokeParts(byId[selCountryId].parts, "rgba(10, 28, 44, 0.85)", 4.4);
      strokeParts(byId[selCountryId].parts, "#ffe08a", 2.5);
    }

    paintGrain(ctx, cssW, cssH, 0.08);
    paintMapGuides();

    var span = currentSpan();
    var xScale = scale * eqCos();
    if (span < 45) {
      for (var d = 0; d < dots.length; d++) {
        var dot = dots[d];
        var dp = projectMap(dot.label.lon, dot.label.lat);
        if (!dp || dp.x < 0 || dp.y < 0 || dp.x > cssW || dp.y > cssH) continue;
        var isDotSel = selCountryId === dot.id;
        ctx.beginPath();
        ctx.arc(dp.x, dp.y, isDotSel ? 6.5 : (span < 14 ? 5.2 : 4), 0, Math.PI * 2);
        ctx.fillStyle = isDotSel ? "#ffe08a" : dot.color;
        ctx.fill();
        ctx.lineWidth = 1.8;
        ctx.strokeStyle = isDotSel ? "#0c2234" : "#ffffff";
        ctx.stroke();
      }
    }

    labelBoxes = [];
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Priority 1: Active city & cities of selected country or zoomed-in region
    if (focus && focus.city) {
      drawCityMarker(focus.city, true, false, span);
    }
    if (selCountryId && citiesByCountry[selCountryId]) {
      var cList = citiesByCountry[selCountryId];
      for (var sc = 0; sc < cList.length; sc++) {
        if (focus && focus.city && focus.city.id === cList[sc].id) continue;
        drawCityMarker(cList[sc], false, hoverCityId === cList[sc].id, span);
      }
    }

    // Priority 2: Selected country name
    if (selCountryId && byId[selCountryId]) {
      var selC = byId[selCountryId];
      var slp = projectMap(selC.label.lon, selC.label.lat);
      if (slp) {
        ctx.font = "800 15px Segoe UI, Trebuchet MS, sans-serif";
        drawLabel(nameOf(selC.id), slp.x, slp.y, selC.id === "ATA" || selC.id === "GRL", false);
      }
    }

    // Priority 3: Country names sorted largest-first so major countries always appear on continent maps!
    if (span <= 135) {
      for (var ci = 0; ci < countriesByArea.length; ci++) {
        var country = countriesByArea[ci];
        if (country.id === selCountryId) continue;
        if (selCont && !partMatchesContinent(country, country.parts[0] || { k: country.k }, selCont)) continue;
        if (country.dot) {
          if (span > 22) continue;
          var dlp = projectMap(country.label.lon, country.label.lat);
          if (dlp) {
            ctx.font = "700 12.5px Segoe UI, Trebuchet MS, sans-serif";
            drawLabel(nameOf(country.id), dlp.x, dlp.y - 11, false, false);
          }
          continue;
        }
        if (!country.parts.length) continue;
        var part0 = country.parts[0];
        if (!bboxHits(part0.bb, view)) continue;
        var pw = (part0.bb.x1 - part0.bb.x0) * xScale;
        var ph = (part0.bb.y1 - part0.bb.y0) * scale;
        if (Math.max(pw, ph) < 34 && span > 24) continue;
        var lp = projectMap(country.label.lon, country.label.lat);
        if (!lp) continue;
        ctx.font = pw > 110 ? "700 14px Segoe UI, Trebuchet MS, sans-serif" : "700 12.5px Segoe UI, Trebuchet MS, sans-serif";
        drawLabel(nameOf(country.id), lp.x, lp.y, country.id === "ATA" || country.id === "GRL", false);
      }
    }

    // Priority 4: Nearby cities when zoomed in closely
    if (span < 28) {
      for (var t = 0; t < cities.length; t++) {
        var city = cities[t];
        if (selCountryId && city.cc === selCountryId) continue;
        if (focus && focus.city && city.id === focus.city.id) continue;
        if (Math.abs(city.lat - camLat) > span && Math.abs(angDelta(camLon, city.lon)) > span * 1.5) continue;
        drawCityMarker(city, false, hoverCityId === city.id, span);
      }
    }

    // Priority 5: Ocean labels when zoomed out
    if (span > 55) {
      ctx.font = "700 13.5px Segoe UI, Trebuchet MS, sans-serif";
      for (var o = 0; o < OCEAN_ANCHORS.length; o++) {
        var oc = OCEAN_ANCHORS[o];
        var op = projectMap(oc.lon, oc.lat);
        if (!op) continue;
        drawLabel(waterName(oc.id), op.x, op.y, false, false);
      }
    }

    labelMapGuides();
  }

  function drawLayers() {
    paintBackdrop();
    var g = layerGeom();
    var R = g.R;
    var ox = g.ox;
    var oy = g.oy;
    var mid = (g.a0 + g.a1) / 2;
    var open = layerOpen;
    var a0 = mid + (g.a0 - mid) * open;
    var a1 = mid + (g.a1 - mid) * open;
    layerView = { ox: ox, oy: oy, R: R, a0: a0, a1: a1, open: open, boxes: [] };
    var active = shownLayer();

    ctx.save();
    ctx.beginPath();
    ctx.arc(ox, oy, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#126EC0";
    ctx.fillRect(ox - R, oy - R, R * 2, R * 2);
    if (tex && R >= 8) {
      ctx.imageSmoothingEnabled = true;
      paintGlobePhoto(R, ox, oy);
      var limb = ctx.createRadialGradient(ox - R * 0.28, oy - R * 0.32, R * 0.12, ox, oy, R);
      limb.addColorStop(0, "rgba(255,255,255,0.14)");
      limb.addColorStop(0.5, "rgba(255,255,255,0)");
      limb.addColorStop(1, "rgba(0,0,0,0.28)");
      ctx.fillStyle = limb;
      ctx.fillRect(ox - R, oy - R, R * 2, R * 2);
    }
    ctx.restore();

    function heatGrad(r0, r1, layer, on) {
      var grad = ctx.createRadialGradient(ox, oy, r0, ox, oy, Math.max(r1, r0 + 1));
      grad.addColorStop(0, on ? layer.hotInner : layer.inner);
      grad.addColorStop(1, on ? layer.hotOuter : layer.outer);
      return grad;
    }

    function fillSlice(r0, r1, layer, on) {
      if (open < 0.04 || r1 <= r0) return;
      ctx.beginPath();
      ctx.arc(ox, oy, r1, a0, a1, false);
      if (r0 < 1.5) ctx.lineTo(ox, oy);
      else ctx.arc(ox, oy, r0, a1, a0, true);
      ctx.closePath();
      ctx.fillStyle = heatGrad(r0, r1, layer, on);
      ctx.fill();
    }

    var i;
    for (i = 0; i < LAYERS.length; i++) {
      if (LAYERS[i].id === "inner") continue;
      fillSlice(LAYERS[i].r0 * R, LAYERS[i].r1 * R, LAYERS[i], i === active);
    }
    var coreR = LAYERS[3].r1 * R;
    ctx.beginPath();
    ctx.arc(ox, oy, coreR, 0, Math.PI * 2);
    ctx.fillStyle = heatGrad(0, coreR, LAYERS[3], active === 3);
    ctx.fill();

    ctx.lineWidth = 2;
    ctx.strokeStyle = "#14324a";
    for (i = 0; i < LAYERS.length - 1; i++) {
      ctx.beginPath();
      ctx.arc(ox, oy, LAYERS[i].r0 * R, a0, a1, false);
      ctx.stroke();
    }
    if (active >= 0 && active < 3 && open > 0.45) {
      ctx.beginPath();
      ctx.arc(ox, oy, LAYERS[active].r1 * R, a0, a1, false);
      ctx.arc(ox, oy, Math.max(1, LAYERS[active].r0 * R), a1, a0, true);
      ctx.closePath();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#3a1408";
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ffe08a";
      ctx.stroke();
    }
    if (active === 3) {
      ctx.beginPath();
      ctx.arc(ox, oy, LAYERS[3].r1 * R, 0, Math.PI * 2);
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#3a1408";
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#ffe08a";
      ctx.stroke();
    }
    if (open > 0.2) {
      ctx.beginPath();
      ctx.moveTo(ox + Math.cos(a0) * R * 0.19, oy + Math.sin(a0) * R * 0.19);
      ctx.lineTo(ox + Math.cos(a0) * R, oy + Math.sin(a0) * R);
      ctx.moveTo(ox + Math.cos(a1) * R * 0.19, oy + Math.sin(a1) * R * 0.19);
      ctx.lineTo(ox + Math.cos(a1) * R, oy + Math.sin(a1) * R);
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#0a3a6e";
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(ox, oy, R, 0, Math.PI * 2);
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#0a3a6e";
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    if (g.narrow) {
      var top = Math.min(oy + R + 18, cssH - 100 - 50);
      var colW = (cssW - 12) / 2;
      for (i = 0; i < LAYERS.length; i++) {
        var nameN = li(UI.layerName[LAYERS[i].id]);
        var lx = 8 + (i % 2) * colW;
        var ly = top + Math.floor(i / 2) * 24;
        ctx.font = "700 14px Segoe UI, Trebuchet MS, sans-serif";
        if (ctx.measureText(nameN).width > colW - 30) ctx.font = "700 12px Segoe UI, Trebuchet MS, sans-serif";
        ctx.fillStyle = LAYERS[i].fill;
        ctx.beginPath();
        ctx.arc(lx + 7, ly, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "#14324a";
        ctx.stroke();
        if (i === active) {
          ctx.fillStyle = "#f2c14a";
          ctx.fillRect(lx + 16, ly - 11, Math.min(colW - 28, ctx.measureText(nameN).width + 10), 22);
          ctx.fillStyle = "#1c1404";
        } else {
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(4, 16, 24, 0.82)";
          ctx.strokeText(nameN, lx + 20, ly);
          ctx.fillStyle = "#f7fffb";
        }
        ctx.fillText(nameN, lx + 20, ly);
        layerView.boxes.push({ idx: i, x: lx, y: ly - 12, w: colW - 8, h: 24 });
      }
      return;
    }
    var fontPx = g.labelW < 130 ? 14 : 16;
    var topLimit = 26;
    var bottomLimit = cssH - 112;
    var gap = Math.min(R * 0.36, Math.max(22, (bottomLimit - topLimit) / 3));
    var y0 = clamp(oy - gap * 1.5, topLimit, Math.max(topLimit, bottomLimit - gap * 3));
    var ray = (g.a0 + g.a1) / 2;
    for (i = 0; i < LAYERS.length; i++) {
      var name = li(UI.layerName[LAYERS[i].id]);
      var lines = [name];
      ctx.font = "700 " + fontPx + "px Segoe UI, Trebuchet MS, sans-serif";
      if (ctx.measureText(name).width > g.labelW && name.indexOf(" ") > 0) {
        var cut = name.indexOf(" ");
        lines = [name.slice(0, cut), name.slice(cut + 1)];
      }
      var ly2 = y0 + i * gap;
      var rr = (LAYERS[i].r0 + LAYERS[i].r1) * 0.5 * R;
      if (LAYERS[i].id === "inner") rr = LAYERS[i].r1 * R * 0.55;
      var px = ox + Math.cos(ray) * rr;
      var py = oy + Math.sin(ray) * rr;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(g.labelX - 6, ly2);
      ctx.strokeStyle = i === active ? "#ffe08a" : "rgba(231,255,244,0.72)";
      ctx.lineWidth = i === active ? 2.5 : 1.5;
      ctx.stroke();
      var textW = 0;
      for (var li2 = 0; li2 < lines.length; li2++) textW = Math.max(textW, ctx.measureText(lines[li2]).width);
      textW = Math.min(g.labelW, textW);
      if (i === active) {
        ctx.fillStyle = "#f2c14a";
        ctx.fillRect(g.labelX - 6, ly2 - fontPx * 0.85 - (lines.length - 1) * fontPx * 0.45, textW + 14, fontPx * lines.length + 8);
        ctx.fillStyle = "#1c1404";
      }
      for (var li3 = 0; li3 < lines.length; li3++) {
        var ty = ly2 + (li3 - (lines.length - 1) / 2) * (fontPx + 1);
        if (i !== active) {
          ctx.lineWidth = 3;
          ctx.strokeStyle = "rgba(4, 16, 24, 0.82)";
          ctx.strokeText(lines[li3], g.labelX, ty);
          ctx.fillStyle = "#f7fffb";
        }
        ctx.fillText(lines[li3], g.labelX, ty);
      }
      layerView.boxes.push({
        idx: i,
        x: g.labelX - 6,
        y: ly2 - fontPx * 0.85 - (lines.length - 1) * fontPx * 0.45,
        w: textW + 14,
        h: fontPx * lines.length + 8
      });
    }
  }

  function draw() {
    if (cssW < 2 || cssH < 2) return;
    cx = cssW / 2;
    cy = cssH / 2;
    if (mode === "layers") drawLayers();
    else if (mode === "globe") drawGlobe();
    else drawMap();
  }

  function pointOf(e) {
    var rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function updateHover(x, y) {
    if (mode === "layers" || tweening) {
      hideHover();
      return;
    }
    var ll = screenToLonLat(x, y);
    if (!ll) {
      hideHover();
      return;
    }
    var span = currentSpan();
    var ppd = Math.max(0.2, pxPerDeg());
    var nextCountry = "";
    var nextCity = "";
    var label = "";

    if (mode === "map" && (span < 48 || (focus && focus.countryId))) {
      var city = nearestCity(ll.lon, ll.lat, Math.min(2.0, 14 / ppd));
      if (city && (span < 48 || (focus && focus.countryId === city.cc))) {
        nextCity = city.id;
        nextCountry = city.cc;
        label = (lang === "en" ? city.en : city.es) + " · " + nameOf(city.cc);
      }
    }
    if (!label && span < 35) {
      var dot = nearestDot(ll.lon, ll.lat, Math.min(1.8, 14 / ppd));
      if (dot) {
        nextCountry = dot.id;
        label = nameOf(dot.id);
      }
    }
    if (!label) {
      var hit = hitCountry(ll.lon, ll.lat);
      if (hit) {
        nextCountry = hit.country.id;
        label = nameOf(hit.country.id);
      } else {
        var wid = waterId(ll.lon, ll.lat);
        if (wid !== "FRESH") label = waterName(wid);
      }
    }

    canvas.classList.toggle("can-pick", !!label);
    if (hoverTip) {
      if (label) {
        hoverTip.textContent = label;
        hoverTip.style.left = clamp(x, 60, cssW - 60) + "px";
        hoverTip.style.top = clamp(y, 38, cssH - 16) + "px";
        hoverTip.hidden = false;
      } else {
        hoverTip.hidden = true;
      }
    }
    if (nextCountry !== hoverCountryId || nextCity !== hoverCityId) {
      hoverCountryId = nextCountry;
      hoverCityId = nextCity;
      if (mode === "map" || !spinning) draw();
    }
  }

  function bindInput() {
    var ptrs = {};
    var drag = null;
    var pinching = false;
    var pinchStart = 1;
    var pinchScale = 1;

    canvas.addEventListener("pointerdown", function (e) {
      if (e.button != null && e.button !== 0) return;
      if (mode === "layers") {
        var lp = pointOf(e);
        var picked = hitLayer(lp.x, lp.y);
        if (picked != null) selectLayer(picked);
        return;
      }
      try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      ptrs[e.pointerId] = pointOf(e);
      stopTween();
      if (mode === "globe") haltSpinLoop();
      var keys = Object.keys(ptrs);
      if (keys.length >= 2) {
        pinching = true;
        drag = null;
        hideHover();
        pinchStart = Math.hypot(ptrs[keys[0]].x - ptrs[keys[1]].x, ptrs[keys[0]].y - ptrs[keys[1]].y);
        pinchScale = mode === "globe" ? globeZoom : scale;
        return;
      }
      var p = ptrs[e.pointerId];
      drag = { x: p.x, y: p.y, ox: p.x, oy: p.y, moved: false, anchor: screenToLonLat(p.x, p.y) };
    });

    canvas.addEventListener("pointermove", function (e) {
      var cur = pointOf(e);
      if (!ptrs[e.pointerId]) {
        if (e.pointerType === "mouse") updateHover(cur.x, cur.y);
        return;
      }
      ptrs[e.pointerId] = cur;
      var keys = Object.keys(ptrs);
      if (pinching && keys.length >= 2 && pinchStart > 8) {
        var d = Math.hypot(ptrs[keys[0]].x - ptrs[keys[1]].x, ptrs[keys[0]].y - ptrs[keys[1]].y);
        var f = d / pinchStart;
        if (mode === "globe") {
          globeZoom = clamp(pinchScale * f, 0.9, 1.94);
          if (globeZoom >= 1.94) {
            enterMapFromGlobe();
            pinchStart = d;
            pinchScale = scale;
          }
        } else {
          scale = clamp(pinchScale * f, minScale(), maxScale());
          if (scale <= minScale()) {
            leaveMapToGlobe();
            pinchStart = d;
            pinchScale = globeZoom;
          }
        }
        draw();
        return;
      }
      if (!drag) return;
      var p = ptrs[e.pointerId];
      if (Math.abs(p.x - drag.ox) + Math.abs(p.y - drag.oy) > 5) {
        drag.moved = true;
        hideHover();
        canvas.classList.add("dragging");
      }
      if (!drag.moved) return;
      if (mode === "globe") {
        var R = Math.max(40, globeRadius());
        rotLon = normLon(rotLon - (p.x - drag.x) / R * DEG);
        rotLat = clamp(rotLat + (p.y - drag.y) / R * DEG, -62, 62);
      } else if (drag.anchor && projection === "equirect") {
        camLat = clamp(drag.anchor.lat + (p.y - cy) / scale, -82, 82);
        camLon = normLon(drag.anchor.lon - (p.x - cx) / (scale * eqCos()));
      } else if (drag.anchor) {
        var dx = p.x - cx;
        var north = cy - p.y;
        var distDeg = Math.hypot(dx, north) / Math.max(0.05, scale);
        var bearing = Math.atan2(dx, north);
        var center = travel(drag.anchor.lat, drag.anchor.lon, bearing + Math.PI, distDeg);
        camLat = clamp(center.lat, -89, 89);
        camLon = center.lon;
      }
      drag.x = p.x;
      drag.y = p.y;
      draw();
    });

    canvas.addEventListener("pointerleave", function () {
      hideHover();
    });

    function endPtr(e) {
      var p = ptrs[e.pointerId];
      delete ptrs[e.pointerId];
      var wasPinch = pinching && Object.keys(ptrs).length < 2;
      if (Object.keys(ptrs).length < 2) pinching = false;
      if (!drag || !p) {
        if (!Object.keys(ptrs).length) canvas.classList.remove("dragging");
        if (!Object.keys(ptrs).length && mode === "globe") kickSpin();
        return;
      }
      var moved = drag.moved;
      var anchor = drag.anchor;
      drag = null;
      canvas.classList.remove("dragging");
      if (moved || wasPinch) {
        if (mode === "globe") kickSpin();
        return;
      }
      if (anchor) {
        openHit(anchor.lon, anchor.lat);
      }
      if (mode === "globe" && !tweening) kickSpin();
    }
    canvas.addEventListener("pointerup", endPtr);
    canvas.addEventListener("pointercancel", endPtr);

    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      if (mode === "layers") return;
      var p = pointOf(e);
      var factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      zoomBy(factor, p.x, p.y);
    }, { passive: false });

    canvas.addEventListener("dblclick", function (e) {
      e.preventDefault();
      if (mode === "layers") return;
      var p = pointOf(e);
      zoomBy(1.65, p.x, p.y);
    });

    var linesBtn = document.getElementById("linesBtn");
    if (linesBtn) linesBtn.addEventListener("click", function () { toggleLines(); });
    var linesClose = document.getElementById("linesClose");
    if (linesClose) linesClose.addEventListener("click", function () { toggleLines(false); });

    document.getElementById("layersBtn").addEventListener("click", function () {
      if (mode === "layers") closeLayers(true);
      else enterLayers();
    });
    document.getElementById("spinBtn").addEventListener("click", function () {
      if (mode === "layers") {
        if (layerPlay) {
          layerFreeze = shownLayer();
          if (layerFreeze < 0) layerFreeze = 0;
          layerHold = layerFreeze;
          layerPlay = false;
          haltLayerLoop();
        } else {
          if (layerFreeze < 0) layerFreeze = 0;
          layerHold = null;
          layerPlay = true;
          layerT = layerFreeze * 2.4;
          kickLayerLoop();
        }
        paintSpinBtn();
        layerShown = -2;
        syncLayerCards();
        draw();
        return;
      }
      spinning = !spinning;
      paintSpinBtn();
      if (spinning) kickSpin();
      else haltSpinLoop();
    });
    document.getElementById("zoomIn").addEventListener("click", function () { zoomBy(1.3, cx, cy); });
    document.getElementById("zoomOut").addEventListener("click", function () { zoomBy(1 / 1.3, cx, cy); });
    document.getElementById("homeBtn").addEventListener("click", function () { clearSearchInput(); showWorld(); });
    document.getElementById("langBtn").addEventListener("click", function () {
      setLang(lang === "es" ? "en" : "es", true);
    });
    var findInput = document.getElementById("find");
    findInput.addEventListener("input", renderPicks);
    findInput.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        clearSearchInput();
        renderPicks();
        findInput.blur();
        return;
      }
      if (e.key !== "Enter") return;
      var first = document.querySelector("#picks button");
      if (first) first.click();
    });
    var clearBtn = document.getElementById("clearFind");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        clearSearchInput();
        renderPicks();
        findInput.focus();
      });
    }
    document.addEventListener("keydown", function (e) {
      var tag = e.target && e.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") {
        if (e.key === "Escape") {
          clearSearchInput();
          renderPicks();
          e.target.blur();
        }
        return;
      }
      if (mode === "layers") {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          var next = shownLayer();
          selectLayer(next < 0 ? 0 : (next + 1) % 4);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          var prev = shownLayer();
          selectLayer(prev <= 0 ? 3 : prev - 1);
        } else if (e.key === "Escape" || e.key === "0" || e.key === "Home") {
          e.preventDefault();
          showWorld();
        }
        return;
      }
      var step = mode === "globe" ? 6 : (cssH * 0.16) / Math.max(0.05, scale);
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        if (mode === "globe") rotLon = normLon(rotLon - 6);
        else if (projection === "equirect") camLon = normLon(camLon - step / eqCos());
        else {
          var mvL = travel(camLat, camLon, -Math.PI / 2, step);
          camLat = clamp(mvL.lat, -89, 89);
          camLon = mvL.lon;
        }
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        if (mode === "globe") rotLon = normLon(rotLon + 6);
        else if (projection === "equirect") camLon = normLon(camLon + step / eqCos());
        else {
          var mvR = travel(camLat, camLon, Math.PI / 2, step);
          camLat = clamp(mvR.lat, -89, 89);
          camLon = mvR.lon;
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (mode === "globe") rotLat = clamp(rotLat + 5, -62, 62);
        else if (projection === "equirect") camLat = clamp(camLat + step, -82, 82);
        else {
          var mvU = travel(camLat, camLon, 0, step);
          camLat = clamp(mvU.lat, -89, 89);
          camLon = mvU.lon;
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (mode === "globe") rotLat = clamp(rotLat - 5, -62, 62);
        else if (projection === "equirect") camLat = clamp(camLat - step, -82, 82);
        else {
          var mvD = travel(camLat, camLon, Math.PI, step);
          camLat = clamp(mvD.lat, -89, 89);
          camLon = mvD.lon;
        }
      } else if (e.key === "+" || e.key === "=") {
        e.preventDefault();
        zoomBy(1.3, cx, cy);
        return;
      } else if (e.key === "-" || e.key === "_") {
        e.preventDefault();
        zoomBy(1 / 1.3, cx, cy);
        return;
      } else if (e.key === "Escape" || e.key === "0" || e.key === "Home") {
        e.preventDefault();
        showWorld();
        return;
      } else return;
      stopTween();
      draw();
      if (mode === "globe") kickSpin();
    });
    window.addEventListener("resize", function () {
      sizeCanvas();
      draw();
    });
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        sizeCanvas();
        draw();
      }).observe(stage);
    }
  }

  function jump(lon, lat, span, proj, focusNow) {
    var prev = reduced;
    reduced = true;
    flyToPoint(lon, lat, span, focusNow, proj || "equirect");
    reduced = prev;
    draw();
  }

  function runDemo(name) {
    if (name === "layers") { enterLayers(); return; }
    if (name === "africa") { flyChip("AF"); return; }
    if (name === "pacific") { flyChip("PAC"); return; }
    if (name === "antarctica") { flyChip("AN"); return; }
    if (name === "madrid") {
      jump(-3.7, 40.42, 8, "equirect", {
        level: "city",
        id: "madrid",
        city: { id: "madrid", cc: "ESP", en: "Madrid", es: "Madrid", lat: 40.42, lon: -3.7 },
        countryId: "ESP",
        continent: "EU",
        lon: -3.7,
        lat: 40.42,
        far: false
      });
      return;
    }
    if (name === "japan") { openCountry("JPN"); return; }
    if (name === "chile") { openCountry("CHL"); return; }
    if (name === "norway") { openCountry("NOR"); return; }
    if (name === "puertorico") { openCountry("PRI"); return; }
    if (name === "caribbean") { flyChip("CAR"); return; }
    if (name === "kenya") {
      jump(36.82, -1.29, 8, "equirect", {
        level: "city",
        id: "nairobi",
        city: { id: "nairobi", cc: "KEN", en: "Nairobi", es: "Nairobi", lat: -1.29, lon: 36.82 },
        countryId: "KEN",
        continent: "AF",
        lon: 36.82,
        lat: -1.29,
        far: false
      });
    }
  }

  function runSelfTest() {
    var fails = [];
    function expect(cond, msg) { if (!cond) fails.push(msg); }
    var center = unprojectDisc(0, 0);
    expect(!!center && Math.abs(angDelta(center.lon, rotLon)) < 0.2 && Math.abs(center.lat - rotLat) < 0.2, "globe center");
    var spherePts = [[0, 0], [0.45, 0.1], [-0.3, 0.55], [0.15, -0.62], [-0.7, -0.2]];
    for (var sp = 0; sp < spherePts.length; sp++) {
      var sxn = spherePts[sp][0];
      var syn = spherePts[sp][1];
      var gotS = spherePoint(sxn, syn);
      var gotU = unprojectDisc(sxn, syn);
      expect(!!gotS && !!gotU && Math.abs(gotS.lat - gotU.lat) < 0.05, "sphere lat " + sp);
      expect(!!gotS && !!gotU && Math.abs(gotS.dlon * DEG - angDelta(rotLon, gotU.lon)) < 0.05, "sphere lon " + sp);
    }
    var spinR = globeBaseR();
    var tBuild = performance.now();
    paintGlobePhoto(spinR);
    var tMid = performance.now();
    paintGlobePhoto(spinR);
    var tSpin = performance.now();
    expect(tMid - tBuild < 120, "globe build " + Math.round(tMid - tBuild));
    expect(tSpin - tMid < 40, "globe spin " + Math.round(tSpin - tMid));
    var tFull0 = performance.now();
    draw();
    var tFull1 = performance.now();
    var repN = 4;
    var tRep0 = performance.now();
    for (var rep = 0; rep < repN; rep++) draw();
    var tRep1 = performance.now();
    expect(tFull1 - tFull0 < 40, "globe frame " + Math.round(tFull1 - tFull0));
    expect((tRep1 - tRep0) / repN < 28, "globe frames " + Math.round((tRep1 - tRep0) / repN));
    var lonKeep = rotLon;
    rotLon = -30;
    paintGlobePhoto(spinR);
    var snapA = new Uint8ClampedArray(globePhoto.img.data);
    rotLon = -30 + 180 / TW;
    paintGlobePhoto(spinR);
    var snapB = globePhoto.img.data;
    var blinkN = 0;
    var lineN = 0;
    for (var bi = 0; bi < snapA.length; bi += 16) {
      var sa = snapA[bi] + snapA[bi + 1] + snapA[bi + 2];
      var sb = snapB[bi] + snapB[bi + 1] + snapB[bi + 2];
      var darker = sa < sb ? sa : sb;
      var lighter = sa < sb ? sb : sa;
      if (darker < 190) {
        lineN++;
        if (lighter - darker > 120) blinkN++;
      }
    }
    rotLon = lonKeep;
    expect(lineN > 40 && blinkN * 20 < lineN, "border blink " + blinkN + "/" + lineN);
    var mapMode = mode;
    var mapScale = scale;
    var mapLon = camLon;
    var mapLat = camLat;
    mode = "map";
    projection = "equirect";
    scale = minScale();
    camLon = 10;
    camLat = 20;
    var tMap0 = performance.now();
    drawMap();
    var mapMs = performance.now() - tMap0;
    mode = mapMode;
    scale = mapScale;
    camLon = mapLon;
    camLat = mapLat;
    projection = "equirect";
    draw();
    expect(mapMs < 90, "map frame " + Math.round(mapMs));
    var trials = [
      [-1.29, 36.82, "KEN"],
      [48.86, 2.35, "FRA"],
      [35.68, 139.65, "JPN"],
      [-33.87, 151.2, "AUS"],
      [19.43, -99.13, "MEX"],
      [18.22, -66.43, "PRI"],
      [18.12, -65.44, "PRI"],
      [13.18, -59.55, "BRB"],
      [18.34, -64.9, "VIR"],
      [21.5, -77.8, "CUB"],
      [30.04, 31.24, "EGY"],
      [51.5, -0.12, "GBR"],
      [-22.95, -43.25, "BRA"],
      [-33.93, 18.42, "ZAF"],
      [-36.85, 174.76, "NZL"],
      [-80.0, 20.0, "ATA"]
    ];
    for (var i = 0; i < trials.length; i++) {
      var t = trials[i];
      var hit = hitCountry(t[1], t[0]);
      var got = hit ? hit.country.id : "-";
      if (got !== t[2]) fails.push(t[2] + " got " + got + "@" + t[0] + "," + t[1]);
    }
    expect(waterId(-150, 0) === "PAC", "PAC " + waterId(-150, 0));
    expect(waterId(18, 35) === "MED", "MED " + waterId(18, 35));
    expect(waterId(0, 80) === "ARC", "ARC " + waterId(0, 80));
    expect(!hitCountry(-68.15, 18.05), "mona passage");
    expect(waterId(-66.5, 16.2) === "CAR", "car south " + waterId(-66.5, 16.2));
    expect(waterPhrase("GLK") === "los Grandes Lagos", "glk " + waterPhrase("GLK"));
    expect(waterPhrase("PAC") === "el océano Pacífico", "pac " + waterPhrase("PAC"));
    var short = 0;
    var missing = [];
    for (var c = 0; c < countries.length; c++) {
      var country = countries[c];
      if (!NAMES[country.id]) missing.push(country.id);
      for (var p = 0; p < country.parts.length; p++) {
        var rings = country.parts[p].rings;
        for (var r = 0; r < rings.length; r++) if (rings[r].length < 4) short++;
      }
    }
    expect(short === 0, "short rings " + short);
    expect(missing.length === 0, "names " + missing.slice(0, 8).join(","));
    var lifeMiss = 0;
    function checkPack(pack0) {
      if (!pack0) { lifeMiss++; return; }
      var groups = [pack0.animals || [], pack0.plants || []];
      for (var g = 0; g < groups.length; g++) {
        for (var k = 0; k < groups[g].length; k++) {
          var s = groups[g][k];
          if (!s || !s.n || !s.n.en || !s.n.es || !s.f || !s.f.en || !s.f.es) lifeMiss++;
        }
      }
    }
    checkPack(LIFE.world);
    ["AF", "EU", "AS", "NA", "SA", "OC", "AN", "IO"].forEach(function (id) { checkPack(LIFE.continents[id]); });
    Object.keys(LIFE.waters).forEach(function (id) { checkPack(LIFE.waters[id]); });
    Object.keys(LIFE.biomes).forEach(function (id) { checkPack(LIFE.biomes[id]); });
    Object.keys(LIFE.countries).forEach(function (id) { checkPack(LIFE.countries[id]); });
    Object.keys(LIFE.cities).forEach(function (id) { checkPack(LIFE.cities[id]); });
    expect(lifeMiss === 0, "life " + lifeMiss);
    var coral = S("🪸", "Coral", "Coral", "A coral is an animal, even though it looks like a plant.", "El coral es un animal, aunque parece una planta.");
    var moved = normalizePack({ kind: "reef", water: true, blurb: { en: "x", es: "x" }, animals: [], plants: [coral] });
    expect(moved.plants.length === 0 && moved.animals.length === 1, "coral");
    var before = lang;
    setLang("en", false);
    expect(document.getElementById("title").textContent === "Planet Earth", "en title");
    expect(document.querySelector("#langBtn span[data-l='en']").classList.contains("is-on"), "en on");
    setLang("es", false);
    expect(document.getElementById("title").textContent === "Planeta Tierra", "es title");
    expect(document.querySelector("#langBtn span[data-l='es']").classList.contains("is-on"), "es on");
    setLang(before, false);
    var spinWas = spinning;
    spinning = true;
    paintSpinBtn();
    expect(document.getElementById("spinBtn").textContent === "Pausar", "pause es");
    spinning = false;
    paintSpinBtn();
    expect(document.getElementById("spinBtn").textContent === "Girar", "spin es");
    setLang("en", false);
    expect(document.getElementById("spinBtn").textContent === "Spin", "spin en");
    setLang("es", false);
    spinning = spinWas;
    paintSpinBtn();
    setLang(before, false);
    expect(seasonNorth(new Date(2026, 9, 25)) === "autumn", "autumn");
    expect(seasonNorth(new Date(2026, 0, 15)) === "winter", "winter");
    expect(seasonNorth(new Date(2026, 6, 4)) === "summer", "summer");
    expect(seasonNorth(new Date(2026, 3, 10)) === "spring", "spring");
    var sunFix = sunGeo(new Date(Date.UTC(2026, 9, 25, 16, 0, 0)));
    expect(Math.abs(angDelta(sunFix.lon, -60)) < 1.5, "sun lon");
    expect(sunFix.lat < -8 && sunFix.lat > -18, "sun lat");
    var moonFix = moonGeo(new Date(Date.UTC(2026, 9, 25, 16, 0, 0)));
    expect(moonFix.elong >= 0 && moonFix.elong < 360, "moon elong");
    // Verify 3D Moon orbit positions & prograde geometry
    var m0 = moonOrbitPoint3D(0, 0, 0.26);
    var m90 = moonOrbitPoint3D(90, 0, 0.26);
    var m180 = moonOrbitPoint3D(180, 0, 0.26);
    var m270 = moonOrbitPoint3D(270, 0, 0.26);
    expect(m0.x > 0.95, "moon new on sun side");
    expect(m90.z < -0.5, "moon 90 behind earth");
    expect(m180.x < -0.95, "moon full on night side");
    expect(m270.z > 0.5, "moon 270 in front of earth");
    var sJune = computeSun3D(23.44, spinR, spinR * 1.29, 20);
    var sDec = computeSun3D(-23.44, spinR, spinR * 1.29, 20);
    expect(sJune.y < sDec.y && sJune.x > cx + spinR, "sun seasonal tilt");
    setLang("es", false);
    paintSky();
    expect(document.getElementById("skyWhen").textContent.length > 8, "clock");
    expect(/Primavera|Verano|Otoño|Invierno/.test(document.getElementById("skySeason").textContent), "season word");
    expect(document.getElementById("skySun").textContent.indexOf("Sol") >= 0, "sun line");
    expect(document.getElementById("linesAxis").textContent.indexOf("Eje terrestre") >= 0, "axis es");
    expect(document.getElementById("linesPoles").textContent.indexOf("Polo Norte") >= 0, "poles es");
    expect(document.getElementById("linesPar").textContent.indexOf("ecuador") >= 0, "parallel es");
    expect(document.getElementById("linesTrop").textContent.indexOf("Trópico de Cáncer") >= 0, "tropic es");
    expect(document.getElementById("linesPolar").textContent.indexOf("Círculo Polar Ártico") >= 0, "arctic es");
    expect(document.getElementById("linesHemi").textContent.indexOf("Greenwich") >= 0, "greenwich es");
    fillLayerCopy();
    expect(document.getElementById("layersTitle").textContent === "Dentro de la Tierra", "layers es");
    expect(document.getElementById("layerList").textContent.indexOf("Corteza") >= 0, "crust es");
    enterLayers();
    expect(mode === "layers", "mode layers");
    expect(document.body.classList.contains("show-layers"), "layers class");
    expect(document.getElementById("layersBox").hidden === false, "layers box");
    expect(document.getElementById("layersBtn").textContent === "Globo", "globe es");
    closeLayers(false);
    expect(mode !== "layers", "layers closed");
    expect(document.getElementById("layersBtn").textContent === "Capas", "capas es");
    setLang("en", false);
    enterLayers();
    expect(document.getElementById("layersTitle").textContent === "Inside Earth", "layers en");
    expect(document.getElementById("layersBtn").textContent === "Globe", "globe en");
    expect(getComputedStyle(document.getElementById("lines")).display === "none", "lines hide");
    closeLayers(false);
    setLang(before, false);
    var msg = fails.length ? "FAIL " + fails.slice(0, 10).join(" | ") : "PASS";
    document.title = msg;
    document.body.setAttribute("data-test", msg);
  }

  function bootLang() {
    var initial = "es";
    try {
      var stored = localStorage.getItem("tierra-lang");
      if (stored === "en" || stored === "es") initial = stored;
    } catch (err) { initial = "es"; }
    var params = new URLSearchParams(location.search);
    var q = params.get("lang");
    if (q === "en" || q === "es") initial = q;
    lang = initial;
  }

  function init() {
    if (typeof GEO === "undefined" || typeof LIFE === "undefined" || typeof NAMES === "undefined") return;
    canvas.setAttribute("aria-hidden", "true");
    prepareGeo();
    prepareCities();
    ensureBlackSea();
    buildTexture();
    makeStars();
    bootLang();
    buildChips();
    applyStatic();
    bindInput();
    sizeCanvas();
    setFocus({ level: "world", id: "world", lon: -30, lat: 15 });
    sizeCanvas();
    draw();
    var params = new URLSearchParams(location.search);
    if (params.get("selftest") === "1") runSelfTest();
    var demo = params.get("demo");
    if (demo) {
      var prevReduced = reduced;
      reduced = true;
      runDemo(demo);
      reduced = prevReduced;
    }
    kickSpin();
    startSkyClock();
  }

  init();
})();
