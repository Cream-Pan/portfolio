import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/app/data/works-data";
import { SITE_URL, worksList } from "@/app/data/portfolioData";
import { WorkDetailClient } from "@/app/components/WorkDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return worksList.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    return {};
  }

  const ogImage = project.imagePath || "/icon.png";

  return {
    title: project.title.ja,
    description: project.summary.ja,
    alternates: {
      canonical: `/works/${slug}`,
    },
    openGraph: {
      title: `${project.title.ja} | 石井貴翔 (Takato Ishii)`,
      description: project.summary.ja,
      url: `${SITE_URL}/works/${slug}`,
      type: "article",
      images: [
        {
          url: ogImage,
          alt: project.title.ja,
        },
      ],
    },
    twitter: {
      card: project.imagePath ? "summary_large_image" : "summary",
      title: `${project.title.ja} | 石井貴翔 (Takato Ishii)`,
      description: project.summary.ja,
      images: [ogImage],
    },
  };
}

export default async function WorkDetail({ params }: Props) {
  const { slug } = await params;
  const project = projects[slug];

  if (!project) {
    notFound();
  }

  return <WorkDetailClient project={project} />;
}
