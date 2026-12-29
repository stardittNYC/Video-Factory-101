"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { LookbookLibrary } from "@/components/LookbookLibrary";
import { useStudio } from "@/components/StudioContext";
import { applyLookbookToActiveScene } from "@/lib/store";

export function LookbookPageView() {
  const router = useRouter();
  const { notify, openLightbox } = useStudio();

  const handleUseLookbook = useCallback(
    (lookbookId: string, name: string) => {
      applyLookbookToActiveScene(lookbookId);
      notify(`${name} masuk ke scene aktif`);
      router.push("/builder");
    },
    [notify, router],
  );

  return (
    <main className="min-w-0 overflow-x-clip">
      <LookbookLibrary
        onUseLookbook={handleUseLookbook}
        onOpenPoster={openLightbox}
      />
    </main>
  );
}
