"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/Button";
import { Icon } from "@/components/Icons";
import { Logo } from "@/components/Logo";
import { navLinks } from "@/content/site";
import { cn } from "@/lib/cn";

function resolveHref(href: string, pathname: string) {
  if (pathname === "/" && href.startsWith("/#")) return href.slice(1);
  return href;
}

export function Navigation() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[var(--header-height)] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" aria-label="OKEAM home" className="shrink-0 rounded-full">
          <Logo />
        </Link>
        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => {
              const active = link.href === "/adopt" && pathname.startsWith("/adopt");
              return (
                <li key={link.href}>
                  <Link
                    href={resolveHref(link.href, pathname)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "text-sm text-neutral-700 hover:text-ink",
                      active && "font-semibold text-ocean-700",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Button href="/adopt" className="hidden sm:inline-flex">
            Adopt a turtle
          </Button>
          <button
            ref={toggleRef}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border border-neutral-200 text-ink md:hidden"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
      {open ? (
        <nav id={menuId} aria-label="Mobile" className="border-t border-neutral-100 bg-white md:hidden">
          <ul className="flex flex-col px-5 py-2">
            {navLinks.map((link, index) => (
              <li key={link.href} className="border-b border-neutral-100 last:border-b-0">
                <Link
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={resolveHref(link.href, pathname)}
                  className="block py-3 text-base text-ink"
                  onClick={() => setOpenPath(null)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-5 pb-5 sm:hidden">
            <Button href="/adopt" className="w-full">
              Adopt a turtle
            </Button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
