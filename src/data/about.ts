export type ProcessStep = {
  title: string;
  description: string;
};

export type AboutContent = {
  eyebrow: string;
  // The middle part is set in Instrument Serif italic.
  headline: [string, string, string];
  // One paragraph; like the headline, the middle part is set in serif italic.
  story: [string, string, string];
  process: ProcessStep[];
};

export const about: AboutContent = {
  eyebrow: "nosotros",
  // "\n" breaks the line.
  headline: ["noesunstudio más.\nSomos un equipo con una ", "obsesión", " por los detalles."],
  story: [
    "Nacimos siendo el ",
    "studio multidisciplinario",
    " basado entre el norte de México y el sur de EUA. Fusionamos formatos físicos y digitales, unimos conceptos y ejecutamos. Con nuestra versatilidad estratégica, entendemos cómo funciona cada área y tomamos las mejores decisiones creativas para hacer sobresalir tu proyecto.",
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
      title: "Producimos",
      description: "Producimos tus espacios con el mejor equipo y revisamos cada detalle antes y durante la entrega.",
    },
    {
      title: "Acompañamos",
      description: "Seguimos cerca después de la entrega para que todo funcione y crezca con coherencia.",
    },
  ],
};
