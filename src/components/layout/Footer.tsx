import Link from "next/link";

/* ----------------------------------------------------------------
   Footer — затверджений дизайн v4.1
   Однаковий у home.html і patients.html (вміст ідентичний).
   Структура:
     rg-foot-grid: brand (ширша колонка) + 3 nav-колонки
       → tablet: 3 колонки, brand — span 3
       → mobile:  2 колонки, brand — span 2
     rg-foot-legal: освітній дисклеймер
     rg-foot-bottom: copyright рядок
   ---------------------------------------------------------------- */

const NAV_SECTIONS = [
  {
    label: "Розділи",
    ariaLabel: "Розділи",
    links: [
      { title: "Пацієнтам", href: "/patients" },
      { title: "Вправи", href: "/exercises" },
      { title: "Захворювання", href: "/conditions" },
      { title: "База знань", href: "/knowledge" },
      { title: "Фахівцям", href: "/professionals" },
      { title: "Студентам", href: "/students" },
      { title: "Словник", href: "/glossary" },
    ],
  },
  {
    label: "Проєкт",
    ariaLabel: "Про проєкт",
    links: [
      { title: "Про проєкт", href: "/about" },
      { title: "Редакційна політика", href: "/about/editorial-policy" },
      { title: "Контакти", href: "/contacts" },
    ],
  },
  {
    label: "Правова інформація",
    ariaLabel: "Правова інформація",
    links: [
      { title: "Політика конфіденційності", href: "/privacy" },
      { title: "Медичне застереження", href: "/medical-disclaimer" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-[var(--rg-border)] bg-white pt-14 pb-7">
      <div className="rg-wrap">

        {/* ── Основна сітка ── */}
        {/*
          Desktop (≥1024):  [1.6fr] [1fr] [1fr] [1fr]  — 4 колонки
          Tablet (768–1023): [1fr]   [1fr] [1fr]        — brand span-3
          Mobile (<768):    [1fr]   [1fr]               — brand span-2
        */}
        <div className="
          grid gap-10
          grid-cols-2
          md:grid-cols-3
          lg:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]
        ">

          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <Link
              href="/"
              aria-label="RehabGuide — на головну"
              className="inline-flex min-h-[44px] items-center gap-[10px] text-[20px] font-semibold tracking-[-0.02em] text-[var(--rg-navy)] hover:text-[var(--rg-navy)]"
            >
              <svg
                width="30"
                height="30"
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
            <p className="mt-[14px] max-w-[340px] text-[15px] leading-[1.55] text-[var(--rg-text-secondary)]">
              Освітня платформа про фізичну терапію, реабілітацію та відновлення
              руху. Зрозуміло. Доказово. Доступно.
            </p>
          </div>

          {/* Nav-колонки */}
          {NAV_SECTIONS.map((section) => (
            <nav key={section.label} aria-label={section.ariaLabel}>
              <h2 className="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-text-muted)]">
                {section.label}
              </h2>
              <ul className="m-0 flex list-none flex-col p-0">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[44px] items-center text-[15px] text-[var(--rg-text)] hover:text-[var(--rg-brand)]"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ── Юридичний дисклеймер ── */}
        <div className="mt-10 flex items-start gap-3 rounded-[12px] bg-[var(--rg-bg)] px-5 py-4 text-[13px] leading-[1.55] text-[var(--rg-warn-text)]">
          {/* Info-іконка */}
          <svg
            className="ic mt-px shrink-0 text-[var(--rg-brand)]"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 16v-4" />
            <path d="M12 8h.01" />
          </svg>
          <span>
            Матеріали RehabGuide мають освітній характер і не замінюють
            консультацію лікаря чи фізичного терапевта. Коли потрібна
            невідкладна допомога — на сторінці{" "}
            <Link
              href="/medical-disclaimer"
              className="underline underline-offset-[3px]"
            >
              «Медичне застереження»
            </Link>
            .
          </span>
        </div>

        {/* ── Копірайт-рядок ── */}
        <div className="mt-5 flex flex-col gap-[6px] text-[13px] text-[var(--rg-text-muted)] md:flex-row md:justify-between md:gap-6">
          <span>© 2026 RehabGuide</span>
          <span>Освітній проєкт українською мовою</span>
        </div>

      </div>
    </footer>
  );
}

