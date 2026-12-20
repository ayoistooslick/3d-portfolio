import { ReactNode } from "react";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const tag = (title: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-semibold">{title.slice(0, 2)}</span>,
});

const STACK = {
  next: tag("Next.js"),
  react: tag("React"),
  typescript: tag("TypeScript"),
  javascript: tag("JavaScript"),
  node: tag("Node.js"),
  postgres: tag("PostgreSQL"),
  supabase: tag("Supabase"),
  godot: tag("Godot"),
  python: tag("Python"),
  tailwind: tag("Tailwind CSS"),
  docker: tag("Docker"),
  vercel: tag("Vercel"),
  paystack: tag("Paystack"),
};

const ProjectLinks = ({ live, github }: { live?: string; github?: string }) => (
  <div className="my-5 flex flex-wrap gap-3">
    {live && live !== "#" && (
      <Link href={live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground">
        Live project <ArrowUpRight className="h-4 w-4" />
      </Link>
    )}
    {github && (
      <Link href={github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm">
        Source code <ArrowUpRight className="h-4 w-4" />
      </Link>
    )}
  </div>
);

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: ReactNode;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "lintel",
    category: "Debate tournament management",
    title: "Lintel",
    src: "",
    screenshots: [],
    skills: {
      frontend: [STACK.next, STACK.react, STACK.typescript, STACK.tailwind],
      backend: [STACK.node, STACK.postgres, STACK.paystack, STACK.vercel],
    },
    live: "https://lintel.goldens.dev",
    github: "https://github.com/ayoistooslick/lintel",
    content: (
      <div className="space-y-5">
        <TypographyP className="text-xl">A hosted tournament management platform built around the workflow of debate tabulation.</TypographyP>
        <p className="font-mono text-muted-foreground">Lintel brings tournament setup, teams, institutions, adjudicators, venues, motions, round draws and standings into one workspace. It builds on Tabbycat and adds a guided assistant for tab masters, plus plan-based access and Paystack billing.</p>
        <ProjectLinks live="https://lintel.goldens.dev" github="https://github.com/ayoistooslick/lintel" />
      </div>
    ),
  },
  {
    id: "plainscript",
    category: "Programming language",
    title: "PlainScript",
    src: "",
    screenshots: [],
    skills: {
      frontend: [STACK.javascript, STACK.typescript, STACK.next, STACK.react],
      backend: [STACK.node, STACK.python],
    },
    live: "https://ayoistooslick.github.io/plainscript",
    github: "https://github.com/ayoistooslick/plainscript",
    content: (
      <div className="space-y-5">
        <TypographyP className="text-xl">A small programming language designed to make the basics easier to read and learn.</TypographyP>
        <p className="font-mono text-muted-foreground">PlainScript (pln) has its own syntax, documentation, lessons, quizzes and an interactive playground. The project explores language design alongside the developer tooling needed to teach it.</p>
        <ProjectLinks live="https://ayoistooslick.github.io/plainscript" github="https://github.com/ayoistooslick/plainscript" />
      </div>
    ),
  },
  {
    id: "palim",
    category: "Learning game · Android",
    title: "PALIM",
    src: "",
    screenshots: [],
    skills: {
      frontend: [STACK.godot],
      backend: [STACK.supabase],
    },
    live: "#",
    content: (
      <div className="space-y-5">
        <TypographyP className="text-xl">A gamified WAEC study experience built around a world students can explore.</TypographyP>
        <p className="font-mono text-muted-foreground">PALIM turns subject revision into a Nigerian-life-inspired 2D adventure, with topic levels, quizzes, characters and progress tracking. It is designed as a more playful alternative to a conventional question-bank app.</p>
      </div>
    ),
  },
  {
    id: "deyra",
    category: "People & services discovery",
    title: "Deyra",
    src: "",
    screenshots: [],
    skills: {
      frontend: [STACK.next, STACK.react, STACK.typescript, STACK.tailwind],
      backend: [STACK.node, STACK.postgres],
    },
    live: "#",
    content: (
      <div className="space-y-5">
        <TypographyP className="text-xl">A lightweight way to discover people and services without forcing everyone through a signup wall.</TypographyP>
        <p className="font-mono text-muted-foreground">Deyra focuses on public profiles, simple discovery and a Work Score that helps visitors understand what someone offers. The goal is to make finding useful people and services feel direct rather than like another social network.</p>
      </div>
    ),
  },
];

export default projects;
