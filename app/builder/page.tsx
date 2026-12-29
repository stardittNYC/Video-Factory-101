import type { Metadata } from "next";
import { BuilderWorkspace } from "@/components/BuilderWorkspace";

export const metadata: Metadata = {
  title: "Builder — Video Factory 101",
};

export default function BuilderPage() {
  return <BuilderWorkspace />;
}
