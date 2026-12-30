import type { Text } from "./types";

export type ScreenId = "rewe" | "door" | "thefork" | "comafi" | "cbs" | "mercadolibre" | "gulfstream" | "acronis" | "swiftkey" | "jumptap";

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
  /** Files in public/logos: <id>.svg in color and <id>-ink.svg. `word` means that the logo already spells the name, and is its height relative to the title. */
  logo?: { size: [number, number]; word?: number; png?: boolean };
  /** The brand's color for its case page, and the color that reads on top of it. */
  brand?: { color: string; on: string };
  links: { label: Text; url: string }[];
};

const PLAY = { es: "Ver en Google Play", en: "View on Google Play" };
const SITE = { es: "Sitio web", en: "Website" };
const play = (id: string) => ({ label: PLAY, url: `https://play.google.com/store/apps/details?id=${id}` });

/** Case studies. Every claim comes from experience.ts, products.ts or his LinkedIn profile. */
export const WORK: Work[] = [
  {
    id: "rewe", name: "REWE digital", logo: { size: [210, 37.62], word: .93 }, brand: { color: "#cc071e", on: "#fff" }, when: { es: "Desde 2025", en: "Since 2025" },
    role: { es: "Ingeniero de software sénior", en: "Senior Software Engineer" },
    what: { es: "Software para una de las mayores cadenas de supermercados de Alemania.", en: "Software for one of Germany's largest grocery retailers." },
    mine: { es: "Trabajo en el equipo de plataforma: el sistema de diseño, herramientas internas y un servidor MCP para desarrollar con IA.", en: "I work on the platform team: the design system, internal tools and an MCP server for developing with AI." },
    project: [
      { es: "REWE digital desarrolla la tecnología de una de las mayores cadenas de supermercados de Alemania. Sus herramientas internas de logística, preparación de pedidos y operación de tiendas se usan todos los días en todo el país.", en: "REWE digital builds the technology of one of Germany's largest grocery retailers. Its internal tools for logistics, fulfillment and store operations are used every day across the country." },
      { es: "Formo parte de un equipo de plataforma que crea la infraestructura, las bibliotecas y las herramientas que comparten todos los equipos de Android.", en: "I am part of a platform team that builds the infrastructure, libraries and tools shared by all the Android teams." },
    ],
    contribution: [
      { es: "Desarrollo y hago evolucionar el sistema de diseño de REWE con Jetpack Compose y Compose Multiplatform: los temas basados en tokens y el catálogo de componentes.", en: "I build and evolve the REWE design system with Jetpack Compose and Compose Multiplatform: token-based theming and the component catalog." },
      { es: "En el grupo de arquitectura móvil evalúo herramientas de IA, defino estándares y desarrollé un servidor MCP propio, que da a los asistentes el contexto específico de la compañía.", en: "In the mobile architecture group I evaluate AI tools, set standards and developed a custom MCP server that gives assistants the company's specific context." },
      { es: "También creé herramientas que monitorean todos los repositorios móviles, para hacer visibles la deuda técnica y la calidad del código.", en: "I also built tools that monitor every mobile repository, to make technical debt and code quality visible." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Compose Multiplatform", "Kotlin Multiplatform", "MVI", "Coroutines", "Flow", "Hilt", "MCP", "AI agents", "TypeScript", "Angular", "Cypress", "GitLab CI/CD", "Helm", "Kubernetes", "Figma"],
    links: [{ label: SITE, url: "https://www.rewe-digital.com" }],
  },
  {
    id: "door", name: "DOOR (ex Latch)", logo: { size: [240, 240] }, brand: { color: "#1a1a1a", on: "#fff" }, when: { es: "2023 a 2025", en: "2023 to 2025" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    what: { es: "Accesos, intercomunicadores y gestión de edificios inteligentes.", en: "Access control, intercoms and management for smart buildings." },
    mine: { es: "Desarrollé funciones de Android conectadas con intercomunicadores y sistemas de acceso, para edificios residenciales y comerciales.", en: "I built Android features connected to intercoms and access systems, for residential and commercial buildings." },
    project: [
      { es: "DOOR, antes Latch, es una plataforma para edificios residenciales y comerciales. Reúne cerraduras, intercomunicadores y gestión del edificio, y permite abrir la puerta desde el teléfono.", en: "DOOR, formerly Latch, is a platform for residential and commercial buildings. It brings together locks, intercoms and building management, and opens the door from the phone." },
      { es: "Es software que depende de dispositivos físicos: si algo falla, alguien se queda fuera de su casa.", en: "The software depends on physical devices: if something fails, somebody is locked out of their home." },
    ],
    contribution: [
      { es: "Trabajé en remoto en varias iniciativas de Android para edificios inteligentes e IoT, junto a producto, diseño y DevOps. Las funciones siguen una arquitectura limpia con VIPER y MVI.", en: "I worked remotely on several Android initiatives for smart buildings and IoT, together with product, design and DevOps. The features follow a clean architecture with VIPER and MVI." },
      { es: "Cuidé la estabilidad del producto con pruebas automatizadas y con el seguimiento de errores en Bugsnag y Datadog.", en: "I looked after the stability of the product with automated tests and by tracking errors in Bugsnag and Datadog." },
      { es: "También mejoré la integración y la entrega continuas con GitHub Actions, CircleCI y Bitrise.", en: "I also improved continuous integration and delivery with GitHub Actions, CircleCI and Bitrise." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "Coroutines", "Flow", "Ktor", "OkHttp", "VIPER", "MVI", "Clean Architecture", "IoT", "OpenAPI", "JUnit", "MockK", "Turbine", "Bugsnag", "Datadog", "GitHub Actions", "CircleCI", "Bitrise"],
    links: [play("com.latch.android.latchapp"), { label: SITE, url: "https://door.com" }],
  },
  {
    id: "thefork", name: "TheFork", logo: { size: [390, 362], png: true }, brand: { color: "#82ff6e", on: "#00645a" }, when: { es: "2021 a 2024", en: "2021 to 2024" },
    role: { es: "Desarrollador Android sénior", en: "Senior Android Engineer" },
    what: { es: "Una de las mayores plataformas de reservas de restaurantes de Europa, parte de TripAdvisor.", en: "One of Europe's largest restaurant booking platforms, part of TripAdvisor." },
    mine: { es: "Desarrollé funciones de la app, migré pantallas a Jetpack Compose y trabajé con pruebas A/B para decidir con datos.", en: "I built features for the app, migrated screens to Jetpack Compose and worked with A/B tests to decide with data." },
    project: [
      { es: "TheFork conecta a millones de personas con restaurantes: permite encontrar uno y reservar una mesa desde el teléfono. Forma parte de TripAdvisor.", en: "TheFork connects millions of people with restaurants: it lets them find one and book a table from their phone. It is part of TripAdvisor." },
      { es: "Con un producto de ese tamaño, los cambios se prueban con usuarios reales antes de llegar a todos.", en: "In a product of that size, changes are tested with real users before they reach everyone." },
    ],
    contribution: [
      { es: "Durante dos años y medio trabajé en remoto en varias iniciativas de la app de Android, junto a producto y diseño, con MVP y una arquitectura limpia.", en: "For two and a half years I worked remotely on several initiatives of the Android app, together with product and design, with MVP and a clean architecture." },
      { es: "Participé en la migración de la interfaz a Jetpack Compose y en la conexión con los servicios mediante Apollo GraphQL.", en: "I took part in migrating the interface to Jetpack Compose and in connecting the app to its services with Apollo GraphQL." },
      { es: "Usé Firebase para las pruebas A/B, la configuración remota y el seguimiento de errores, y pruebas automatizadas con JUnit, Mockito y Spek.", en: "I used Firebase for A/B testing, remote configuration and crash tracking, and automated tests with JUnit, Mockito and Spek." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "RxJava", "Apollo GraphQL", "Retrofit", "OkHttp", "MVP", "Clean Architecture", "Firebase", "A/B testing", "Remote Config", "JUnit", "Mockito", "Spek", "GitHub Actions", "Jenkins", "Figma"],
    links: [play("com.lafourchette.lafourchette"), { label: SITE, url: "https://www.thefork.com" }],
  },
  {
    id: "comafi", name: "Comafi", logo: { size: [30, 33] }, brand: { color: "#01866c", on: "#fff" }, when: { es: "2019 a 2021", en: "2019 to 2021" },
    role: { es: "Desarrollador Android sénior, con intive", en: "Senior Android Engineer, with intive" },
    what: { es: "Nubi, la billetera digital del Grupo Comafi, en Argentina.", en: "Nubi, the digital wallet of Grupo Comafi, in Argentina." },
    mine: { es: "Lideré decisiones técnicas y desarrollé el acceso con biometría, las transacciones y las notificaciones en tiempo real.", en: "I led technical decisions and built biometric access, transactions and real-time notifications." },
    project: [
      { es: "Nubi es la fintech del Grupo Comafi, uno de los grupos financieros de Argentina. Su billetera digital permite manejar el dinero desde el teléfono.", en: "Nubi is the fintech of Grupo Comafi, a financial group in Argentina. Its digital wallet lets people manage their money from the phone." },
      { es: "En una app así, la seguridad es parte del producto. Cada operación tiene que ser simple y, a la vez, estar protegida.", en: "In an app like this, security is part of the product. Every operation has to be simple and protected at the same time." },
    ],
    contribution: [
      { es: "Desde intive, combiné el liderazgo técnico con el desarrollo. Tomé decisiones de arquitectura, con MVVM y una arquitectura limpia, y trabajé con producto y diseño desde la etapa de descubrimiento.", en: "At intive, I combined technical leadership with development. I made architecture decisions, with MVVM and a clean architecture, and worked with product and design from the discovery stage." },
      { es: "Desarrollé la autenticación de usuarios con biometría y Facephi, el manejo de transacciones y las notificaciones en tiempo real.", en: "I built user authentication with biometrics and Facephi, transaction handling and real-time notifications." },
      { es: "También coordiné procesos ágiles y trabajé con DevOps para que las publicaciones fueran estables.", en: "I also coordinated agile processes and worked with DevOps to keep releases stable." },
    ],
    tags: ["Kotlin", "MVVM", "Clean Architecture", "Biometrics", "Facephi", "RxJava", "Retrofit", "OkHttp", "React Native", "Firebase", "A/B testing", "JUnit", "Mockito", "CleverTap", "Zendesk"],
    links: [play("com.tunubi.wallet"), { label: SITE, url: "https://www.tunubi.com" }],
  },
  {
    id: "cbs", name: "CBS", logo: { size: [24, 24] }, brand: { color: "#0281fe", on: "#17171a" }, when: { es: "2018 a 2021", en: "2018 to 2021" },
    role: { es: "Desarrollador Android sénior, con Coorva", en: "Senior Android Engineer, with Coorva" },
    what: { es: "La app de streaming de Smithsonian Channel, en el teléfono y en el televisor.", en: "The Smithsonian Channel streaming app, on the phone and on the television." },
    mine: { es: "Desarrollé la app para Android TV, Amazon Fire TV, teléfonos y tablets, con reproducción de video y compras integradas.", en: "I developed the app for Android TV, Amazon Fire TV, phones and tablets, with video playback and in-app purchases." },
    project: [
      { es: "Smithsonian Channel, de CBS, ofrece sus programas en una app de streaming para Android TV, Amazon Fire TV, teléfonos y tablets.", en: "Smithsonian Channel, from CBS, offers its shows in a streaming app for Android TV, Amazon Fire TV, phones and tablets." },
      { es: "El desafío era ofrecer el mismo producto en pantallas muy distintas: una se maneja con el dedo y otra, con un control remoto desde el sofá.", en: "The challenge was to offer the same product on very different screens: one is used with a finger, the other with a remote from the couch." },
    ],
    contribution: [
      { es: "Desde Coorva, trabajé en un equipo de cuatro personas de Android y backend, con liderazgo técnico y desarrollo a la vez.", en: "At Coorva, I worked in a team of four Android and backend developers, combining technical leadership with development." },
      { es: "Desarrollé la reproducción de video con ExoPlayer, también en segundo plano, y las compras integradas de Google y Amazon.", en: "I built video playback with ExoPlayer, including background playback, and Google and Amazon in-app purchases." },
      { es: "Usé Crashlytics, Braze, Kochava y Adobe Analytics para seguir el rendimiento y entender cómo se usaba la app.", en: "I used Crashlytics, Braze, Kochava and Adobe Analytics to track performance and understand how the app was used." },
    ],
    tags: ["Kotlin", "ExoPlayer", "Android TV", "Fire TV", "MVVM", "Architecture Components", "RxJava", "Coroutines", "GraphQL", "Retrofit", "Google IAP", "Amazon IAP", "Crashlytics", "Braze", "Kochava", "Adobe Analytics"],
    links: [{ label: SITE, url: "https://www.smithsonianchannel.com" }],
  },
  {
    id: "mercadolibre", name: "Mercado Libre", logo: { size: [885, 613] }, brand: { color: "#ffe600", on: "#17171a" }, when: { es: "2017 a 2018", en: "2017 to 2018" },
    role: { es: "Líder de proyecto móvil", en: "Mobile Project Leader" },
    what: { es: "El mayor marketplace de Latinoamérica, con millones de usuarios.", en: "Latin America's largest marketplace, with millions of users." },
    mine: { es: "Lideré el equipo a cargo de tres módulos críticos de la app: inicio, producto y carrito.", en: "I led the team in charge of three critical modules of the app: home, product page and cart." },
    project: [
      { es: "Mercado Libre es el mayor marketplace de Latinoamérica. Millones de personas usan su app todos los días para comprar y vender.", en: "Mercado Libre is Latin America's largest marketplace. Millions of people use its app every day to buy and sell." },
      { es: "El inicio, la página de producto y el carrito forman el recorrido central de una compra.", en: "The home, the product page and the cart form the core path of a purchase." },
    ],
    contribution: [
      { es: "Lideré la evolución de esos tres módulos, con foco en la facilidad de uso y el rendimiento. Mi rol combinaba la gestión técnica y la ágil.", en: "I led the evolution of those three modules, with a focus on usability and performance. My role combined technical and agile management." },
      { es: "Fui responsable del roadmap y las estimaciones, y coordiné el trabajo con otras áreas de la compañía.", en: "I owned the roadmap and the estimates, and coordinated the work with other areas of the company." },
      { es: "También acompañé el crecimiento del equipo, con mentoría y planes de carrera, y participé en la selección.", en: "I also supported the growth of the team, with mentoring and career plans, and took part in hiring." },
    ],
    tags: ["Java", "Android SDK", "Node.js", "JUnit", "Gradle", "CircleCI", "Codecov", "Bugsnag", "Google Analytics", "Scrum", "Mentoring"],
    links: [play("com.mercadolibre"), { label: SITE, url: "https://www.mercadolibre.com" }],
  },
  {
    id: "gulfstream", name: "Gulfstream", logo: { size: [7132, 1051], word: .92 }, brand: { color: "#003767", on: "#fff" }, when: { es: "2013 a 2016", en: "2013 to 2016" },
    role: { es: "Líder técnico, con GlobalLogic", en: "Technical Leader, with GlobalLogic" },
    what: { es: "El control de la cabina de un jet privado: luces, entretenimiento, temperatura y persianas.", en: "Cabin control for private jets: lights, entertainment, temperature and window shades." },
    mine: { es: "Fui líder técnico durante más de tres años en un equipo de más de 20 personas, en contacto directo con el cliente.", en: "I was technical leader for over three years on a team of more than 20 people, in direct contact with the client." },
    project: [
      { es: "Gulfstream fabrica jets privados. Sus apps se conectan con el sistema de la cabina y permiten a cada pasajero manejar, desde su asiento, las luces, la música, el video, la temperatura y las persianas.", en: "Gulfstream makes private jets. Its apps connect to the cabin system and let each passenger control, from their seat, the lights, music, video, temperature and window shades." },
      { es: "GlobalLogic desarrolló varias de esas apps de Android con un equipo multidisciplinario de más de 20 personas.", en: "GlobalLogic developed several of those Android apps with a cross-functional team of more than 20 people." },
    ],
    contribution: [
      { es: "Tomé las decisiones técnicas y desarrollé las apps, con MVP y una arquitectura limpia.", en: "I made the technical decisions and developed the apps, with MVP and a clean architecture." },
      { es: "Viajé a trabajar con el cliente y participé en la definición del producto, para alinear lo que necesitaban con lo que construíamos.", en: "I travelled to work with the client and took part in defining the product, to align what they needed with what we built." },
      { es: "En GlobalLogic también lideré la práctica Android de Latinoamérica: pruebas de concepto, preventa, selección y formación.", en: "At GlobalLogic I also led the Android practice in Latin America: proofs of concept, presales, hiring and training." },
    ],
    tags: ["Java", "Android SDK", "MVP", "Clean Architecture", "RxJava", "Dagger 2", "Retrofit", "OkHttp", "Swagger", "Apiary", "Gradle", "Jenkins", "GitLab"],
    links: [{ label: { es: "Gulfstream My Cabin", en: "Gulfstream My Cabin" }, url: "https://play.google.com/store/apps/details?id=com.gulfstream.gcms.client.cabincomfort" }, { label: { es: "Gulfstream Cabin Control", en: "Gulfstream Cabin Control" }, url: "https://play.google.com/store/apps/details?id=com.gulfstream.gcms.client.atouch" }, { label: SITE, url: "https://www.gulfstream.com" }],
  },
  {
    id: "acronis", name: "Acronis", logo: { size: [158, 32], word: .74 }, brand: { color: "#00204d", on: "#fff" }, when: { es: "2012 a 2013", en: "2012 to 2013" },
    role: { es: "Desarrollador Android sénior, con GlobalLogic", en: "Senior Android Engineer, with GlobalLogic" },
    what: { es: "Los archivos de la empresa en el teléfono, con acceso seguro.", en: "Company files on the phone, with secure access." },
    mine: { es: "Conecté la app con servidores de archivos y SharePoint, con una parte en C++ nativo.", en: "I connected the app to file servers and SharePoint, with part of it in native C++." },
    project: [
      { es: "Acronis necesitaba que las personas pudieran abrir y sincronizar los archivos de su empresa desde el teléfono, sin perder el control sobre esa información.", en: "Acronis needed people to open and sync their company files from the phone, without losing control over that information." },
      { es: "La app de Android se integra con los servidores de archivos corporativos y con SharePoint.", en: "The Android app integrates with corporate file servers and SharePoint." },
    ],
    contribution: [
      { es: "Desde GlobalLogic, desarrollé funciones de autenticación, sincronización de archivos y acceso seguro.", en: "At GlobalLogic, I built features for authentication, file synchronization and secure access." },
      { es: "Integré código nativo en C++ con Android mediante JNI y JavaCPP, para comunicar la app con los sistemas de la empresa.", en: "I integrated native C++ code with Android through JNI and JavaCPP, to connect the app with company systems." },
      { es: "Probé la app con JUnit, Mockito y Robolectric para asegurar su fiabilidad.", en: "I tested the app with JUnit, Mockito and Robolectric to make sure it was reliable." },
    ],
    tags: ["Java", "Android SDK", "C++", "JNI", "JavaCPP", "MVC", "SharePoint", "ORMLite", "JUnit", "Mockito", "Robolectric", "Maven", "TeamCity"],
    links: [{ label: SITE, url: "https://www.acronis.com/products/files" }],
  },
  {
    id: "swiftkey", name: "SwiftKey", logo: { size: [108, 108] }, brand: { color: "#385bd6", on: "#fff" }, when: { es: "2010", en: "2010" },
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
    tags: ["Java", "Android SDK", "Android Services", "JNI", "Maven", "Git", "Gerrit", "TeamCity"],
    links: [play("com.touchtype.swiftkey"), { label: SITE, url: "https://www.microsoft.com/swiftkey" }],
  },
  {
    id: "jumptap", name: "Jumptap", when: { es: "2008 a 2009", en: "2008 to 2009" },
    role: { es: "Desarrollador PHP y Java, con TeraCode", en: "PHP and Java Developer, with TeraCode" },
    what: { es: "La plataforma interna de una red de publicidad móvil.", en: "The internal platform of a mobile advertising network." },
    mine: { es: "Desarrollé la gestión de pujas, los reportes y las herramientas de operación.", en: "I built bid management, reporting and operational tools." },
    project: [
      { es: "Jumptap era una red de publicidad para teléfonos móviles, de cuando los smartphones apenas empezaban. Millennial Media la compró en 2013.", en: "Jumptap was an advertising network for mobile phones, from the time when smartphones were just starting out. Millennial Media acquired it in 2013." },
      { es: "Su equipo usaba una herramienta web para administrar las campañas, las pujas por cada espacio y los resultados.", en: "Its team used a web tool to manage campaigns, the bids for each slot and the results." },
    ],
    contribution: [
      { es: "Desde TeraCode, trabajé en la evolución de esa herramienta en Java: la gestión de pujas de las campañas, los reportes y las tareas de operación.", en: "At TeraCode, I worked on the evolution of that tool in Java: campaign bid management, reporting and operational tasks." },
    ],
    tags: ["Java", "Spring", "Struts", "Hibernate", "iBATIS", "JSP", "Tomcat", "MySQL", "JUnit"],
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
