import { WorksIndex } from "@/app/components/WorksIndex";
import { buildWorksMetadata } from "@/app/lib/metadata";

export const metadata = buildWorksMetadata("en");

export default function Page() {
  return <WorksIndex lang="en" />;
}
