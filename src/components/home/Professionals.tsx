import Link from "next/link";
import {
  ArrowIcon,
  BookIcon,
  ChevronIcon,
  ClipboardIcon,
  ExternalIcon,
  FileIcon,
  GaugeIcon,
} from "./Icons";

const PRO_ITEMS = [
  {
    href: "/professionals/scales-and-tests",
    title: "Функціональні шкали та клінічні тести",
    description: "Огляд інструментів із посиланнями на офіційні джерела.",
    icon: ClipboardIcon,
  },
  {
    href: "/professionals/assessment",
    title: "Інструменти оцінювання",
    description: "Чек-листи та шаблони документації для практики.",
    icon: GaugeIcon,
  },
  {
    href: "/professionals/materials",
    title: "Професійні матеріали",
    description: "Огляди тем для практики та професійного розвитку.",
    icon: BookIcon,
  },
  {
    href: "/professionals/sources",
    title: "Наукові джерела",
    description: "Добірки клінічних настанов і систематичних оглядів за темами.",
    icon: FileIcon,
  },
] as const;

export function Professionals() {
  return (
    <section
      id="fahivtsiam"
      className="pt-16 pb-4 md:pt-20 md:pb-5 lg:pt-24 lg:pb-6"
      aria-labelledby="pro-title"
    >
      <div className="rg-wrap">
        <div className="relative grid grid-cols-1 items-center gap-7 overflow-hidden rounded-[20px] bg-[var(--rg-pro-bg)] px-[22px] py-8 text-white md:gap-10 md:rounded-[24px] md:p-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16 lg:p-16">
          <svg
            className="pointer-events-none absolute -top-[130px] -right-[120px] h-[320px] w-[320px] md:-top-[160px] md:h-[520px] md:w-[520px]"
            viewBox="0 0 520 520"
            aria-hidden="true"
          >
            <circle
              cx="260"
              cy="260"
              r="250"
              fill="none"
              stroke="#fff"
              strokeOpacity=".07"
              strokeWidth="1.5"
            />
            <circle
              cx="260"
              cy="260"
              r="180"
              fill="none"
              stroke="#fff"
              strokeOpacity=".07"
              strokeWidth="1.5"
            />
            <circle
              cx="260"
              cy="260"
              r="110"
              fill="none"
              stroke="#2A9D8F"
              strokeOpacity=".35"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative">
            <span className="inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-teal-light)]">
              Фахівцям
            </span>
            <h2 id="pro-title" className="mt-[14px] text-white">
              Інструменти для професійної практики
            </h2>
            <p className="mt-[18px] mb-8 max-w-[460px] text-[17px] leading-[1.6] text-[var(--rg-pro-lead)]">
              Функціональне оцінювання, клінічні інструменти та наукові джерела
              для фізичних терапевтів і суміжних фахівців.
            </p>
            <Link
              href="/professionals"
              className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] border border-transparent bg-white px-6 text-[16px] font-semibold leading-none whitespace-nowrap text-[var(--rg-navy)] transition-colors duration-150 hover:bg-[var(--rg-teal-bg)] hover:text-[var(--rg-navy)] focus-visible:outline-[var(--rg-focus-dark)] md:w-auto"
            >
              Перейти до розділу
              <ArrowIcon size={18} />
            </Link>
          </div>

          <div className="relative flex flex-col gap-3">
            {PRO_ITEMS.map((item) => {
              const ItemIcon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-[14px] rounded-[16px] border border-[var(--rg-pro-item-border)] bg-[var(--rg-pro-item-bg)] p-4 text-white transition-[background-color,border-color] duration-150 hover:border-[var(--rg-pro-item-border-hover)] hover:bg-[var(--rg-pro-item-bg-hover)] hover:text-white focus-visible:outline-[var(--rg-focus-dark)] md:gap-4 md:p-5"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--rg-pro-ico-bg)] text-[var(--rg-teal-light)] md:h-12 md:w-12">
                    <ItemIcon size={22} />
                  </span>
                  <span>
                    <strong className="block text-[17px] font-semibold leading-[1.3] md:text-[18px]">
                      {item.title}
                    </strong>
                    <span className="mt-1 block text-[14px] leading-[1.5] text-[var(--rg-pro-desc)]">
                      {item.description}
                    </span>
                  </span>
                  <ChevronIcon
                    size={20}
                    className="ml-auto text-[var(--rg-teal-light)]"
                  />
                </Link>
              );
            })}

            <p className="mt-[6px] mr-1 ml-1 flex items-start gap-[10px] text-[13px] leading-[1.5] text-[var(--rg-pro-note)]">
              <ExternalIcon
                size={16}
                className="mt-[2px] text-[var(--rg-teal-light)]"
              />
              <span>
                Шкали, захищені авторським правом, публікуємо лише з дозволу
                правовласника — в інших випадках даємо посилання на офіційне
                джерело.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

