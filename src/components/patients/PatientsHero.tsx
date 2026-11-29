import Link from "next/link";
import { ChevronIcon, InfoIcon } from "./PatientsIcons";

const TOC_ITEMS = [
  { num: 1, label: "Знайомство з реабілітацією", href: "#start" },
  { num: 2, label: "Підготовка до консультації", href: "#consultation" },
  { num: 3, label: "Захворювання та стани", href: "#conditions" },
  { num: 4, label: "Як користуватися бібліотекою вправ", href: "#exercises" },
  { num: 5, label: "Родичам: як підтримати", href: "#family" },
] as const;

export function PatientsHero() {
  return (
    <section
      className="pb-14 md:pb-20"
      aria-labelledby="p-title"
    >
      <div className="rg-wrap">
        <nav className="pt-4" aria-label="Навігаційний ланцюжок">
          <ol className="m-0 flex list-none flex-wrap items-center gap-1 p-0 text-[14px] text-[var(--rg-text-muted)]">
            <li className="inline-flex items-center gap-1">
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
              >
                Головна
              </Link>
              <ChevronIcon
                size={16}
                className="text-[var(--rg-text-disabled)]"
              />
            </li>
            <li className="inline-flex items-center gap-1">
              <span aria-current="page">Пацієнтам</span>
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-brand)]">
              <i
                className="h-2 w-2 rounded-full bg-[var(--rg-teal)]"
                aria-hidden="true"
              />
              Пацієнтам і родичам
            </span>

            <h1
              id="p-title"
              className="mt-3 text-[34px] leading-[1.12] md:mt-[18px] md:text-[42px] md:leading-[1.06] lg:text-[50px]"
            >
              З чого почати, якщо попереду реабілітація
            </h1>

            <p className="mt-[14px] max-w-[620px] text-[17px] leading-[1.6] text-[var(--rg-warn-text)] md:mt-5 md:text-[19px]">
              Ця сторінка допоможе зорієнтуватися: що таке фізична терапія, як
              підготуватися до консультації та де на платформі шукати потрібні
              матеріали.
            </p>

            <div
              role="note"
              className="mt-7 flex max-w-[620px] items-start gap-3 rounded-[12px] bg-[var(--rg-teal-bg)] px-4 py-[14px] text-[14px] leading-[1.55] text-[#24435C] md:px-5 md:py-4 md:text-[15px]"
            >
              <InfoIcon
                size={18}
                className="mt-[2px] text-[var(--rg-brand)]"
              />
              <span>
                Сторінка має освітній характер. Вона не замінює консультацію
                лікаря чи фізичного терапевта і не є планом лікування.
              </span>
            </div>
          </div>

          <nav
            className="rounded-[16px] border border-[var(--rg-border)] bg-white px-[18px] pt-[18px] pb-[6px] md:px-6 md:pt-[22px] md:pb-[10px]"
            aria-labelledby="toc-title"
          >
            <p
              id="toc-title"
              className="mb-[6px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-text-muted)]"
            >
              На цій сторінці
            </p>
            <ol className="m-0 list-none p-0">
              {TOC_ITEMS.map((item, idx) => (
                <li
                  key={item.href}
                  className={
                    idx > 0 ? "border-t border-[var(--rg-border-inner)]" : ""
                  }
                >
                  <a
                    href={item.href}
                    className="flex min-h-[56px] items-center gap-[14px] text-[16px] font-medium leading-[1.35] text-[var(--rg-navy)] hover:text-[var(--rg-brand)]"
                  >
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--rg-teal-bg)] text-[15px] font-semibold text-[var(--rg-brand)]">
                      {item.num}
                    </span>
                    <span>{item.label}</span>
                    <ChevronIcon
                      size={18}
                      className="ml-auto text-[var(--rg-text-disabled)]"
                    />
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </section>
  );
}

