import type { Text } from "./types";

export type ScreenId = "rewe" | "latch" | "thefork" | "nubi" | "smithsonian" | "mercadolibre" | "gulfstream" | "acronis" | "swiftkey" | "jumptap";

export type Work = {
  /** Also the address of the case: /es/swiftkey. */
  id: ScreenId;
  name: string;
  when: Text;
  role: Text;
  /** The home page shows these two; the case page tells them in full. */
  what: Text;
  mine: Text;
  project: Text[];
  contribution: Text[];
  tags: string[];
  links: { label: Text; url: string }[];
};

const PLAY = { es: "Ver en Google Play", en: "View on Google Play" };
const SITE = { es: "Sitio web", en: "Website" };
const play = (id: string) => ({ label: PLAY, url: `https://play.google.com/store/apps/details?id=${id}` });

/** Case studies. Every claim comes from experience.ts, products.ts or documents.ts. */
export const WORK: Work[] = [
  {
    id: "rewe", name: "REWE digital", when: { es: "Desde 2025", en: "Since 2025" },
    role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
    what: { es: "Software para una de las mayores cadenas de supermercados de Alemania.", en: "Software for one of Germany's largest grocery retailers." },
    mine: { es: "Desarrollo producto y formo parte del grupo de arquitectura, donde creé un servidor MCP para que los equipos trabajen con IA sobre una misma base.", en: "I build product and belong to the architecture group, where I created an MCP server so that teams work with AI on a shared base." },
    project: [
      { es: "REWE digital desarrolla la tecnología de una de las mayores cadenas de supermercados de Alemania. El trabajo abarca herramientas internas y soluciones para clientes, con varios equipos de diseño, producto y backend.", en: "REWE digital builds the technology of one of Germany's largest grocery retailers. The work covers internal tools and customer-facing solutions, with several design, product and backend teams." },
      { es: "En paralelo, un grupo de arquitectura evalúa qué herramientas de IA conviene incorporar al desarrollo y cómo usarlas en todos los equipos.", en: "Alongside that, an architecture group evaluates which AI tools are worth adopting for development and how every team should use them." },
    ],
    contribution: [
      { es: "Evalúo herramientas de IA y escribo los estándares para usarlas. También desarrollé un servidor MCP propio, para que los equipos compartan una misma base y ninguno empiece de cero.", en: "I evaluate AI tools and write the standards for using them. I also developed a custom MCP server, so that teams share the same base and none starts from scratch." },
      { es: "En el día a día coordino agentes que escriben, prueban y documentan. Defino el objetivo, reviso el resultado y respondo por él.", en: "Day to day I coordinate agents that write, test and document. I set the goal, review the result and answer for it." },
      { es: "Además, lideré investigaciones técnicas y documentación de arquitectura para integrar hardware y renovar sistemas heredados.", en: "I also led technical investigations and architecture documentation for hardware integrations and legacy refactoring." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "MVI", "MCP", "AI agents", "GitLab CI/CD"],
    links: [{ label: SITE, url: "https://www.rewe-digital.com" }],
  },
  {
    id: "latch", name: "Latch", when: { es: "2023 a 2025", en: "2023 to 2025" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    what: { es: "Accesos, intercomunicadores y gestión de edificios inteligentes.", en: "Access control, intercoms and management for smart buildings." },
    mine: { es: "Desarrollé funciones de control de acceso conectadas con dispositivos IoT, con pruebas automatizadas y monitoreo.", en: "I built access control features connected to IoT devices, with automated testing and monitoring." },
    project: [
      { es: "Latch, hoy Door, es una plataforma para edificios residenciales y comerciales. Reúne cerraduras, intercomunicadores y gestión del edificio, y permite abrir la puerta desde el teléfono.", en: "Latch, now Door, is a platform for residential and commercial buildings. It brings together locks, intercoms and building management, and opens the door from the phone." },
      { es: "Es software que depende de dispositivos físicos: si algo falla, alguien se queda fuera de su casa.", en: "The software depends on physical devices: if something fails, somebody is locked out of their home." },
    ],
    contribution: [
      { es: "Trabajé en remoto en la app de Android. Desarrollé funciones para los intercomunicadores y el control de acceso, sobre una arquitectura limpia con VIPER y MVI.", en: "I worked remotely on the Android app. I built features for intercoms and access control, on a clean architecture with VIPER and MVI." },
      { es: "También trabajé en las pruebas automatizadas, el monitoreo con Bugsnag y Datadog, y la integración continua con GitHub Actions, CircleCI y Bitrise.", en: "I also worked on automated testing, monitoring with Bugsnag and Datadog, and continuous integration with GitHub Actions, CircleCI and Bitrise." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Coroutines", "Ktor", "MVI", "VIPER", "Clean Architecture", "IoT", "Bugsnag", "Datadog", "GitHub Actions", "CircleCI", "Bitrise"],
    links: [play("com.latch.android.latchapp"), { label: SITE, url: "https://door.com" }],
  },
  {
    id: "thefork", name: "TheFork", when: { es: "2021 a 2024", en: "2021 to 2024" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    what: { es: "Una de las mayores plataformas de reservas de restaurantes de Europa, parte de TripAdvisor.", en: "One of Europe's largest restaurant booking platforms, part of TripAdvisor." },
    mine: { es: "Trabajé en la migración de la interfaz a Jetpack Compose y en pruebas A/B a escala para decidir con datos.", en: "I worked on migrating the interface to Jetpack Compose and on A/B tests at scale to decide with data." },
    project: [
      { es: "TheFork permite encontrar un restaurante y reservar una mesa desde el teléfono. Es una de las mayores plataformas de su tipo en Europa y forma parte de TripAdvisor.", en: "TheFork lets people find a restaurant and book a table from their phone. It is one of the largest platforms of its kind in Europe and part of TripAdvisor." },
      { es: "Con un producto de ese tamaño, los cambios se prueban con usuarios reales antes de llegar a todos.", en: "In a product of that size, changes are tested with real users before they reach everyone." },
    ],
    contribution: [
      { es: "Durante dos años y medio trabajé en remoto en la app de Android. Participé en la migración de la interfaz a Jetpack Compose, con la app en uso.", en: "For two and a half years I worked remotely on the Android app. I took part in migrating the interface to Jetpack Compose while the app was in use." },
      { es: "Desarrollé pruebas A/B con Firebase y trabajé con GraphQL para conectar la app con los servicios.", en: "I built A/B tests with Firebase and worked with GraphQL to connect the app to its services." },
      { es: "También me ocupé de pruebas automatizadas y de integración continua con GitHub Actions y Jenkins.", en: "I also worked on automated testing and continuous integration with GitHub Actions and Jenkins." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "RxJava", "GraphQL", "Apollo", "Firebase", "A/B testing", "GitHub Actions", "Jenkins"],
    links: [play("com.lafourchette.lafourchette"), { label: SITE, url: "https://www.thefork.com" }],
  },
  {
    id: "nubi", name: "Nubi", when: { es: "2019 a 2021", en: "2019 to 2021" },
    role: { es: "Desarrollador Android sénior, con intive", en: "Senior Android Engineer, with intive" },
    what: { es: "La billetera digital de una fintech argentina.", en: "The digital wallet of an Argentine fintech." },
    mine: { es: "Desarrollé el acceso con biometría, las transacciones y las notificaciones en tiempo real.", en: "I built biometric access, transactions and real-time notifications." },
    project: [
      { es: "Nubi es una billetera digital argentina: permite manejar el dinero, pagar y transferir desde el teléfono.", en: "Nubi is an Argentine digital wallet: it lets people manage their money, pay and transfer from the phone." },
      { es: "En una app así, la seguridad y la confianza son parte del producto. Cada operación tiene que ser simple y, a la vez, estar protegida.", en: "In an app like this, security and trust are part of the product. Every operation has to be simple and protected at the same time." },
    ],
    contribution: [
      { es: "Desde intive, desarrollé la autenticación biométrica con Facephi, el manejo de transacciones y las notificaciones en tiempo real.", en: "At intive, I built biometric authentication with Facephi, transaction handling and real-time notifications." },
      { es: "La app combina MVVM con una arquitectura limpia, y usa Firebase.", en: "The app combines MVVM with a clean architecture, and uses Firebase." },
    ],
    tags: ["Kotlin", "MVVM", "Clean Architecture", "Biometrics", "Facephi", "RxJava", "Firebase"],
    links: [play("com.tunubi.wallet"), { label: SITE, url: "https://www.tunubi.com" }],
  },
  {
    id: "smithsonian", name: "Smithsonian Channel", when: { es: "2018 a 2021", en: "2018 to 2021" },
    role: { es: "Desarrollador Android sénior, con Coorva", en: "Senior Android Engineer, with Coorva" },
    what: { es: "La app de streaming de este canal de CBS, en el teléfono y en el televisor.", en: "The streaming app of this CBS channel, on the phone and on the television." },
    mine: { es: "En un equipo de cuatro, trabajé para llevar el streaming a Android TV, Fire TV, teléfonos y tablets.", en: "In a team of four, I worked on bringing streaming to Android TV, Fire TV, phones and tablets." },
    project: [
      { es: "Smithsonian Channel, de CBS, ofrece sus programas en una app de streaming para Android TV, Amazon Fire TV, teléfonos y tablets.", en: "Smithsonian Channel, from CBS, offers its shows in a streaming app for Android TV, Amazon Fire TV, phones and tablets." },
      { es: "El desafío era ofrecer el mismo producto en pantallas muy distintas: una se maneja con el dedo y otra, con un control remoto desde el sofá.", en: "The challenge was to offer the same product on very different screens: one is used with a finger, the other with a remote from the couch." },
    ],
    contribution: [
      { es: "Desde Coorva, formé parte de un equipo de cuatro personas de Android y backend.", en: "At Coorva, I was part of a team of four Android and backend developers." },
      { es: "Trabajé en la reproducción de video con ExoPlayer, también en segundo plano, y en las compras integradas de Google y Amazon.", en: "I worked on video playback with ExoPlayer, including background playback, and on Google and Amazon in-app purchases." },
    ],
    tags: ["Kotlin", "ExoPlayer", "Android TV", "Fire TV", "MVVM", "Google IAP", "Amazon IAP"],
    links: [{ label: SITE, url: "https://www.smithsonianchannel.com" }],
  },
  {
    id: "mercadolibre", name: "Mercado Libre", when: { es: "2017 a 2018", en: "2017 to 2018" },
    role: { es: "Líder de proyecto móvil", en: "Mobile Project Leader" },
    what: { es: "El mayor marketplace de Latinoamérica, con millones de usuarios.", en: "Latin America's largest marketplace, with millions of users." },
    mine: { es: "Lideré el equipo a cargo de tres módulos críticos de la app: inicio, producto y carrito.", en: "I led the team in charge of three critical modules of the app: home, product page and cart." },
    project: [
      { es: "Mercado Libre es el mayor marketplace de Latinoamérica. Millones de personas usan su app para comprar y vender.", en: "Mercado Libre is Latin America's largest marketplace. Millions of people use its app to buy and sell." },
      { es: "El inicio, la página de producto y el carrito forman el recorrido central de una compra.", en: "The home, the product page and the cart form the core path of a purchase." },
    ],
    contribution: [
      { es: "Fui líder de proyecto y Scrum Master del equipo móvil que mantenía esos tres módulos.", en: "I was project leader and Scrum Master of the mobile team that maintained those three modules." },
      { es: "Fui responsable del roadmap y las estimaciones, y también de la selección y los planes de carrera de las personas del equipo.", en: "I owned the roadmap and the estimates, as well as hiring and career plans for the people on the team." },
    ],
    tags: ["Java", "Android SDK", "Node.js", "CircleCI", "Scrum", "Roadmap"],
    links: [play("com.mercadolibre"), { label: SITE, url: "https://www.mercadolibre.com" }],
  },
  {
    id: "gulfstream", name: "Gulfstream", when: { es: "2013 a 2016", en: "2013 to 2016" },
    role: { es: "Líder técnico, con GlobalLogic", en: "Technical Leader, with GlobalLogic" },
    what: { es: "El control de la cabina de un jet privado: luces, entretenimiento, agua y electricidad.", en: "Cabin control for private jets: lights, entertainment, water and power." },
    mine: { es: "Fui líder técnico durante tres años en un equipo de más de 20 personas.", en: "I was technical leader for three years on a team of over 20 people." },
    project: [
      { es: "Gulfstream fabrica jets privados. Las apps de Android permiten a los pasajeros manejar la cabina durante el vuelo: el entretenimiento, la iluminación, los depósitos de agua, la electricidad y el ambiente.", en: "Gulfstream makes private jets. The Android apps let passengers run the cabin during the flight: entertainment, lighting, water tanks, power and environment." },
      { es: "Las desarrolló GlobalLogic con un equipo multidisciplinario de más de 20 personas.", en: "GlobalLogic built them with a cross-functional team of over 20 people." },
    ],
    contribution: [
      { es: "Fui líder técnico del proyecto durante tres años y trabajé en el desarrollo de las apps.", en: "I was a technical leader on the project for three years and worked on building the apps." },
      { es: "En GlobalLogic también lideré la práctica Android de Latinoamérica: pruebas de concepto, preventa, selección y formación. Diseñé el plan de carrera y la matriz de habilidades de la región.", en: "At GlobalLogic I also led the Android practice in Latin America: proofs of concept, presales, hiring and training. I designed the career plan and the skills matrix for the region." },
    ],
    tags: ["Java", "Android SDK", "RxJava", "Dagger 2", "Retrofit", "ButterKnife"],
    links: [{ label: SITE, url: "https://www.gulfstream.com" }],
  },
  {
    id: "acronis", name: "Acronis", when: { es: "2012 a 2014", en: "2012 to 2014" },
    role: { es: "Desarrollador Android, con GlobalLogic", en: "Android Engineer, with GlobalLogic" },
    what: { es: "Los archivos de la empresa en el teléfono, con acceso seguro.", en: "Company files on the phone, with secure access." },
    mine: { es: "Conecté la app con servidores de archivos y SharePoint, con una parte en C++ nativo.", en: "I connected the app to file servers and SharePoint, with part of it in native C++." },
    project: [
      { es: "Acronis necesitaba que las personas pudieran abrir y sincronizar los archivos de su empresa desde el teléfono, sin perder el control sobre esa información.", en: "Acronis needed people to open and sync their company files from the phone, without losing control over that information." },
      { es: "La app de Android se integra con los servidores de archivos corporativos y con SharePoint.", en: "The Android app integrates with corporate file servers and SharePoint." },
    ],
    contribution: [
      { es: "Desde GlobalLogic, trabajé en la app de Android y en su integración con los servidores de archivos y SharePoint.", en: "At GlobalLogic, I worked on the Android app and its integration with file servers and SharePoint." },
      { es: "Parte de esa conexión está escrita en C++ nativo y se comunica con la app mediante JNI.", en: "Part of that connection is written in native C++ and talks to the app through JNI." },
    ],
    tags: ["Java", "Android SDK", "C++", "JNI", "SharePoint", "ORMLite", "TeamCity"],
    links: [{ label: SITE, url: "https://www.acronis.com/products/files" }],
  },
  {
    id: "swiftkey", name: "SwiftKey", when: { es: "2010", en: "2010" },
    role: { es: "Líder técnico Android, con TeraCode", en: "Android Technical Leader, with TeraCode" },
    what: { es: "El teclado predictivo para Android que Microsoft compró años después.", en: "The predictive Android keyboard that Microsoft later acquired." },
    mine: { es: "Lideré el equipo de tres personas que construyó su primera versión estable.", en: "I led the team of three that built its first stable version." },
    project: [
      { es: "SwiftKey es un teclado que predice la próxima palabra. En 2010 Android daba sus primeros pasos y el producto necesitaba su primera versión estable.", en: "SwiftKey is a keyboard that predicts the next word. In 2010 Android was just starting out and the product needed its first stable version." },
      { es: "Años después, Microsoft compró la compañía por 250 millones de dólares. El teclado sigue disponible como Microsoft SwiftKey.", en: "Years later, Microsoft acquired the company for 250 million dollars. The keyboard is still available as Microsoft SwiftKey." },
    ],
    contribution: [
      { es: "Desde TeraCode, lideré el equipo de tres personas que desarrolló las primeras versiones para Android, hasta publicar la primera estable.", en: "At TeraCode, I led the team of three that developed the first Android versions, up to the first stable release." },
      { es: "La app funciona como un servicio del sistema y se conecta con código nativo mediante JNI.", en: "The app runs as a system service and connects to native code through JNI." },
    ],
    tags: ["Java", "Android SDK", "Android Services", "JNI", "Gerrit"],
    links: [play("com.touchtype.swiftkey"), { label: SITE, url: "https://www.microsoft.com/swiftkey" }],
  },
  {
    id: "jumptap", name: "Jumptap", when: { es: "2008 a 2009", en: "2008 to 2009" },
    role: { es: "Desarrollador Java, con TeraCode", en: "Java Developer, with TeraCode" },
    what: { es: "La plataforma interna de una red de publicidad móvil.", en: "The internal platform of a mobile advertising network." },
    mine: { es: "Desarrollé la gestión de pujas, los reportes y las herramientas de operación.", en: "I built bid management, reporting and operational tools." },
    project: [
      { es: "Jumptap era una red de publicidad para teléfonos móviles, de cuando los smartphones apenas empezaban. Millennial Media la compró en 2013.", en: "Jumptap was an advertising network for mobile phones, from the time when smartphones were just starting out. Millennial Media acquired it in 2013." },
      { es: "Su equipo usaba una herramienta web para administrar las campañas, las pujas por cada espacio y los resultados.", en: "Its team used a web tool to manage campaigns, the bids for each slot and the results." },
    ],
    contribution: [
      { es: "Desde TeraCode, desarrollé en Java la gestión de pujas de las campañas, los reportes y las herramientas de operación.", en: "At TeraCode, I built campaign bid management, reporting and operational tools in Java." },
    ],
    tags: ["Java", "Spring", "Struts", "Hibernate", "iBATIS", "JSP"],
    links: [{ label: { es: "Noticia de la compra", en: "Acquisition news" }, url: "https://www.thedrum.com/news/2013/11/07/millennial-media-completes-acquisition-jumptap" }],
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
