import { RootDocument } from "@/app/components/RootDocument";
import { buildSiteMetadata } from "@/app/lib/metadata";

export const metadata = buildSiteMetadata("ja");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="ja">{children}</RootDocument>;
}
