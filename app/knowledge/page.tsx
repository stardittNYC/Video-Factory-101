import type { Metadata } from "next";
import { KnowledgePageView } from "@/components/KnowledgePageView";

export const metadata: Metadata = {
  title: "Knowledge — Video Factory 101",
};

export default function KnowledgePage() {
  return <KnowledgePageView />;
}
