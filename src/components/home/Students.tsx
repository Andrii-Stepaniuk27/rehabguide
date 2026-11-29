import Link from "next/link";
import {
  ArrowIcon,
  BookIcon,
  CheckIcon,
  ClipboardIcon,
  FileIcon,
  GaugeIcon,
  InfoIcon,
  MoveIcon,
} from "./Icons";

const STUDENT_TILES = [
  {
    href: "/students/anatomy-physiology",
    title: "Анатомія та фізіологія",
    description: "Опорно-руховий апарат, нервова система",
    icon: MoveIcon,
  },
  {
    href: "/students/pt-basics",
    title: "Основи фізичної терапії",
    description: "Принципи, моделі, етапи реабілітації",
    icon: BookIcon,
  },
  {
    href: "/students/functional-assessment",
    title: "Функціональне оцінювання",
    description: "Логіка обстеження та документування",
    icon: GaugeIcon,
  },
  {
    href: "/professionals/scales-and-tests",
    title: "Шкали та тести",
    description: "Спільний каталог із розділом «Фахівцям»",
    icon: ClipboardIcon,
  },
  {
    href: "/students/notes",
    title: "Навчальні матеріали",
    description: "Конспекти та схеми за темами",
    icon: FileIcon,
  },
  {
    href: "/students/practice-prep",
    title: "Підготовка до практики",
    description: "Чек-листи та типові клінічні ситуації",
    icon: CheckIcon,
  },
] as const;

export function Students() {
  return (
    <section
      id="studentam"
      className="pb-16 md:pb-20 lg:pb-24"
      aria-labelledby="stu-title"
    >
      <div className="rg-wrap">
        <div className="grid grid-cols-1 items-center gap-6 rounded-[20px] bg-[var(--rg-stu-bg)] px-[22px] py-8 md:gap-8 md:rounded-[24px] md:p-11 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-14 lg:px-16 lg:py-14">
          <div>
            <span className="inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-brand)]">
              Студентам
            </span>
            <h2 id="stu-title" className="mt-[14px]">
              Навчальні матеріали для студентів
            </h2>
            <p className="mt-[18px] mb-7 max-w-[440px] text-[17px] leading-[1.6] text-[var(--rg-warn-text)]">
              Анатомія, функціональне оцінювання та підготовка до практики —
              зібрані в навчальному порядку. Словник термінів спільний для всіх
              розділів.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href="/students"
                className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] border border-transparent bg-[var(--rg-brand)] px-6 text-[16px] font-semibold leading-none whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--rg-brand-hover)] hover:text-white active:bg-[var(--rg-brand-active)] md:w-auto"
              >
                Перейти до розділу
                <ArrowIcon size={18} />
              </Link>
              <Link
                href="/glossary"
                className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
              >
                Словник термінів
                <ArrowIcon
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-[3px]"
                />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-[10px] md:gap-3">
            {STUDENT_TILES.map((tile) => {
              const TileIcon = tile.icon;
              return (
                <Link
                  key={tile.href}
                  href={tile.href}
                  className="flex min-h-0 flex-col items-start gap-[10px] rounded-[16px] border border-[var(--rg-stu-border)] bg-white p-[14px] text-[var(--rg-text)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--rg-brand)] hover:text-[var(--rg-text)] hover:shadow-[var(--rg-shadow-hover)] md:min-h-[76px] md:flex-row md:items-center md:gap-[14px] md:px-4 md:py-[14px]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--rg-teal-bg)] text-[var(--rg-brand)]">
                    <TileIcon size={22} />
                  </span>
                  <span>
                    <strong className="block text-[15px] font-semibold leading-[1.3] text-[var(--rg-navy)] md:text-[16px]">
                      {tile.title}
                    </strong>
                    <small className="mt-[2px] hidden text-[13px] leading-[1.4] text-[var(--rg-text-secondary)] md:block">
                      {tile.description}
                    </small>
                  </span>
                </Link>
              );
            })}

            <p className="col-span-full mt-1 flex items-start gap-[10px] text-[13px] leading-[1.5] text-[var(--rg-warn-text)]">
              <InfoIcon
                size={16}
                className="mt-[2px] text-[var(--rg-brand)]"
              />
              <span>
                Матеріали не дублюються: шкали, тести, статті й словник спільні
                з базою знань і розділом для фахівців.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

