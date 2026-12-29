"use client";

import { BookOpen, Clapperboard, Images } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";
import { StudioProvider } from "@/components/StudioContext";

const NAV_ITEMS = [
  { href: "/builder", label: "01 Builder", icon: Clapperboard },
  { href: "/lookbook", label: "02 Lookbook", icon: Images },
  { href: "/knowledge", label: "03 Knowledge", icon: BookOpen },
] as const;

function NavLinks({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Navigasi utama" className="grid h-[46px] grid-cols-3">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const isActive =
          pathname !== null &&
          (pathname === href ||
            pathname.startsWith(`${href}/`) ||
            (href === "/builder" && pathname === "/"));

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex h-full min-h-[44px] items-center justify-center gap-1.5 border-r border-[#111] px-2 text-center text-[0.68rem] font-semibold uppercase tracking-[0.06em] last:border-r-0 ${
              isActive
                ? "bg-[#111] text-white"
                : "bg-white text-[#111] hover:bg-[#f4f4f4]"
            }`}
          >
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{label}</span>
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

export function StudioShell({ children }: { children: ReactNode }) {
  return (
    <StudioProvider>
      <div className="flex min-h-dvh flex-col overflow-x-clip bg-white text-[#111]">
        <header className="sticky top-0 z-40 border-b border-[#111] bg-white">
          <div className="flex min-h-[44px] items-center border-b border-[#111] px-4">
            <Link
              href="/builder"
              className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-bold uppercase tracking-tight"
            >
              Video Factory 101
            </Link>
          </div>
          <Suspense fallback={<NavLinks pathname={null} />}>
            <StudioNav />
          </Suspense>
        </header>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </StudioProvider>
  );
}
