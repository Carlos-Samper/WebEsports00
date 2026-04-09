export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "de-scrim-a-escenario",
    title: "De scrim a escenario: lo que nadie ve",
    excerpt:
      "Cómo vivimos la semana cuando hay partido importante y por qué el trabajo invisible marca la diferencia.",
    category: "Inside Taboo",
    readTime: "4 min",
    date: "01 Abril 2026",
    content: [
      "La gente suele ver solo el día de partido. Nosotros vivimos toda la semana previa: revisión de errores, conversaciones incómodas y decisiones pequeñas que luego parecen obvias cuando sale bien.",
      "Nuestro bloque de trabajo mezcla intensidad y honestidad. Si una llamada fue mala, se dice. Si una idea funciona, se sostiene. No maquillamos el proceso para que quede bonito; lo hacemos para competir mejor.",
      "Cuando llega el escenario, no improvisamos identidad. La llevamos entrenando desde el lunes.",
    ],
  },
  {
    slug: "la-cultura-no-se-finge",
    title: "La cultura no se finge",
    excerpt:
      "Qué significa para nosotros hablar de vínculo, exigencia y responsabilidad dentro de un club competitivo.",
    category: "Cultura",
    readTime: "5 min",
    date: "28 Marzo 2026",
    content: [
      "Nos gusta hablar de vínculo, pero nunca como excusa para bajar el listón. Si nos respetamos de verdad, nos exigimos de verdad.",
      "La amistad suma cuando está alineada con objetivos concretos. Lo contrario no es cultura; es ruido. En Taboo preferimos la verdad útil antes que la comodidad.",
      "Nuestra cultura se nota en cómo entrenamos, cómo corregimos y cómo volvemos a intentarlo cuando toca.",
    ],
  },
  {
    slug: "academy-la-forja-real",
    title: "Academy: la forja real del club",
    excerpt:
      "Por qué nuestra cantera no es un escaparate, sino el motor de continuidad competitiva.",
    category: "Academy",
    readTime: "3 min",
    date: "22 Marzo 2026",
    content: [
      "La academy no está para rellenar slots. Está para formar jugadores que entiendan la identidad del club antes de llegar al bloque principal.",
      "Trabajamos fundamentos, comunicación y toma de decisiones en presión. Si un perfil progresa, progresa en todo, no solo en mecánicas.",
      "Nuestro objetivo es simple: que el salto de academy al principal se sienta natural, no forzado.",
    ],
  },
];
