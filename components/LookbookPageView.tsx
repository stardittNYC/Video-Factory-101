"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { LookbookLibrary } from "@/components/LookbookLibrary";
import { useStudio } from "@/components/StudioContext";
import {
  applyLookbookToActiveScene,
  undoLastBuilderChange,
} from "@/lib/store";

export function LookbookPageView() {
  const router = useRouter();
  const { notify, openLightbox } = useStudio();

  const handleUseLookbook = useCallback(
    (lookbookId: string, name: string) => {
      const result = applyLookbookToActiveScene(lookbookId);
      if (result.clearedOutfit) {
        notify(`${name} masuk ke scene aktif, outfit lama dikosongkan`, {
          label: "Undo",
          onClick: () => {
            if (undoLastBuilderChange()) {
              notify("Perubahan dikembalikan");
            }
          },
        });
      } else {
        notify(`${name} masuk ke scene aktif`);
      }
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
