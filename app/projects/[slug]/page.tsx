import { notFound } from "next/navigation";
import CaseStudyLayout from "../_components/CaseStudyLayout";
import { nextflowData, orbytData, havenData } from "./data";
import { Metadata } from "next";

// Define the valid slugs
const projects = {
  nextflow: nextflowData,
  orbyt: orbytData,
  haven: havenData,
};

type Props = {
  params: Promise<{ slug: string }>;
};

// Next.js App Router: Generate static params for the build
export async function generateStaticParams() {
  return Object.keys(projects).map((slug) => ({
    slug,
  }));
}

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const project = projects[resolvedParams.slug as keyof typeof projects];
  
  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.hero.title} | Case Study`,
    description: project.hero.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const projectData = projects[resolvedParams.slug as keyof typeof projects];

  if (!projectData) {
    notFound();
  }

  return <CaseStudyLayout data={projectData} />;
}
