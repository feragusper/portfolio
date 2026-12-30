import type { Text } from "./types";

export type ScreenId = "rewe" | "door" | "thefork" | "comafi" | "cbs" | "mercadolibre" | "gulfstream" | "acronis" | "swiftkey";

/** How much something mattered in a project: 4 is the most. */
export type Weight = 1 | 2 | 3 | 4;

export type Work = {
  /** Also the address of the case: /es/swiftkey. */
  id: ScreenId;
  name: string;
  /** The home page shows only this year; the case page tells the whole period. */
  year: number;
  when: Text;
  role: Text;
  team: Text;
  sector: Text;
  /** The home page shows these two; the case page tells them in full. */
  what: Text;
  mine: Text;
  challenge: Text[];
  story: Text[];
  /** Real figures only. `company` marks the ones about the company or the product as a whole, which need a source. */
  results: { value: Text; label: Text; company?: boolean }[];
  sources: { label: Text; url: string }[];
  learned: Text[];
  /** Technologies, tools and practices, drawn as a cloud of circles. */
  tags: Record<string, Weight>;
  /** Files in public/logos: <id>.svg in color and <id>-ink.svg. `word` means that the logo already spells the name, and is its height relative to the title. */
  logo?: { size: [number, number]; word?: number; png?: boolean };
  /** The brand's color for its case page, and the color that reads on top of it. */
  brand?: { color: string; on: string };
  links: { label: Text; url: string }[];
};

const PLAY = { es: "Ver en Google Play", en: "View on Google Play" };
const SITE = { es: "Sitio web", en: "Website" };
const play = (id: string) => ({ label: PLAY, url: `https://play.google.com/store/apps/details?id=${id}` });

/** Case studies. The stories are Fernando's own account; figures about a company come from the sources listed in each case. */
export const WORK: Work[] = [
  {
    id: "rewe", name: "REWE digital", year: 2025, logo: { size: [210, 37.62], word: .93 }, brand: { color: "#cc071e", on: "#fff" },
    when: { es: "Desde 2025", en: "Since 2025" },
    role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
    team: { es: "España y Alemania", en: "Spain and Germany" },
    sector: { es: "Retail", en: "Retail" },
    what: { es: "Herramientas de IA y bibliotecas para quienes desarrollan el software de un gigante alemán del retail.", en: "AI tools and libraries for the developers behind a German retail giant." },
    mine: { es: "Un catálogo de MCP, skills y blueprints, un sistema de diseño y las bases que comparten todas las apps.", en: "A catalog of MCPs, skills and blueprints, a design system and the foundations every app shares." },
    challenge: [
      { es: "En REWE, el software mueve tiendas y almacenes en toda Alemania. Muchos equipos construyen apps móviles al mismo tiempo, y cada uno necesita resolver lo mismo: identificar usuarios, conectarse a los servicios, escanear productos, verse como REWE.", en: "At REWE, software runs stores and warehouses all over Germany. Many teams build mobile apps at the same time, and each one has to solve the same things: identify users, connect to services, scan products, look like REWE." },
      { es: "Nuestro equipo de plataforma existe para que lo resuelvan una sola vez. Y ahora, además, para que puedan desarrollar con IA sin que cada uno empiece de cero.", en: "Our platform team exists so that they solve them only once. And now, also, so that they can develop with AI without each one starting from scratch." },
    ],
    story: [
      { es: "Lo más importante de mi trabajo hoy es la IA. Construimos un catálogo de herramientas para el desarrollo móvil: servidores MCP, skills y blueprints que les dan a los asistentes el contexto y los estándares de la compañía.", en: "The most important part of my work today is AI. We build a catalog of tools for mobile development: MCP servers, skills and blueprints that give assistants the company's context and standards." },
      { es: "Debajo de eso están las bibliotecas que usan los equipos: autenticación, redes, imágenes, Chromium, escaneo, el sistema de diseño y muchas otras hechas a medida para los almacenes.", en: "Underneath are the libraries the teams rely on: authentication, networking, images, Chromium, scanning, the design system and many others custom-made for the warehouses." },
      { es: "También creamos proyectos fullstack que miden distintas métricas dentro de REWE, para ver con datos el estado de los proyectos.", en: "We also create fullstack projects that measure different metrics inside REWE, to see the state of the projects with data." },
    ],
    results: [
      { value: { es: "6+", en: "6+" }, label: { es: "áreas cubiertas por bibliotecas compartidas, de autenticación a escaneo", en: "areas covered by shared libraries, from authentication to scanning" } },
      { value: { es: "€100.400 M", en: "€100.4B" }, label: { es: "facturó REWE Group en 2025", en: "in REWE Group revenue in 2025" }, company: true },
      { value: { es: "380.000", en: "380,000" }, label: { es: "personas trabajan en el grupo", en: "people work at the group" }, company: true },
    ],
    sources: [{ label: { es: "REWE Group, 2025", en: "REWE Group, 2025" }, url: "https://www.rewe-group.com/en/annual-report-rewe-group-2025/" }],
    learned: [
      { es: "Cómo llevar la IA al trabajo diario de muchos equipos, con criterio y estándares comunes. Y cómo funciona el retail a una escala enorme, donde cada decisión técnica llega a operaciones reales.", en: "How to bring AI into the daily work of many teams, with judgment and common standards. And how retail works at an enormous scale, where every technical decision reaches real operations." },
    ],
    tags: {
      Kotlin: 4, "Jetpack Compose": 4, "AI agents": 4, MCP: 4,
      "AI skills": 3, KMP: 3, "Compose Multiplatform": 3, "Atomic Design": 3, GitLab: 3,
      Koin: 2, promptfoo: 2, Coroutines: 2, Flow: 2, MVI: 2, "CI/CD": 2, TypeScript: 2, PostgreSQL: 2, Scrum: 2,
      Hilt: 1, Angular: 1, Cypress: 1, JFrog: 1, Helm: 1, Kubernetes: 1, Figma: 1, Jira: 1, Confluence: 1,
    },
    links: [{ label: SITE, url: "https://www.rewe-digital.com" }],
  },
  {
    id: "door", name: "DOOR (ex Latch)", year: 2024, logo: { size: [240, 240] }, brand: { color: "#1a1a1a", on: "#fff" },
    when: { es: "2023 a 2025", en: "2023 to 2025" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    team: { es: "Estados Unidos, Europa y Argentina", en: "United States, Europe and Argentina" },
    sector: { es: "Real estate e IoT", en: "Real estate and IoT" },
    what: { es: "Una app nueva para edificios inteligentes, desde cero hasta los primeros edificios en producción.", en: "A new app for smart buildings, from scratch to the first buildings in production." },
    mine: { es: "Primero construimos los cimientos. Después, el producto encima, mientras la app anterior seguía en marcha.", en: "First we built the foundations. Then the product on top, while the previous app kept running." },
    challenge: [
      { es: "Latch abría puertas desde el teléfono en edificios de Estados Unidos. En 2023 asumió la dirección Jamie Siminoff, el fundador de Ring, y la compañía decidió reinventarse como DOOR.", en: "Latch opened doors from the phone in buildings across the United States. In 2023 Jamie Siminoff, the founder of Ring, became its CEO, and the company decided to reinvent itself as DOOR." },
      { es: "Había que mantener la app existente, de la que dependían los residentes para entrar a su casa, y al mismo tiempo crear la nueva desde cero.", en: "We had to maintain the existing app, which residents depended on to get into their homes, and create the new one from scratch at the same time." },
    ],
    story: [
      { es: "Empezamos por los cimientos: persistencia, redes, arquitectura, presentación, autenticación y registro de eventos, cada uno como una biblioteca propia.", en: "We started with the foundations: persistence, networking, architecture, presentation, authentication and logging, each one as its own library." },
      { es: "Sumamos una capa de webviews para publicar funciones rápido y medirlas antes de invertir en la versión nativa. Y armamos todo el pipeline de publicación, con su monitoreo.", en: "We added a webview layer to ship features fast and measure them before investing in the native version. And we built the whole release pipeline, with its monitoring." },
      { es: "Con esa base lista, construimos el producto encima y publicamos la primera versión, con edificios que ya la usaban.", en: "With that base in place, we built the product on top and shipped the first release, with buildings already using it." },
    ],
    results: [
      { value: { es: "0 → 1", en: "0 → 1" }, label: { es: "de un proyecto vacío a edificios usándolo en producción", en: "from an empty project to buildings using it in production" } },
      { value: { es: "6", en: "6" }, label: { es: "capas de base construidas como bibliotecas", en: "foundation layers built as libraries" } },
      { value: { es: "US$ 1.560 M", en: "$1.56B" }, label: { es: "fue la valuación de Latch al anunciar su salida a bolsa, en 2021", en: "was Latch's valuation when it announced its listing, in 2021" }, company: true },
    ],
    sources: [{ label: { es: "Latham & Watkins, 2021", en: "Latham & Watkins, 2021" }, url: "https://www.lw.com/news/latham-watkins-advises-latch-proposed-billion-merger-innovation-acquisitions-corp" }, { label: { es: "TechCrunch, 2023", en: "TechCrunch, 2023" }, url: "https://techcrunch.com/2023/09/05/latch-is-becoming-door-com" }],
    learned: [
      { es: "A diseñar los cimientos de un producto pensado para crecer, y a trabajar con dispositivos físicos, donde un error deja a alguien en la puerta. También fue donde profundicé en MVI, Flow y corrutinas.", en: "To design the foundations of a product meant to grow, and to work with physical devices, where a bug leaves somebody at the door. It is also where I went deep into MVI, Flow and coroutines." },
    ],
    tags: {
      Kotlin: 4, MVI: 4, Flow: 4, Coroutines: 4,
      "Jetpack Compose": 3, IoT: 3, "Clean Architecture": 3, Datadog: 3,
      Ktor: 2, WebViews: 2, VIPER: 2, Bitrise: 2, Bugsnag: 2, "GitHub Actions": 2, OpenAPI: 2,
      OkHttp: 1, JUnit: 1, MockK: 1, Turbine: 1, CircleCI: 1,
    },
    links: [play("com.latch.android.latchapp"), { label: SITE, url: "https://door.com" }],
  },
  {
    id: "thefork", name: "TheFork", year: 2022, logo: { size: [390, 362], png: true }, brand: { color: "#82ff6e", on: "#00645a" },
    when: { es: "2021 a 2024", en: "2021 to 2024" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    team: { es: "Francia, Italia y Argentina", en: "France, Italy and Argentina" },
    sector: { es: "Restaurantes y reservas", en: "Restaurants and bookings" },
    what: { es: "El crecimiento de una de las mayores apps de reservas de restaurantes de Europa.", en: "Growth at one of Europe's largest restaurant booking apps." },
    mine: { es: "Mejoramos cada paso que acerca a una persona a su próxima mesa, hasta renovar por completo la pantalla de inicio.", en: "We improved every step that brings a person closer to their next table, up to a full revamp of the home screen." },
    challenge: [
      { es: "TheFork ya funcionaba, y a gran escala. El reto no era lanzar algo nuevo, sino mejorar un producto que millones de personas usan, sin interrumpirlo.", en: "TheFork already worked, and at a large scale. The challenge was not to launch something new, but to improve a product that millions of people use, without interrupting it." },
      { es: "Desde el equipo de growth nos ocupamos de los momentos que deciden si alguien vuelve: la primera entrada, el registro, los puntos y las reseñas.", en: "On the growth team we took care of the moments that decide whether somebody comes back: the first visit, signing up, the points and the reviews." },
    ],
    story: [
      { es: "Mejoramos el flujo de reseñas, el programa de puntos, la autenticación y la bienvenida a los usuarios nuevos, con pruebas A/B para decidir con datos.", en: "We improved the review flow, the loyalty points, authentication and the welcome for new users, with A/B tests to decide with data." },
      { es: "En la última etapa llegó lo más ambicioso: un revamp completo del inicio, la pantalla por la que pasa todo el mundo.", en: "The last stage brought the most ambitious part: a complete revamp of the home, the screen everybody goes through." },
      { es: "Lo acompañamos con refactors importantes, la adopción de Jetpack Compose desde su versión beta y automatizaciones para el trabajo diario del equipo.", en: "It came with major refactors, the adoption of Jetpack Compose since its beta and automation for the team's daily work." },
    ],
    results: [
      { value: { es: "5", en: "5" }, label: { es: "flujos clave mejorados: inicio, bienvenida, acceso, puntos y reseñas", en: "key flows improved: home, onboarding, sign-in, points and reviews" } },
      { value: { es: "20 M+", en: "20M+" }, label: { es: "de reseñas verificadas reúne TheFork", en: "verified reviews on TheFork" }, company: true },
      { value: { es: "40 M+", en: "40M+" }, label: { es: "de descargas suma la app", en: "downloads of the app" }, company: true },
    ],
    sources: [{ label: { es: "TheFork en Trustpilot", en: "TheFork on Trustpilot" }, url: "https://uk.trustpilot.com/review/thefork.com" }],
    learned: [
      { es: "A evolucionar un producto grande y en marcha con iniciativas ambiciosas y refactors profundos. Aprendí mucho de testing y RxJava, y di mis primeros pasos con Compose.", en: "To evolve a large, live product with ambitious initiatives and deep refactors. I learned a lot about testing and RxJava, and took my first steps with Compose." },
    ],
    tags: {
      Kotlin: 4, RxJava: 4, "A/B testing": 4,
      "Jetpack Compose": 3, "Apollo GraphQL": 3, "Clean Architecture": 3, Firebase: 3,
      MVP: 2, JUnit: 2, Mockito: 2, Spek: 2, "Remote Config": 2, Jenkins: 2, "GitHub Actions": 2,
      Retrofit: 1, OkHttp: 1, Figma: 1,
    },
    links: [play("com.lafourchette.lafourchette"), { label: SITE, url: "https://www.thefork.com" }],
  },
  {
    id: "comafi", name: "Comafi", year: 2020, logo: { size: [30, 33] }, brand: { color: "#01866c", on: "#fff" },
    when: { es: "2019 a 2021", en: "2019 to 2021" },
    role: { es: "Desarrollador Android sénior, con intive", en: "Senior Android Engineer, with intive" },
    team: { es: "Argentina", en: "Argentina" },
    sector: { es: "Fintech", en: "Fintech" },
    what: { es: "Nubi, la billetera digital del Grupo Comafi, desde antes de su primera versión.", en: "Nubi, the digital wallet of Grupo Comafi, since before its first release." },
    mine: { es: "Transferencias, pagos de servicios, tarjetas y pagos con NFC, construidos para salir a producción.", en: "Transfers, bill payments, cards and NFC payments, built to go live." },
    challenge: [
      { es: "Nubi es la fintech del Grupo Comafi: una empresa pequeña dentro de un banco. Tenía la agilidad de una startup y las exigencias de quien cuida el dinero de otros.", en: "Nubi is the fintech of Grupo Comafi: a small company inside a bank. It had the agility of a startup and the demands of looking after other people's money." },
      { es: "Me sumé en una etapa temprana, antes de la primera versión, cuando el producto todavía estaba por construirse.", en: "I joined at an early stage, before the first release, when the product was still to be built." },
    ],
    story: [
      { es: "Construimos el recorrido completo de la billetera: registro y autenticación, transferencias, pago de servicios, gestión de tarjetas y pagos con NFC.", en: "We built the complete journey of the wallet: registration and authentication, transfers, bill payments, card management and NFC payments." },
      { es: "Participé en las decisiones técnicas y desarrollé el acceso con biometría, para que cada operación fuera simple y segura a la vez.", en: "I took part in the technical decisions and built biometric access, so that every operation was simple and safe at the same time." },
      { es: "También armamos lo que no se ve: los pipelines de publicación y la integración con Firebase, para llegar a producción con confianza.", en: "We also set up what nobody sees: the release pipelines and the Firebase integration, to go live with confidence." },
    ],
    results: [
      { value: { es: "0 → 1", en: "0 → 1" }, label: { es: "de las primeras etapas a la salida a producción", en: "from the early stages to going live" } },
      { value: { es: "5", en: "5" }, label: { es: "flujos principales construidos, del registro al pago con NFC", en: "main flows built, from registration to NFC payments" } },
      { value: { es: "1.ª", en: "1st" }, label: { es: "fintech argentina en anunciar una Visa prepaga, según Nubi", en: "Argentine fintech to announce a prepaid Visa, according to Nubi" }, company: true },
    ],
    sources: [{ label: { es: "InfoNegocios, 2020", en: "InfoNegocios, 2020" }, url: "https://infonegocios.info/y-ademas/nubi-digital-una-tarjeta-prepaga-para-la-inclusion-financiera-como-una-uala-pero-con-visa" }],
    learned: [
      { es: "El mundo fintech desde adentro y lo que implica llevar un producto financiero a su primera versión. En lo técnico, afiancé MVVM, Dagger y las pruebas unitarias.", en: "The fintech world from the inside and what it takes to bring a financial product to its first release. On the technical side, I consolidated MVVM, Dagger and unit testing." },
    ],
    tags: {
      Kotlin: 4, MVVM: 4, Biometrics: 4,
      NFC: 3, Firebase: 3, "Clean Architecture": 3, Dagger: 3,
      RxJava: 2, Facephi: 2, JUnit: 2, Mockito: 2, "A/B testing": 2,
      Retrofit: 1, OkHttp: 1, "React Native": 1, CleverTap: 1, Zendesk: 1,
    },
    links: [play("com.tunubi.wallet"), { label: SITE, url: "https://www.tunubi.com" }],
  },
  {
    id: "cbs", name: "CBS", year: 2019, logo: { size: [24, 24] }, brand: { color: "#0281fe", on: "#17171a" },
    when: { es: "2018 a 2021", en: "2018 to 2021" },
    role: { es: "Desarrollador Android sénior, con Coorva", en: "Senior Android Engineer, with Coorva" },
    team: { es: "Estados Unidos", en: "United States" },
    sector: { es: "Medios y streaming", en: "Media and streaming" },
    what: { es: "El streaming de Smithsonian Channel, del teléfono al televisor.", en: "Smithsonian Channel streaming, from the phone to the television." },
    mine: { es: "Un mismo producto en cinco tipos de pantalla, con un reproductor que después usó el resto de CBS.", en: "One product on five kinds of screen, with a player that the rest of CBS later used." },
    challenge: [
      { es: "CBS es uno de los grandes grupos de medios de Estados Unidos. Su canal Smithsonian Channel tenía que verse igual de bien en un teléfono, en una tablet y en el televisor de la sala.", en: "CBS is one of the great media groups of the United States. Its Smithsonian Channel had to look just as good on a phone, on a tablet and on the living room television." },
      { es: "No es solo cambiar el tamaño: una pantalla se maneja con el dedo y otra, con un control remoto desde el sofá.", en: "It is not only a change of size: one screen is used with a finger, the other with a remote from the couch." },
    ],
    story: [
      { es: "Trabajé en la evolución de la plataforma para Android TV, Fire TV, tablets de Android y de Amazon, y teléfonos.", en: "I worked on the evolution of the platform for Android TV, Fire TV, Android and Amazon tablets, and phones." },
      { es: "Pasé por casi todo el producto: el inicio, la búsqueda, el detalle de cada programa, el registro, el acceso y la suscripción.", en: "I went through almost the whole product: the home, search, the detail of each show, registration, sign-in and subscription." },
      { es: "La pieza central fue el reproductor de video, con ExoPlayer. Más tarde se usó en todos los productos de CBS.", en: "The central piece was the video player, with ExoPlayer. It was later used in all of CBS's products." },
    ],
    results: [
      { value: { es: "5", en: "5" }, label: { es: "plataformas: teléfono, dos tipos de tablet, Android TV y Fire TV", en: "platforms: phone, two kinds of tablet, Android TV and Fire TV" } },
      { value: { es: "1 → todos", en: "1 → all" }, label: { es: "un reproductor adoptado luego por los demás productos de CBS", en: "one player later adopted by the other CBS products" } },
      { value: { es: "39 M", en: "39M" }, label: { es: "de hogares en Estados Unidos reciben el canal (2023)", en: "homes in the United States receive the channel (2023)" }, company: true },
    ],
    sources: [{ label: { es: "Wikipedia", en: "Wikipedia" }, url: "https://en.wikipedia.org/wiki/Smithsonian_Channel" }],
    learned: [
      { es: "Cómo funciona el streaming por dentro, y ExoPlayer en profundidad. Fue también mi primer contacto fuerte con Kotlin, en la época de las vistas XML y ConstraintLayout.", en: "How streaming works on the inside, and ExoPlayer in depth. It was also my first serious contact with Kotlin, in the days of XML views and ConstraintLayout." },
    ],
    tags: {
      Kotlin: 4, ExoPlayer: 4, "Android TV": 4,
      "Fire TV": 3, MVVM: 3, "Constraint Layout": 3, "Amazon IAP": 3, "Google IAP": 3,
      "Architecture Components": 2, RxJava: 2, Coroutines: 2, GraphQL: 2, "Adobe Analytics": 2,
      Retrofit: 1, Crashlytics: 1, Braze: 1, Kochava: 1,
    },
    links: [{ label: SITE, url: "https://www.smithsonianchannel.com" }],
  },
  {
    id: "mercadolibre", name: "Mercado Libre", year: 2018, logo: { size: [885, 613] }, brand: { color: "#ffe600", on: "#17171a" },
    when: { es: "2017 a 2018", en: "2017 to 2018" },
    role: { es: "Líder de proyecto móvil", en: "Mobile Project Leader" },
    team: { es: "Argentina", en: "Argentina" },
    sector: { es: "E-commerce", en: "E-commerce" },
    what: { es: "El inicio, el producto y el carrito de la mayor tienda en línea de Latinoamérica.", en: "The home, product page and cart of Latin America's largest online store." },
    mine: { es: "Lideré al equipo a cargo del recorrido de compra y coordiné a los demás equipos que pasaban por él.", en: "I led the team in charge of the purchase journey and coordinated the other teams that went through it." },
    challenge: [
      { es: "En Mercado Libre, casi todo pasa por tres pantallas: el inicio, la página de producto y el carrito. Mi equipo estaba a cargo de las tres.", en: "At Mercado Libre, almost everything goes through three screens: the home, the product page and the cart. My team was in charge of all three." },
      { es: "Eso significaba mejorar sin pausa en un mercado muy competitivo y, a la vez, cuidar un lugar donde cualquier error se nota de inmediato.", en: "That meant improving without pause in a very competitive market and, at the same time, looking after a place where any mistake is noticed immediately." },
    ],
    story: [
      { es: "Lideré iniciativas como la suscripción a productos, mejoras para que más gente usara el carrito, recomendaciones en el detalle y el revamp del inicio.", en: "I led initiatives such as product subscriptions, improvements to get more people to use the cart, recommendations on the product page and the revamp of the home." },
      { es: "Muchos otros equipos necesitaban sumar su trabajo a esas pantallas. Coordinar prioridades y tiempos fue una parte central de mi rol.", en: "Many other teams needed to add their work to those screens. Coordinating priorities and timing was a central part of my role." },
      { es: "Cada versión salía en un release train, de a poco y con guardias, para detectar problemas antes de que llegaran a todos.", en: "Every version left on a release train, gradually and with people on call, to catch problems before they reached everybody." },
    ],
    results: [
      { value: { es: "3", en: "3" }, label: { es: "módulos críticos a cargo del equipo", en: "critical modules owned by the team" } },
      { value: { es: "267 M", en: "267M" }, label: { es: "de usuarios registrados tenía la compañía en 2018", en: "registered users at the company in 2018" }, company: true },
      { value: { es: "+24 %", en: "+24%" }, label: { es: "más productos vendidos en 2018 que en 2017 en toda la plataforma", en: "more items sold in 2018 than in 2017 across the platform" }, company: true },
    ],
    sources: [{ label: { es: "Mercado Libre, informe anual 2018", en: "Mercado Libre, 2018 annual report" }, url: "https://www.sec.gov/Archives/edgar/data/1099590/000156276219000047/meli-20181231x10k.htm" }],
    learned: [
      { es: "Lo que exige un producto con un impacto enorme: publicar con cautela, responder rápido y competir todos los días. Y mucho de e-commerce, un mundo al que volví años después en REWE.", en: "What a product with enormous impact demands: releasing with care, responding fast and competing every day. And a lot about e-commerce and retail, a world I returned to years later at REWE." },
    ],
    tags: {
      "Release trains": 4, Mentoring: 4, "Android SDK": 4,
      Java: 3, Scrum: 3, "Node.js": 3,
      CircleCI: 2, Bugsnag: 2, "Google Analytics": 2, JUnit: 2,
      Gradle: 1, Codecov: 1,
    },
    links: [play("com.mercadolibre"), { label: SITE, url: "https://www.mercadolibre.com" }],
  },
  {
    id: "gulfstream", name: "Gulfstream", year: 2014, logo: { size: [7132, 1051], word: .92 }, brand: { color: "#003767", on: "#fff" },
    when: { es: "2013 a 2016", en: "2013 to 2016" },
    role: { es: "Líder técnico, con GlobalLogic", en: "Technical Leader, with GlobalLogic" },
    team: { es: "Estados Unidos y Argentina", en: "United States and Argentina" },
    sector: { es: "Aviación de lujo", en: "Luxury aviation" },
    what: { es: "El sistema que controla la cabina de un jet privado, rehecho desde cero.", en: "The system that controls the cabin of a private jet, rebuilt from scratch." },
    mine: { es: "Empezó como una asesoría en su fábrica y terminó con un equipo de 20 personas a cargo del producto entero.", en: "It started as an advisory visit to their factory and ended with a team of 20 in charge of the whole product." },
    challenge: [
      { es: "Gulfstream fabrica jets privados, y sentía que el sistema de cabina de sus aviones era pesado. Viajamos a su fábrica para entender por qué.", en: "Gulfstream makes private jets, and felt that the cabin system in its aircraft was heavy. We travelled to their factory to understand why." },
      { es: "Los usuarios tampoco eran los habituales: pasajeros que esperan lo mejor y una tripulación que tiene que manejar todo el avión sin perder tiempo.", en: "The users were not the usual ones either: passengers who expect the best and a crew that has to manage the whole aircraft without losing time." },
    ],
    story: [
      { es: "Propusimos cambiar las dos puntas: una API REST en lugar de Protocol Buffers, y tablets con Android en lugar de las anteriores, hechas en .NET.", en: "We proposed changing both ends: a REST API instead of Protocol Buffers, and Android tablets instead of the previous ones, built in .NET." },
      { es: "La primera versión funcionó bien. Agrandamos el equipo para la segunda, que funcionó aún mejor, y así ganamos el discovery del producto completo.", en: "The first version worked well. We grew the team for the second, which worked even better, and that is how we won the discovery of the complete product." },
      { es: "El resultado fue una familia de apps. Galley, en las tablets de la tripulación, maneja todo: entretenimiento, ambiente, agua, electricidad y mantenimiento. Ledge, un dispositivo pequeño en cada asiento, controla el ambiente y el entretenimiento. Y las apps para Android y iOS llevan lo mismo al teléfono del pasajero.", en: "The result was a family of apps. Galley, on the crew's tablets, manages everything: entertainment, ambience, water, electricity and maintenance. Ledge, a small device at each seat, controls ambience and entertainment. And the Android and iOS apps bring the same to the passenger's phone." },
    ],
    results: [
      { value: { es: "20+", en: "20+" }, label: { es: "personas en el equipo que lideré", en: "people on the team I led" } },
      { value: { es: "3", en: "3" }, label: { es: "etapas ganadas: primera versión, segunda versión y producto completo", en: "stages won: first version, second version and the complete product" } },
      { value: { es: "5", en: "5" }, label: { es: "sistemas del avión en una sola app para la tripulación", en: "aircraft systems in a single app for the crew" } },
    ],
    sources: [],
    learned: [
      { es: "A liderar un equipo grande y a cuidar la calidad que pide un avión de lujo, con pruebas y puestas en marcha en la propia fábrica. En lo técnico: Clean Architecture, Dagger, RxJava y una modularización que permitía crear todas las apps desde una base común.", en: "To lead a large team and to look after the quality a luxury aircraft demands, with testing and deployment at the factory itself. On the technical side: Clean Architecture, Dagger, RxJava and a modularization that made it possible to create all the apps from a common base." },
    ],
    tags: {
      "Clean Architecture": 4, RxJava: 4, "Android SDK": 4,
      Java: 3, "Dagger 2": 3, Modularization: 3, "REST APIs": 3,
      MVP: 2, Swagger: 2, Jenkins: 2, Retrofit: 2,
      OkHttp: 1, Apiary: 1, Gradle: 1, GitLab: 1,
    },
    links: [{ label: { es: "Gulfstream My Cabin", en: "Gulfstream My Cabin" }, url: "https://play.google.com/store/apps/details?id=com.gulfstream.gcms.client.cabincomfort" }, { label: { es: "Gulfstream Cabin Control", en: "Gulfstream Cabin Control" }, url: "https://play.google.com/store/apps/details?id=com.gulfstream.gcms.client.atouch" }, { label: SITE, url: "https://www.gulfstream.com" }],
  },
  {
    id: "acronis", name: "Acronis", year: 2012, logo: { size: [158, 32], word: .74 }, brand: { color: "#00204d", on: "#fff" },
    when: { es: "2012 a 2013", en: "2012 to 2013" },
    role: { es: "Desarrollador Android sénior, con GlobalLogic", en: "Senior Android Engineer, with GlobalLogic" },
    team: { es: "Estados Unidos y Argentina", en: "United States and Argentina" },
    sector: { es: "Seguridad y archivos", en: "Security and files" },
    what: { es: "Los archivos de la empresa en el teléfono, con la seguridad como prioridad.", en: "Company files on the phone, with security first." },
    mine: { es: "Empezó como mobilEcho y, tras la compra de Acronis, lo rehicimos con un núcleo común para Android y iOS.", en: "It started as mobilEcho and, after Acronis acquired it, we rebuilt it with a common core for Android and iOS." },
    challenge: [
      { es: "mobilEcho era el producto de una empresa pequeña de Estados Unidos, GroupLogic. La idea era similar a la de Dropbox, pero pensada para empresas que no pueden perder el control de sus archivos.", en: "mobilEcho was the product of a small company from the United States, GroupLogic. The idea was similar to Dropbox, but made for companies that cannot lose control of their files." },
      { es: "En septiembre de 2012, Acronis compró la compañía. El producto tenía que renacer con otra marca y otra ambición.", en: "In September 2012, Acronis acquired the company. The product had to be reborn with another brand and another ambition." },
    ],
    story: [
      { es: "Primero trabajé en la evolución de mobilEcho. Después de la compra, participé en la creación del nuevo producto de Acronis desde cero.", en: "First I worked on the evolution of mobilEcho. After the acquisition, I took part in creating the new Acronis product from scratch." },
      { es: "La decisión más interesante fue escribir el dominio una sola vez, en C++, e incluirlo en cada plataforma. En Android lo conectamos mediante JNI.", en: "The most interesting decision was to write the domain only once, in C++, and include it in each platform. On Android we connected it through JNI." },
      { es: "Años antes de que compartir código entre Android y iOS fuera habitual, ambas apps ya usaban la misma lógica.", en: "Years before sharing code between Android and iOS was common, both apps already used the same logic." },
    ],
    results: [
      { value: { es: "1", en: "1" }, label: { es: "núcleo en C++ compartido entre Android y iOS", en: "C++ core shared between Android and iOS" } },
      { value: { es: "0 → 1", en: "0 → 1" }, label: { es: "un producto nuevo, creado tras la compra", en: "a new product, created after the acquisition" } },
      { value: { es: "175.000", en: "175,000" }, label: { es: "clientes tenía Acronis en 2012", en: "customers at Acronis in 2012" }, company: true },
    ],
    sources: [{ label: { es: "eWeek, 2012", en: "eWeek, 2012" }, url: "https://www.eweek.com/storage/acronis-acquires-file-sharing-company-grouplogic" }],
    learned: [
      { es: "Criptografía, sistemas de archivos y cómo compartir código entre plataformas. También, cómo cambia un producto cuando una empresa grande compra a una pequeña.", en: "Cryptography, file systems and how to share code between platforms. Also, how a product changes when a large company acquires a small one." },
    ],
    tags: {
      "C++": 4, JNI: 4, "Android SDK": 4,
      Java: 3, Cryptography: 3, JavaCPP: 3,
      SharePoint: 2, MVC: 2, ORMLite: 2, JUnit: 2,
      Mockito: 1, Robolectric: 1, Maven: 1, TeamCity: 1,
    },
    links: [{ label: SITE, url: "https://www.acronis.com/products/files" }],
  },
  {
    id: "swiftkey", name: "SwiftKey", year: 2010, logo: { size: [108, 108] }, brand: { color: "#385bd6", on: "#fff" },
    when: { es: "2010", en: "2010" },
    role: { es: "Líder técnico Android, con TeraCode", en: "Android Technical Leader, with TeraCode" },
    team: { es: "Argentina, con cliente en Inglaterra", en: "Argentina, with a client in England" },
    sector: { es: "Inteligencia artificial", en: "Artificial intelligence" },
    what: { es: "La primera versión del teclado predictivo que años después compró Microsoft.", en: "The first version of the predictive keyboard that Microsoft later acquired." },
    mine: { es: "Un equipo de tres personas llevó un modelo de lenguaje a un teléfono cuando Android recién empezaba.", en: "A team of three put a language model on a phone when Android was just starting out." },
    challenge: [
      { es: "En 2010, Android daba sus primeros pasos. TouchType, una startup inglesa, llegó con una idea y un modelo de lenguaje capaz de predecir la próxima palabra.", en: "In 2010, Android was taking its first steps. TouchType, an English startup, arrived with an idea and a language model able to predict the next word." },
      { es: "Faltaba convertirlo en un teclado que cualquiera pudiera instalar. Fue uno de los primeros teclados predictivos de Android.", en: "What was missing was turning it into a keyboard anybody could install. It was one of the first predictive keyboards for Android." },
    ],
    story: [
      { es: "Desde Argentina, lideré el equipo de tres personas que desarrolló la primera versión publicada en la tienda.", en: "From Argentina, I led the team of three that developed the first version published on the store." },
      { es: "El desafío técnico era que el modelo, escrito en código nativo, respondiera al ritmo de quien escribe. Lo integramos mediante JNI en un teclado que funciona como servicio del sistema.", en: "The technical challenge was making the model, written in native code, keep up with the person typing. We integrated it through JNI into a keyboard that runs as a system service." },
      { es: "El teclado creció hasta que, en 2016, Microsoft compró la compañía. Hoy sigue disponible como Microsoft SwiftKey.", en: "The keyboard grew until, in 2016, Microsoft acquired the company. It is still available today as Microsoft SwiftKey." },
    ],
    results: [
      { value: { es: "100.000", en: "100,000" }, label: { es: "descargas en la primera semana de la beta, en julio de 2010", en: "downloads in the first week of the beta, in July 2010" }, company: true },
      { value: { es: "300 M+", en: "300M+" }, label: { es: "de dispositivos lo tenían en 2016", en: "devices had it by 2016" }, company: true },
      { value: { es: "US$ 250 M", en: "$250M" }, label: { es: "pagó Microsoft por la compañía, según la prensa", en: "paid by Microsoft for the company, according to the press" }, company: true },
    ],
    sources: [{ label: { es: "Phandroid, 2010", en: "Phandroid, 2010" }, url: "https://phandroid.com/2010/07/21/swiftkey-beta-breaks-100000-downloads-in-first-week/" }, { label: { es: "Gobierno del Reino Unido, 2016", en: "UK Government, 2016" }, url: "https://www.gov.uk/government/news/keyboard-app-developer-swiftkey-bought-by-microsoft" }, { label: { es: "TechCrunch, 2016", en: "TechCrunch, 2016" }, url: "https://techcrunch.com/2016/02/03/microsoft-confirms-swiftkey-acquisition-for-250m-in-cash" }],
    learned: [
      { es: "Cómo integrar un modelo de lenguaje en una app, más de una década antes de que fuera algo de todos los días. Y que un equipo muy pequeño puede iniciar algo muy grande.", en: "How to integrate a language model into an app, more than a decade before it became an everyday thing. And that a very small team can start something very big." },
    ],
    tags: {
      "Language models": 4, JNI: 4, "Android SDK": 4,
      Java: 3, "Android Services": 3,
      Maven: 2, Git: 2,
      Gerrit: 1, TeamCity: 1,
    },
    links: [play("com.touchtype.swiftkey"), { label: SITE, url: "https://www.microsoft.com/swiftkey" }],
  },
];

export const STRENGTHS: { title: Text; body: Text }[] = [
  {
    title: { es: "Producto de principio a fin", en: "Product, end to end" },
    body: { es: "Arquitectura, desarrollo, pruebas y publicación, desde la primera idea hasta que la gente lo usa.", en: "Architecture, development, testing and release, from the first idea until people use it." },
  },
  {
    title: { es: "Liderazgo", en: "Leadership" },
    body: { es: "Equipos con prioridades claras, buena comunicación y espacio para que cada persona crezca.", en: "Teams with clear priorities, good communication and room for every person to grow." },
  },
  {
    title: { es: "IA con criterio", en: "AI with judgment" },
    body: { es: "Estándares, herramientas y agentes que aceleran el trabajo, siempre con una persona que revisa y responde por el resultado.", en: "Standards, tools and agents that speed up the work, always with a person who reviews and answers for the result." },
  },
];
