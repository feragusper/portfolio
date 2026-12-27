import type { Lang } from "./types";

/** Every interface string. Stories and facts live in the other content files. */
const es = {
  meta: {
    home: { title: "Fernando Pérez: un tipo, muchas vidas", description: "Software engineer con más de 20 años de productos, música, viajes y proyectos propios. Elegí una puerta." },
    work: { title: "Laburo. Fernando Pérez", description: "La historia profesional de Fernando Pérez, contada como un viaje." },
    life: { title: "Vida. Fernando Pérez", description: "La casa de Fernando Pérez: piano, taller, parrilla, bici, viajes y aprender a ser padre." },
  },
  nav: { quick: "Accesos rápidos", write: "Escribime", other: "English" },
  home: {
    title: ["Un tipo,", "muchas vidas"],
    work: "Laburo", life: "Vida",
    avatar: "Fernando, versión ilustrada", ages: "Cambiar mi edad",
  },
  trip: {
    stops: "Paradas del viaje", hint: "Scrolleá para caminar",
    cards: { pibe: "Abrir el archivo", lider: "Ver el resumen", nomada: "Leer la postal", padre: "Leer la nota" },
    close: "Cerrar", today: "hoy", back: "Volver a las puertas", write: "Escribime", cv: "Bajar el CV",
    prev: "Capítulo anterior", next: "Capítulo siguiente",
  },
  toys: {
    travel: "viajar()",
    learn: "Aprender algo", learned: ["hola, mundo", "leer a los que saben", "copiar bien", "preguntar todo", "romperlo", "arreglarlo mejor"],
    bid: "Ofertar", bids: "Oferta: ",
    find: "Buscar la mía", found: "¡Ahí está!", again: "Esconderla",
    words: [
      ["Era un pibe", "Era un junior", "Era una esponja"],
      ["que miraba", "que copiaba", "que preguntaba"],
      ["todo", "de noche", "sin parar"],
      ["y aprendía.", "y rompía cosas.", "y volvía a probar."],
    ],
    rewrite: "Escribir otra", message: "Mensaje",
    rhyme: "Tirar una rima", rhymes: ["Tres meses en Nueva York, PHP y rap: no hay combo mejor", "Subí tu video, armá tu batalla, que el portal aguanta y no falla", "Vengo del sur, traigo código fino, y si algo se rompe, lo atajo en camino"],
    hire: "Sumar gente", reset: "Volver a empezar", team: "Equipo: ", sizes: ["un proyecto chico", "varios proyectos", "un área entera"],
    sync: "Sincronizar", synced: "Todo guardado", locked: "Bajo llave",
    cabin: "Controles de la cabina", lights: "Luces", blinds: "Persianas", film: "Película",
    gather: "Nadar juntos", scatter: "Dispersarse",
    add: "Agregar al carrito", buy: "Comprar", items: "En el carrito: ",
    run: "Ejecutar", output: "Buen viaje",
    peek: "¿Dónde está?", boo: "¡Acá está!",
    help: "Llamar a los robots", mess: "Desordenar",
    belt: ["Idea", "Escribe", "Prueba", "Yo decido", "Listo"], beltActions: ["Pasarla al robot", "A probar", "A mis manos", "Aprobar", "Otra idea"],
    pour: "Cebar un mate", poured: "Mates: ",
    channel: "Cambiar canal", channels: ["Espacio", "Aviones", "Fauna"],
    coffee: "Un café", paid: "¡Pagado!", pay: "Pagar con la huella",
    pickTime: "Elegí un horario", booked: "Mesa para vos y tu laptop, ",
    open: "Abrir", close: "Cerrar", today: "hoy", next: "Próximo capítulo: ",
  },
  flip: {
    title: "Y un día tiré el tablero", line: "Lideraba equipos, agendas y planillas. Extrañaba programar.", action: "Tirar el tablero",
    boxes: ["Yo", "Agenda", "Presupuesto", "Reuniones", "KPIs", "Preventa", "Planillas", "Más reuniones"],
  },
  life: {
    title: "Vida", intro: "Pasá, estás en tu casa. Cada cuarto tiene algo para tocar.",
    rooms: "Cuartos de la casa", house: "La casa", work: "Ver mi laburo",
    toolbox: "Abrir mi Toolbox", private: "Privado",
    links: { site: "Sitio", live: "Usar", code: "Código", press: "Prensa" },
    tools: "Herramientas del tablero",
  },
  piano: {
    keys: "Teclado del piano", soundOn: "Prender el sonido", soundOff: "Apagar el sonido",
    demo: "Que toque Fer", stop: "Parar",
    styles: { classical: "Clásico", jazz: "Jazz", tango: "Tango" }, styleGroup: "Estilo",
    story: "Mi historia con la música", notes: ["do", "do sostenido", "re", "re sostenido", "mi", "fa", "fa sostenido", "sol", "sol sostenido", "la", "la sostenido", "si"],
  },
  grill: {
    light: "Prender el fuego", again: "Otra tanda", names: ["Chorizo", "Bife", "Provoleta"],
    raw: "crudo", ready: "¡ahora!", burnt: "se quema", served: "servido",
    results: ["Mejor pedimos empanadas.", "Una salió bien. Es un comienzo.", "Dos a punto. Ya podés invitar gente.", "Tres a punto. ¡Un aplauso para el asador!"],
  },
  sports: {
    group: "Deporte", names: { bike: "Bici", padel: "Pádel", football: "Fútbol", walk: "Caminata" },
    actions: { bike: "Pedalear", padel: "Pegarle", football: "Patear", walk: "Caminar" },
    units: { bike: "Kilómetros", padel: "Golpes", football: "Goles", walk: "Pasos" },
  },
  hall: { map: "Mapa de viajes", canvas: "Hoja para dibujar", colors: "Colores", clear: "Hoja nueva", names: ["Azul", "Rojo", "Amarillo", "Verde", "Negro"] },
  nursery: {
    tricks: ["Upa", "Canción", "Pañal", "Mamadera"], group: "Qué probar", again: "Otra noche",
    crying: "Llora. ¿Qué será?", nope: "No era eso.", asleep: "Se durmió. No hagas ruido.",
  },
  notFound: { title: "Me perdí", line: "Esta puerta no existe.", back: "Volver al inicio" },
};

export type Ui = typeof es;

const en: Ui = {
  meta: {
    home: { title: "Fernando Pérez: one guy, many lives", description: "Software engineer with 20+ years of products, music, travel and side projects. Pick a door." },
    work: { title: "Work. Fernando Pérez", description: "Fernando Pérez's career, told as a journey." },
    life: { title: "Life. Fernando Pérez", description: "Fernando Pérez's house: piano, workshop, grill, bike, travel and learning to be a dad." },
  },
  nav: { quick: "Quick links", write: "Email me", other: "Español" },
  home: {
    title: ["One guy,", "many lives"],
    work: "Work", life: "Life",
    avatar: "Fernando, illustrated", ages: "Change my age",
  },
  trip: {
    stops: "Trip stops", hint: "Scroll to walk",
    cards: { pibe: "Open the file", lider: "See the summary", nomada: "Read the postcard", padre: "Read the note" },
    close: "Close", today: "today", back: "Back to the doors", write: "Email me", cv: "Get my CV",
    prev: "Previous chapter", next: "Next chapter",
  },
  toys: {
    travel: "travel()",
    learn: "Learn something", learned: ["hello, world", "read the good ones", "copy well", "ask everything", "break it", "fix it better"],
    bid: "Place a bid", bids: "Bid: ",
    find: "Find mine", found: "There it is!", again: "Hide it",
    words: [
      ["I was a kid", "I was a junior", "I was a sponge"],
      ["who watched", "who copied", "who asked"],
      ["everything", "all night", "nonstop"],
      ["and learned.", "and broke things.", "and tried again."],
    ],
    rewrite: "Write another", message: "Message",
    rhyme: "Drop a rhyme", rhymes: ["Three months in New York, no time to nap, by day it was PHP, by night it was rap", "Upload your video, step up to the mic, the site stays up however hard you strike", "Came from the south with code in my case, if anything breaks I'll fix it in place"],
    hire: "Add people", reset: "Start over", team: "Team: ", sizes: ["one small project", "several projects", "a whole area"],
    sync: "Sync", synced: "All safe", locked: "Locked",
    cabin: "Cabin controls", lights: "Lights", blinds: "Blinds", film: "Movie",
    gather: "Swim together", scatter: "Scatter",
    add: "Add to cart", buy: "Buy", items: "In the cart: ",
    run: "Run", output: "Safe travels",
    peek: "Where's the baby?", boo: "There you are!",
    help: "Call the robots", mess: "Mess it up",
    belt: ["Idea", "Writes", "Tests", "I decide", "Done"], beltActions: ["Hand it to the robot", "Test it", "Over to me", "Approve", "Another idea"],
    pour: "Pour a mate", poured: "Mates: ",
    channel: "Next channel", channels: ["Space", "Aircraft", "Wildlife"],
    coffee: "One coffee", paid: "Paid!", pay: "Pay with fingerprint",
    pickTime: "Pick a time", booked: "Table for you and your laptop, ",
    open: "Open", close: "Close", today: "today", next: "Next chapter: ",
  },
  flip: {
    title: "And one day I flipped the board", line: "I was leading teams, calendars and spreadsheets. I missed coding.", action: "Flip the board",
    boxes: ["Me", "Calendar", "Budget", "Meetings", "KPIs", "Presales", "Sheets", "More meetings"],
  },
  life: {
    title: "Life", intro: "Come in, make yourself at home. Every room has something to play with.",
    rooms: "Rooms of the house", house: "The house", work: "See my work",
    toolbox: "Open my Toolbox", private: "Private",
    links: { site: "Site", live: "Use it", code: "Code", press: "Press" },
    tools: "Tools on the board",
  },
  piano: {
    keys: "Piano keyboard", soundOn: "Turn sound on", soundOff: "Turn sound off",
    demo: "Let Fer play", stop: "Stop",
    styles: { classical: "Classical", jazz: "Jazz", tango: "Tango" }, styleGroup: "Style",
    story: "My story with music", notes: ["C", "C sharp", "D", "D sharp", "E", "F", "F sharp", "G", "G sharp", "A", "A sharp", "B"],
  },
  grill: {
    light: "Light the fire", again: "Another round", names: ["Chorizo", "Steak", "Provoleta"],
    raw: "raw", ready: "now!", burnt: "burning", served: "served",
    results: ["Let's order empanadas.", "One came out right. It's a start.", "Two just right. You can have people over.", "Three just right. A round of applause for the cook!"],
  },
  sports: {
    group: "Sport", names: { bike: "Bike", padel: "Padel", football: "Football", walk: "Walk" },
    actions: { bike: "Pedal", padel: "Hit it", football: "Shoot", walk: "Walk" },
    units: { bike: "Kilometres", padel: "Hits", football: "Goals", walk: "Steps" },
  },
  hall: { map: "Travel map", canvas: "Drawing paper", colors: "Colours", clear: "New sheet", names: ["Blue", "Red", "Yellow", "Green", "Black"] },
  nursery: {
    tricks: ["Cuddle", "Song", "Nappy", "Bottle"], group: "What to try", again: "Another night",
    crying: "Crying. What could it be?", nope: "That wasn't it.", asleep: "Asleep. Not a sound.",
  },
  notFound: { title: "I got lost", line: "This door doesn't exist.", back: "Back to the start" },
};

export const UI: Record<Lang, Ui> = { es, en };
