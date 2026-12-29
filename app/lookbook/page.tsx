import type { Metadata } from "next";
import { LookbookPageView } from "@/components/LookbookPageView";

export const metadata: Metadata = {
  title: "Lookbook — Video Factory 101",
};

export default function LookbookPage() {
  return <LookbookPageView />;
}
