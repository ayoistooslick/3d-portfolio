// Skills are kept intentionally limited to tools used across the projects shown here.
export enum SkillNames {
  JS = "js",
  TS = "ts",
  REACT = "react",
  NEXTJS = "nextjs",
  TAILWIND = "tailwind",
  NODEJS = "nodejs",
  POSTGRES = "postgres",
  GIT = "git",
  DOCKER = "docker",
  CLOUDFLARE = "cloudflare",
  LINUX = "linux",
  PYTHON = "python",
  GODOT = "godot",
  SUPABASE = "supabase",
}

export type Skill = {
  id: number;
  name: string;
  label: string;
  shortDescription: string;
  color: string;
  icon: string;
  keyboardIcon?: string;
  keyboardColor?: string;
  shortcut?: string;
};

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

export const SKILLS: Record<SkillNames, Skill> = {
  [SkillNames.JS]: {
    id: 1, name: "js", label: "JavaScript",
    shortDescription: "The language I keep coming back to for web projects.",
    color: "#f7df1e", icon: devicon("javascript"),
    keyboardIcon: "/assets/keyboard/logos/js.svg", keyboardColor: "#e9c900",
  },
  [SkillNames.TS]: {
    id: 2, name: "ts", label: "TypeScript",
    shortDescription: "JavaScript with types and fewer avoidable surprises.",
    color: "#3178c6", icon: devicon("typescript"),
    keyboardIcon: "/assets/keyboard/logos/ts.svg", keyboardColor: "#3178c6",
  },
  [SkillNames.REACT]: {
    id: 3, name: "react", label: "React",
    shortDescription: "Building interfaces from reusable components.",
    color: "#61dafb", icon: devicon("react"),
    keyboardIcon: "/assets/keyboard/logos/react.svg", keyboardColor: "#00bcd4",
  },
  [SkillNames.NEXTJS]: {
    id: 4, name: "nextjs", label: "Next.js",
    shortDescription: "Full-stack React applications and web experiences.",
    color: "#ffffff", icon: devicon("nextjs"),
    keyboardIcon: "/assets/keyboard/logos/nextjs.svg", keyboardColor: "#333537",
  },
  [SkillNames.TAILWIND]: {
    id: 5, name: "tailwind", label: "Tailwind CSS",
    shortDescription: "Fast, consistent interface styling.",
    color: "#38bdf8", icon: devicon("tailwindcss"),
    keyboardIcon: "/assets/keyboard/logos/tailwind.svg", keyboardColor: "#00bfd8",
  },
  [SkillNames.NODEJS]: {
    id: 6, name: "nodejs", label: "Node.js",
    shortDescription: "APIs, tooling and server-side JavaScript.",
    color: "#6cc24a", icon: devicon("nodejs"),
    keyboardIcon: "/assets/keyboard/logos/nodejs.svg", keyboardColor: "#398b35",
  },
  [SkillNames.POSTGRES]: {
    id: 7, name: "postgres", label: "PostgreSQL",
    shortDescription: "Relational data and application persistence.",
    color: "#336791", icon: devicon("postgresql"),
    keyboardIcon: "/assets/keyboard/logos/postgres.svg", keyboardColor: "#146888",
  },
  [SkillNames.GIT]: {
    id: 8, name: "git", label: "Git",
    shortDescription: "Version control, collaboration and shipping changes.",
    color: "#f1502f", icon: devicon("git"),
    keyboardIcon: "/assets/keyboard/logos/git.svg", keyboardColor: "#e84b2c",
  },
  [SkillNames.DOCKER]: {
    id: 9, name: "docker", label: "Docker",
    shortDescription: "Packaging services and keeping environments repeatable.",
    color: "#2496ed", icon: devicon("docker"),
    keyboardIcon: "/assets/keyboard/logos/docker.svg", keyboardColor: "#168bd2",
  },
  [SkillNames.CLOUDFLARE]: {
    id: 10, name: "cloudflare", label: "Cloudflare",
    shortDescription: "DNS, edge services and deployment infrastructure.",
    color: "#f38020", icon: devicon("cloudflare"),
    keyboardIcon: "/assets/keyboard/logos/cloudflare.svg", keyboardColor: "#f38020",
  },
  [SkillNames.LINUX]: {
    id: 11, name: "linux", label: "Linux",
    shortDescription: "The environment behind much of my development work.",
    color: "#ffffff", icon: devicon("linux"),
    keyboardIcon: "/assets/keyboard/logos/linux.svg", keyboardColor: "#333537",
  },
  [SkillNames.PYTHON]: {
    id: 12, name: "python", label: "Python",
    shortDescription: "Scripting and general-purpose programming.",
    color: "#3776ab", icon: devicon("python"),
    keyboardColor: "#3776ab",
  },
  [SkillNames.GODOT]: {
    id: 13, name: "godot", label: "Godot",
    shortDescription: "Building interactive 2D learning experiences.",
    color: "#478cbf", icon: "https://cdn.simpleicons.org/godot/478CBF",
    keyboardColor: "#478cbf",
  },
  [SkillNames.SUPABASE]: {
    id: 14, name: "supabase", label: "Supabase",
    shortDescription: "Backend services, authentication and data.",
    color: "#3ecf8e", icon: "https://cdn.simpleicons.org/supabase/3ECF8E",
    keyboardColor: "#168b63",
  },
};

export type Experience = {
  id: number;
  periods: { start: string; end: string }[];
  title: string;
  company: string;
  description: string[];
  skills: SkillNames[];
};

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    periods: [{ start: "Ongoing", end: "Present" }],
    title: "Independent Developer",
    company: "Personal projects · Open source",
    description: [
      "Building and maintaining Lintel, a tournament management platform for debate events.",
      "Creating PlainScript, a small programming language with documentation and an interactive learning site.",
      "Developing PALIM, a gamified WAEC learning experience, and exploring other software projects.",
      "Mentoring learners through Warri Tech Hub.",
    ],
    skills: [
      SkillNames.JS,
      SkillNames.TS,
      SkillNames.REACT,
      SkillNames.NEXTJS,
      SkillNames.NODEJS,
      SkillNames.POSTGRES,
      SkillNames.GODOT,
      SkillNames.SUPABASE,
    ],
  },
];

export const themeDisclaimers = {
  light: [
    "Light mode is on. Your retinas have been formally notified.",
    "Switching to light mode. Sunglasses are optional, complaints are not.",
    "A rare daylight sighting. Proceed with reasonable brightness.",
    "Light mode activated. The dark theme has left the building.",
    "A little brightness never hurt a stylesheet.",
  ],
  dark: [
    "Back to dark mode. The pixels can relax now.",
    "Dark mode restored. Sensible choice for late-night debugging.",
    "The interface has returned to its natural habitat.",
    "Less glare, more focus. Carry on.",
    "Dark mode is back. Nobody tell the sun.",
  ],
};
