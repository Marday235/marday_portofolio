import type { Infer } from "convex/values";
import { v } from "convex/values";
import {
  galleryFields,
  projectFields,
  settingsFields,
  skillFields,
  timelineFields,
} from "./schema";

const settingsV = v.object(settingsFields);
const projectV = v.object(projectFields);
const timelineV = v.object(timelineFields);
const skillV = v.object(skillFields);
const galleryV = v.object(galleryFields);

const L = (fr: string, en = "") => ({ fr, en });

/** Valeurs provisoires : à corriger dans /admin → Réglages. */
export const DEFAULT_SETTINGS: Infer<typeof settingsV> = {
  tagline: L(
    "Je construis Marday Technologies Group, un groupe technologique fondé au Tchad qui transforme les problèmes réels du continent en solutions fiables.",
    "I'm building Marday Technologies Group, a tech group founded in Chad that turns the continent's real problems into reliable solutions.",
  ),
  available: true,
  stats: [
    { value: 4, suffix: "", label: L("ans d'expérience", "years of experience") },
    { value: 12, suffix: "+", label: L("projets livrés", "projects delivered") },
    { value: 5, suffix: "+", label: L("clients satisfaits", "happy clients") },
  ],
  whatsapp: "",
  email: "marday235@gmail.com",
  github: "https://github.com/Marday235",
  x: "https://x.com/marday235",
  facebook: "https://www.facebook.com/Mardaywardougoukhamis",
  linkedin: "",
};

export const SEED_PROJECTS: Infer<typeof projectV>[] = [
  {
    slug: "aseest-d",
    title: L("ASEEST/D — site et tableau de bord", "ASEEST/D — website & admin dashboard"),
    summary: L(
      "Le site officiel de l'association des étudiants tchadiens de Douala, avec un espace d'administration complet. Je l'ai conçu et développé, et j'y suis chargé des affaires extérieures.",
      "The official website of the Chadian students' association in Douala, with a full admin dashboard. I designed and built it, and I serve as the association's external affairs officer.",
    ),
    problem: L(
      "L'association gérait son bureau, ses membres, sa galerie et les demandes de stage à la main, sans site à jour.",
      "The association managed its board, members, gallery and internship requests by hand, with no up-to-date website.",
    ),
    solution: L(
      "Un site public aux couleurs du Tchad et un tableau de bord temps réel : bureau, collaborateurs, galerie multi-images, certifications, candidatures de stage et export PDF.",
      "A public site in Chad's colours and a real-time dashboard: board, collaborators, multi-image gallery, certifications, internship applications and PDF export.",
    ),
    imageIds: [],
    staticImages: ["/projets/aseest-d.webp"],
    techs: ["React", "TypeScript", "Convex", "Tailwind", "shadcn/ui", "Cloudflare"],
    liveUrl: "https://aseestd.com",
    githubUrl: "https://github.com/Marday235/AssestD1",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 6,
  },
  {
    slug: "reelix",
    title: L("Reelix — veille d'actualité avec l'IA", "Reelix — AI-powered news digest"),
    summary: L(
      "Un produit de Marday Technologies Group, un veilleur personnel en français : Reelix lit tes sites d'actualité, vérifie si l'info est fiable et prépare chaque matin un brief clair avec des idées à mettre en pratique.",
      "A Marday Technologies Group product, a personal news watcher in French: Reelix reads your news sites, checks how reliable each story is and prepares a clear morning brief with ideas to act on.",
    ),
    problem: L(
      "Suivre plusieurs sites d'actualité prend du temps, et il est difficile de savoir quelles infos sont fiables et utiles.",
      "Following several news sites takes time, and it's hard to tell which stories are reliable and useful.",
    ),
    solution: L(
      "On colle le lien d'un site : Reelix récupère ses nouveaux articles toutes les 3 heures, les résume en 3 lignes avec leur fiabilité, leur ton et leur importance, puis envoie un brief quotidien avec 3 à 5 idées de contenu et de business, dans l'app et par email.",
      "Paste a site's link: Reelix fetches its new articles every 3 hours, sums each up in 3 lines with its reliability, tone and relevance, then sends a daily brief with 3 to 5 content and business ideas, in the app and by email.",
    ),
    imageIds: [],
    staticImages: ["/projets/reelix.webp"],
    techs: ["React", "TypeScript", "Convex", "Tailwind", "IA"],
    liveUrl: "https://reelix.aseestd.com",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 0,
  },
  {
    slug: "monexa",
    title: L("Monexa — gère ton argent d'étudiant", "Monexa — money management for students"),
    summary: L(
      "Une application gratuite qui aide les étudiants à savoir où va leur argent : budget du mois, dépenses, objectifs d'épargne et conseils simples.",
      "A free app that helps students see where their money goes: monthly budget, expenses, savings goals and simple advice.",
    ),
    problem: L(
      "Avec une petite bourse, il est difficile de suivre ses dépenses et de tenir jusqu'à la fin du mois.",
      "On a small allowance, it's hard to track spending and make it to the end of the month.",
    ),
    solution: L(
      "L'étudiant note une dépense en quelques secondes et voit ce qui lui reste. Monexa propose un budget par catégorie, suit l'épargne et les prêts entre amis, et un coach IA répond à ses questions.",
      "Students log an expense in seconds and see what's left. Monexa suggests a budget per category, tracks savings and loans between friends, and an AI coach answers questions.",
    ),
    imageIds: [],
    staticImages: [],
    techs: ["React", "TypeScript", "TanStack Start", "Convex", "Tailwind", "Cloudflare"],
    liveUrl: "https://monexa.aseestd.com",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 1,
  },
  {
    slug: "carnet",
    title: L("Carnet — notes de cours et idées", "Carnet — class notes and ideas"),
    summary: L(
      "Un carnet de notes gratuit pour remplacer le papier : on écrit ses cours et ses idées, on les range par matière et on les retrouve sur tous ses appareils.",
      "A free notebook to replace paper: write down classes and ideas, sort them by subject and find them on all your devices.",
    ),
    problem: L(
      "Les notes sur papier se perdent et on ne peut pas y faire une recherche.",
      "Paper notes get lost, and you can't search them.",
    ),
    solution: L(
      "Une page s'ouvre tout de suite et s'enregistre toute seule. Carnets par matière, surligneur, cases à cocher, photos, étiquettes, recherche et partage par lien en lecture seule.",
      "A page opens right away and saves itself. Notebooks per subject, highlighter, checklists, photos, tags, search and read-only sharing by link.",
    ),
    imageIds: [],
    staticImages: [],
    techs: ["React", "TypeScript", "TanStack Start", "Convex", "Tailwind", "Cloudflare"],
    liveUrl: "https://notes.aseestd.com",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 2,
  },
  {
    slug: "foot-douala",
    title: L("Foot Douala — organiser ses matchs", "Foot Douala — organise football matches"),
    summary: L(
      "Une application où les étudiants tchadiens de Douala organisent leurs matchs de foot et s'y inscrivent depuis leur téléphone.",
      "An app where Chadian students in Douala organise football matches and sign up from their phones.",
    ),
    problem: L(
      "Les matchs s'organisaient dans des messages WhatsApp éparpillés, sans savoir combien de places restaient.",
      "Matches were organised through scattered WhatsApp messages, with no clear view of the places left.",
    ),
    solution: L(
      "Une liste claire des matchs avec le terrain, le prix et les places restantes. Quand un match est plein, une liste d'attente prend le relais et prévient le joueur suivant par email.",
      "A clear list of matches with venue, price and places left. When a match is full, a waiting list takes over and emails the next player.",
    ),
    imageIds: [],
    staticImages: [],
    techs: ["React", "TypeScript", "TanStack Start", "Convex", "Tailwind", "Cloudflare"],
    liveUrl: "https://foot.aseestd.com",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 3,
  },
  {
    slug: "tchalink",
    title: L("TchaLink — annonces entre étudiants", "TchaLink — student listings"),
    summary: L(
      "Une plateforme gratuite d'annonces pour les étudiants tchadiens au Cameroun : logements, stages, jobs, bourses et ventes, avec un contact direct sur WhatsApp.",
      "A free listings platform for Chadian students in Cameroon: housing, internships, jobs, scholarships and sales, with direct contact on WhatsApp.",
    ),
    problem: L(
      "Pour un étudiant tchadien qui vit à Douala, trouver un logement, un stage ou un petit job dépend souvent du bouche-à-oreille.",
      "For a Chadian student living in Douala, finding housing, an internship or a small job often comes down to word of mouth.",
    ),
    solution: L(
      "Des annonces modérées, classées par catégorie et par ville, avec une recherche. Étudiants et entreprises publient en quelques étapes, et une annonce expirée disparaît toute seule.",
      "Moderated listings, sorted by category and city, with search. Students and companies post in a few steps, and expired listings disappear on their own.",
    ),
    imageIds: [],
    staticImages: [],
    techs: ["React", "TypeScript", "Convex", "Tailwind", "Capacitor", "Cloudflare"],
    liveUrl: "https://tchalink.aseestd.com",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 4,
  },
  {
    slug: "portfolio",
    title: L("Marday 235 — mon portfolio", "Marday 235 — my portfolio"),
    summary: L(
      "Le site que tu visites en ce moment : mon parcours, mes projets et mes photos, en français et en anglais.",
      "The site you're visiting right now: my journey, my projects and my photos, in French and English.",
    ),
    problem: L(
      "Je voulais un seul endroit pour présenter ce que je construis, facile à mettre à jour et rapide même avec une connexion faible.",
      "I wanted a single place to show what I'm building, easy to update and fast even on a weak connection.",
    ),
    solution: L(
      "Un site aux couleurs du Tchad, relié à un espace d'administration où je modifie les projets, le parcours, la galerie et les témoignages, et où je lis les messages reçus.",
      "A site in Chad's colours, connected to an admin area where I edit projects, journey, gallery and testimonials, and read the messages I receive.",
    ),
    imageIds: [],
    staticImages: [],
    techs: ["React", "TypeScript", "Convex", "Tailwind", "Cloudflare"],
    liveUrl: "https://marday.aseestd.com",
    githubUrl: "https://github.com/Marday235/marday_portofolio",
    year: 2026,
    featured: true,
    category: "main",
    status: "published",
    order: 5,
  },
  {
    slug: "cargopilot",
    title: L("CargoPilot — transport routier", "CargoPilot — road freight"),
    summary: L(
      "Une entreprise de Marday Technologies Group, en construction : le suivi, la gestion et la sécurisation du transport routier longue distance, d'abord entre Douala et N'Djamena.",
      "A Marday Technologies Group company, under construction: tracking, managing and securing long-distance road freight, starting between Douala and N'Djamena.",
    ),
    problem: L(""),
    solution: L(""),
    imageIds: [],
    staticImages: [],
    techs: [],
    year: 2026,
    featured: true,
    category: "main",
    // Masqué pour l'instant : à publier depuis l'admin le moment venu
    status: "draft",
    order: 7,
  },
  {
    slug: "marday-academy",
    title: L("Marday Academy — former les talents", "Marday Academy — training talent"),
    summary: L(
      "Une entreprise de Marday Technologies Group, en préparation : des compétences, des projets réels, un portfolio et l'employabilité. Web et mobile, IA et automatisation, cybersécurité, data, cloud, UI/UX, marketing digital et entrepreneuriat.",
      "A Marday Technologies Group company, in preparation: skills, real projects, a portfolio and employability. Web and mobile, AI and automation, cybersecurity, data, cloud, UI/UX, digital marketing and entrepreneurship.",
    ),
    problem: L(""),
    solution: L(""),
    imageIds: [],
    staticImages: [],
    techs: [],
    year: 2026,
    featured: true,
    category: "main",
    // Masqué pour l'instant : à publier depuis l'admin le moment venu
    status: "draft",
    order: 8,
  },
  {
    slug: "game-card",
    title: L("Game-Card"),
    summary: L(
      "Un jeu de mémoire : on retourne deux cartes à la fois et il faut retrouver toutes les paires. J'y ai travaillé la manipulation du DOM, les clics et la logique de comparaison des cartes.",
      "A memory game: you flip two cards at a time and must find every pair. It taught me DOM manipulation, click handling and the logic for comparing cards.",
    ),
    problem: L(""),
    solution: L(""),
    imageIds: [],
    staticImages: ["/projets/game-card.webp"],
    techs: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://card-game1.netlify.app/",
    githubUrl: "https://github.com/Marday235/projet-cards",
    year: 2024,
    featured: false,
    category: "other",
    status: "draft",
    order: 9,
  },
  {
    slug: "tic-tac-toe",
    title: L("Tic Tac Toe", "Tic Tac Toe"),
    summary: L(
      "Le morpion à deux joueurs sur le même écran : chacun place son symbole à tour de rôle et le jeu annonce la victoire ou le match nul. Un exercice sur l'état d'une partie et la détection des lignes gagnantes.",
      "Two-player tic-tac-toe on one screen: players take turns placing their mark and the game announces a win or a draw. An exercise in tracking game state and detecting winning lines.",
    ),
    problem: L(""),
    solution: L(""),
    imageIds: [],
    staticImages: ["/projets/tic-tac-toe.webp"],
    techs: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Marday235/tic-tac-toe",
    year: 2024,
    featured: false,
    category: "other",
    status: "draft",
    order: 10,
  },
  {
    slug: "pendu",
    title: L("Le Pendu", "Hangman"),
    summary: L(
      "Le jeu du pendu : on devine un mot caché lettre par lettre, avec un nombre d'erreurs limité. Il m'a fait travailler les chaînes de caractères, le comptage des essais et la mise à jour de l'affichage.",
      "Hangman: guess a hidden word letter by letter with a limited number of mistakes. It made me practise string handling, counting attempts and updating the display.",
    ),
    problem: L(""),
    solution: L(""),
    imageIds: [],
    staticImages: ["/projets/pendu.webp"],
    techs: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/Marday235/pendu",
    year: 2024,
    featured: false,
    category: "other",
    status: "draft",
    order: 11,
  },
];

export const SEED_SKILLS: Infer<typeof skillV>[] = [
  ["React", "front", "react"],
  ["TypeScript", "front", "typescript"],
  ["JavaScript", "front", "javascript"],
  ["Tailwind CSS", "front", "tailwind"],
  ["HTML", "front", "html"],
  ["CSS", "front", "css"],
  ["Node.js", "back", "node"],
  ["Express", "back", "express"],
  ["Convex", "back", "convex"],
  ["MongoDB", "back", "mongodb"],
  ["Python", "back", "python"],
  ["Git", "tools", "git"],
  ["GitHub", "tools", "github"],
  ["Vite", "tools", "vite"],
  ["Cloudflare", "tools", "cloudflare"],
  ["Figma", "tools", "figma"],
].map(([name, category, icon], order) => ({
  name,
  category: category as "front" | "back" | "tools",
  icon,
  order,
}));

export const SEED_TIMELINE: Infer<typeof timelineV>[] = [
  {
    kind: "work",
    title: L("Fondateur et CEO", "Founder & CEO"),
    place: "Marday Technologies Group, N'Djamena",
    start: "2026",
    description: L(
      "Je dirige la stratégie et la technologie du groupe. Reelix est en ligne, CargoPilot en construction et Marday Academy en préparation.",
      "I lead the group's strategy and technology. Reelix is live, CargoPilot is under construction and Marday Academy is in preparation.",
    ),
    order: 0,
  },
  {
    kind: "work",
    title: L("Chargé des affaires extérieures", "External affairs officer"),
    place: "ASEEST/D, Douala",
    start: "2026",
    description: L(
      "Je représente l'association des élèves, étudiants et stagiaires tchadiens de Douala auprès de ses partenaires, et j'ai conçu son site officiel.",
      "I represent the association of Chadian pupils, students and interns in Douala with its partners, and I designed its official website.",
    ),
    order: 1,
  },
  {
    kind: "work",
    title: L("Développeur Full Stack freelance", "Freelance Full Stack Developer"),
    place: "Douala",
    start: "2023",
    end: "2026",
    description: L(
      "Sites et applications web pour des associations et des petites entreprises.",
      "Websites and web apps for non-profits and small businesses.",
    ),
    order: 2,
  },
];

/** Photos de départ (dossier public/galerie) — légendes modifiables dans l'admin. */
export const SEED_GALLERY: Infer<typeof galleryV>[] = [
  ["code-nuit", "Late-night coding sur ASEEST/D", "Late-night coding on ASEEST/D"],
  ["portrait-canape", "Prêt pour le prochain défi", "Ready for the next challenge"],
  ["focus-tablette", "Concentré sur un nouveau projet", "Focused on a new project"],
  ["reflexion", "Réfléchir avant de coder", "Think first, code second"],
  ["export-pdf", "L'export PDF prend forme", "The PDF export takes shape"],
  ["salon-bleu", "Douala, entre deux sprints", "Douala, between two sprints"],
  ["detente", "Une pause, puis on repart", "A short break, then back at it"],
].map(([file, fr, en], order) => ({
  staticImage: `/galerie/${file}.webp`,
  caption: L(fr, en),
  published: true,
  order,
}));
