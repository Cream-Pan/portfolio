import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WorkDetail } from "@/app/components/WorkDetail";
import { getWorkBySlug, worksList } from "@/app/data/portfolioData";
import { buildWorkMetadata } from "@/app/lib/metadata";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return worksList.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildWorkMetadata(slug, "ja");
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const work = getWorkBySlug(slug);
  if (!work) notFound();

  return <WorkDetail work={work} lang="ja" />;
}
