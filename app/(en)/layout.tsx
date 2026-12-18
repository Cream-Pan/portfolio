import { RootDocument } from "@/app/components/RootDocument";
import { buildSiteMetadata } from "@/app/lib/metadata";

export const metadata = buildSiteMetadata("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
