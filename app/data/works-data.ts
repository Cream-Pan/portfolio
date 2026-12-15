import { worksList, type WorkItem } from "./portfolioData";

export type { WorkItem };

export const projects: Record<string, WorkItem> = Object.fromEntries(
  worksList.map((work) => [work.slug, work])
);
