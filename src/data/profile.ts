import type { Bi } from "../lib/LanguageContext";

/** Fields with no language of their own — a name, an email address, a URL. */
export const profile = {
  name: "Nossayba Abbara",
  email: "nossaybaabbara@gmail.com",
  phone: "+212 6 95 11 49 97",
  github: "https://github.com/Nossayba-dev",
  linkedin: "https://linkedin.com/in/nossayba-abbara",
};

export const role: Bi<string> = { en: ".NET Developer", fr: "Développeuse .NET" };
export const location: Bi<string> = { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" };
export const tagline: Bi<string> = {
  en: "I build desktop and web applications with C#, .NET and SQL.",
  fr: "Je conçois des applications de bureau et web avec C#, .NET et SQL.",
};

export const bio: Bi<string[]> = {
  en: [
    "I’m a .NET developer in Casablanca, with a bachelor’s degree in Computer Development and a full-stack bootcamp behind me.",
    "Most of my work is in C# — .NET MAUI, Blazor and SQL — and right now I’m building with ASP.NET Core. I like the unglamorous parts: talking to hardware over a serial port, keeping data correct offline, and making sure an app still behaves when something it depends on disappears.",
    "On the web side I build with TypeScript, React and Tailwind. I’ve also worked with Java and Spring Boot.",
  ],
  fr: [
    "Je suis développeuse .NET à Casablanca, avec une licence en développement informatique et un bootcamp full-stack derrière moi.",
    "L’essentiel de mon travail se fait en C# — .NET MAUI, Blazor et SQL — et je travaille en ce moment avec ASP.NET Core. J’aime les aspects moins visibles : communiquer avec du matériel via un port série, garder des données cohérentes hors ligne, et faire en sorte qu’une application continue de fonctionner correctement même quand un élément dont elle dépend disparaît.",
    "Côté web, je développe avec TypeScript, React et Tailwind. J’ai aussi travaillé avec Java et Spring Boot.",
  ],
};

export type Service = {
  kind: Bi<string>;
  title: Bi<string>;
  body: Bi<string>;
};

export const services: Service[] = [
  {
    kind: { en: "Desktop", fr: "Bureau" },
    title: { en: "Apps & hardware integration", fr: "Applications et intégration matérielle" },
    body: {
      en: "Windows and Android apps that talk to hardware: serial port, USB, RS485, thermal printers.",
      fr: "Applications Windows et Android qui communiquent avec du matériel : port série, USB, RS485, imprimantes thermiques.",
    },
  },
  {
    kind: { en: "Cross-platform", fr: "Multiplateforme" },
    title: { en: ".NET MAUI & Blazor", fr: ".NET MAUI et Blazor" },
    body: {
      en: "One codebase delivered to Windows and Android using .NET MAUI with Blazor Hybrid interfaces.",
      fr: "Une seule base de code livrée sur Windows et Android grâce à .NET MAUI et des interfaces Blazor Hybrid.",
    },
  },
  {
    kind: { en: "Web", fr: "Web" },
    title: { en: "Front-end development", fr: "Développement front-end" },
    body: {
      en: "Responsive interfaces with React and Tailwind CSS — built to be readable and maintained.",
      fr: "Interfaces responsives avec React et Tailwind CSS — pensées pour rester lisibles et faciles à maintenir.",
    },
  },
  {
    kind: { en: "Data", fr: "Données" },
    title: { en: "Databases & modelling", fr: "Bases de données et modélisation" },
    body: {
      en: "Schema design and queries across SQL Server, PostgreSQL, MySQL and SQLite.",
      fr: "Conception de schémas et requêtes sur SQL Server, PostgreSQL, MySQL et SQLite.",
    },
  },
  {
    kind: { en: "Back-end", fr: "Back-end" },
    title: { en: "APIs & services", fr: "API et services" },
    body: {
      en: "REST APIs and server-side logic with ASP.NET Core, plus Java with Spring Boot.",
      fr: "API REST et logique serveur avec ASP.NET Core, ainsi que Java avec Spring Boot.",
    },
  },
];

export type SkillGroup = {
  label: Bi<string>;
  /** Technology names — identical in both languages, so no Bi<> needed. */
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: { en: "Core", fr: "Cœur de métier" },
    items: ["C#", ".NET", "ASP.NET Core", ".NET MAUI", "Blazor"],
  },
  {
    label: { en: "Web", fr: "Web" },
    items: ["TypeScript", "JavaScript", "React", "Tailwind CSS", "HTML", "CSS", "Bootstrap"],
  },
  {
    label: { en: "Back-end", fr: "Back-end" },
    items: ["Java", "Spring Boot", "Node.js", "REST APIs"],
  },
  {
    label: { en: "Databases", fr: "Bases de données" },
    items: ["SQL Server", "PostgreSQL", "MySQL", "SQLite"],
  },
  {
    label: { en: "Tools", fr: "Outils" },
    items: ["Git", "GitHub", "Visual Studio"],
  },
];

export type TimelineEntry = {
  kind: "work" | "education";
  title: Bi<string>;
  org: string;
  place: Bi<string>;
  period: Bi<string>;
  description?: Bi<string>;
};

export const timeline: TimelineEntry[] = [
  {
    kind: "work",
    title: { en: ".NET Developer (freelance)", fr: "Développeuse .NET (freelance)" },
    org: "Advanced Quantum Technology",
    place: location,
    period: { en: "May 2026 — Present", fr: "Mai 2026 — Aujourd’hui" },
    description: {
      en: "Sole developer of a cross-platform industrial solution (.NET MAUI Blazor Hybrid, Windows and Android): real-time data acquisition (serial, USB OTG, RS485), offline-first architecture with SQLite and server sync, ESC/POS thermal printing, authentication and role management.",
      fr: "Seule développeuse d’une solution industrielle multiplateforme (.NET MAUI Blazor Hybrid, Windows et Android) : acquisition de données en temps réel (série, USB OTG, RS485), architecture hors ligne avec SQLite et synchronisation serveur, impression thermique ESC/POS, authentification et gestion des rôles.",
    },
  },
  {
    kind: "work",
    title: { en: ".NET Developer Intern", fr: "Stagiaire développeuse .NET" },
    org: "Advanced Quantum Technology",
    place: location,
    period: { en: "Feb 2026 — Apr 2026", fr: "Févr. 2026 — Avr. 2026" },
    description: {
      en: "First version of a .NET MAUI app: serial communication with hardware, local storage, role-based access (MVVM, dependency injection).",
      fr: "Première version d’une application .NET MAUI : communication série avec le matériel, stockage local, accès par rôle (MVVM, injection de dépendances).",
    },
  },
  {
    kind: "education",
    title: {
      en: "Engineering degree in Computer Science",
      fr: "Cycle Ingénieur en Génie Informatique",
    },
    org: "SUP2I",
    place: { en: "Casablanca", fr: "Casablanca" },
    period: { en: "2026 — 2028 (part-time)", fr: "2026 — 2028 (temps aménagé)" },
  },
  {
    kind: "education",
    title: {
      en: "Bachelor’s Degree — Computer Development (MIP)",
      fr: "Licence — Développement informatique (MIP)",
    },
    org: "Faculté des Sciences Ben M’Sick",
    place: location,
    period: { en: "2023 — 2026", fr: "2023 — 2026" },
    description: { en: "Graduated 2026.", fr: "Diplômée en 2026." },
  },
  {
    kind: "education",
    title: { en: "Full-Stack Coding Bootcamp", fr: "Bootcamp de développement full-stack" },
    org: "Geeks Institute",
    place: { en: "Mohammedia, Morocco", fr: "Mohammedia, Maroc" },
    period: { en: "May 2025 — Nov 2025", fr: "Mai 2025 — Nov. 2025" },
  },
  {
    kind: "education",
    title: {
      en: "Baccalauréat — Mathematical Sciences B",
      fr: "Baccalauréat — Sciences mathématiques B",
    },
    org: "Lycée Khadija Oum Al Mouminine",
    place: location,
    period: { en: "2022 — 2023", fr: "2022 — 2023" },
  },
];

export const languages: { name: Bi<string>; level: Bi<string> }[] = [
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
  { name: { en: "French", fr: "Français" }, level: { en: "B2", fr: "B2" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "B1", fr: "B1" } },
];
