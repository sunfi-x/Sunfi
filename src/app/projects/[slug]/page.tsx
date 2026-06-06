import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Code, ExternalLink, Calendar, Server } from "lucide-react";
import { fetchProjectBySlug, fetchAllProjectSlugs } from "@/sanity/lib/fetchers";
import { urlFor } from "@/sanity/lib/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

export const revalidate = 60;

// ─── Static params ─────────────────────────────────────────────────────────────

export async function generateStaticParams() {
  const slugs = await fetchAllProjectSlugs();
  return slugs.map(({ slug }) => ({ slug }));
}

// ─── Metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Sunfi Projects`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      ...(project.mainImage
        ? { images: [{ url: urlFor(project.mainImage).width(1200).url() }] }
        : {}),
    },
  };
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default async function ProjectDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);

  if (!project) notFound();

  return (
    <div className="container mx-auto px-4 max-w-4xl py-12">
      <Link
        href="/projects"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-[#D90429] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Projects
      </Link>

      <div className="mb-12">
        <div className="flex flex-wrap gap-4 items-center mb-6">
          {project.isFeatured && (
            <span className="px-3 py-1 bg-white/5 rounded text-sm text-[#D90429] border border-[#D90429]/20 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> Featured
            </span>
          )}
          {project.techStack && project.techStack.length > 0 && (
            <span className="px-3 py-1 bg-white/5 rounded text-sm text-gray-300 border border-gray-800 flex items-center gap-2">
              <Server className="w-4 h-4" />
              {project.techStack.slice(0, 2).join(", ")}
            </span>
          )}
        </div>

        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight text-white">
          {project.title}
        </h1>

        {project.shortDescription && (
          <p className="text-xl text-gray-400 leading-relaxed mb-8">
            {project.shortDescription}
          </p>
        )}

        <div className="flex gap-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-md hover:bg-gray-200 transition-colors"
            >
              <Code className="w-5 h-5" /> View Source
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 glass text-white font-semibold rounded-md hover:bg-white/5 transition-colors border-[#D90429]/30"
            >
              <ExternalLink className="w-5 h-5" /> Live Demo
            </a>
          )}
        </div>
      </div>

      {/* Cover image */}
      {project.mainImage?.asset?._ref ? (
        <div className="w-full rounded-2xl mb-16 overflow-hidden border border-gray-800">
          <Image
            src={urlFor(project.mainImage).width(900).height(400).fit("crop").url()}
            alt={project.title}
            width={900}
            height={400}
            className="w-full h-auto"
            priority
          />
        </div>
      ) : (
        <div className="w-full h-64 md:h-[400px] bg-[#1a1a1a] rounded-2xl mb-16 overflow-hidden relative border border-gray-800 flex items-center justify-center">
          <span className="text-gray-500 tracking-widest uppercase">
            Project Cover Image
          </span>
        </div>
      )}

      <div className="space-y-16">
        {project.problem && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#D90429] rounded-full inline-block" />
              The Problem
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.problem}
            </p>
          </section>
        )}

        {project.solution && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#D90429] rounded-full inline-block" />
              The Solution
            </h2>
            <p className="text-lg text-gray-300 leading-relaxed">
              {project.solution}
            </p>
          </section>
        )}

        {project.techStack && project.techStack.length > 0 && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#D90429] rounded-full inline-block" />
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-3">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-black/50 border border-gray-800 text-gray-200 rounded-lg shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}

        {project.challenges && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#D90429] rounded-full inline-block" />
              Challenges Overcome
            </h2>
            <div className="glass p-8 rounded-2xl border-l-4 border-l-[#D90429]">
              <p className="text-lg text-gray-300 leading-relaxed">
                {project.challenges}
              </p>
            </div>
          </section>
        )}

        {project.impact && (
          <section>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-1 bg-[#D90429] rounded-full inline-block" />
              Impact &amp; Results
            </h2>
            <div className="bg-[#D90429]/10 border border-[#D90429]/30 p-8 rounded-2xl">
              <p className="text-xl font-medium text-white leading-relaxed">
                {project.impact}
              </p>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
