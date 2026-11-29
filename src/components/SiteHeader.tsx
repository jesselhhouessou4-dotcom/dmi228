import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/Logo";
import type { ReactNode } from "react";
import { CustomerNav } from "@/components/CustomerNav";

export function SiteHeader({ right }: { right?: ReactNode }) {
  return (
    <header className="sticky top-0 z-30 border-b bg-brand text-brand-foreground">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <Logo variante="complet" className="shrink-0" />
        </Link>
        <div className="flex shrink-0 items-center gap-1 sm:gap-3">
          {right}
          <CustomerNav />
        </div>
      </div>
    </header>
  );
}
