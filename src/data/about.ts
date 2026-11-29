export type AboutStat = {
  value: string;
  label: string;
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type AboutContent = {
  eyebrow: string;
  // The middle part is set in Instrument Serif italic.
  headline: [string, string, string];
  story: string[];
  stats: AboutStat[];
  process: ProcessStep[];
};

export const about: AboutContent = {
  eyebrow: "sobre nosotros",
  headline: ["Somos un estudio pequeño con ", "obsesión", " por los detalles."],
  story: [
    "unstudio es un estudio de diseño basado en Torreón, Coahuila. Desde La Laguna diseñamos mobiliario de autor, identidades de marca, packaging y presencia digital para negocios que quieren verse como piensan.",
    "Crecer en el desierto te enseña a quedarte con lo esencial: buenos materiales, formas claras y mucho cuidado en cómo se hacen las cosas. Así trabajamos. Pocos proyectos a la vez, para estar en cada decisión, desde el grosor de una madera hasta el tono de un post.",
    "Trabajamos con marcas de Torreón y de todo México, en persona o a distancia. Si tienes una idea a medias, mejor: nos gusta empezar desde el boceto.",
  ],
  // TODO: cifras de ejemplo, reemplazar con las reales de unstudio
  stats: [
    { value: "+60", label: "proyectos entregados" },
    { value: "3", label: "disciplinas bajo un mismo criterio" },
  ],
  process: [
    {
      title: "Escuchamos",
      description: "Una primera sesión para entender tu negocio, tu espacio y lo que quieres provocar.",
    },
    {
      title: "Bocetamos",
      description: "Exploramos caminos, materiales y referencias. Te mostramos pocas opciones, bien pensadas.",
    },
    {
      title: "Construimos",
      description: "Producimos con talleres y equipos que conocemos, y revisamos cada detalle antes de entregar.",
    },
    {
      title: "Acompañamos",
      description: "Seguimos cerca después de la entrega para que todo funcione y crezca con coherencia.",
    },
  ],
};
