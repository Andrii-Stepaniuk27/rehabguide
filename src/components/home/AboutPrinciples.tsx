import Link from "next/link";
import {
  ArrowIcon,
  ChatIcon,
  CheckIcon,
  GlobeIcon,
  ShieldIcon,
} from "./Icons";

const PRINCIPLES = [
  {
    title: "Зрозуміло",
    description: "Пишемо простою мовою і пояснюємо професійні терміни.",
    icon: ChatIcon,
  },
  {
    title: "Доказово",
    description:
      "Спираємося на клінічні настанови й наукові дослідження та вказуємо джерела.",
    icon: ShieldIcon,
  },
  {
    title: "Доступно",
    description: "Безкоштовно, українською, зручно з телефона.",
    icon: GlobeIcon,
  },
  {
    title: "Прозоро",
    description:
      "У кожного матеріалу — автор, рецензент (якщо потрібна фахова перевірка), дати публікації й останнього перегляду та джерела.",
    icon: CheckIcon,
  },
] as const;

export function AboutPrinciples() {
  return (
    <section
      id="pro-nas"
      className="rg-section bg-white"
      aria-labelledby="about-title"
    >
      <div className="rg-wrap grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)] lg:gap-16">
        <div>
          <span className="inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-brand)]">
            Про RehabGuide
          </span>
          <h2 id="about-title" className="mt-[14px]">
            Принципи, на яких тримається платформа
          </h2>
          <p className="mt-[18px] mb-5 text-[17px] leading-[1.6] text-[var(--rg-warn-text)]">
            RehabGuide — українськомовна освітня платформа про фізичну терапію
            та реабілітацію. Ми пояснюємо складне простими словами і не
            замінюємо консультацію фахівця.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-1">
            <Link
              href="/about"
              className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
            >
              Про проєкт
              <ArrowIcon
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </Link>
            <Link
              href="/about/editorial-policy"
              className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
            >
              Редакційна політика
              <ArrowIcon
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
          {PRINCIPLES.map((item) => {
            const ItemIcon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-start gap-4 border-t border-[var(--rg-border)] py-5 md:py-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--rg-teal-bg)] text-[var(--rg-brand)]">
                  <ItemIcon size={22} />
                </span>
                <div>
                  <h3 className="m-0 text-[18px] font-semibold text-[var(--rg-navy)]">
                    {item.title}
                  </h3>
                  <p className="mt-[6px] text-[15px] leading-[1.55] text-[var(--rg-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

