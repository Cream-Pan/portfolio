import { notFound } from "next/navigation";
import { projects } from "@/app/data/works-data";
import { worksList } from "@/app/data/portfolioData";
import { WorkDetailClient } from "@/app/components/WorkDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return worksList.map((work) => ({ slug: work.slug }));
}

export default async function WorkDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return <WorkDetailClient project={project} />;
}
