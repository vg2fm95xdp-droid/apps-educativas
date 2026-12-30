const CATS = {
  alk: { n: "Metal alcalino", color: "#e53935" },
  aem: { n: "Metal alcalinotérreo", color: "#ff8a00" },
  tm: { n: "Metal de transición", color: "#ffd000", ink: "#5a3b00" },
  ptm: { n: "Metal del bloque p", color: "#1fce6a" },
  mtl: { n: "Metaloide", color: "#00a99d" },
  nm: { n: "No metal", color: "#1e88e5" },
  hal: { n: "Halógeno", color: "#5e35b1" },
  ng: { n: "Gas noble", color: "#0d47a1" },
  lan: { n: "Lantánido", color: "#00838f" },
  act: { n: "Actínido", color: "#3949ab" }
};
const CAT_ORDER = ["alk", "aem", "tm", "ptm", "mtl", "nm", "hal", "ng", "lan", "act"];
const SPECIAL = {
  2: { noSolid: true, melt: { es: "No solidifica a presión atmosférica", en: "Does not freeze at atmospheric pressure" } },
  6: { sub: 3915, melt: { es: "Sublima hacia 3642 °C", en: "Sublimes near 3642 °C" } },
  33: { sub: 888, melt: { es: "Sublima hacia 615 °C", en: "Sublimes near 615 °C" } }
};
const PHASE_NAME = {
  es: { solid: "sólido", liquid: "líquido", gas: "gas" },
  en: { solid: "solid", liquid: "liquid", gas: "gas" }
};
const PHASE_COLOR = { solid: "var(--solid)", liquid: "var(--liquid)", gas: "var(--gas)", unk: "var(--unk)" };
const PHASE_ORDER = ["solid", "liquid", "gas", "unk"];
const ES_ALIASES = {
  26: ["Fierro"],
  30: ["Cinc"],
  40: ["Zirconio"],
  41: ["Columbio"],
  74: ["Tungsteno"],
  80: ["Azogue"],
  103: ["Laurencio"]
};
const UI = {
  es: {
    title: "Tabla periódica", kicker: "¡A explorar!",
    lede: "Los 118 elementos, con una muestra visual, sus propiedades y el lugar que ocupan en el mundo.",
    search: "Buscar nombre, símbolo o número", searchLabel: "Buscar", view: "Vista",
    viewTable: "Tabla", viewGallery: "Muestras", viewStates: "Estados", temp: "Temperatura", byPhase: "Colorear por estado",
    random: "Al azar", hover: "Haz clic en un elemento para abrir su ficha. Las flechas recorren la selección.",
    disclaimer: "Los números entre corchetes son el número de masa del isótopo de vida más larga. Del elemento 104 al 118 no existe una muestra visible: las propiedades físicas son predicciones. El punto de cada casilla indica el estado a la temperatura elegida. Las fotografías pertenecen a sus autores y se muestran con la licencia original.",
    all: "Todos", families: "Familias", one: "1 elemento", many: "{n} elementos",
    cat_alk: "Metal alcalino", cat_aem: "Metal alcalinotérreo", cat_tm: "Metal de transición",
    cat_ptm: "Metal del bloque p", cat_mtl: "Metaloide", cat_nm: "No metal", cat_hal: "Halógeno",
    cat_ng: "Gas noble", cat_lan: "Lantánido", cat_act: "Actínido",
    lanLabel: "Lantánidos<br>57–71", actLabel: "Actínidos<br>89–103",
    lanName: "Lantánidos", actName: "Actínidos",
    ariaEl: ", elemento ", jumpOf: ", del ", jumpTo: " al ",
    radioactive: "Radiactivo", dotKnown: "A esta temperatura: ", dotUnknown: "Estado no determinado",
    phaseFilterAria: "Filtrar por estado físico", phaseUnkShort: "Sin datos",
    phaseNone: "A {t} no hay datos suficientes para asignarle un estado.",
    phasePred: "A {t} el estado previsto es {p}.", phaseIs: "A {t} es {p}.",
    predicted: "(previsto)", predictedF: "(prevista)", unknown: "desconocido",
    photo: "Fotografía", illustration: "Ilustración", noSample: "Sin muestra visible",
    eyebrow: "Elemento {z} de 118", predProps: " · propiedades previstas", close: "Cerrar",
    atomicNumber: "Número atómico", atomicMass: "Masa atómica", group: "Grupo", period: "Periodo",
    block: "Bloque", state25: "Estado a 25 °C", melting: "Punto de fusión", boiling: "Punto de ebullición",
    density: "Densidad", en: "Electronegatividad", discovery: "Descubrimiento",
    atTemp: "A la temperatura elegida", fSeries: "serie f",
    electrons: " electrones, de la capa interior a la exterior.",
    bohr: "Modelo de Bohr, simplificado: no dibuja los orbitales. Configuración: ",
    radNote: "Es radiactivo. Esta ficha es divulgativa: no es un material para manipular fuera de una instalación autorizada.",
    langAria: "Cambiar el idioma a inglés", otherLang: "English",
    statesTitle: "Estados de la materia",
    statesLede: "La materia es todo lo que tiene masa y ocupa un lugar. Puede estar sólida, líquida o gaseosa. Si se calienta o se enfría, pasa de un estado a otro. Ese camino puede volver al principio: por eso es un ciclo.",
    stateSolid: "Sólido", stateLiquid: "Líquido", stateGas: "Gas",
    stateSolidBlurb: "Tiene forma propia. Sus partículas están muy juntas y casi no se mueven de su sitio. A 25 °C casi todos los metales son sólidos. El hielo es agua sólida.",
    stateLiquidBlurb: "No tiene forma propia: toma la del vaso. Sus partículas siguen juntas, pero se deslizan. El agua, el mercurio y el bromo son líquidos a temperatura ambiente.",
    stateGasBlurb: "No tiene forma ni volumen fijos. Llena todo el sitio donde está. Sus partículas van sueltas y muy deprisa. El aire es casi todo nitrógeno y oxígeno, dos gases.",
    examplesLabel: "En la tabla, a 25 °C",
    cycleTitle: "Los cambios de estado",
    cycleLede: "Cada cambio tiene ida y vuelta. Calentar suele empujar hacia el gas. Enfriar suele devolver la materia hacia el sólido.",
    cyclePick: "Elige un cambio del ciclo para ver qué pasa.",
    meltName: "Fusión", meltWay: "Sólido → líquido",
    meltText: "El sólido se derrite y pasa a líquido. El hielo se vuelve agua. El hierro también se funde, pero hace falta muchísimo calor.",
    freezeName: "Solidificación", freezeWay: "Líquido → sólido",
    freezeText: "El líquido se congela y pasa a sólido. El agua se vuelve hielo. El mercurio se solidifica muy por debajo de cero.",
    evapName: "Evaporación", evapWay: "Líquido → gas",
    evapText: "El líquido pasa a gas. El agua lo hace poco a poco, incluso sin hervir. Cuando hierve, el cambio es rápido: eso es la ebullición.",
    condName: "Condensación", condWay: "Gas → líquido",
    condText: "El gas se enfría y vuelve a líquido. El vaho en un vaso frío es agua que estaba en el aire.",
    subName: "Sublimación", subWay: "Sólido → gas",
    subText: "El sólido pasa a gas sin pasar por líquido. El yodo, todavía sólido, suelta un vapor violeta. El carbono y el arsénico subliman a presión normal, y hace falta muchísimo calor.",
    depName: "Deposición", depWay: "Gas → sólido",
    depText: "El gas pasa a sólido sin hacerse líquido. La escarcha es vapor de agua que se volvió hielo. El vapor de yodo también puede volver a cristales.",
    waterTitle: "El ciclo del agua",
    waterLede: "La misma agua recorre estos cambios una y otra vez. Por eso lo llamamos ciclo.",
    water1t: "Sol y evaporación",
    water1d: "El sol calienta el mar, los ríos y la nieve. Una parte del agua se evapora y sube como vapor invisible.",
    water2t: "Nubes",
    water2d: "Arriba, el vapor se enfría y se condensa en gotitas minúsculas. Juntas forman una nube. Las plantas también sueltan vapor.",
    water3t: "Lluvia o nieve",
    water3d: "Las gotas crecen y caen. Si el aire está frío, caen como nieve o granizo: agua sólida.",
    water4t: "Vuelta a empezar",
    water4d: "El agua corre a ríos y al mar, o queda como hielo. El sol la calienta otra vez.",
    plasmaTitle: "Y el plasma",
    plasmaText: "Hay un cuarto estado. En el plasma, el gas está tan caliente que sus partículas se parten y quedan con carga eléctrica. El Sol, los rayos y algunas lámparas son plasma. En esta tabla, el puntito de cada elemento marca solo sólido, líquido o gas.",
    seeOnTable: "Ver los estados en la tabla"
  },
  en: {
    title: "Periodic table", kicker: "Let's explore!",
    lede: "All 118 elements, with a visual sample, their properties, and the place they hold in the world.",
    search: "Search by name, symbol, or number", searchLabel: "Search", view: "View",
    viewTable: "Table", viewGallery: "Samples", viewStates: "States", temp: "Temperature", byPhase: "Color by state",
    random: "Random", hover: "Click an element to open its card. The arrow keys move through the selection.",
    disclaimer: "Numbers in brackets are the mass number of the longest-lived isotope. Elements 104 to 118 have no visible sample: their physical properties are predictions. The dot on each tile shows the state at the chosen temperature. Photographs belong to their authors and are shown under the original license.",
    all: "All", families: "Families", one: "1 element", many: "{n} elements",
    cat_alk: "Alkali metal", cat_aem: "Alkaline earth metal", cat_tm: "Transition metal",
    cat_ptm: "p-block metal", cat_mtl: "Metalloid", cat_nm: "Nonmetal", cat_hal: "Halogen",
    cat_ng: "Noble gas", cat_lan: "Lanthanide", cat_act: "Actinide",
    lanLabel: "Lanthanides<br>57–71", actLabel: "Actinides<br>89–103",
    lanName: "Lanthanides", actName: "Actinides",
    ariaEl: ", element ", jumpOf: ", ", jumpTo: " to ",
    radioactive: "Radioactive", dotKnown: "At this temperature: ", dotUnknown: "State not determined",
    phaseFilterAria: "Filter by physical state", phaseUnkShort: "No data",
    phaseNone: "At {t} there is not enough data to assign a state.",
    phasePred: "At {t} the predicted state is {p}.", phaseIs: "At {t} it is {p}.",
    predicted: "(predicted)", predictedF: "(predicted)", unknown: "unknown",
    photo: "Photograph", illustration: "Illustration", noSample: "No visible sample",
    eyebrow: "Element {z} of 118", predProps: " · predicted properties", close: "Close",
    atomicNumber: "Atomic number", atomicMass: "Atomic mass", group: "Group", period: "Period",
    block: "Block", state25: "State at 25 °C", melting: "Melting point", boiling: "Boiling point",
    density: "Density", en: "Electronegativity", discovery: "Discovery",
    atTemp: "At the chosen temperature", fSeries: "f series",
    electrons: " electrons, from the inner shell to the outer.",
    bohr: "Simplified Bohr model: it does not draw the orbitals. Configuration: ",
    radNote: "It is radioactive. This card is for explanation only: it is not a material to handle outside an authorized facility.",
    langAria: "Switch language to Spanish", otherLang: "Español",
    statesTitle: "States of matter",
    statesLede: "Matter is anything that has mass and takes up space. It can be solid, liquid, or gas. Heat and cold move it from one state to another. That path can come back to the start, so it is a cycle.",
    stateSolid: "Solid", stateLiquid: "Liquid", stateGas: "Gas",
    stateSolidBlurb: "It keeps its own shape. Its particles are packed tight and barely leave their places. At 25 °C almost every metal is solid. Ice is solid water.",
    stateLiquidBlurb: "It has no shape of its own: it takes the shape of the cup. Its particles stay close, but they slide. Water, mercury, and bromine are liquids at room temperature.",
    stateGasBlurb: "It has no fixed shape or volume. It fills whatever space it is in. Its particles fly far apart and very fast. Air is mostly nitrogen and oxygen, two gases.",
    examplesLabel: "On the table, at 25 °C",
    cycleTitle: "Changes of state",
    cycleLede: "Each change has a way forward and a way back. Heating usually pushes matter toward a gas. Cooling usually brings it back toward a solid.",
    cyclePick: "Choose a change in the cycle to see what happens.",
    meltName: "Melting", meltWay: "Solid → liquid",
    meltText: "The solid melts and becomes a liquid. Ice becomes water. Iron melts too, but it needs a great deal of heat.",
    freezeName: "Freezing", freezeWay: "Liquid → solid",
    freezeText: "The liquid freezes and becomes a solid. Water becomes ice. Mercury freezes far below zero.",
    evapName: "Evaporation", evapWay: "Liquid → gas",
    evapText: "The liquid becomes a gas. Water does this slowly, even without boiling. When it boils, the change is fast: that is boiling.",
    condName: "Condensation", condWay: "Gas → liquid",
    condText: "The gas cools and becomes liquid again. The mist on a cold glass is water that was in the air.",
    subName: "Sublimation", subWay: "Solid → gas",
    subText: "The solid becomes a gas without passing through a liquid. Solid iodine gives off a violet vapor. Carbon and arsenic sublime at normal pressure, and that takes a great deal of heat.",
    depName: "Deposition", depWay: "Gas → solid",
    depText: "The gas becomes a solid without turning into a liquid. Frost is water vapor that turned straight into ice. Iodine vapor can turn back into crystals too.",
    waterTitle: "The water cycle",
    waterLede: "The same water goes through these changes again and again. That is why we call it a cycle.",
    water1t: "Sun and evaporation",
    water1d: "The sun heats the sea, rivers, and snow. Some of the water evaporates and rises as invisible vapor.",
    water2t: "Clouds",
    water2d: "Up high, the vapor cools and condenses into tiny droplets. Together they make a cloud. Plants also release vapor.",
    water3t: "Rain or snow",
    water3d: "The drops grow and fall. If the air is cold, they fall as snow or hail: solid water.",
    water4t: "Around again",
    water4d: "The water runs to rivers and the sea, or stays as ice. The sun heats it once more.",
    plasmaTitle: "And plasma",
    plasmaText: "There is a fourth state. In a plasma, the gas is so hot that its particles split and carry an electric charge. The Sun, lightning, and some lamps are plasma. On this table, the dot on each element marks only solid, liquid, or gas.",
    seeOnTable: "See the states on the table"
  }
};

function storedLang() {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "es") return q;
    return localStorage.getItem("pt-lang") === "en" ? "en" : "es";
  } catch (err) {
    return "es";
  }
}
const state = { q: "", cat: "all", phase: "all", tempC: 25, byPhase: false, view: "table", z: null, lastZ: null, lang: storedLang(), matter: "solid", change: "" };
const MATTER_KEY = { solid: "stateSolidBlurb", liquid: "stateLiquidBlurb", gas: "stateGasBlurb" };
const MATTER_EX = { solid: [26, 79, 53], liquid: [80, 35], gas: [8, 7, 2] };
const CHANGE_KEY = { melt: "meltText", freeze: "freezeText", evap: "evapText", cond: "condText", sub: "subText", dep: "depText" };
const CHANGE_EX = { melt: [26, 31], freeze: [80, 35], evap: [35, 80], cond: [8, 7], sub: [53, 6, 33], dep: [53] };
const CHANGE_TARGET = { melt: "liquid", freeze: "solid", evap: "gas", cond: "liquid", sub: "gas", dep: "solid" };
const WATER_CHANGE = { "1": "evap", "2": "cond", "3": "freeze", "4": "melt" };

function t(key) {
  const pack = UI[state.lang] || UI.es;
  return pack[key] != null ? pack[key] : UI.es[key];
}
function fill(key, map) {
  return t(key).replace(/\{(\w+)\}/g, (_, name) => map[name] == null ? "" : String(map[name]));
}
function phaseName(code) {
  const table = PHASE_NAME[state.lang] || PHASE_NAME.es;
  return table[code] || "";
}
function catName(key) { return t("cat_" + key); }
function viewEl(el) {
  if (!el || state.lang !== "en" || typeof EN === "undefined" || !EN[el.z]) return el;
  const extra = EN[el.z];
  const copy = Object.assign({}, el);
  copy.n = extra.n;
  copy.sum = extra.sum;
  copy.cap = extra.cap;
  if (extra.who) copy.who = extra.who;
  if (extra.u) copy.uses = extra.u.map((pair) => ({ t: pair[0], d: pair[1] }));
  copy.safe = extra.safe || "";
  return copy;
}
function nameList(el) {
  const names = [el.n];
  if (ES_ALIASES[el.z]) names.push.apply(names, ES_ALIASES[el.z]);
  const extra = typeof EN !== "undefined" ? EN[el.z] : null;
  if (extra) {
    names.push(extra.n);
    if (extra.a) names.push.apply(names, extra.a);
  }
  return names;
}
function creditText(el) {
  if (!el || !el.credit) return "";
  if (state.lang !== "en") return el.credit;
  return el.credit
    .replace(/Autor desconocido/g, "Unknown author")
    .replace(/dominio público/g, "public domain")
    .replace(/licencia libre/g, "free license")
    .replace(/atribución requerida/g, "attribution required");
}
function localNum(text) {
  if (text == null) return "";
  const value = String(text);
  return state.lang === "en" ? value.replace(/(\d),(\d)/g, "$1.$2") : value;
}
const byNumber = new Map(ELEMENTS.map((el) => [el.z, el]));

const tableEl = document.getElementById("table");
const ftableEl = document.getElementById("ftable");
const galleryEl = document.getElementById("gallery");
const dialog = document.getElementById("ficha");
const qInput = document.getElementById("q");

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[ch]));
}
function norm(value) {
  return String(value ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}
function catOf(el) { return CATS[el.c] || CATS.tm; }
function fmtNum(n, digits) {
  if (n == null || !isFinite(Number(n))) return "—";
  const text = Number(n).toFixed(digits).replace("-", "−");
  return state.lang === "en" ? text : text.replace(".", ",");
}
function fmtCFromK(k) {
  if (k == null || !isFinite(Number(k))) return "—";
  const c = Number(k) - 273.15;
  const digits = Math.abs(c) >= 100 ? 0 : 1;
  return fmtNum(c, digits) + " °C";
}
function tempLabel(c) {
  const k = Math.round(c + 273.15);
  const digits = Math.abs(c) >= 100 ? 0 : (c % 1 === 0 ? 0 : 1);
  return fmtNum(c, digits) + " °C · " + k + " K";
}
function phaseAt(el, celsius) {
  const special = SPECIAL[el.z];
  const k = celsius + 273.15;
  if (special && special.noSolid) {
    if (el.boil == null) return "unk";
    return k < el.boil ? "liquid" : "gas";
  }
  if (special && special.sub) return k < special.sub ? "solid" : "gas";
  const melt = el.melt == null ? null : Number(el.melt);
  const boil = el.boil == null ? null : Number(el.boil);
  if (melt == null && boil == null) return "unk";
  if (melt == null || boil == null) {
    if (melt != null && k < melt) return "solid";
    if (boil != null && melt == null && k >= boil) return "gas";
    return "unk";
  }
  if (k < melt) return "solid";
  if (k < boil) return "liquid";
  return "gas";
}
function matches(el) {
  if (state.cat !== "all" && el.c !== state.cat) return false;
  if (state.phase !== "all" && phaseAt(el, state.tempC) !== state.phase) return false;
  const q = state.q.trim();
  if (!q) return true;
  const nq = norm(q);
  if (/^\d+$/.test(q)) return String(el.z).startsWith(q);
  if (norm(el.s).startsWith(nq)) return true;
  return nameList(el).some((name) => {
    const folded = norm(name);
    return folded.startsWith(nq) || (nq.length >= 3 && folded.includes(nq));
  });
}
function visible() { return ELEMENTS.filter(matches); }
function navList(z) {
  const list = visible();
  if (list.some((item) => item.z === z)) return list;
  return ELEMENTS;
}

function synthHtml(el) {
  const color = catOf(el).color;
  return `<div class="synth" style="--c:${color}">
    <div class="synth-ring r1"></div>
    <div class="synth-ring r2"></div>
    <div class="synth-ring r3"></div>
    <div class="tracks"><i></i><i></i><i></i><i></i><i></i></div>
    <div class="synth-symbol">${esc(el.s)}</div>
  </div>`;
}
function mediaHtml(el, large) {
  if (!el.img) return synthHtml(el);
  const shown = viewEl(el);
  const alt = esc(shown.cap || shown.n);
  return `<img src="${esc(el.img)}" alt="${alt}" ${large ? "" : 'loading="lazy"'} data-z="${el.z}">`;
}

function cellButton(el) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "cell";
  btn.dataset.z = String(el.z);
  const shown = viewEl(el);
  btn.title = shown.n;
  btn.setAttribute("aria-label", shown.n + t("ariaEl") + el.z);
  const cat = catOf(el);
  btn.style.setProperty("--c", cat.color);
  if (cat.ink) {
    btn.style.setProperty("--ink-on", cat.ink);
    btn.classList.add("ink");
  }
  btn.innerHTML = `<span class="z">${el.z}</span><span class="sym">${esc(el.s)}</span><span class="nm">${esc(shown.n)}</span><i class="dot"></i>${el.rad ? `<i class="radflag" title="${esc(t("radioactive"))}"></i>` : ""}`;
  const describe = () => {
    state.lastZ = el.z;
    const current = viewEl(el);
    document.getElementById("hoverline").innerHTML = `<b>${esc(el.s)} · ${esc(current.n)}</b> · ${esc(catName(el.c))} · ${esc(phaseSentence(el))}`;
  };
  btn.addEventListener("mouseenter", describe);
  btn.addEventListener("focus", describe);
  btn.addEventListener("click", () => openFicha(el.z));
  return btn;
}

function buildTable() {
  for (let g = 1; g <= 18; g++) {
    const h = document.createElement("div");
    h.className = "gh";
    h.textContent = String(g);
    h.style.gridColumn = String(g + 1);
    h.style.gridRow = "1";
    tableEl.appendChild(h);
  }
  for (let p = 1; p <= 7; p++) {
    const h = document.createElement("div");
    h.className = "ph";
    h.textContent = String(p);
    h.style.gridColumn = "1";
    h.style.gridRow = String(p + 1);
    tableEl.appendChild(h);
  }
  for (const el of ELEMENTS) {
    if (el.y >= 9) continue;
    const btn = cellButton(el);
    btn.style.gridColumn = String(el.x + 1);
    btn.style.gridRow = String(el.y + 1);
    tableEl.appendChild(btn);
  }
  addJump(6, "57–71", "Ln", "lanName", "lan");
  addJump(7, "89–103", "An", "actName", "act");

  const lanLabel = document.createElement("div");
  lanLabel.className = "flabel";
  lanLabel.dataset.i18nHtml = "lanLabel";
  lanLabel.innerHTML = t("lanLabel");
  lanLabel.style.gridColumn = "1 / 4";
  lanLabel.style.gridRow = "1";
  ftableEl.appendChild(lanLabel);
  const actLabel = document.createElement("div");
  actLabel.className = "flabel";
  actLabel.dataset.i18nHtml = "actLabel";
  actLabel.innerHTML = t("actLabel");
  actLabel.style.gridColumn = "1 / 4";
  actLabel.style.gridRow = "2";
  ftableEl.appendChild(actLabel);
  for (const el of ELEMENTS) {
    if (el.y < 9) continue;
    const btn = cellButton(el);
    btn.classList.add(el.y === 9 ? "lan" : "act");
    btn.style.gridColumn = String(el.x + 1);
    btn.style.gridRow = el.y === 9 ? "1" : "2";
    ftableEl.appendChild(btn);
  }
}

function addJump(period, range, sym, nameKey, series) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "cell jump";
  btn.dataset.series = series;
  btn.dataset.nameKey = nameKey;
  btn.style.setProperty("--c", CATS[series].color);
  btn.style.gridColumn = "4";
  btn.style.gridRow = String(period + 1);
  const name = t(nameKey);
  btn.setAttribute("aria-label", name + t("jumpOf") + range.replace("–", t("jumpTo")));
  btn.innerHTML = `<span class="z">${range}</span><span class="sym">${sym}</span><span class="nm">${esc(name)}</span>`;
  btn.addEventListener("mouseenter", () => ftableEl.dataset.hot = series);
  btn.addEventListener("mouseleave", () => delete ftableEl.dataset.hot);
  btn.addEventListener("click", () => {
    ftableEl.scrollIntoView({ behavior: "smooth", block: "center" });
    ftableEl.dataset.hot = series;
    window.setTimeout(() => delete ftableEl.dataset.hot, 1200);
  });
  tableEl.appendChild(btn);
}

function buildGallery() {
  const frag = document.createDocumentFragment();
  for (const el of ELEMENTS) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "gcard";
    btn.dataset.z = String(el.z);
    btn.style.setProperty("--c", catOf(el).color);
    const shown = viewEl(el);
    btn.innerHTML = `<div class="gmedia">${el.img ? mediaHtml(el, false) : synthHtml(el)}</div><div class="gmeta"><b>${esc(el.s)}</b><span>${el.z} · ${esc(shown.n)}</span><small>${esc(catName(el.c))}</small></div>`;
    btn.addEventListener("click", () => openFicha(el.z));
    frag.appendChild(btn);
  }
  galleryEl.appendChild(frag);
  galleryEl.addEventListener("error", (event) => {
    const img = event.target;
    if (!(img instanceof HTMLImageElement)) return;
    const el = byNumber.get(Number(img.dataset.z));
    if (!el) return;
    img.parentElement.innerHTML = synthHtml(el);
  }, true);
}

function buildFilters() {
  const host = document.getElementById("filters");
  const all = document.createElement("button");
  all.type = "button";
  all.className = "chip on";
  all.dataset.cat = "all";
  all.textContent = t("all");
  host.appendChild(all);
  for (const key of CAT_ORDER) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip";
    btn.dataset.cat = key;
    btn.style.setProperty("--c", CATS[key].color);
    if (CATS[key].ink) btn.style.setProperty("--ink-on", CATS[key].ink);
    btn.innerHTML = `<i></i>${esc(catName(key))}`;
    btn.setAttribute("aria-pressed", "false");
    host.appendChild(btn);
  }
  host.setAttribute("role", "group");
  host.setAttribute("aria-label", t("families"));
  host.addEventListener("click", (event) => {
    const btn = event.target.closest("button");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    syncChips();
    applyFilter();
  });
  const legend = document.getElementById("legend");
  for (const key of CAT_ORDER) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "lg";
    b.style.setProperty("--c", CATS[key].color);
    b.dataset.cat = key;
    b.innerHTML = `<i></i>${esc(catName(key))}`;
    b.addEventListener("click", () => {
      state.cat = state.cat === key ? "all" : key;
      syncChips();
      applyFilter();
    });
    legend.appendChild(b);
  }
  const pHost = document.getElementById("phase-legend");
  if (pHost) {
    for (const code of PHASE_ORDER) {
      const pb = document.createElement("button");
      pb.type = "button";
      pb.className = "pchip";
      pb.dataset.phase = code;
      pb.style.setProperty("--p", PHASE_COLOR[code]);
      pb.setAttribute("aria-pressed", "false");
      pb.innerHTML = `<i></i><span class="plbl"></span> <b>0</b>`;
      pHost.appendChild(pb);
    }
    pHost.addEventListener("click", (event) => {
      const pb = event.target.closest(".pchip");
      if (!pb) return;
      const code = pb.dataset.phase;
      state.phase = state.phase === code ? "all" : code;
      syncPhaseLegend();
      applyFilter();
    });
  }
}

function phaseChipLabel(code) {
  if (code === "solid") return t("stateSolid");
  if (code === "liquid") return t("stateLiquid");
  if (code === "gas") return t("stateGas");
  return t("phaseUnkShort");
}

function syncPhaseLegend(counts) {
  const pHost = document.getElementById("phase-legend");
  if (!pHost) return;
  pHost.setAttribute("aria-label", t("phaseFilterAria"));
  for (const pb of pHost.querySelectorAll(".pchip")) {
    const code = pb.dataset.phase;
    const on = state.phase === code;
    pb.classList.toggle("on", on);
    pb.setAttribute("aria-pressed", on ? "true" : "false");
    pb.querySelector(".plbl").textContent = phaseChipLabel(code);
    if (counts) {
      const c = counts[code] || 0;
      pb.querySelector("b").textContent = String(c);
      pb.classList.toggle("hidden", code === "unk" && c === 0 && !on);
    }
  }
}

function syncChips() {
  for (const chip of document.querySelectorAll("#filters .chip")) {
    const on = chip.dataset.cat === state.cat;
    chip.classList.toggle("on", on);
    chip.setAttribute("aria-pressed", on ? "true" : "false");
  }
}

function applyFilter() {
  const list = visible();
  const show = new Set(list.map((el) => el.z));
  for (const btn of document.querySelectorAll(".cell[data-z], .gcard[data-z]")) {
    btn.classList.toggle("dim", !show.has(Number(btn.dataset.z)));
  }
  for (const jump of document.querySelectorAll(".cell.jump")) {
    jump.classList.toggle("dim", !list.some((el) => el.c === jump.dataset.series));
  }
  const total = show.size;
  const count = document.getElementById("count");
  count.textContent = total === 1 ? t("one") : fill("many", { n: total });
  syncChips();
}

function paintPhases() {
  const counts = { solid: 0, liquid: 0, gas: 0, unk: 0 };
  for (const el of ELEMENTS) {
    const ph = phaseAt(el, state.tempC);
    counts[ph] = (counts[ph] || 0) + 1;
  }
  for (const btn of document.querySelectorAll(".cell[data-z]")) {
    const el = byNumber.get(Number(btn.dataset.z));
    const phase = phaseAt(el, state.tempC);
    btn.style.setProperty("--p", PHASE_COLOR[phase]);
    btn.classList.toggle("byphase", state.byPhase);
    const dot = btn.querySelector(".dot");
    if (dot) dot.title = phaseName(phase) ? t("dotKnown") + phaseName(phase) : t("dotUnknown");
  }
  syncPhaseLegend(counts);
  const line = document.getElementById("phaseLine");
  if (line && state.z) line.textContent = phaseSentence(byNumber.get(state.z));
  if (state.phase !== "all") applyFilter();
}

function phaseSentence(el) {
  const phase = phaseAt(el, state.tempC);
  const temp = tempLabel(state.tempC);
  const name = phaseName(phase);
  if (!name) return fill("phaseNone", { t: temp });
  if (el.pred) return fill("phasePred", { t: temp, p: name });
  return fill("phaseIs", { t: temp, p: name });
}

function meltText(el) {
  const special = SPECIAL[el.z];
  if (special && special.melt) return special.melt[state.lang] || special.melt.es;
  const text = fmtCFromK(el.melt);
  return el.pred && text !== "—" ? text + " " + t("predicted") : text;
}
function boilText(el) {
  if (SPECIAL[el.z] && SPECIAL[el.z].sub) return "—";
  const text = fmtCFromK(el.boil);
  return el.pred && text !== "—" ? text + " " + t("predicted") : text;
}
function denText(el) {
  if (!el.den) return "—";
  const text = localNum(el.den);
  return el.pred ? text + " " + t("predictedF") : text;
}

function shellList(el) {
  if (Array.isArray(el.shells)) return el.shells;
  if (el.shells == null || el.shells === "") return [];
  return [el.shells];
}
function cleanCfg(el) {
  return String(el.cfg || "").replace(/^\*\s*/, "").replace(/\s+/g, " ").trim();
}
function shellsHtml(el) {
  const shells = shellList(el);
  const cat = catOf(el);
  const color = cat.color;
  const k = shells.length;
  const cx = 92;
  const cy = 92;
  const rStart = k <= 2 ? 36 : (k <= 4 ? 31 : 27);
  const rEnd = k === 1 ? 50 : (k <= 3 ? rStart + (k - 1) * 18 : 83);
  const step = k > 1 ? (rEnd - rStart) / (k - 1) : 0;
  const ringsSvg = [];
  const dotsSvg = [];
  shells.forEach((count, idx) => {
    const r = rStart + idx * step;
    const isOuter = idx === k - 1;
    ringsSvg.push(`<circle cx="${cx}" cy="${cy}" r="${r.toFixed(2)}" fill="none" stroke="${color}" stroke-opacity="${isOuter ? "0.85" : "0.45"}" stroke-width="${isOuter ? "1.8" : "1.4"}" stroke-dasharray="${isOuter ? "none" : "3.5 3"}"/>`);
    const n = Number(count) || 0;
    const er = isOuter ? 3.5 : (n > 18 ? 2.2 : (n > 8 ? 2.6 : 3.0));
    const rotOffset = -Math.PI / 2 + (idx % 2) * (Math.PI / Math.max(4, n));
    for (let j = 0; j < n; j++) {
      const ang = rotOffset + (j * 2 * Math.PI) / n;
      const ex = cx + r * Math.cos(ang);
      const ey = cy + r * Math.sin(ang);
      dotsSvg.push(`<circle cx="${ex.toFixed(2)}" cy="${ey.toFixed(2)}" r="${er}" fill="${isOuter ? "#1a237e" : color}" stroke="#fff" stroke-width="1.1"/>`);
    }
  });
  const nucTextFill = cat.ink || "#ffffff";
  const gradId = "nuc-" + el.z;
  const svg = `<svg class="atom" viewBox="0 0 184 184" aria-hidden="true">
    <defs>
      <radialGradient id="${gradId}" cx="35%" cy="35%" r="68%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.55"/>
        <stop offset="48%" stop-color="${color}" stop-opacity="1"/>
        <stop offset="100%" stop-color="#2c2344" stop-opacity="0.92"/>
      </radialGradient>
    </defs>
    ${ringsSvg.join("")}
    ${dotsSvg.join("")}
    <circle cx="${cx}" cy="${cy}" r="19" fill="url(#${gradId})" stroke="#fff" stroke-width="1.5"/>
    <text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" fill="${nucTextFill}" font-size="13.5" font-weight="800">${esc(el.s)}</text>
  </svg>`;
  const counts = shells.join(" · ");
  return `<div class="atomwrap">${svg}<p class="atomnote"><b>${esc(counts)}</b>${esc(t("electrons"))}<br>${esc(t("bohr"))}<span class="cfg">${esc(cleanCfg(el))}${el.pred ? " " + esc(t("predicted")) : ""}</span></p></div>`;
}

function openFicha(z) {
  const el = byNumber.get(z);
  if (!el) return;
  state.z = z;
  state.lastZ = z;
  const keepFocus = dialog.open && dialog.contains(document.activeElement)
    ? document.activeElement.getAttribute("data-act")
    : "";
  const list = navList(z);
  const index = Math.max(0, list.findIndex((item) => item.z === z));
  const prev = list[(index - 1 + list.length) % list.length];
  const next = list[(index + 1) % list.length];
  const shown = viewEl(el);
  const prevShown = viewEl(prev);
  const nextShown = viewEl(next);
  const kind = el.kind || (el.img ? "foto" : "sintesis");
  const badge = kind === "foto" ? t("photo") : kind === "ilustracion" ? t("illustration") : t("noSample");
  const badgeClass = kind === "foto" ? "badge" : "badge warn";
  const visual = el.img
    ? `<div class="matte"><img src="${esc(el.img)}" alt="${esc(shown.cap || shown.n)}" data-z="${el.z}"></div>`
    : synthHtml(el);
  const uses = (shown.uses || []).map((use, i) => `<article><em>0${i + 1}</em><h3>${esc(use.t)}</h3><p>${esc(use.d)}</p></article>`).join("");
  const group = el.y >= 9 ? t("fSeries") : String(el.g);
  const room = phaseAt(el, 25);
  const roomText = phaseName(room) || t("unknown");
  dialog.innerHTML = `<div class="sheet" style="--c:${catOf(el).color}">
    <div class="sheet-top">
      <div>
        <p class="eyebrow">${esc(fill("eyebrow", { z: el.z }))}</p>
        <h2>${esc(shown.n)} <span>${esc(el.s)}</span></h2>
        <p class="catline">${esc(catName(el.c))}${el.pred ? esc(t("predProps")) : ""}</p>
      </div>
      <div class="sheet-actions">
        <button class="langbtn" type="button" data-act="lang">${esc(t("otherLang"))}</button>
        <button class="close" type="button" data-act="close">${esc(t("close"))}</button>
      </div>
    </div>
    <div class="layout">
      <div class="stage-col">
        <div class="stage">${visual}<span class="${badgeClass}">${esc(badge)}</span></div>
        <p class="cap">${esc(shown.cap || "")}</p>
        ${el.credit ? `<p class="credit">${esc(creditText(el))}</p>` : ""}
      </div>
      <div>
        <p class="sum">${esc(shown.sum || "")}</p>
        <dl class="stats">
          <div><dt>${esc(t("atomicNumber"))}</dt><dd>${el.z}</dd></div>
          <div><dt>${esc(t("atomicMass"))}</dt><dd>${esc(localNum(el.m))}</dd></div>
          <div><dt>${esc(t("group"))}</dt><dd>${esc(group)}</dd></div>
          <div><dt>${esc(t("period"))}</dt><dd>${el.p}</dd></div>
          <div><dt>${esc(t("block"))}</dt><dd>${esc(el.block)}</dd></div>
          <div><dt>${esc(t("state25"))}</dt><dd>${esc(roomText)}${el.pred && room !== "unk" ? " " + esc(t("predicted")) : ""}</dd></div>
          <div><dt>${esc(t("melting"))}</dt><dd>${esc(meltText(el))}</dd></div>
          <div><dt>${esc(t("boiling"))}</dt><dd>${esc(boilText(el))}</dd></div>
          <div><dt>${esc(t("density"))}</dt><dd>${esc(denText(el))}</dd></div>
          <div><dt>${esc(t("en"))}</dt><dd>${el.en ? esc(localNum(el.en)) : "—"}</dd></div>
          <div><dt>${esc(t("discovery"))}</dt><dd>${esc(shown.who || "—")}${el.year ? " · " + esc(el.year) : ""}</dd></div>
          <div><dt>${esc(t("atTemp"))}</dt><dd id="phaseLine">${esc(phaseSentence(el))}</dd></div>
        </dl>
      </div>
    </div>
    <div class="uses">${uses}</div>
    ${shellsHtml(el)}
    <div class="notes">
      ${el.rad ? `<p class="radnote">${esc(t("radNote"))}</p>` : ""}
      ${shown.safe ? `<p class="safe">${esc(shown.safe)}</p>` : ""}
    </div>
    <div class="nav">
      <button type="button" data-act="prev" ${list.length < 2 ? "disabled" : ""}>← ${esc(prev.s)} ${esc(prevShown.n)}</button>
      <button type="button" data-act="next" ${list.length < 2 ? "disabled" : ""}>${esc(next.s)} ${esc(nextShown.n)} →</button>
    </div>
  </div>`;
  dialog.setAttribute("aria-label", shown.n + t("ariaEl") + el.z);
  if (!dialog.open) dialog.showModal();
  else if (keepFocus) dialog.querySelector('[data-act="' + keepFocus + '"]')?.focus();
}

dialog.addEventListener("click", (event) => {
  const img = event.target.closest("img");
  if (img) {
    const col = img.closest(".stage-col");
    if (col) {
      const zooming = !col.classList.contains("zoomed");
      col.classList.toggle("zoomed", zooming);
      if (zooming) {
        const ratio = (img.naturalWidth && img.naturalHeight) ? (img.naturalWidth / img.naturalHeight) : 1.25;
        const maxH = Math.max(520, Math.min(window.innerHeight * 0.82, 680));
        const maxW = Math.min(dialog.clientWidth - 88, 860);
        img.style.width = Math.max(260, Math.round(Math.min(maxW, maxH * ratio))) + "px";
      } else {
        img.style.width = "";
      }
    }
    return;
  }
  const act = event.target.closest("[data-act]");
  if (!act) {
    if (event.target === dialog) dialog.close();
    return;
  }
  if (act.dataset.act === "lang") {
    setLang(state.lang === "en" ? "es" : "en");
    return;
  }
  if (act.dataset.act === "close") dialog.close();
  if (act.dataset.act === "prev" || act.dataset.act === "next") {
    const list = navList(state.z);
    const index = list.findIndex((item) => item.z === state.z);
    if (index < 0 || list.length < 2) return;
    const step = act.dataset.act === "next" ? 1 : -1;
    const target = list[(index + step + list.length) % list.length];
    if (target) openFicha(target.z);
  }
});
dialog.addEventListener("close", () => {
  const prevZ = state.z || state.lastZ;
  state.z = null;
  if (prevZ && state.view !== "states") {
    const selector = state.view === "gallery" ? `.gcard[data-z="${prevZ}"]` : `.cell[data-z="${prevZ}"]`;
    document.querySelector(selector)?.focus({ preventScroll: true });
  }
});
dialog.addEventListener("error", (event) => {
  const img = event.target;
  if (!(img instanceof HTMLImageElement)) return;
  const el = byNumber.get(Number(img.dataset.z));
  if (!el) return;
  const stage = img.closest(".stage");
  if (stage) stage.querySelector(".matte")?.replaceWith(document.createRange().createContextualFragment(synthHtml(el)));
}, true);

qInput.addEventListener("input", () => {
  state.q = qInput.value;
  if (state.view === "states" && state.q.trim()) setView("table");
  applyFilter();
});
document.getElementById("temp").addEventListener("input", (event) => {
  state.tempC = Number(event.target.value);
  document.getElementById("tempOut").textContent = tempLabel(state.tempC);
  paintPhases();
});
document.getElementById("byPhase").addEventListener("change", (event) => {
  state.byPhase = event.target.checked;
  paintPhases();
});
document.getElementById("random").addEventListener("click", () => {
  const list = visible();
  if (!list.length) return;
  openFicha(list[Math.floor(Math.random() * list.length)].z);
});
document.getElementById("view-table").addEventListener("click", () => setView("table"));
document.getElementById("view-gallery").addEventListener("click", () => setView("gallery"));
document.getElementById("view-states").addEventListener("click", () => setView("states"));

const MATTER_DOTS = [];
let matterMode = "solid";
let matterRaf = 0;
let matterLast = 0;
let matterReady = false;

function paintDot(dot) {
  dot.el.style.transform = "translate3d(" + dot.x.toFixed(1) + "px," + dot.y.toFixed(1) + "px,0)";
}
function matterReduced() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function layoutParticles(mode) {
  const host = document.querySelector("#states .particles");
  if (!host) return;
  if (mode === "gas" && matterMode !== "gas") {
    MATTER_DOTS.forEach((dot) => {
      dot.vx = Math.cos(dot.phase) * (230 + (dot.i % 5) * 34);
      dot.vy = Math.sin(dot.phase) * (220 + (dot.i % 4) * 36);
    });
  } else if (mode === "liquid" && matterMode !== "liquid") {
    MATTER_DOTS.forEach((dot) => {
      if (matterMode === "solid") {
        dot.vx = Math.cos(dot.phase) * 50;
        dot.vy = 90;
      } else {
        dot.vx *= 0.28;
        dot.vy = Math.abs(dot.vy) * 0.25 + 45;
      }
    });
  } else if (mode === "solid") {
    MATTER_DOTS.forEach((dot) => {
      dot.vx = 0;
      dot.vy = 0;
    });
  }
  matterMode = mode;
  host.dataset.mode = mode;
  host.parentElement.classList.toggle("show-liquid", mode === "liquid");
  if (!document.getElementById("states").classList.contains("hidden")) ensureMatterLoop();
}
function stepMatter(dt, now, w, h, reduced) {
  const pad = 16;
  const dots = MATTER_DOTS;
  const n = dots.length;
  if (!n) return;
  if (matterMode === "solid") {
    const cols = 8;
    const rows = Math.ceil(n / cols);
    const gap = Math.min(34, (Math.min(w, h) - pad * 2) / Math.max(cols, rows));
    const originX = (w - (cols - 1) * gap) / 2 - 9;
    const originY = (h - (rows - 1) * gap) / 2 - 9;
    dots.forEach((dot, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const wobble = reduced ? 0 : 3.2;
      const tx = originX + col * gap + Math.sin(now / 150 + dot.phase) * wobble;
      const ty = originY + row * gap + Math.cos(now / 180 + dot.phase * 1.4) * wobble;
      const glide = reduced || !matterReady ? 1 : 1 - Math.exp(-dt * 7);
      dot.x += (tx - dot.x) * glide;
      dot.y += (ty - dot.y) * glide;
      paintDot(dot);
    });
    return;
  }
  if (matterMode === "liquid") {
    const surface = h * 0.58 + (reduced ? 0 : Math.sin(now / 520) * 7);
    document.querySelector(".particle-stage").style.setProperty("--surface", surface + "px");
    if (reduced) {
      const cols = 9;
      dots.forEach((dot, i) => {
        const col = i % cols;
        const row = Math.floor(i / cols);
        dot.x = pad + col * ((w - pad * 2) / (cols - 1)) - 9;
        dot.y = h - pad - 18 - row * 24;
        paintDot(dot);
      });
      return;
    }
    dots.forEach((dot) => {
      dot.vx += Math.sin(now / 680 + dot.y * 0.03) * 70 * dt;
      dot.vx += Math.cos(now / 430 + dot.phase) * 18 * dt;
      dot.vy += 120 * dt;
      if (dot.y < surface) dot.vy += (surface - dot.y) * 14 * dt;
      dot.vx *= 0.99;
      dot.vy *= 0.99;
      const speed = Math.hypot(dot.vx, dot.vy);
      if (speed > 140) {
        dot.vx = dot.vx / speed * 140;
        dot.vy = dot.vy / speed * 140;
      }
      dot.x += dot.vx * dt;
      dot.y += dot.vy * dt;
    });
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const a = dots[i];
        const b = dots[j];
        let dx = b.x - a.x;
        let dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 0.01;
        if (dist < 22) {
          const push = (22 - dist) / 2;
          dx /= dist;
          dy /= dist;
          a.x -= dx * push;
          a.y -= dy * push;
          b.x += dx * push;
          b.y += dy * push;
        }
      }
    }
    dots.forEach((dot) => {
      if (dot.x < pad) { dot.x = pad; dot.vx = Math.abs(dot.vx) * 0.85; }
      if (dot.x > w - pad - 18) { dot.x = w - pad - 18; dot.vx = -Math.abs(dot.vx) * 0.85; }
      if (dot.y < pad) { dot.y = pad; dot.vy = Math.abs(dot.vy) * 0.4; }
      if (dot.y > h - pad - 18) { dot.y = h - pad - 18; dot.vy = -Math.abs(dot.vy) * 0.25; }
      paintDot(dot);
    });
    return;
  }
  dots.forEach((dot, i) => {
    if (reduced) {
      const col = i % 6;
      const row = Math.floor(i / 6);
      dot.x = pad + col * ((w - pad * 2) / 5) - 9;
      dot.y = pad + row * ((h - pad * 2) / 5) - 9;
      paintDot(dot);
      return;
    }
    const speed = Math.hypot(dot.vx, dot.vy);
    if (speed < 150) {
      dot.vx += Math.cos(dot.phase) * 320 * dt;
      dot.vy += Math.sin(dot.phase) * 320 * dt;
    }
    dot.x += dot.vx * dt;
    dot.y += dot.vy * dt;
    if (dot.x < pad) { dot.x = pad; dot.vx = Math.abs(dot.vx); }
    if (dot.x > w - pad - 18) { dot.x = w - pad - 18; dot.vx = -Math.abs(dot.vx); }
    if (dot.y < pad) { dot.y = pad; dot.vy = Math.abs(dot.vy); }
    if (dot.y > h - pad - 18) { dot.y = h - pad - 18; dot.vy = -Math.abs(dot.vy); }
    paintDot(dot);
  });
}
function matterFrame(now) {
  matterRaf = requestAnimationFrame(matterFrame);
  const stage = document.getElementById("states");
  const host = document.querySelector("#states .particles");
  if (!stage || stage.classList.contains("hidden") || !host) return;
  const w = host.clientWidth;
  const h = host.clientHeight;
  if (w < 40 || h < 40) return;
  const reduced = matterReduced();
  const dt = matterLast ? Math.min(0.034, (now - matterLast) / 1000) : 0.016;
  matterLast = now;
  stepMatter(dt, now, w, h, reduced);
  matterReady = true;
  if (reduced) stopMatterLoop();
}
function ensureMatterLoop() {
  if (matterRaf) return;
  matterLast = 0;
  matterRaf = requestAnimationFrame(matterFrame);
}
function stopMatterLoop() {
  if (!matterRaf) return;
  cancelAnimationFrame(matterRaf);
  matterRaf = 0;
}
function exampleButtons(numbers) {
  return numbers.map((z) => {
    const el = byNumber.get(z);
    const shown = viewEl(el);
    return `<button type="button" class="exbtn" data-z="${z}">${esc(el.s)} · ${esc(shown.n)}</button>`;
  }).join("");
}
function refreshMatter() {
  const mode = state.matter || "solid";
  document.querySelectorAll("#states [data-state]").forEach((btn) => {
    const on = btn.dataset.state === mode;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  layoutParticles(mode);
  document.getElementById("state-blurb").textContent = t(MATTER_KEY[mode]);
  document.getElementById("state-examples").innerHTML = exampleButtons(MATTER_EX[mode]);
  document.querySelectorAll("#states [data-change]").forEach((btn) => {
    const on = btn.dataset.change === state.change;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });
  const detail = document.getElementById("change-detail");
  if (!state.change) {
    detail.textContent = t("cyclePick");
    return;
  }
  const extra = CHANGE_EX[state.change];
  detail.innerHTML = esc(t(CHANGE_KEY[state.change])) + (extra ? `<span class="inline-ex">${exampleButtons(extra)}</span>` : "");
}
function buildStates() {
  const host = document.querySelector("#states .particles");
  host.innerHTML = Array.from({ length: 64 }, () => "<i></i>").join("");
  host.querySelectorAll("i").forEach((el, i) => {
    MATTER_DOTS.push({
      el: el,
      i: i,
      x: 80 + (i % 6) * 34,
      y: 70 + Math.floor(i / 6) * 34,
      vx: 0,
      vy: 0,
      phase: i * 2.399963
    });
  });
  document.getElementById("states").addEventListener("click", (event) => {
    const matterBtn = event.target.closest("[data-state]");
    const changeBtn = event.target.closest("[data-change]");
    const stepBtn = event.target.closest("[data-step]");
    const example = event.target.closest("[data-z]");
    if (matterBtn) {
      state.matter = matterBtn.dataset.state;
      refreshMatter();
    }
    if (changeBtn) {
      state.change = changeBtn.dataset.change;
      if (CHANGE_TARGET[state.change]) state.matter = CHANGE_TARGET[state.change];
      refreshMatter();
    }
    if (stepBtn) {
      document.querySelectorAll("#states .wstep").forEach((btn) => {
        const on = btn === stepBtn;
        btn.classList.toggle("on", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });
      const linked = WATER_CHANGE[stepBtn.dataset.step];
      if (linked) {
        state.change = linked;
        if (CHANGE_TARGET[linked]) state.matter = CHANGE_TARGET[linked];
        refreshMatter();
      }
    }
    if (example) openFicha(Number(example.dataset.z));
  });
  document.getElementById("see-table").addEventListener("click", () => {
    const box = document.getElementById("byPhase");
    box.checked = true;
    state.byPhase = true;
    setView("table");
    paintPhases();
  });
}

function setView(view) {
  state.view = view;
  for (const [name, id] of [["table", "view-table"], ["gallery", "view-gallery"], ["states", "view-states"]]) {
    const btn = document.getElementById(id);
    const on = view === name;
    btn.classList.toggle("on", on);
    btn.setAttribute("aria-selected", on ? "true" : "false");
  }
  document.getElementById("scroller").classList.toggle("hidden", view !== "table");
  galleryEl.classList.toggle("hidden", view !== "gallery");
  document.getElementById("states").classList.toggle("hidden", view !== "states");
  document.body.classList.toggle("view-states", view === "states");
  if (view === "states") ensureMatterLoop();
  else stopMatterLoop();
}

function moveSelectionFocus(key) {
  const list = visible();
  if (!list.length) return false;
  const activeZ = Number(document.activeElement?.dataset?.z) || state.lastZ;
  let curIndex = list.findIndex((el) => el.z === activeZ);
  let target = null;
  if (curIndex < 0) {
    target = (key === "ArrowLeft" || key === "ArrowUp") ? list[list.length - 1] : list[0];
  } else if (key === "ArrowRight" || key === "ArrowLeft") {
    const step = key === "ArrowRight" ? 1 : -1;
    target = list[(curIndex + step + list.length) % list.length];
  } else if (state.view === "gallery") {
    const cards = Array.from(galleryEl.querySelectorAll(".gcard:not(.dim)"));
    const firstTop = cards[0]?.offsetTop ?? 0;
    let cols = 1;
    while (cols < cards.length && Math.abs(cards[cols].offsetTop - firstTop) < 8) cols++;
    const step = key === "ArrowDown" ? cols : -cols;
    target = list[(curIndex + step + list.length * cols) % list.length];
  } else {
    const cur = list[curIndex];
    const sameCol = list.filter((el) => el.x === cur.x).sort((a, b) => a.y - b.y);
    if (sameCol.length > 1) {
      const ci = sameCol.findIndex((el) => el.z === cur.z);
      const step = key === "ArrowDown" ? 1 : -1;
      target = sameCol[(ci + step + sameCol.length) % sameCol.length];
    } else {
      const step = key === "ArrowDown" ? 1 : -1;
      target = list[(curIndex + step + list.length) % list.length];
    }
  }
  if (!target) return false;
  const selector = state.view === "gallery" ? `.gcard[data-z="${target.z}"]` : `.cell[data-z="${target.z}"]`;
  const node = document.querySelector(selector);
  if (!node) return false;
  node.focus({ preventScroll: true });
  node.scrollIntoView({ block: "nearest", inline: "nearest" });
  return true;
}

document.addEventListener("keydown", (event) => {
  const active = document.activeElement;
  const inInput = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.isContentEditable);
  if (event.key === "/" && !inInput && !dialog.open) {
    event.preventDefault();
    qInput.focus();
    return;
  }
  if (dialog.open) {
    if (event.key === "Escape") return;
    if (event.key === "ArrowRight") {
      event.preventDefault();
      dialog.querySelector("[data-act=next]")?.click();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      dialog.querySelector("[data-act=prev]")?.click();
    }
    return;
  }
  if (inInput || state.view === "states") return;
  if (event.key === "ArrowRight" || event.key === "ArrowLeft" || event.key === "ArrowDown" || event.key === "ArrowUp") {
    if (moveSelectionFocus(event.key)) event.preventDefault();
  }
});

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.title = t("title");
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
  for (const node of document.querySelectorAll("[data-i18n-placeholder]")) node.setAttribute("placeholder", t(node.dataset.i18nPlaceholder));
  for (const node of document.querySelectorAll("[data-i18n-aria]")) node.setAttribute("aria-label", t(node.dataset.i18nAria));
  for (const node of document.querySelectorAll("[data-i18n-html]")) node.innerHTML = t(node.dataset.i18nHtml);
  const langBtn = document.getElementById("lang");
  langBtn.textContent = t("otherLang");
  langBtn.setAttribute("aria-label", t("langAria"));
  document.getElementById("tempOut").textContent = tempLabel(state.tempC);
  const host = document.getElementById("filters");
  host.setAttribute("aria-label", t("families"));
  for (const chip of host.querySelectorAll(".chip")) {
    if (chip.dataset.cat === "all") chip.textContent = t("all");
    else chip.innerHTML = `<i></i>${esc(catName(chip.dataset.cat))}`;
  }
  for (const item of document.querySelectorAll("#legend .lg")) {
    item.innerHTML = `<i></i>${esc(catName(item.dataset.cat))}`;
  }
  for (const btn of document.querySelectorAll(".cell[data-z]")) {
    const el = byNumber.get(Number(btn.dataset.z));
    const shown = viewEl(el);
    btn.title = shown.n;
    btn.setAttribute("aria-label", shown.n + t("ariaEl") + el.z);
    btn.querySelector(".nm").textContent = shown.n;
    const flag = btn.querySelector(".radflag");
    if (flag) flag.title = t("radioactive");
  }
  for (const jump of document.querySelectorAll(".cell.jump")) {
    const name = t(jump.dataset.nameKey);
    jump.querySelector(".nm").textContent = name;
    const range = jump.querySelector(".z").textContent;
    jump.setAttribute("aria-label", name + t("jumpOf") + range.replace("–", t("jumpTo")));
  }
  for (const card of document.querySelectorAll(".gcard")) {
    const el = byNumber.get(Number(card.dataset.z));
    const shown = viewEl(el);
    card.querySelector(".gmeta span").textContent = el.z + " · " + shown.n;
    card.querySelector(".gmeta small").textContent = catName(el.c);
    const img = card.querySelector("img");
    if (img) img.alt = shown.cap || shown.n;
  }
  paintPhases();
  applyFilter();
  refreshMatter();
}

function setLang(next) {
  const reopen = dialog.open ? state.z : null;
  state.lang = next === "en" ? "en" : "es";
  try { localStorage.setItem("pt-lang", state.lang); } catch (err) { /* keep the choice for this visit */ }
  applyLanguage();
  if (reopen) {
    openFicha(reopen);
    dialog.querySelector("[data-act=lang]")?.focus();
  }
}

document.getElementById("lang").addEventListener("click", () => {
  setLang(state.lang === "en" ? "es" : "en");
});

buildFilters();
buildTable();
buildGallery();
buildStates();
applyLanguage();

const params = new URLSearchParams(location.search);
if (params.get("vista") === "muestras") setView("gallery");
if (params.get("vista") === "estados") setView("states");
const openZ = Number(params.get("el"));
if (openZ) openFicha(openZ);
