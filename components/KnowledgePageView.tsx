"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { KnowledgePlaybook } from "@/components/KnowledgePlaybook";
import { useStudio } from "@/components/StudioContext";
import { applyKnowledgeToBuilder } from "@/lib/store";
import type { KnowledgeApplyTarget } from "@/lib/types";

export function KnowledgePageView() {
  const router = useRouter();
  const { notify, openLightbox, copyText } = useStudio();

  const handleCopy = useCallback(
    (keyword: string) => {
      void copyText(keyword, "Keyword tersalin");
    },
    [copyText],
  );

  const handleApply = useCallback(
    (
      target: KnowledgeApplyTarget,
      applyId: string | undefined,
      keyword: string,
    ) => {
      const targetStep = applyKnowledgeToBuilder(target, applyId, keyword);
      notify(
        target === "sfx"
          ? "SFX masuk ke Musik custom"
          : target === "pacing"
            ? "Pacing masuk ke aksi scene aktif"
            : targetStep === "scenes"
              ? "Teknik masuk ke Scene aktif"
              : "Teknik masuk ke Produksi",
      );
      router.push("/builder");
    },
    [notify, router],
  );

  return (
    <main className="min-w-0 overflow-x-clip">
      <KnowledgePlaybook
        onCopy={handleCopy}
        onApply={handleApply}
        onOpenPoster={openLightbox}
      />
    </main>
  );
}
