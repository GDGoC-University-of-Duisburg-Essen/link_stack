export type InternalToolIcon = "insta-post" | "attendance-list" | "slide-design" | "multi-flasher";

export type InternalTool = {
  id: string;
  name: string;
  description: { de: string; en: string };
  icon: InternalToolIcon;
  sourceUrl: string;
  webAppUrl?: string;
};

export const internalTools: InternalTool[] = [
  {
    id: "insta-post-generator",
    name: "Instagram Post Generator",
    description: {
      de: "Erstellt Instagram-Posts im GDG-Design.",
      en: "Creates Instagram posts in the GDG design.",
    },
    icon: "insta-post",
    sourceUrl: "https://github.com/GDGoC-University-of-Duisburg-Essen/insta-post-generator",
    webAppUrl: "https://gdgoc-university-of-duisburg-essen.github.io/insta-post-generator/",
  },
  {
    id: "attendance-list-generator",
    name: "Attendance List Generator",
    description: {
      de: "Erstellt Anwesenheitslisten für Events.",
      en: "Creates attendance lists for events.",
    },
    icon: "attendance-list",
    sourceUrl: "https://github.com/GDGoC-University-of-Duisburg-Essen/attendance-list-generator",
    webAppUrl: "https://gdgoc-university-of-duisburg-essen.github.io/attendance-list-generator/",
  },
  {
    id: "slides-design-agentic",
    name: "Slide Design",
    description: {
      de: "Skill für Coding-Agents, um neue Folien zu erstellen.",
      en: "Skill for coding agents to create new slides.",
    },
    icon: "slide-design",
    sourceUrl: "https://github.com/GDGoC-University-of-Duisburg-Essen/slides-design-agentic",
  },
  {
    id: "multi-flasher",
    name: "Multi Flasher",
    description: {
      de: "CLI, um ein ISO auf mehrere USB-Sticks zu flashen (für Linux Install Partys).",
      en: "CLI to flash an ISO to multiple USB drives for Linux Install Parties.",
    },
    icon: "multi-flasher",
    sourceUrl: "https://github.com/GDGoC-University-of-Duisburg-Essen/multi-flasher",
  },
];
