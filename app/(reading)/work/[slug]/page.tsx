import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EtlCaseStudy } from "@/components/case-study/etl/etl-case-study";
import { PromptFlowCaseStudy } from "@/components/case-study/promptflow/promptflow-case-study";
import { RutoCaseStudy } from "@/components/case-study/ruto/ruto-case-study";
import { SurakshaCaseStudy } from "@/components/case-study/suraksha/suraksha-case-study";
import { SurfCaseStudy } from "@/components/case-study/surf/surf-case-study";
import { CaseStudyCover } from "@/components/case-study/case-study-cover";
import { CaseStudyHeader } from "@/components/case-study/case-study-header";
import { CaseStudyMeta } from "@/components/case-study/case-study-meta";
import { CaseStudyRenderer } from "@/components/case-study/case-study-renderer";
import { NextProject } from "@/components/case-study/next-project";
import {
  getNextProject,
  getProject,
  projects,
} from "@/content/projects";
import { isTodo } from "@/lib/todo";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Case study" };
  }

  const description = !isTodo(project.caseStudy.summary)
    ? project.caseStudy.summary
    : !isTodo(project.shortDescription)
      ? project.shortDescription
      : `${project.title} — ${project.category}`;

  const metadata: Metadata = {
    title: project.title,
    description,
  };

  if (!isTodo(project.cover)) {
    metadata.openGraph = {
      title: project.title,
      description,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt,
        },
      ],
    };
  }

  return metadata;
}

/**
 * Case study reading document. Unified Canvas and Surf Payroll use dedicated
 * composed layouts; other projects use the generic block renderer.
 */
export default async function CaseStudyPage({
  params,
}: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) notFound();

  const next = getNextProject(project.slug);

  if (project.slug === "mobius") {
    return (
      <article>
        <EtlCaseStudy project={project} />
        {next ? <NextProject project={next} /> : null}
      </article>
    );
  }

  if (project.slug === "surf-payroll") {
    return (
      <article>
        <SurfCaseStudy project={project} />
        {next ? <NextProject project={next} /> : null}
      </article>
    );
  }

  if (project.slug === "prompt-as-a-service") {
    return (
      <article>
        <PromptFlowCaseStudy project={project} />
        {next ? <NextProject project={next} /> : null}
      </article>
    );
  }

  if (project.slug === "ruto") {
    return (
      <article>
        <RutoCaseStudy project={project} />
        {next ? <NextProject project={next} /> : null}
      </article>
    );
  }

  if (project.slug === "suraksha-qr") {
    return (
      <article>
        <SurakshaCaseStudy project={project} />
        {next ? <NextProject project={next} /> : null}
      </article>
    );
  }

  return (
    <article>
      <CaseStudyHeader project={project} />
      <CaseStudyMeta project={project} />
      <CaseStudyCover project={project} />
      <CaseStudyRenderer caseStudy={project.caseStudy} />
      {next ? <NextProject project={next} /> : null}
    </article>
  );
}
