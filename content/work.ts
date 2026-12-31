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
    role: { es: "Ingeniero de software senior", en: "Senior software engineer" },
    team: { es: "España y Alemania", en: "Spain and Germany" },
    sector: { es: "Retail", en: "Retail" },
    what: { es: "Herramientas de IA y bibliotecas para quienes desarrollan el software de un gigante alemán del retail.", en: "AI tools and libraries for the developers behind a German retail giant." },
    mine: { es: "Un catálogo de MCP, skills y blueprints, un sistema de diseño y las bases que comparten todos los productos.", en: "A catalog of MCPs, skills and blueprints, a design system and the foundations every product shares." },
    challenge: [
      { es: "En REWE, el software mueve tiendas y almacenes en toda Alemania. Muchos equipos construyen productos móviles al mismo tiempo, y cada uno necesita resolver lo mismo: identificar usuarios, conectarse a los servicios, escanear productos, verse como REWE.", en: "At REWE, software runs stores and warehouses all over Germany. Many teams build mobile products at the same time, and each one has to solve the same things: identify users, connect to services, scan products, look like REWE." },
      { es: "Nuestro equipo de plataforma existe para que lo resuelvan una sola vez. Y ahora, además, para que puedan desarrollar con IA sin que cada uno empiece de cero.", en: "Our platform team exists so that they solve them only once. And now, also, so that they can develop with AI without each one starting from scratch." },
    ],
    story: [
      { es: "Lo más importante de mi trabajo hoy es la IA. Construimos un catálogo de herramientas para el desarrollo móvil: servidores MCP, skills y blueprints que les dan a los asistentes el contexto y los estándares de la compañía.", en: "The most important part of my work today is AI. We build a catalog of tools for mobile development: MCP servers, skills and blueprints that give assistants the company's context and standards." },
      { es: "Debajo de eso están las bibliotecas que usan los equipos: autenticación, redes, imágenes, Chromium, escaneo, el sistema de diseño y muchas otras hechas a medida para los almacenes.", en: "Underneath are the libraries the teams rely on: authentication, networking, images, Chromium, scanning, the design system and many others custom-made for the warehouses." },
      { es: "También creamos proyectos fullstack que miden distintas métricas dentro de REWE, para ver con datos el estado de los proyectos.", en: "We also create fullstack projects that measure different metrics inside REWE, to see the state of the projects with data." },
    ],
    results: [
      { value: { es: "100+", en: "€100B+" }, label: { es: "mil millones de euros facturó REWE Group en 2025", en: "in REWE Group revenue in 2025" }, company: true },
      { value: { es: "380 mil", en: "380K" }, label: { es: "personas trabajan en el grupo", en: "people work at the group" }, company: true },
      { value: { es: "6 mil", en: "6K" }, label: { es: "tiendas en Alemania, aproximadamente", en: "stores in Germany, approximately" }, company: true },
    ],
    // Figures from: https://www.rewe-group.com/en/annual-report-rewe-group-2025/ , https://www.rewe-group.com/en/rewe-group-at-a-glance/ (around 6,000 stores in Germany)
    learned: [
      { es: "En un grupo de cientos de miles de personas, el impacto se multiplica cuando ayudas a que otros equipos trabajen mejor. Del retail me llevo que cada segundo cuenta: lo que hacemos termina en manos de alguien que atiende una tienda o prepara un pedido.", en: "In a group of hundreds of thousands of people, impact multiplies when you help other teams work better. From retail I take that every second counts: what we make ends up in the hands of somebody running a store or preparing an order." },
      { es: "También, a llevar la IA al trabajo diario de muchos equipos, con criterio y estándares comunes.", en: "Also, how to bring AI into the daily work of many teams, with judgment and common standards." },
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
    role: { es: "Ingeniero mobile senior", en: "Senior mobile engineer" },
    team: { es: "Estados Unidos, Europa y Argentina", en: "United States, Europe and Argentina" },
    sector: { es: "Real estate e IoT", en: "Real estate and IoT" },
    what: { es: "Un producto nuevo para edificios inteligentes, desde cero hasta los primeros edificios en producción.", en: "A new product for smart buildings, from scratch to the first buildings in production." },
    mine: { es: "Primero construimos las bases. Después, el producto completo, mientras la solución anterior seguía en marcha.", en: "First we built the foundations. Then the whole product, while the previous solution kept running." },
    challenge: [
      { es: "Latch abría puertas desde el teléfono en edificios de Estados Unidos. En 2023 asumió la dirección Jamie Siminoff, el fundador de Ring, y la compañía decidió reinventarse como DOOR.", en: "Latch opened doors from the phone in buildings across the United States. In 2023 Jamie Siminoff, the founder of Ring, became its CEO, and the company decided to reinvent itself as DOOR." },
      { es: "Había que mantener el producto existente, del que dependían los residentes para entrar a su casa, y al mismo tiempo crear el nuevo desde cero.", en: "We had to maintain the existing product, which residents depended on to get into their homes, and create the new one from scratch at the same time." },
    ],
    story: [
      { es: "Empezamos por las bases, con una serie de bibliotecas propias. Algunos ejemplos: persistencia, redes, arquitectura, autenticación, registro de eventos y una capa de webviews para lanzar funciones más rápido.", en: "We started with the foundations, as a set of libraries of our own. Some examples: persistence, networking, architecture, authentication, logging and a webview layer to launch features faster." },
      { es: "A partir de ahí desarrollamos el producto, desde las primeras pantallas hasta la primera versión publicada, con edificios que ya la usaban.", en: "From there we developed the product, from the first screens to the first release, with buildings already using it." },
    ],
    results: [
      { value: { es: "1 de cada 10", en: "1 in 10" }, label: { es: "apartamentos nuevos de Estados Unidos se construía con Latch en 2019", en: "new apartments in the United States were being built with Latch in 2019" }, company: true },
      { value: { es: "43+", en: "43+" }, label: { es: "estados del país con edificios que usan sus productos", en: "states with buildings that use its products" }, company: true },
      { value: { es: "100 mil+", en: "100K+" }, label: { es: "descargas en Google Play, con 4,7 de 5 en las reseñas", en: "downloads on Google Play, rated 4.7 out of 5" }, company: true },
    ],
    // Figures from: https://www.prnewswire.com/news-releases/1-in-10-new-apartments-in-the-us-are-being-built-with-latch-300808438.html (2019) , https://www.securityinfowatch.com/access-identity/company/21246869/latch , https://play.google.com/store/apps/details?id=com.latch.android.latchapp (December 2026) , https://techcrunch.com/2021/01/25/smart-lock-maker-latch-teams-with-real-estate-firm-to-go-public-via-spac (valued at $1.56 billion)
    learned: [
      { es: "Conocí desde adentro una startup que llegó a valer más de mil millones de dólares, salió a bolsa y después tuvo que reinventarse. Aprendí a construir rápido sin descuidar lo que ya funciona.", en: "I saw from the inside a startup that came to be worth over a billion dollars, went public and then had to reinvent itself. I learned to build fast without neglecting what already works." },
      { es: "El negocio combina inmuebles, hardware y software: quien compra es el edificio, pero quien lo usa cada día es el residente, y la confiabilidad es lo primero. En lo técnico, profundicé en MVI, Flow y corrutinas.", en: "The business combines real estate, hardware and software: the building is the one that buys, but the resident is the one who uses it every day, and reliability comes first. On the technical side, I went deep into MVI, Flow and coroutines." },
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
    role: { es: "Ingeniero mobile senior", en: "Senior mobile engineer" },
    team: { es: "Francia, Italia y Argentina", en: "France, Italy and Argentina" },
    sector: { es: "Restaurantes y reservas", en: "Restaurants and bookings" },
    what: { es: "Más usuarios y más reservas para una de las mayores plataformas de restaurantes de Europa.", en: "More users and more bookings for one of Europe's largest restaurant platforms." },
    mine: { es: "Mejoramos cada paso que acerca a una persona a su próxima mesa, hasta renovar por completo la pantalla de inicio.", en: "We improved every step that brings a person closer to their next table, up to a full revamp of the home screen." },
    challenge: [
      { es: "TheFork ya funcionaba, y a gran escala. El reto no era lanzar algo nuevo, sino mejorar un producto que millones de personas usan, sin interrumpirlo.", en: "TheFork already worked, and at a large scale. The challenge was not to launch something new, but to improve a product that millions of people use, without interrupting it." },
      { es: "En el equipo de growth trabajábamos para que la plataforma sumara usuarios: atraer gente nueva, facilitar el registro y la primera reserva, y dar motivos para volver, como los puntos y las reseñas.", en: "On the growth team we worked to grow the number of users: attracting new people, making it easy to sign up and book for the first time, and giving reasons to come back, such as points and reviews." },
    ],
    story: [
      { es: "Mejoramos el flujo de reseñas, el programa de puntos, la autenticación y la bienvenida a los usuarios nuevos, con pruebas A/B para decidir con datos.", en: "We improved the review flow, the loyalty points, authentication and the welcome for new users, with A/B tests to decide with data." },
      { es: "En la última etapa llegó lo más ambicioso: un revamp completo de la pantalla de inicio, la puerta de entrada al producto.", en: "The last stage brought the most ambitious part: a complete revamp of the home screen, the front door of the product." },
      { es: "Para lograrlo renovamos buena parte del código y adoptamos Jetpack Compose cuando todavía estaba en beta. También automatizamos tareas repetitivas, para que el equipo dedicara más tiempo al producto.", en: "To make it happen we renewed a good part of the code and adopted Jetpack Compose while it was still in beta. We also automated repetitive tasks, so that the team could spend more time on the product." },
    ],
    results: [
      { value: { es: "+48 %", en: "+48%" }, label: { es: "crecieron los ingresos de TheFork en 2022", en: "growth in TheFork revenue in 2022" }, company: true },
      { value: { es: "40 M+", en: "40M+" }, label: { es: "de descargas en todo el mundo", en: "downloads worldwide" }, company: true },
      { value: { es: "20 M+", en: "20M+" }, label: { es: "de reseñas verificadas reúne TheFork", en: "verified reviews on TheFork" }, company: true },
    ],
    // Figures from: https://uk.trustpilot.com/review/thefork.com , https://www.sec.gov/Archives/edgar/data/1526520/000095017023002776/trip-ex99_2.htm (2022 revenue)
    learned: [
      { es: "TheFork tiene el tamaño justo para moverse rápido y el respaldo de un grupo que cotiza en bolsa, Tripadvisor. Ahí aprendí a crecer con método: una hipótesis, una prueba A/B y una decisión basada en datos.", en: "TheFork is the right size to move fast and has the backing of a listed group, Tripadvisor. There I learned to grow with a method: a hypothesis, an A/B test and a decision based on data." },
      { es: "Su negocio tiene dos clientes, el que reserva y el restaurante, y solo funciona si ganan los dos. En lo técnico, aprendí mucho de testing y RxJava, y di mis primeros pasos con Compose.", en: "Its business has two customers, the diner and the restaurant, and it only works if both win. On the technical side, I learned a lot about testing and RxJava, and took my first steps with Compose." },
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
    role: { es: "Ingeniero mobile senior, con intive", en: "Senior mobile engineer, with intive" },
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
      { value: { es: "500 mil+", en: "500K+" }, label: { es: "descargas en Google Play desde aquella primera versión", en: "downloads on Google Play since that first release" }, company: true },
      { value: { es: "200 mil+", en: "200K+" }, label: { es: "clientes tenía Nubi en 2020", en: "customers at Nubi in 2020" }, company: true },
      { value: { es: "1.ª", en: "1st" }, label: { es: "tarjeta Visa emitida fuera de un banco en Argentina", en: "Visa card issued outside a bank in Argentina" }, company: true },
    ],
    // Figures from: https://play.google.com/store/apps/details?id=com.tunubi.wallet (December 2026) , https://infonegocios.info/y-ademas/nubi-digital-una-tarjeta-prepaga-para-la-inclusion-financiera-como-una-uala-pero-con-visa , https://www.latamfintech.co/articles/tiembla-el-mercado-de-tarjetas-visa-lanza-en-el-pais-su-primer-plastico-no-bancario-de-la-mano-de-nubi (April 2020)
    learned: [
      { es: "Una fintech pequeña dentro de un banco vive entre dos mundos: la velocidad de una startup y las reglas del sistema financiero. Aprendí a avanzar rápido respetando esas reglas.", en: "A small fintech inside a bank lives between two worlds: the speed of a startup and the rules of the financial system. I learned to move fast while respecting those rules." },
      { es: "En este negocio lo que se vende es confianza: cada paso tiene que ser claro, porque se trata del dinero de alguien. En lo técnico, afiancé MVVM, Dagger y las pruebas unitarias.", en: "In this business what you sell is trust: every step has to be clear, because it is somebody's money. On the technical side, I consolidated MVVM, Dagger and unit testing." },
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
    role: { es: "Ingeniero mobile senior, con Coorva", en: "Senior mobile engineer, with Coorva" },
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
      { value: { es: "39 M", en: "39M" }, label: { es: "de hogares en Estados Unidos reciben el canal (2023)", en: "homes in the United States receive the channel (2023)" }, company: true },
      { value: { es: "30 M", en: "30M" }, label: { es: "de suscriptores de streaming, aproximadamente, tenía el grupo a fines de 2020", en: "streaming subscribers, approximately, across the group at the end of 2020" }, company: true },
      { value: { es: "+56 %", en: "+56%" }, label: { es: "crecieron esos suscriptores en un año", en: "growth in those subscribers in one year" }, company: true },
    ],
    // Figures from: https://en.wikipedia.org/wiki/Smithsonian_Channel , https://www.tvtechnology.com/news/viacomcbs-touts-192m-us-streaming-subscribers-ahead-of-paramount-debut
    learned: [
      { es: "Trabajar desde una empresa pequeña para un gigante de los medios me enseñó a ganarme la confianza de una organización enorme con cada entrega.", en: "Working from a small company for a media giant taught me to earn the trust of an enormous organization with every delivery." },
      { es: "En el streaming el contenido es la estrella, y la tecnología acierta cuando nadie la nota: que cargue rápido, no se corte y se vea bien en cualquier pantalla. También conocí ExoPlayer en profundidad y empecé a trabajar en serio con Kotlin.", en: "In streaming the content is the star, and technology gets it right when nobody notices it: it loads fast, does not stop and looks good on any screen. I also got to know ExoPlayer in depth and started working seriously with Kotlin." },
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
    role: { es: "Líder de proyecto mobile", en: "Mobile project leader" },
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
      { value: { es: "267 M", en: "267M" }, label: { es: "de usuarios registrados tenía la compañía en 2018", en: "registered users at the company in 2018" }, company: true },
      { value: { es: "270 M", en: "270M" }, label: { es: "de productos vendidos en 2017", en: "items sold in 2017" }, company: true },
      { value: { es: "+24 %", en: "+24%" }, label: { es: "más productos vendidos en 2018 que en 2017 en toda la plataforma", en: "more items sold in 2018 than in 2017 across the platform" }, company: true },
    ],
    // Figures from: https://www.sec.gov/Archives/edgar/data/1099590/000156276219000047/meli-20181231x10k.htm , https://investor.mercadolibre.com/news-and-events/mercadolibre-inc-reports-fourth-quarter-and-full-year-2017-financial-results
    learned: [
      { es: "En una de las mayores compañías tecnológicas de Latinoamérica aprendí a moverme entre muchos equipos: acordar prioridades, publicar con cautela y responder rápido.", en: "At one of Latin America's largest technology companies I learned to move among many teams: agreeing on priorities, releasing with care and responding fast." },
      { es: "Del e-commerce me llevo que los detalles venden: un paso menos o una duda resuelta a tiempo cambian el resultado. Es un mundo al que volví años después, en REWE.", en: "From e-commerce I take that details sell: one step less or a question answered in time changes the result. It is a world I returned to years later, at REWE." },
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
    role: { es: "Líder técnico, con GlobalLogic", en: "Technical leader, with GlobalLogic" },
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
      { es: "El resultado fue una familia de productos. Galley, en las tablets de la tripulación, maneja todo: entretenimiento, ambiente, agua, electricidad y mantenimiento. Ledge, un dispositivo pequeño en cada asiento, controla el ambiente y el entretenimiento. Y las versiones para Android y iOS llevan lo mismo al teléfono del pasajero.", en: "The result was a family of products. Galley, on the crew's tablets, manages everything: entertainment, ambience, water, electricity and maintenance. Ledge, a small device at each seat, controls ambience and entertainment. And the Android and iOS versions bring the same to the passenger's phone." },
    ],
    results: [
      { value: { es: "20+", en: "20+" }, label: { es: "personas en el equipo que lideré", en: "people on the team I led" } },
      { value: { es: "2.800", en: "2,800" }, label: { es: "aviones Gulfstream en servicio en el mundo en 2019, aproximadamente", en: "Gulfstream aircraft in service around the world in 2019, approximately" }, company: true },
      { value: { es: "20 mil+", en: "20K+" }, label: { es: "personas trabajan hoy en la compañía", en: "people work at the company today" }, company: true },
    ],
    // Figures from: https://investorrelations.gd.com/news/press-release-details/2019/Gulfstream-Opens-Gulfstream-East-Campus-At-Company-Headquarters/default.aspx , https://gulfstream.com/en/our-story/
    learned: [
      { es: "En una gran industria los tiempos y la exigencia son otros: se prueba en la fábrica, con el avión delante, y nada sale sin estar validado. Ahí aprendí a liderar un equipo grande y a ganar un proyecto etapa por etapa.", en: "In a large industry the timing and the demands are different: you test at the factory, with the aircraft in front of you, and nothing leaves without being validated. There I learned to lead a large team and to win a project stage by stage." },
      { es: "En el lujo se vende la experiencia completa, y el software es parte de ella. En lo técnico: Clean Architecture, Dagger, RxJava y una base común desde la que creamos todos los productos.", en: "In luxury you sell the complete experience, and software is part of it. On the technical side: Clean Architecture, Dagger, RxJava and a common base from which we created all the products." },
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
    role: { es: "Ingeniero mobile senior, con GlobalLogic", en: "Senior mobile engineer, with GlobalLogic" },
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
      { es: "Años antes de que compartir código entre Android y iOS fuera habitual, las dos versiones ya usaban la misma lógica.", en: "Years before sharing code between Android and iOS was common, both versions already used the same logic." },
    ],
    results: [
      { value: { es: "175 mil", en: "175K" }, label: { es: "clientes tenía Acronis en 2012", en: "customers at Acronis in 2012" }, company: true },
      { value: { es: "750 mil+", en: "750K+" }, label: { es: "empresas protegen hoy sus datos con Acronis", en: "businesses protect their data with Acronis today" }, company: true },
      { value: { es: "150", en: "150" }, label: { es: "países en los que está presente", en: "countries where it is present" }, company: true },
    ],
    // Figures from: https://www.eweek.com/storage/acronis-acquires-file-sharing-company-grouplogic , https://www.acronis.com/en/pr/ (company description: 750,000 businesses in 150 countries)
    learned: [
      { es: "Viví una adquisición desde adentro: cómo cambian el producto, las prioridades y la ambición cuando una compañía global compra a una pequeña.", en: "I lived an acquisition from the inside: how the product, the priorities and the ambition change when a global company buys a small one." },
      { es: "Al vender a empresas, quien decide la compra no siempre es quien usa el producto, y la seguridad tiene que convencer a los dos. En lo técnico: criptografía, sistemas de archivos y cómo compartir código entre plataformas.", en: "When you sell to companies, the one who decides the purchase is not always the one who uses the product, and security has to convince both. On the technical side: cryptography, file systems and how to share code between platforms." },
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
    role: { es: "Líder técnico mobile, con TeraCode", en: "Mobile technical leader, with TeraCode" },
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
      { value: { es: "100 mil", en: "100K" }, label: { es: "descargas en la primera semana de la beta, en julio de 2010", en: "downloads in the first week of the beta, in July 2010" }, company: true },
      { value: { es: "300 M+", en: "300M+" }, label: { es: "de dispositivos lo tenían en 2016", en: "devices had it by 2016" }, company: true },
      { value: { es: "US$ 250 M", en: "$250M" }, label: { es: "pagó Microsoft, aproximadamente, por la compañía", en: "paid by Microsoft, approximately, for the company" }, company: true },
    ],
    // Figures from: https://phandroid.com/2010/07/21/swiftkey-beta-breaks-100000-downloads-in-first-week/ , https://www.gov.uk/government/news/keyboard-app-developer-swiftkey-bought-by-microsoft , https://techcrunch.com/2016/02/03/microsoft-confirms-swiftkey-acquisition-for-250m-in-cash
    learned: [
      { es: "Que una startup con una buena idea y un equipo muy pequeño puede llegar a cientos de millones de personas. Y que salir temprano, con algo simple que funciona, vale más que esperar la versión perfecta.", en: "That a startup with a good idea and a very small team can reach hundreds of millions of people. And that going out early, with something simple that works, is worth more than waiting for the perfect version." },
      { es: "Un teclado se usa todo el día: si tarda o se equivoca, se desinstala. También aprendí a integrar un modelo de lenguaje en un teléfono, más de una década antes de que fuera algo de todos los días.", en: "A keyboard is used all day long: if it is slow or wrong, it gets uninstalled. I also learned to integrate a language model into a phone, more than a decade before it became an everyday thing." },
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
