import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  featuredProjects,
  getAdjacentProjects,
  getFeaturedProjectBySlug,
} from "@/data/projects";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Footer } from "@/components/layout/Footer";
import { CaseStudyContent } from "@/components/case-study/CaseStudyContent";

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return featuredProjects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getFeaturedProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: `${project.title} Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — ${project.subtitle}`,
      description: project.summary,
      images: [{ url: project.heroImage.src }],
    },
  };
}

export default async function WorkCaseStudyPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getFeaturedProjectBySlug(slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <FloatingNav />
      <main id="main-content">
        <CaseStudyContent project={project} prev={prev} next={next} />
      </main>
      <Footer />
    </div>
  );
}
