"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { StudioProvider } from "@/components/StudioContext";

const NAV_ITEMS = [
  { href: "/builder", label: "01 Builder" },
  { href: "/lookbook", label: "02 Lookbook" },
  { href: "/knowledge", label: "03 Knowledge" },
] as const;

function NavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Navigasi utama" className="grid h-[46px] grid-cols-3">
      {NAV_ITEMS.map(({ href, label }) => {
        const isActive =
          pathname !== null &&
          (pathname === href || pathname.startsWith(`${href}/`));

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-full min-h-[44px] items-center justify-center border-r border-[#111] px-2 text-center text-[0.68rem] font-semibold uppercase tracking-[0.06em] last:border-r-0 ${
              isActive
                ? "bg-[#111] text-white"
                : "bg-white text-[#111] hover:bg-[#f4f4f4]"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function StudioNav() {
  const pathname = usePathname();
  return <NavLinks pathname={pathname} />;
}

function StudioFooter() {
  const pathname = usePathname();
  if (pathname === "/") return null;

  return (
    <footer className="grid border-t border-[#111] md:grid-cols-3">
      <div className="border-b border-[#111] px-4 py-5 text-sm md:border-b-0 md:border-r">
        Video Factory 101
      </div>
      <div className="border-b border-[#111] px-4 py-5 text-sm md:border-b-0 md:border-r">
        AI Video Prompt Builder dan Filmmaking Knowledge 01 sampai 08
      </div>
      <div className="px-4 py-5 text-sm">Studio Raditya</div>
    </footer>
  );
}

export function StudioShell({ children }: { children: ReactNode }) {
  return (
    <StudioProvider>
      <div className="flex min-h-dvh flex-col overflow-x-clip bg-white text-[#111]">
        <header className="sticky top-0 z-40 border-b border-[#111] bg-white">
          <div className="flex h-[45px] items-center justify-between gap-2 border-b border-[#111] px-4">
            <Link
              href="/"
              className="whitespace-nowrap text-sm font-bold uppercase tracking-tight"
            >
              Video Factory 101
            </Link>
            <div className="whitespace-nowrap text-[0.68rem] font-semibold uppercase tracking-[0.08em]">
              Studio Raditya
            </div>
          </div>
          <Suspense fallback={<NavLinks pathname={null} />}>
            <StudioNav />
          </Suspense>
        </header>

        <div className="min-w-0 flex-1">{children}</div>

        <Suspense fallback={null}>
          <StudioFooter />
        </Suspense>
      </div>
    </StudioProvider>
  );
}
