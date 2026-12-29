import { site } from "./site";

export interface Notebook {
  id: string;
  title: string;
  // The kind of notebook, under its title.
  subtitle: string;
  text: string;
  audience: string;
  contents: string[];
  // Its cover's colour, dark enough for cream text in both themes.
  color: string;
  // The one that covers the whole method.
  complete?: boolean;
  // Where it is sold. Until it is set, the page says "Próximamente".
  buyUrl?: string;
}

// Her collection of notebooks in PDF, based on her book: shown on /cuadernos/
// (each with its id as an anchor). The descriptions draw on the notebooks' own
// words, moved from "usted" to the site's "tú". The PDFs themselves are for
// sale: never put them in this repository, which is public.
export const notebooks: Notebook[] = [
  {
    id: "todo-lo-que-perdi",
    title: "Todo lo que perdí sin haber muerto",
    subtitle: "Cuaderno de duelo migratorio",
    text: "Para reconocer las pérdidas invisibles de la migración y reconstruir una pertenencia que no te exija renunciar a tu historia.",
    audience: "Para quien ha migrado y echa de menos algo que le cuesta nombrar.",
    contents: [
      "Inventario de pérdidas y recursos",
      "Plan para los días difíciles",
      "Mapa de pertenencia elegida",
    ],
    color: "#713e43",
  },
  {
    id: "cuando-mi-estatus",
    title: "Cuando mi estatus no cruzó la frontera",
    subtitle: "Duelo por estatus e identidad profesional",
    text: "Para separar la pérdida de reconocimiento de tu dignidad personal, y recuperar un relato profesional fundado en evidencias.",
    audience: "Para profesionales a quienes, al migrar, nadie reconoce todavía su trayectoria.",
    contents: [
      "Anatomía de la pérdida de estatus",
      "Matriz de barreras y palancas",
      "Propuesta profesional basada en evidencias",
    ],
    color: "#243c4b",
  },
  {
    id: "volver-a-habitarme",
    title: "Volver a habitarme",
    subtitle: "Diario de identidad, dignidad y reconstrucción personal",
    text: "Un diario guiado de 21 días para distinguir quién eres de los roles que ocupas, restablecer vínculos y elegir pequeños actos de coherencia.",
    audience: "Para quien prefiere escribir a su ritmo, una página cada día o cuando pueda.",
    contents: [
      "Veintiuna entradas de escritura reflexiva",
      "Siete temas, de la memoria a la continuidad",
      "Un gesto posible para cada día",
    ],
    color: "#4d675d",
  },
  {
    id: "reconstruirse-sin-empezar-de-cero",
    title: "Reconstruirse sin empezar de cero",
    subtitle: "Programa integral en seis ejes del Método TuResiliencia",
    text: "Una ruta para integrar duelo migratorio, pérdida de estatus, identidad, vínculos y proyecto vital en un plan de reconstrucción posible.",
    audience: "Para quien quiere recorrer el método completo.",
    contents: [
      "Los seis ejes, de la conciencia a la reconstrucción estructural",
      "Una autoevaluación reflexiva para elegir por dónde empezar",
      "Un plan de 30 días, con cuatro revisiones semanales",
    ],
    color: "#302c37",
    complete: true,
  },
  {
    id: "el-capital-que-nadie-puede-quitarme",
    title: "El capital que nadie puede quitarme",
    subtitle: "Manual de reposicionamiento profesional después de migrar",
    text: "Para traducir tu experiencia, tus conocimientos y tus redes en una propuesta profesional verificable y un itinerario de exploración de 30 días.",
    audience: "Para quien busca su lugar profesional en otro país.",
    contents: [
      "Banco de evidencias profesionales",
      "Radar de tres oportunidades",
      "Mapa relacional y plan de 30 días",
    ],
    color: "#76563f",
  },
];

// The steps each chapter goes through (the diary has its own, one entry a day).
export const steps = [
  { name: "Reconocerse", text: "Una situación en la que puedes ver lo que te está pasando." },
  { name: "Comprender", text: "Las ideas que ayudan a entenderlo, con sus fuentes." },
  { name: "Confrontarse", text: "Una pregunta honda, hecha con respeto." },
  { name: "Encontrar un bálsamo", text: "Una reflexión que devuelve perspectiva y serenidad." },
  { name: "Reconstruirse", text: "Una hoja de trabajo y una acción posible." },
];

// "Avísame": an email to her, its subject and body filled in.
const noticeBody = [
  "Hola, Deissy:",
  "",
  "Me gustaría saber cuándo estarán disponibles los cuadernos.",
  "",
  "El que más me interesa:",
  "",
  "Gracias.",
].join("\n");

export const noticeHref = `mailto:${site.email}?subject=${encodeURIComponent("Avísame cuando estén los cuadernos")}&body=${encodeURIComponent(noticeBody)}`;
