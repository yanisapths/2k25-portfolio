import { ArchiveScreen } from "@/components/archive/ArchiveScreen";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Yanisa P. | Projects",
  description:
    "A list of projects by Yanisa Poongthaisong — products, experiments, and earlier sites.",
};

export default function ProjectsPage() {
  return <ArchiveScreen />;
}
