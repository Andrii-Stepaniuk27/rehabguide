"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";

export interface NavItem {
  label: string;
  href: string;
}

interface MobileMenuProps {
  navItems: readonly NavItem[];
  pathname: string;
  searchHref: string;
}

export function MobileMenu({
  navItems,
  pathname,
  searchHref,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Закриваємо меню при переході на іншу сторінку (у т.ч. через історію браузера)
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (isOpen) {
      setIsOpen(false);
    }
  }

  const closeMenu = useCallback((restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) {
      // Повертаємо фокус після закриття панелі
      requestAnimationFrame(() => {
        buttonRef.current?.focus();
      });
    }
  }, []);

  // Заборона прокручування фону, коли меню відкрите
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Закриття клавішею Escape і повернення фокуса на кнопку меню
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  // Закриття меню при розширенні екрану до desktop (>= 1024px)
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="rg-mobile-menu-panel"
        aria-label={isOpen ? "Закрити меню" : "Меню"}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`inline-flex h-[44px] w-[44px] cursor-pointer items-center justify-center rounded-[12px] border transition-colors duration-150 ${
          isOpen
            ? "border-[var(--rg-teal-bg)] bg-[var(--rg-teal-bg)] text-[var(--rg-navy)]"
            : "border-[var(--rg-border-mid)] bg-white text-[var(--rg-navy)] hover:border-[var(--rg-brand)]"
        }`}
      >
        {isOpen ? (
          <svg
            className="ic"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        ) : (
          <svg
            className="ic"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
          </svg>
        )}
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-x-0 top-[64px] bottom-0 z-40 bg-[var(--rg-scrim)] md:top-[72px]"
            aria-hidden="true"
            onClick={() => closeMenu(true)}
          />

          <div
            id="rg-mobile-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Мобільне меню"
            className="fixed inset-x-0 top-[64px] z-50 max-h-[calc(100dvh-64px)] overflow-y-auto border-t border-[var(--rg-border)] bg-white px-5 pt-2 pb-6 shadow-[var(--rg-shadow-mobile-menu)] md:top-[72px] md:left-auto md:max-h-[calc(100dvh-72px)] md:w-[400px] md:rounded-bl-[16px] md:border-l"
          >
            <nav aria-label="Мобільна навігація">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => closeMenu(false)}
                    className={`flex h-[56px] items-center justify-between border-b border-[var(--rg-border-inner)] text-[17px] font-medium transition-colors duration-150 ${
                      active
                        ? "text-[var(--rg-brand)] hover:text-[var(--rg-brand)]"
                        : "text-[var(--rg-navy)] hover:text-[var(--rg-brand)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <svg
                      className="ic text-[var(--rg-text-disabled)]"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                );
              })}
            </nav>

            <Link
              href={searchHref}
              onClick={() => closeMenu(false)}
              className="mt-6 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] bg-[var(--rg-brand)] px-6 text-[16px] font-semibold leading-none text-white transition-colors duration-150 hover:bg-[var(--rg-brand-hover)] hover:text-white active:bg-[var(--rg-brand-active)]"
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
              <span>Шукати на платформі</span>
            </Link>

            <p className="mt-[14px] text-center text-[13px] text-[var(--rg-text-muted)]">
              Матеріали мають освітній характер
            </p>
          </div>
        </>
      )}
    </div>
  );
}

