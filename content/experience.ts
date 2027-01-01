import type { Text } from "./types";

export type JobId =
  | "rewe" | "latch" | "thefork" | "intive" | "coorva"
  | "cardumen" | "mercadolibre" | "globallogic" | "teracode" | "gcba";

/** One job. Dates are MM/YYYY, the format hiring systems read best; no `to` means it is the current one. */
export type Job = {
  id: JobId;
  company: string;
  role: Text;
  from: string;
  to?: string;
  location: Text;
  /** On the site, instead of `role`, when the role changed over time. */
  path?: Text;
  /** On the site: where and how the work was done. */
  place: Text;
  /** On the site: what the experience was like. The case studies cover the products. */
  story: Text;
  /** On the CVs: what was done. A job without bullets stays out of them. */
  bullets: Text[];
  /** On the CVs. */
  tags: string[];
};

const BUENOS_AIRES = { es: "Buenos Aires, Argentina", en: "Buenos Aires, Argentina" };
const REMOTE = { es: "Remoto", en: "Remote" };

/** Newest first: the CVs depend on this order. */
export const EXPERIENCE: Job[] = [
  {
    id: "rewe",
    company: "REWE digital",
    role: { es: "Ingeniero de software senior", en: "Senior software engineer" },
    from: "04/2025",
    location: { es: "Híbrido", en: "Hybrid" },
    place: { es: "Híbrido, en Málaga, España", en: "Hybrid, in Málaga, Spain" },
    story: { es: "Desarrollo soluciones para los equipos de ingeniería de una de las mayores compañías de retail de Europa. Mi especialidad es Android, pero el rol me lleva también al backend y al frontend, y a trabajar con UX, producto y management para decidir qué vale la pena construir.", en: "I build solutions for the engineering teams of one of Europe's largest retail companies. My specialty is Android, but the role also takes me to backend and frontend, and to work with UX, product and management to decide what is worth building." },
    bullets: [
      { es: "Equipo de plataforma de un gigante alemán del retail: catálogo de herramientas de IA para el desarrollo móvil, con servidores MCP, skills y blueprints.", en: "Platform team at a German retail giant: a catalog of AI tools for mobile development, with MCP servers, skills and blueprints." },
      { es: "Bibliotecas compartidas por los equipos móviles: sistema de diseño, autenticación, redes, imágenes, Chromium y escaneo, además de otras a medida para los almacenes.", en: "Libraries shared by the mobile teams: design system, authentication, networking, images, Chromium and scanning, plus others custom-made for the warehouses." },
      { es: "Proyectos fullstack que miden métricas internas, como la deuda técnica y la calidad del código en los repositorios móviles.", en: "Fullstack projects that measure internal metrics, such as technical debt and code quality across the mobile repositories." },
      { es: "Participo en el grupo de arquitectura móvil: evaluación de herramientas de IA, estándares y trabajo con agentes.", en: "Part of the mobile architecture group: evaluation of AI tools, standards and agentic workflows." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "KMP", "Compose Multiplatform", "MVI", "TypeScript", "GitLab", "MCP", "AI agents"],
  },
  {
    id: "latch",
    company: "DOOR (Latch)",
    role: { es: "Ingeniero mobile senior (contrato)", en: "Senior mobile engineer (contract)" },
    from: "11/2023", to: "04/2025",
    location: REMOTE,
    place: { es: "Remoto, con encuentros en Barcelona y Argentina", en: "Remote, with gatherings in Barcelona and Argentina" },
    story: { es: "Trabajé directamente con una compañía estadounidense de edificios inteligentes mientras renovaba por completo su producto. Me concentré en Android, con aportes en iOS y web, colaboré con UX, producto y management, y entrevisté a quienes se sumaban al equipo.", en: "I worked directly with an American smart building company while it completely renewed its product. I focused on Android, with contributions to iOS and web, collaborated with UX, product and management, and interviewed the people joining the team." },
    bullets: [
      { es: "Desarrollé con el equipo el nuevo producto de DOOR desde cero, hasta su primera versión en producción con edificios que ya la usaban, mientras manteníamos el de Latch.", en: "Built the new DOOR product from scratch with the team, up to its first production release with buildings already using it, while maintaining the Latch one." },
      { es: "Construimos sus bibliotecas de base: redes, persistencia, autenticación y webviews, entre otras.", en: "Built its foundation libraries: networking, persistence, authentication and webviews, among others." },
      { es: "Pipeline de publicación completo y su monitoreo, con GitHub Actions, CircleCI, Bitrise, Bugsnag y Datadog.", en: "Complete release pipeline and its monitoring, with GitHub Actions, CircleCI, Bitrise, Bugsnag and Datadog." },
      { es: "Producto de IoT para edificios: accesos, intercomunicadores y gestión.", en: "IoT product for buildings: access control, intercoms and management." },
    ],
    tags: ["Kotlin", "Jetpack Compose", "MVI", "Coroutines", "Flow", "Ktor", "IoT", "Datadog"],
  },
  {
    id: "thefork",
    company: "TheFork (TripAdvisor)",
    role: { es: "Ingeniero mobile senior (contrato)", en: "Senior mobile engineer (contract)" },
    from: "09/2021", to: "02/2024",
    location: REMOTE,
    place: { es: "Remoto, con encuentros en Italia, Francia y España", en: "Remote, with gatherings in Italy, France and Spain" },
    story: { es: "Llegar a TheFork fue también llegar a Europa: cambié de país y me sumé a uno de los productos de reservas más usados del continente. Fui especialista en Android en un equipo internacional, cerca de las decisiones de diseño y de producto, y participé en la selección de ingenieros.", en: "Joining TheFork also meant arriving in Europe: I moved to another country and joined one of the most used booking products on the continent. I was an Android specialist in an international team, close to design and product decisions, and took part in hiring engineers." },
    bullets: [
      { es: "Equipo de growth de una de las mayores plataformas de reservas de restaurantes de Europa: reseñas, puntos, autenticación y bienvenida a usuarios nuevos.", en: "Growth team at one of Europe's largest restaurant booking platforms: reviews, loyalty points, authentication and onboarding." },
      { es: "Revamp completo de la pantalla de inicio, con refactors importantes y adopción de Jetpack Compose desde su versión beta.", en: "Complete revamp of the home screen, with major refactors and adoption of Jetpack Compose since its beta." },
      { es: "Pruebas A/B con Firebase, GraphQL, testing y automatizaciones con GitHub Actions y Jenkins.", en: "A/B testing with Firebase, GraphQL, automated tests and automation with GitHub Actions and Jenkins." },
    ],
    tags: ["Android", "Kotlin", "Jetpack Compose", "GraphQL", "RxJava", "Firebase"],
  },
  {
    id: "intive",
    company: "intive",
    role: { es: "Ingeniero mobile senior (contrato)", en: "Senior mobile engineer (contract)" },
    from: "11/2019", to: "09/2021",
    location: { es: "Argentina (híbrido)", en: "Argentina (hybrid)" },
    place: { es: "Híbrido, en Buenos Aires, Argentina", en: "Hybrid, in Buenos Aires, Argentina" },
    story: { es: "Me incorporé poco antes de la pandemia para trabajar en un producto financiero, y gran parte del proyecto se hizo a distancia. Desarrollé para Android, colaboré con UX, producto y management, y participé en la selección de ingenieros.", en: "I joined shortly before the pandemic to work on a financial product, and much of the project was done remotely. I developed for Android, collaborated with UX, product and management, and took part in hiring engineers." },
    bullets: [
      { es: "Nubi, la billetera digital del Grupo Comafi en Argentina, desde antes de su primera versión hasta la salida a producción.", en: "Nubi, the digital wallet of Grupo Comafi in Argentina, from before its first release until it went live." },
      { es: "Registro y autenticación con biometría, transferencias, pago de servicios, tarjetas y pagos con NFC.", en: "Registration and biometric authentication, transfers, bill payments, card management and NFC payments." },
      { es: "Pipelines de publicación e integración de Firebase.", en: "Release pipelines and Firebase integration." },
    ],
    tags: ["Android", "Kotlin", "MVVM", "Dagger", "Biometrics", "NFC", "RxJava", "Firebase"],
  },
  {
    id: "coorva",
    company: "Coorva",
    role: { es: "Ingeniero mobile senior (contrato)", en: "Senior mobile engineer (contract)" },
    from: "09/2018", to: "09/2021",
    location: { es: "Remoto (Europa y América)", en: "Remote (Europe and the Americas)" },
    place: { es: "Remoto, con encuentros en Estados Unidos y Argentina", en: "Remote, with gatherings in the United States and Argentina" },
    story: { es: "Después de años liderando equipos, quise volver a programar todos los días. Lo hice como profesional independiente, con clientes de Estados Unidos, mientras recorría Europa, Medio Oriente y África como nómada digital. Aprendí a trabajar con autonomía y a cumplir desde cualquier lugar.", en: "After years leading teams, I wanted to code every day again. I did it as an independent professional, with clients in the United States, while travelling through Europe, the Middle East and Africa as a digital nomad. I learned to work with autonomy and to deliver from anywhere." },
    bullets: [
      { es: "Smithsonian Channel (CBS): streaming en Android TV, Fire TV, teléfonos y tablets, con un reproductor en ExoPlayer que luego usaron los demás productos de CBS.", en: "Smithsonian Channel (CBS): streaming on Android TV, Fire TV, phones and tablets, with an ExoPlayer player later used by the other CBS products." },
      { es: "Cleveland Museum of Art: explorador de la colección con realidad aumentada y reconocimiento visual.", en: "Cleveland Museum of Art: collection explorer with augmented reality and visual recognition." },
      { es: "Inicio, búsqueda, detalle, registro, acceso y suscripciones con compras integradas de Google y Amazon.", en: "Home, search, detail, registration, sign-in and subscriptions with Google and Amazon purchases." },
    ],
    tags: ["Kotlin", "ExoPlayer", "Android TV", "Fire TV", "Vuforia", "MVVM"],
  },
  {
    id: "cardumen",
    company: "Cardumen",
    role: { es: "Cofundador y líder técnico", en: "Co-founder and technical lead" },
    from: "04/2016", to: "04/2019",
    location: BUENOS_AIRES,
    path: { es: "Cofundador", en: "Co-founder" },
    place: { es: "En paralelo a otros trabajos", en: "Alongside other jobs" },
    story: { es: "Con otros colegas de la industria, reunimos a nuestros clientes independientes en una empresa propia. Además de desarrollar, vendía, trataba con los clientes y seguía las finanzas. Llevar adelante un negocio me enseñó a pensar en costos, plazos y valor, no solo en código.", en: "With other colleagues from the industry, we brought our independent clients together in a company of our own. Besides developing, I sold, dealt with clients and kept track of the finances. Running a business taught me to think about costs, deadlines and value, not only code." },
    bullets: [
      { es: "Cofundé una consultora de software con productos web y móviles para varios clientes.", en: "Co-founded a software consultancy delivering web and mobile products for several clients." },
      { es: "Me ocupé de la dirección técnica, la relación con clientes, la preventa, las contrataciones y el presupuesto.", en: "Handled technical direction, client relationships, presales, hiring and budgeting." },
    ],
    tags: ["Java", "PHP", "Android SDK", "Laravel", "Symfony"],
  },
  {
    id: "mercadolibre",
    company: "Mercado Libre",
    role: { es: "Líder de proyecto mobile", en: "Mobile project leader" },
    from: "10/2017", to: "09/2018",
    location: BUENOS_AIRES,
    place: { es: "Presencial, en Buenos Aires, Argentina", en: "On site, in Buenos Aires, Argentina" },
    story: { es: "Fue mi entrada a los productos de escala masiva, con muchos equipos trabajando a la vez sobre la misma plataforma. Como líder de proyecto guiaba al equipo y sus iniciativas, y también me ocupaba de los lanzamientos de Android y de sus servicios.", en: "It was my way into products at massive scale, with many teams working on the same platform at once. As a project leader I guided the team and its initiatives, and also handled the releases of the Android product and its services." },
    bullets: [
      { es: "Lideré el equipo a cargo del inicio, la página de producto y el carrito, tres módulos críticos del mayor marketplace de Latinoamérica.", en: "Led the team in charge of the home, product page and cart, three critical modules of Latin America's largest marketplace." },
      { es: "Suscripciones a productos, recomendaciones, carrito y revamp del inicio, en coordinación con otros equipos.", en: "Product subscriptions, recommendations, cart improvements and the home revamp, in coordination with other teams." },
      { es: "Publicaciones graduales con release trains y guardias; roadmap, estimaciones y planes de carrera del equipo.", en: "Gradual rollouts with release trains and on-call shifts; roadmap, estimates and career plans for the team." },
    ],
    tags: ["Java", "Android SDK", "Node.js", "CircleCI", "Scrum"],
  },
  {
    id: "globallogic",
    company: "GlobalLogic",
    role: { es: "Líder técnico, líder de práctica y gerente técnico", en: "Technical leader, practice leader and technical manager" },
    from: "04/2012", to: "10/2017",
    location: BUENOS_AIRES,
    path: { es: "De ingeniero mobile senior a engineering manager", en: "From senior mobile engineer to engineering manager" },
    place: { es: "Presencial, en Buenos Aires, Argentina", en: "On site, in Buenos Aires, Argentina" },
    story: { es: "Entré como ingeniero y terminé a cargo de toda el área mobile. En el camino lideré equipos cada vez más grandes, primero en Android y luego en todas las plataformas móviles. También colaboré con selección, preventa y formación, y di clases y charlas sobre desarrollo mobile.", en: "I joined as an engineer and ended up in charge of the whole mobile area. Along the way I led larger and larger teams, first on Android and then on every mobile platform. I also worked with recruiting, presales and training, and gave classes and talks on mobile development." },
    bullets: [
      { es: "Gulfstream: lideré un equipo de más de 20 personas que rehizo desde cero el sistema de cabina de sus jets privados, desde la asesoría en su fábrica hasta el producto completo.", en: "Gulfstream: led a team of 20+ people that rebuilt the cabin system of its private jets from scratch, from the advisory visit to their factory to the complete product." },
      { es: "Líder de la práctica Android en Latinoamérica: pruebas de concepto, preventa, selección, formación y plan de carrera para toda la región.", en: "Led the Android practice in Latin America: proofs of concept, presales, hiring, training and a career plan for the whole region." },
      { es: "Acronis: acceso seguro a archivos de empresa, con un núcleo en C++ común para Android y iOS.", en: "Acronis: secure access to company files, with a C++ core shared between Android and iOS, connected through JNI on Android." },
    ],
    tags: ["Java", "Android SDK", "C++", "RxJava", "Dagger 2", "Clean Architecture"],
  },
  {
    id: "teracode",
    company: "TeraCode",
    role: { es: "Ingeniero PHP y luego líder técnico mobile", en: "PHP engineer, then mobile technical leader" },
    from: "04/2007", to: "04/2012",
    location: BUENOS_AIRES,
    path: { es: "De ingeniero junior a líder técnico", en: "From junior engineer to technical leader" },
    place: { es: "Presencial, en Buenos Aires, Argentina", en: "On site, in Buenos Aires, Argentina" },
    story: { es: "Aquí me formé como ingeniero. En cinco años pasé de junior a líder técnico, con proyectos muy distintos y grandes referentes de quienes aprender. Empecé en la web y llegué al desarrollo mobile cuando Android todavía era beta. Desde entonces es mi especialidad.", en: "This is where I became an engineer. In five years I went from junior to technical leader, with very different projects and great mentors to learn from. I started on the web and came to mobile development when Android was still in beta. It has been my specialty ever since." },
    bullets: [
      { es: "Lideré el equipo de tres que desarrolló la primera versión de SwiftKey para Android: 100.000 descargas en la primera semana de su beta. Microsoft compró la compañía en 2016.", en: "Led the team of three that built the first Android version of SwiftKey: 100,000 downloads in the first week of its beta. Microsoft acquired the company in 2016." },
      { es: "Desarrollé el portal social de Def Jam Rapstar durante tres meses en Nueva York.", en: "Built the Def Jam Rapstar social portal during three months on site in New York." },
      { es: "Nueve proyectos en PHP, Java y Android, entre ellos uno de los primeros cien productos para Android.", en: "Nine projects in PHP, Java and Android, including one of the first hundred Android products ever published." },
    ],
    tags: ["PHP", "Java", "Android SDK", "Symfony", "JNI"],
  },
  {
    id: "gcba",
    company: "GCBA",
    role: { es: "Programador junior", en: "Junior programmer" },
    from: "10/2005", to: "12/2006",
    location: BUENOS_AIRES,
    place: { es: "Presencial, en Buenos Aires, Argentina", en: "On site, in Buenos Aires, Argentina" },
    story: { es: "Mi primer trabajo como programador. Aprendí el oficio desde abajo, en el desarrollo de un producto para el área contable del Gobierno de la Ciudad de Buenos Aires.", en: "My first job as a programmer. I learned the trade from the ground up, building a product for the accounting office of the Buenos Aires City Government." },
    bullets: [],
    tags: [],
  },
];
