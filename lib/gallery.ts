export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectRecord {
  id: number;
  title: string;
  description: string;
  tech: string[];
  link: string;
  github: string;
  categories?: string[];
  category?: string;
  visible?: boolean;
  images?: Array<string | GalleryImage>;
}

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  location?: string;
  date?: string;
  categories: string[];
  tech: string[];
  link?: string;
  github?: string;
  images: GalleryImage[];
  featured?: boolean;
  /** Desktop editorial bento span hint */
  bentoSpan?: "wide" | "tall" | "standard";
}

export interface HighlightCategory {
  id: string;
  label: string;
  shortLabel: string;
  cover: string;
  ringActive?: boolean;
}

export const PROFILE_META = {
  name: "Jikesh",
  fullName: "Jikesh Lo Tamang",
  handle: "jiikeeesh",
  role: "CS Student • Full-Stack Developer & Visual Creator",
  location: "Lalitpur, Nepal",
  avatar: "/api/media/profile-avatar",
  heroPortrait: "/api/media/profile-avatar",
  bio: "Bridging logic and visual storytelling. Building scalable Next.js applications & polished digital experiences.",
  email: "info@jikeshlotamang.com.np",
  instagram: "https://www.instagram.com/jiikeeesh/",
  github: "https://github.com/jiikeeesh",
  stats: [
    { label: "Years", value: "5+" },
    { label: "Focus", value: "Code + UI" },
  ],
};

export const PORTRAIT_LIGHTBOX_ITEM: ShowcaseItem = {
  id: "portrait-jikesh",
  title: PROFILE_META.fullName,
  subtitle: "Developer & Creator",
  description: PROFILE_META.bio,
  location: PROFILE_META.location,
  categories: ["creative"],
  tech: ["Next.js", "React", "TypeScript", "UI/UX"],
  images: [
    {
      src: "/api/media/profile-avatar",
      alt: "Portrait of Jikesh Lo Tamang",
      caption: `${PROFILE_META.fullName} — ${PROFILE_META.location}`,
    },
  ],
};

export const HIGHLIGHT_CATEGORIES: HighlightCategory[] = [
  {
    id: "all",
    label: "All Work",
    shortLabel: "All",
    cover: "/gallery/trekking-ui-showcase.svg",
    ringActive: true,
  },
  {
    id: "code",
    label: "Code & Apps",
    shortLabel: "Code",
    cover: "/gallery/cdash-showcase.svg",
    ringActive: true,
  },
  {
    id: "creative",
    label: "Design & UI",
    shortLabel: "Design",
    cover: "/gallery/quiz-showcase.svg",
    ringActive: true,
  },
];

/**
 * Core projects created by Jikesh.
 * Used as fallback while loading and merged if not yet present in an external DB.
 */
export const FEATURED_PROJECTS: ProjectRecord[] = [
  {
    id: 1,
    title: "Touch Paradise Trekking Site",
    description:
      "A comprehensive trekking website for Touch Paradise, showcasing adventure tours, mountain expeditions, and travel packages with stunning visuals and booking functionality.",
    tech: ["HTML", "CSS", "JavaScript", "Responsive Design", "Photography"],
    link: "https://touchparadise.com.np/",
    github: "#",
    categories: ["code", "creative"],
    visible: true,
  },
  {
    id: 2,
    title: "CDash",
    description:
      "A sleek, responsive dashboard web application built for clean data presentation, fast navigation, and modern UI interactions.",
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    link: "https://cdash-chi.vercel.app/",
    github: "#",
    categories: ["code", "creative"],
    visible: true,
  },
  {
    id: 3,
    title: "Quiz App",
    description:
      "An interactive web quiz application featuring smooth question flows, instant feedback, live score tracking, and a responsive interface.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://quiz-ha8d.vercel.app/",
    github: "#",
    categories: ["code"],
    visible: true,
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "A modern portfolio website showcasing projects with smooth animations, dark mode support, and responsive design.",
    tech: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    link: "http://jikeshlotamang.com.np",
    github: "#",
    categories: ["code", "creative"],
    visible: true,
  },
];

/** Maps projects to uploaded Neon images first, falling back to showcase artwork */
function resolveProjectImages(project: ProjectRecord): GalleryImage[] {
  if (project.images && project.images.length > 0) {
    const normalized: GalleryImage[] = project.images
      .map((entry, idx) => {
        if (typeof entry === "string") {
          const trimmed = entry.trim();
          if (!trimmed) return null;
          return {
            src: trimmed,
            alt: `${project.title} photo ${idx + 1}`,
            caption: project.title,
          };
        }
        return entry;
      })
      .filter((img): img is GalleryImage => img !== null);

    if (normalized.length > 0) return normalized;
  }

  const lowerTitle = project.title.toLowerCase();
  const lowerLink = (project.link || "").toLowerCase();

  if (lowerTitle.includes("cdash") || lowerLink.includes("cdash-chi.vercel.app")) {
    return [
      {
        src: "/gallery/cdash-showcase.svg",
        alt: `${project.title} dashboard interface preview`,
        caption: "CDash — Interactive web dashboard deployed on Vercel",
      },
    ];
  }

  if (lowerTitle.includes("quiz") || lowerLink.includes("quiz-ha8d.vercel.app")) {
    return [
      {
        src: "/gallery/quiz-showcase.svg",
        alt: `${project.title} interactive quiz interface preview`,
        caption: "Quiz App — Real-time interactive quiz experience on Vercel",
      },
    ];
  }

  if (lowerTitle.includes("trek") || lowerTitle.includes("paradise")) {
    return [
      {
        src: "/gallery/trekking-ui-showcase.svg",
        alt: `${project.title} web and mobile UI showcase`,
        caption: "Responsive desktop & mobile experience for Touch Paradise",
      },
      {
        src: "/gallery/himalaya-trek.svg",
        alt: `${project.title} Himalayan expedition visual`,
        caption: "Himalayan expedition visual theme",
      },
    ];
  }

  if (lowerTitle.includes("portfolio")) {
    return [
      {
        src: "/gallery/studio-workspace.svg",
        alt: `${project.title} design and development showcase`,
        caption: "Modern editorial portfolio built with Next.js & Tailwind CSS",
      },
      {
        src: "/api/media/profile-avatar",
        alt: "Portrait of Jikesh Lo Tamang",
        caption: "Visual-first personal brand & mobile-native feed",
      },
    ];
  }

  return [
    {
      src: "/gallery/studio-workspace.svg",
      alt: `${project.title} preview`,
      caption: project.title,
    },
  ];
}

export function normalizeProjectCategories(project: ProjectRecord): string[] {
  if (project.categories && project.categories.length > 0) {
    return project.categories;
  }
  if (project.category) {
    return [project.category];
  }
  return ["code"];
}

export function projectToShowcaseItem(
  project: ProjectRecord,
  index: number
): ShowcaseItem {
  const categories = normalizeProjectCategories(project);
  return {
    id: `project-${project.id}`,
    title: project.title,
    subtitle: categories.includes("creative")
      ? "Web & UI Project"
      : "Web Application",
    description: project.description,
    location:
      project.link && project.link !== "#"
        ? project.link.replace(/^https?:\/\//, "").replace(/\/$/, "")
        : "Web Project",
    categories,
    tech: project.tech || [],
    link: project.link && project.link !== "#" ? project.link : undefined,
    github: project.github && project.github !== "#" ? project.github : undefined,
    images: resolveProjectImages(project),
    featured: true,
    bentoSpan: index === 0 ? "wide" : "standard",
  };
}

/**
 * Builds the showcase strictly from projects returned by /api/projects
 * (managed via /admin/manage-projects).
 */
export function buildUnifiedShowcase(
  apiProjects: ProjectRecord[]
): ShowcaseItem[] {
  return apiProjects.map((p, idx) => projectToShowcaseItem(p, idx));
}
