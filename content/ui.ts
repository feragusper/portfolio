import type { Lang } from "./types";

/** Every interface string. Stories and facts live in the other content files. */
const es = {
  meta: {
    home: { title: "Fernando Pérez: una persona, muchas vidas", description: "Ingeniero de software con más de 20 años de productos, música, viajes y proyectos propios. Elige una puerta." },
    work: { title: "Trabajo. Fernando Pérez", description: "La historia profesional de Fernando Pérez, contada como un viaje." },
    life: { title: "Vida. Fernando Pérez", description: "La casa de Fernando Pérez: piano, taller, parrilla, bicicleta, viajes y aprender a ser padre." },
    summary: { title: "Tengo prisa. Fernando Pérez", description: "Fernando Pérez, ingeniero de software, en 10 segundos, 30 segundos o un minuto." },
    contact: { title: "Contacto y CV. Fernando Pérez", description: "Escribe a Fernando Pérez o descarga su CV y sus cartas de presentación, en español e inglés." },
  },
  nav: { hurry: "Tengo prisa", skip: "Saltar al contenido", quick: "Accesos rápidos", contact: "Contacto y CV", other: "English" },
  home: {
    title: ["Una persona,", "muchas vidas"],
    work: "Trabajo", life: "Vida",
    avatar: "Fernando, versión ilustrada", ages: "Cambiar mi edad",
  },
  trip: {
    stops: "Paradas del viaje", hint: "Desplázate para caminar",
    cards: { aprendiz: "Abrir el archivo", lider: "Ver el informe", nomada: "Leer la postal", experto: "Leer la nota" }, whole: "Ver toda la etapa", projects: "Proyectos de esta etapa",
    mine: "Mi aporte", role: "Rol", when: "Fechas", skills: "Tecnologías y habilidades",
    close: "Cerrar", today: "hoy",
    prev: "Capítulo anterior", next: "Capítulo siguiente",
  },
  toys: {
    travel: "viajar()",
    learn: "Aprender algo", learned: ["hola, mundo", "leer a quienes saben", "observar bien", "preguntar todo", "romperlo", "arreglarlo mejor"],
    bid: "Ofertar", bids: "Oferta: ",
    find: "Buscar la mía", found: "¡Ahí está!", again: "Esconderla",
    words: [
      ["Era curioso", "Era un junior", "Era una esponja"],
      ["que observaba", "que probaba", "que preguntaba"],
      ["todo", "de noche", "sin parar"],
      ["y aprendía.", "y rompía cosas.", "y volvía a empezar."],
    ],
    rewrite: "Escribir otra", message: "Mensaje",
    rhyme: "Lanzar una rima", rhymes: ["Tres meses en Nueva York, PHP y rap: no hay plan mejor", "Sube tu video, gana la batalla, que este portal aguanta y no falla", "Vengo del sur, traigo código fino, y si algo se rompe, lo arreglo en camino"],
    hire: "Sumar personas", reset: "Volver a empezar", team: "Equipo: ", sizes: ["un proyecto pequeño", "varios proyectos", "un área entera"],
    sync: "Sincronizar", synced: "Todo guardado", locked: "Bajo llave",
    cabin: "Controles de la cabina", lights: "Luces", blinds: "Persianas", film: "Película",
    gather: "Nadar juntos", scatter: "Dispersarse",
    add: "Agregar al carrito", buy: "Comprar", items: "En el carrito: ",
    run: "Ejecutar", output: "Buen viaje",
    cue: "Dar la entrada", hush: "Silencio", score: ["Código", "Pruebas", "Documentos", "Diseño"],
    build: "Agregar una pieza", rebuild: "Volver a empezar", tower: ["Estándares", "Herramientas", "Servidor MCP", "Agentes"], towerDone: "Todos los equipos, sobre la misma base",
    help: "Llamar a los robots", mess: "Desordenar",
    belt: ["Idea", "Escribe", "Prueba", "Yo decido", "Listo"], beltActions: ["Pasarla al robot", "A probar", "A mis manos", "Aprobar", "Otra idea"],
    pour: "Servir un mate", poured: "Mates: ",
    channel: "Cambiar canal", channels: ["Espacio", "Aviones", "Fauna"],
    coffee: "Un café", paid: "¡Pagado!", pay: "Pagar con la huella",
    pickTime: "Elige un horario", booked: "Mesa para ti y tu laptop, ",
    open: "Abrir", close: "Cerrar", today: "hoy", next: "Próximo capítulo: ",
  },
  flip: {
    title: "Y un día le di la vuelta al tablero", line: "Lideraba equipos, agendas y hojas de cálculo. Extrañaba programar.", action: "Darle la vuelta", next: "Seguir el viaje",
    boxes: ["Yo", "Agenda", "Presupuesto", "Reuniones", "KPIs", "Preventa", "Excel", "Más reuniones"],
  },
  life: {
    title: "Vida", intro: "Adelante, estás en tu casa. En cada habitación hay algo para probar.",
    rooms: "Habitaciones de la casa", house: "La casa", work: "Ver mi trabajo",
    toolbox: "Abrir mi Toolbox", private: "Privado",
    links: { site: "Sitio", live: "Usar", code: "Código", press: "Prensa" },
    tools: "Herramientas del tablero",
  },
  piano: {
    keys: "Teclado del piano", soundOn: "Activar el sonido", soundOff: "Silenciar",
    demo: "Que toque Fer", stop: "Detener",
    styles: { classical: "Clásico", jazz: "Jazz", tango: "Tango" }, styleGroup: "Estilo",
    story: "Mi historia con la música", notes: ["do", "do sostenido", "re", "re sostenido", "mi", "fa", "fa sostenido", "sol", "sol sostenido", "la", "la sostenido", "si"],
  },
  grill: {
    light: "Encender el fuego", again: "Otra ronda", names: ["Chorizo", "Carne", "Provoleta"],
    raw: "crudo", ready: "¡ahora!", burnt: "se quema", served: "servido",
    results: ["Mejor pedimos algo a domicilio.", "Una salió bien. Es un comienzo.", "Dos a punto. Ya puedes tener invitados.", "Tres a punto. ¡Un aplauso para el parrillero!"],
  },
  sports: {
    group: "Deporte", names: { bike: "Bicicleta", padel: "Pádel", football: "Fútbol", walk: "Caminata" },
    actions: { bike: "Pedalear", padel: "Golpear", football: "Patear", walk: "Caminar" },
    units: { bike: "Kilómetros", padel: "Golpes", football: "Goles", walk: "Pasos" },
  },
  hall: { map: "Mapa de viajes", canvas: "Hoja para dibujar", colors: "Colores", clear: "Hoja nueva", names: ["Azul", "Rojo", "Amarillo", "Verde", "Negro"] },
  nursery: {
    tricks: ["Brazos", "Canción", "Pañal", "Biberón"], group: "Qué probar", again: "Otra noche",
    crying: "Llora. ¿Qué será?", nope: "No era eso.", asleep: "Se durmió. No hagas ruido.",
  },
  summary: {
    title: "¿Cuánto tiempo tienes?", times: ["10 s", "30 s", "1 min"],
    call: "Me llaman para...", road: "Así llegué hasta aquí",
    cv: "Descargar mi CV", more: "Más formatos y cartas",
  },
  contact: {
    title: "Hablemos", line: "Aquí termina el recorrido y quizá empieza otro. Pasa, que el mate está listo.",
    write: "Escríbeme", docs: "Para llevar", other: "En inglés",
  },
  notFound: { title: "Página no encontrada", line: "Esta puerta no existe, pero hay otras.", back: "Volver al inicio" },
};

export type Ui = typeof es;

const en: Ui = {
  meta: {
    home: { title: "Fernando Pérez: one person, many lives", description: "Software engineer with 20+ years of products, music, travel and side projects. Pick a door." },
    work: { title: "Work. Fernando Pérez", description: "Fernando Pérez's career, told as a journey." },
    life: { title: "Life. Fernando Pérez", description: "Fernando Pérez's house: piano, workshop, grill, bike, travel and learning to be a dad." },
    summary: { title: "In a hurry. Fernando Pérez", description: "Fernando Pérez, software engineer, in 10 seconds, 30 seconds or a minute." },
    contact: { title: "Contact and CV. Fernando Pérez", description: "Write to Fernando Pérez or get his CV and cover letters, in Spanish and English." },
  },
  nav: { hurry: "In a hurry?", skip: "Skip to content", quick: "Quick links", contact: "Contact and CV", other: "Español" },
  home: {
    title: ["One person,", "many lives"],
    work: "Work", life: "Life",
    avatar: "Fernando, illustrated", ages: "Change my age",
  },
  trip: {
    stops: "Trip stops", hint: "Scroll to walk",
    cards: { aprendiz: "Open the file", lider: "See the report", nomada: "Read the postcard", experto: "Read the note" }, whole: "See the whole stage", projects: "Projects in this stage",
    mine: "My part", role: "Role", when: "Dates", skills: "Technologies and skills",
    close: "Close", today: "today",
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
    cue: "Cue the band", hush: "Silence", score: ["Code", "Tests", "Docs", "Design"],
    build: "Add a piece", rebuild: "Start over", tower: ["Standards", "Tools", "MCP server", "Agents"], towerDone: "Every team, on the same base",
    help: "Call the robots", mess: "Mess it up",
    belt: ["Idea", "Writes", "Tests", "I decide", "Done"], beltActions: ["Hand it to the robot", "Test it", "Over to me", "Approve", "Another idea"],
    pour: "Pour a mate", poured: "Mates: ",
    channel: "Next channel", channels: ["Space", "Aircraft", "Wildlife"],
    coffee: "One coffee", paid: "Paid!", pay: "Pay with fingerprint",
    pickTime: "Pick a time", booked: "Table for you and your laptop, ",
    open: "Open", close: "Close", today: "today", next: "Next chapter: ",
  },
  flip: {
    title: "And one day I flipped the board", line: "I was leading teams, calendars and spreadsheets. I missed coding.", action: "Flip the board", next: "Keep going",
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
  summary: {
    title: "How long do you have?", times: ["10 s", "30 s", "1 min"],
    call: "People call me to...", road: "How I got here",
    cv: "Get my CV", more: "Other formats and letters",
  },
  contact: {
    title: "Let's talk", line: "This is where the walk ends, and maybe where another one starts. Come in, the mate is ready.",
    write: "Email me", docs: "Take one home", other: "In Spanish",
  },
  notFound: { title: "I got lost", line: "This door doesn't exist.", back: "Back to the start" },
};

export const UI: Record<Lang, Ui> = { es, en };
