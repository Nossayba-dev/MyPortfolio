import type { Bi } from "../lib/LanguageContext";

export const meta = {
  title: { en: "Nossayba Abbara — .NET Developer", fr: "Nossayba Abbara — Développeuse .NET" },
  description: {
    en: "Nossayba Abbara — .NET developer in Casablanca. Desktop and web applications built with C#, .NET and SQL.",
    fr: "Nossayba Abbara — développeuse .NET à Casablanca. Applications de bureau et web conçues avec C#, .NET et SQL.",
  },
} satisfies Record<string, Bi<string>>;

export const nav = {
  services: { en: "Services", fr: "Services" },
  about: { en: "About", fr: "À propos" },
  resume: { en: "Resume", fr: "CV" },
  portfolio: { en: "Portfolio", fr: "Portfolio" },
  talk: { en: "Let’s talk", fr: "Discutons" },
  toggleMenu: { en: "Toggle menu", fr: "Basculer le menu" },
} satisfies Record<string, Bi<string>>;

export const theme = {
  toLight: { en: "Switch to light theme", fr: "Passer au thème clair" },
  toDark: { en: "Switch to dark theme", fr: "Passer au thème sombre" },
} satisfies Record<string, Bi<string>>;

export const hero = {
  hello: { en: "Hello, I’m", fr: "Bonjour, je suis" },
  basedIn: { en: "Based in", fr: "Basée à" },
  talk: { en: "Let’s talk", fr: "Discutons" },
  downloadCv: { en: "Download my CV", fr: "Télécharger mon CV" },
  cvHref: { en: "/CV_Nossayba_Abbara_EN.pdf", fr: "/CV_Nossayba_Abbara_FR.pdf" },
  myWork: { en: "My work", fr: "Mon travail" },
  badgeText: { en: "CONTACT ME · CONTACT ME ·", fr: "CONTACTEZ-MOI · CONTACTEZ-MOI ·" },
  badgeAriaLabel: { en: "Go to the contact form", fr: "Aller au formulaire de contact" },
  availability: {
    en: "Available for .NET roles (Casablanca or remote) and freelance projects",
    fr: "Disponible pour un poste .NET (Casablanca ou remote) et des missions freelance",
  },
} satisfies Record<string, Bi<string>>;

export const about = {
  basedIn: { en: "based in", fr: "basée à" },
} satisfies Record<string, Bi<string>>;

export const services = {
  title: { en: "My specialties", fr: "Mes spécialités" },
} satisfies Record<string, Bi<string>>;

export const resume = {
  title: { en: "All my details, here", fr: "Tous mes détails, ici" },
  tablistAriaLabel: { en: "Resume sections", fr: "Sections du CV" },
  tabExperience: { en: "Experience", fr: "Expérience" },
  tabEducation: { en: "Education", fr: "Formation" },
  tabSkills: { en: "Skills", fr: "Compétences" },
  languagesHeading: { en: "Languages", fr: "Langues" },
} satisfies Record<string, Bi<string>>;

export const portfolio = {
  private: { en: "Private", fr: "Privé" },
  viewProject: { en: "View project", fr: "Voir le projet" },
} satisfies Record<string, Bi<string>>;

export const professionalProjects = {
  title: { en: "Professional projects", fr: "Projets professionnels" },
  intro: {
    en: "What I've built on the job for the company I work with — real constraints, real users, nothing from a tutorial.",
    fr: "Ce que j’ai développé en poste pour l’entreprise avec qui je travaille — de vraies contraintes, de vrais utilisateurs, rien d’un tutoriel.",
  },
} satisfies Record<string, Bi<string>>;

export const personalProjects = {
  title: { en: "Personal projects", fr: "Projets personnels" },
  intro: {
    en: "Projects I started on my own time, outside work, to go deeper on a stack than any job has asked me to.",
    fr: "Des projets lancés de mon côté, en dehors du travail, pour approfondir une techno plus qu’un poste ne l’exige.",
  },
} satisfies Record<string, Bi<string>>;

export const creativeProjects = {
  title: { en: "For fun & to learn", fr: "Pour le plaisir, pour apprendre" },
  intro: {
    en: "Small games and experiments built on the side to learn a new tool — Godot, computer vision — not to ship, just to see if I could.",
    fr: "De petits jeux et expérimentations bricolés à côté pour apprendre un nouvel outil — Godot, vision par ordinateur — pas pour les publier, juste pour voir si j’y arrivais.",
  },
} satisfies Record<string, Bi<string>>;

export const projectDetail = {
  back: { en: "← Back to portfolio", fr: "← Retour au portfolio" },
  confidentialNotice: {
    en: "This is a private project. The application and its source stay private — the write-up below covers the engineering, not the product.",
    fr: "C’est un projet privé. L’application et son code source restent privés — le texte ci-dessous porte sur l’ingénierie, pas sur le produit.",
  },
  viewSource: { en: "View source", fr: "Voir le code source" },
  viewLarger: { en: "View larger", fr: "Agrandir" },
} satisfies Record<string, Bi<string>>;

export const contactPage = {
  back: { en: "← Back", fr: "← Retour" },
  titleBefore: { en: "Let’s", fr: "" },
  titleWord: { en: "talk", fr: "Discutons" },
  subtitle: {
    en: "Tell me about your project or role and I’ll get back to you. You can also email me directly at",
    fr: "Parlez-moi de votre projet ou du poste et je vous répondrai rapidement. Vous pouvez aussi m’écrire directement à",
  },
  firstNameLabel: { en: "First name", fr: "Prénom" },
  firstNamePlaceholder: { en: "Nossayba…", fr: "Nossayba…" },
  firstNameError: { en: "Please enter your first name.", fr: "Veuillez indiquer votre prénom." },
  lastNameLabel: { en: "Last name", fr: "Nom" },
  lastNamePlaceholder: { en: "Abbara…", fr: "Abbara…" },
  lastNameError: { en: "Please enter your last name.", fr: "Veuillez indiquer votre nom." },
  emailLabel: { en: "Email", fr: "E-mail" },
  emailPlaceholder: { en: "you@company.com…", fr: "vous@entreprise.com…" },
  emailEmptyError: {
    en: "Please enter your email address.",
    fr: "Veuillez indiquer votre adresse e-mail.",
  },
  emailInvalidError: {
    en: "That doesn’t look like a valid email address.",
    fr: "Cette adresse e-mail ne semble pas valide.",
  },
  phoneLabel: { en: "Phone", fr: "Téléphone" },
  phoneOptional: { en: "Optional", fr: "Facultatif" },
  phonePlaceholder: { en: "+212…", fr: "+212…" },
  phoneError: {
    en: "Please enter a valid phone number, or leave this empty.",
    fr: "Veuillez indiquer un numéro de téléphone valide, ou laisser ce champ vide.",
  },
  messageLabel: { en: "Message", fr: "Message" },
  messagePlaceholder: {
    en: "Tell me what you’re working on…",
    fr: "Dites-moi sur quoi vous travaillez…",
  },
  messageEmptyError: { en: "Please write a message.", fr: "Veuillez écrire un message." },
  messageShortError: {
    en: "Please write a little more — at least 10 characters.",
    fr: "Merci d’écrire un peu plus — au moins 10 caractères.",
  },
  submit: { en: "Send message", fr: "Envoyer le message" },
  sending: { en: "Sending…", fr: "Envoi en cours…" },
  sentThanks: { en: "Thanks,", fr: "Merci," },
  sentBody: {
    en: "Your message has been sent — I’ll get back to you soon. You can also email me directly at",
    fr: "Votre message a été envoyé — je vous répondrai rapidement. Vous pouvez aussi m’écrire directement à",
  },
  sentBodyFallback: {
    en: "Couldn’t send that automatically, so your email app should have opened with the message ready to send instead. If nothing happened, email me directly at",
    fr: "L’envoi automatique n’a pas fonctionné, votre application e-mail a donc dû s’ouvrir avec le message prêt à être envoyé. Si rien ne s’est passé, écrivez-moi directement à",
  },
  writeAnother: { en: "Write another message", fr: "Écrire un autre message" },
  mailSubject: {
    en: "Portfolio enquiry from",
    fr: "Demande de contact depuis le portfolio —",
  },
  mailNameLabel: { en: "Name", fr: "Nom" },
  mailEmailLabel: { en: "Email", fr: "E-mail" },
  mailPhoneLabel: { en: "Phone", fr: "Téléphone" },
} satisfies Record<string, Bi<string>>;

export const contact = {
  titleBefore: { en: "Let’s work", fr: "Travaillons" },
  titleWord: { en: "together", fr: "ensemble" },
  subtitleSuffix: {
    en: "open to opportunities and freelance work.",
    fr: "ouverte aux opportunités et aux missions freelance.",
  },
  emailLabel: { en: "Email me", fr: "Par e-mail" },
  phoneLabel: { en: "Call me", fr: "Par téléphone" },
  findLabel: { en: "Find me", fr: "Ailleurs" },
  rights: { en: "All rights reserved.", fr: "Tous droits réservés." },
  backToTop: { en: "Back to top", fr: "Retour en haut" },
} satisfies Record<string, Bi<string>>;

export const notFound = {
  title: { en: "Page not found.", fr: "Page introuvable." },
  backHome: { en: "Back home", fr: "Retour à l’accueil" },
} satisfies Record<string, Bi<string>>;
