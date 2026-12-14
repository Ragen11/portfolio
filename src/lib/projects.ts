import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectCategory = "Data & AI" | "Frontend" | "UI/UX";

export interface ProjectMeta {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  tags: string[];
  role: string;
  period: string;
  highlight: string;
  summary: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  figmaUrl?: string;
  image?: string;
  order: number;
}

export interface ProjectWithContent extends ProjectMeta {
  content: string;
}

const PROJECTS_DIR = path.join(process.cwd(), "content", "projects");

export function getAllProjects(): ProjectMeta[] {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  const files = fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith(".mdx"));

  const projects = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), "utf8");
    const { data } = matter(raw);

    return {
      slug,
      title: String(data.title ?? slug),
      subtitle: String(data.subtitle ?? ""),
      category: (data.category as ProjectCategory) ?? "Frontend",
      tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
      role: String(data.role ?? ""),
      period: String(data.period ?? ""),
      highlight: String(data.highlight ?? ""),
      summary: String(data.summary ?? ""),
      techStack: Array.isArray(data.techStack) ? data.techStack.map(String) : [],
      githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
      liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
      figmaUrl: data.figmaUrl ? String(data.figmaUrl) : undefined,
      image: data.image ? String(data.image) : undefined,
      order: Number(data.order ?? 99),
    };
  });

  return projects.sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): ProjectWithContent | null {
  const filePath = path.join(PROJECTS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: String(data.title ?? slug),
    subtitle: String(data.subtitle ?? ""),
    category: (data.category as ProjectCategory) ?? "Frontend",
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    role: String(data.role ?? ""),
    period: String(data.period ?? ""),
    highlight: String(data.highlight ?? ""),
    summary: String(data.summary ?? ""),
    techStack: Array.isArray(data.techStack) ? data.techStack.map(String) : [],
    githubUrl: data.githubUrl ? String(data.githubUrl) : undefined,
    liveUrl: data.liveUrl ? String(data.liveUrl) : undefined,
    figmaUrl: data.figmaUrl ? String(data.figmaUrl) : undefined,
    image: data.image ? String(data.image) : undefined,
    order: Number(data.order ?? 99),
    content,
  };
}
