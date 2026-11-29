"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MobileMenu, type NavItem } from "./MobileMenu";

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Пацієнтам", href: "/patients" },
  { label: "Вправи", href: "/exercises" },
  { label: "Захворювання", href: "/conditions" },
  { label: "База знань", href: "/knowledge" },
  { label: "Фахівцям", href: "/professionals" },
  { label: "Студентам", href: "/students" },
];

export function Header() {
  const pathname = usePathname() ?? "/";
  const searchHref = pathname === "/" ? "#hero-search" : "/search";

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--rg-border)] bg-white/96">
      <div className="rg-wrap flex h-[64px] items-center gap-2 md:h-[72px] md:gap-3 lg:gap-8">
        <Link
          href="/"
          aria-label="RehabGuide — на головну"
          className="inline-flex min-h-[44px] shrink-0 items-center gap-[10px] text-[19px] font-semibold tracking-[-0.02em] text-[var(--rg-navy)] hover:text-[var(--rg-navy)] md:text-[20px]"
        >
          <svg
            width="34"
            height="34"
            viewBox="0 0 32 32"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="9" fill="#16324F" />
            <path
              d="M8.5 23c3.2 0 5.1-1.9 6.6-5.1 1.6-3.4 3.6-6.9 8.4-7.6"
              fill="none"
              stroke="#2A9D8F"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="23.6" cy="10.2" r="2.7" fill="#E9B44C" />
          </svg>
          <span>
            Rehab<b className="font-semibold text-[var(--rg-brand)]">Guide</b>
          </span>
        </Link>

        <nav
          aria-label="Основна навігація"
          className="mx-auto hidden items-center gap-1 lg:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-[44px] items-center whitespace-nowrap rounded-[10px] px-[14px] text-[15px] font-medium transition-colors duration-150 ${
                  active
                    ? "bg-[var(--rg-teal-bg)] text-[var(--rg-brand)] hover:text-[var(--rg-brand)]"
                    : "text-[var(--rg-navy)] hover:bg-[var(--rg-teal-bg)] hover:text-[var(--rg-navy)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href={searchHref}
          aria-label="Перейти до пошуку"
          className="ml-auto inline-flex h-[44px] w-[44px] shrink-0 items-center justify-center gap-[10px] rounded-[12px] border border-[var(--rg-border-mid)] bg-white text-[14px] font-medium text-[var(--rg-text-mid)] transition-colors duration-150 hover:border-[var(--rg-brand)] hover:text-[var(--rg-navy)] md:w-auto md:pr-[18px] md:pl-[14px] lg:ml-0"
        >
          <svg
            className="ic"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <span className="hidden md:inline">Пошук</span>
        </Link>

        <MobileMenu
          navItems={NAV_ITEMS}
          pathname={pathname}
          searchHref={searchHref}
        />
      </div>
    </header>
  );
}

