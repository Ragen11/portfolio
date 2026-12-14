import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ExternalLink, Figma, Github } from "lucide-react";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";
import { Callout, ImageFrame, MetricGrid } from "@/components/MdxComponents";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Fadhil Ahmad Izzati`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="bg-white pb-24">
      {/* Header Banner */}
      <div className="portfolio-gradient border-b border-zinc-200">
        <div className="mx-auto max-w-4xl px-6 py-14">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 hover:text-zinc-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#383838] px-3.5 py-1 text-xs font-semibold text-white">
              {project.category}
            </span>
            <span className="rounded-full border border-zinc-300 bg-white/80 px-3.5 py-1 text-xs font-medium text-zinc-700">
              {project.role}
            </span>
            <span className="text-xs font-medium text-zinc-500">
              {project.period}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#292929] sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-700 sm:text-lg">
            {project.subtitle}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#292929] px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                Live Demo <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {project.figmaUrl ? (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#292929] px-5 py-2.5 text-xs font-semibold text-white hover:bg-zinc-800"
              >
                <Figma className="h-3.5 w-3.5" /> View Figma Design{" "}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-300 bg-white px-5 py-2.5 text-xs font-semibold text-zinc-800 hover:border-zinc-900"
              >
                <Github className="h-3.5 w-3.5" /> View Repository
              </a>
            ) : null}
          </div>

          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-zinc-300/80 bg-white/80 px-2.5 py-1 text-xs font-medium text-zinc-800"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-4xl px-6 pt-10">
        {project.image ? (
          <ImageFrame
            src={project.image}
            alt={project.title}
            caption={`${project.title} — UI & System Preview`}
          />
        ) : null}

        <div className="mdx-prose">
          <MDXRemote
            source={project.content}
            options={{
              blockJS: false,
              blockDangerousJS: true,
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
            components={{ MetricGrid, Callout, ImageFrame }}
          />
        </div>
      </div>
    </article>
  );
}
