import Link from "next/link";
import {
  ArrowIcon,
  BoneIcon,
  BrainIcon,
  ChevronIcon,
  GridIcon,
  PulseIcon,
} from "./Icons";

const DIRECTIONS = [
  {
    href: "/conditions/orthopedics",
    title: "Ортопедія",
    description: "Суглоби, м’язи, зв’язки та хребет.",
    iconBg: "#D7EBEA",
    icon: BoneIcon,
    label: "Приклади станів",
    linkLabel: "Усі стани напрямку",
    items: [
      { label: "Біль у попереку", href: "/conditions/orthopedics/low-back-pain" },
      {
        label: "Остеоартрит колінного суглоба",
        href: "/conditions/orthopedics/knee-osteoarthritis",
      },
      { label: "Біль у плечі", href: "/conditions/orthopedics/shoulder-pain" },
    ],
  },
  {
    href: "/conditions/neurology",
    title: "Неврологія",
    description: "Головний і спинний мозок, периферичні нерви.",
    iconBg: "#DCE6F0",
    icon: BrainIcon,
    label: "Приклади станів",
    linkLabel: "Усі стани напрямку",
    items: [
      { label: "Інсульт", href: "/conditions/neurology/stroke" },
      {
        label: "Хвороба Паркінсона",
        href: "/conditions/neurology/parkinsons-disease",
      },
      {
        label: "Розсіяний склероз",
        href: "/conditions/neurology/multiple-sclerosis",
      },
    ],
  },
  {
    href: "/conditions/cardiorespiratory",
    title: "Кардіореспіраторна реабілітація",
    description: "Серце, судини та дихальна система.",
    iconBg: "#F6E3DF",
    icon: PulseIcon,
    label: "Приклади станів",
    linkLabel: "Усі стани напрямку",
    items: [
      {
        label: "Хронічне обструктивне захворювання легень",
        href: "/conditions/cardiorespiratory/copd",
      },
      {
        label: "Серцева недостатність",
        href: "/conditions/cardiorespiratory/heart-failure",
      },
      {
        label: "Ішемічна хвороба серця",
        href: "/conditions/cardiorespiratory/coronary-heart-disease",
      },
    ],
  },
  {
    href: "/conditions/other",
    title: "Інші напрямки",
    description: "Напрямки, що об’єднують різні стани за віком або контекстом.",
    iconBg: "#F2E9D8",
    icon: GridIcon,
    label: "Підрозділи",
    linkLabel: "Усі напрямки",
    items: [
      {
        label: "Педіатрична реабілітація",
        href: "/conditions/other/pediatrics",
      },
      {
        label: "Геріатрична реабілітація",
        href: "/conditions/other/geriatrics",
      },
      {
        label: "Онкологічна реабілітація",
        href: "/conditions/other/oncology",
      },
    ],
  },
] as const;

const SCENARIOS = [
  { label: "Після операцій", href: "/conditions?scenario=after-surgery" },
  { label: "Після травм", href: "/conditions?scenario=after-injury" },
  {
    label: "Після тривалої госпіталізації",
    href: "/conditions?scenario=after-hospital",
  },
  { label: "Повернення до спорту", href: "/conditions?scenario=return-to-sport" },
] as const;

export function DirectionsConditions() {
  return (
    <section
      id="napryamky"
      className="rg-section"
      aria-labelledby="dir-title"
    >
      <div className="rg-wrap">
        <div className="mb-7 flex flex-col items-start justify-between gap-2 md:mb-10 md:flex-row md:items-end md:gap-6">
          <div>
            <h2 id="dir-title">Напрямки реабілітації та захворювання</h2>
            <p className="mt-3 max-w-[600px] text-[16px] text-[var(--rg-text-secondary)] md:text-[17px]">
              Від загального до конкретного: напрямок → стан → ваша ситуація.
              Для кожного стану — пояснення, етапи відновлення та вправи.
            </p>
          </div>
          <Link
            href="/conditions"
            className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
          >
            Каталог захворювань
            <ArrowIcon
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-[3px]"
            />
          </Link>
        </div>

        <div className="-mx-5 grid snap-x snap-mandatory auto-cols-[84%] grid-flow-col gap-3 overflow-x-auto px-5 pb-2 [scroll-padding:0_20px] [scrollbar-width:none] md:mx-0 md:grid-flow-row md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {DIRECTIONS.map((dir) => {
            const DirIcon = dir.icon;
            return (
              <article
                key={dir.href}
                className="relative flex snap-start flex-col gap-3 overflow-hidden rounded-[16px] border border-[var(--rg-border)] bg-white p-5 text-[var(--rg-text)] md:p-6"
              >
                <div className="flex items-center gap-[14px]">
                  <span
                    className="inline-flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[14px] text-[var(--rg-brand)]"
                    style={{ backgroundColor: dir.iconBg }}
                  >
                    <DirIcon size={26} />
                  </span>
                  <h3 className="m-0 min-w-0 text-[19px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--rg-navy)] [hyphens:auto] [overflow-wrap:break-word]">
                    <Link
                      href={dir.href}
                      className="inline-flex min-h-[44px] items-center text-[var(--rg-navy)] hover:text-[var(--rg-brand)]"
                    >
                      {dir.title}
                    </Link>
                  </h3>
                </div>

                <p className="m-0 text-[15px] leading-[1.55] text-[var(--rg-text-secondary)]">
                  {dir.description}
                </p>

                <p className="mt-[6px] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-text-muted)]">
                  {dir.label}
                </p>

                <ul className="m-0 list-none border-t border-[var(--rg-border-inner)] p-0">
                  {dir.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="flex min-h-[44px] items-center justify-between gap-3 border-b border-[var(--rg-border-inner)] text-[15px] font-medium text-[var(--rg-navy)] hover:text-[var(--rg-brand)]"
                      >
                        {item.label}
                        <ChevronIcon
                          size={16}
                          className="text-[var(--rg-text-disabled)]"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={dir.href}
                  className="group mt-auto inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
                >
                  {dir.linkLabel}
                  <ArrowIcon
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-[3px]"
                  />
                </Link>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-[16px] border border-dashed border-[var(--rg-border-mid)] bg-white px-[18px] py-4 md:px-6 md:py-[18px]">
          <span className="mr-1 text-[14px] font-semibold text-[var(--rg-navy)]">
            Шукаєте за ситуацією?
          </span>
          <div className="flex min-w-0 flex-wrap gap-2">
            {SCENARIOS.map((scen) => (
              <Link
                key={scen.href}
                href={scen.href}
                className="inline-flex h-11 items-center gap-[6px] rounded-[10px] bg-[var(--rg-teal-bg)] px-[14px] text-[14px] font-medium whitespace-nowrap text-[var(--rg-navy)] transition-colors duration-150 hover:bg-[var(--rg-teal-bg-mid)] hover:text-[var(--rg-navy)]"
              >
                {scen.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

