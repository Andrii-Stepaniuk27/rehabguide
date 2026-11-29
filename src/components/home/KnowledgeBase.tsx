import Link from "next/link";
import {
  ArrowIcon,
  BookIcon,
  ClockIcon,
  MoveIcon,
  ShieldIcon,
} from "./Icons";

const TOPICS = [
  {
    href: "/knowledge/basics",
    title: "Основи фізичної терапії",
    description:
      "Як влаштована реабілітація, хто такий фізичний терапевт і чого чекати від занять.",
    audiences: ["Пацієнтам", "Студентам"],
    icon: BookIcon,
    articles: [
      {
        title: "Що таке фізична терапія",
        href: "/knowledge/basics/what-is-physical-therapy",
        time: "8 хв",
      },
      {
        title: "Як проходить перше оцінювання",
        href: "/knowledge/basics/first-assessment",
        time: "6 хв",
      },
      {
        title: "Роль родини у відновленні",
        href: "/knowledge/basics/family-role",
        time: "5 хв",
      },
    ],
  },
  {
    href: "/knowledge/anatomy",
    title: "Анатомія та біомеханіка",
    description:
      "Як працюють суглоби й м’язи, площини та осі руху — простими словами.",
    audiences: ["Студентам", "Пацієнтам"],
    icon: MoveIcon,
    articles: [
      {
        title: "Площини та осі руху",
        href: "/knowledge/anatomy/planes-and-axes",
        time: "7 хв",
      },
      {
        title: "Як працюють суглоби",
        href: "/knowledge/anatomy/how-joints-work",
        time: "6 хв",
      },
      {
        title: "Типи м’язової роботи",
        href: "/knowledge/anatomy/muscle-work",
        time: "6 хв",
      },
    ],
  },
  {
    href: "/knowledge/evidence",
    title: "Доказова практика",
    description:
      "Як оцінювати дослідження, читати клінічні настанови й відрізняти дієві методи від недоведених.",
    audiences: ["Фахівцям", "Студентам"],
    icon: ShieldIcon,
    articles: [
      {
        title: "Рівні доказовості простими словами",
        href: "/knowledge/evidence/levels-of-evidence",
        time: "10 хв",
      },
      {
        title: "Як читати клінічні настанови",
        href: "/knowledge/evidence/clinical-guidelines",
        time: "9 хв",
      },
      {
        title: "Що таке систематичний огляд",
        href: "/knowledge/evidence/systematic-reviews",
        time: "7 хв",
      },
    ],
  },
] as const;

export function KnowledgeBase() {
  return (
    <section
      id="znannia"
      className="rg-section bg-white"
      aria-labelledby="kb-title"
    >
      <div className="rg-wrap">
        <div className="mb-7 flex flex-col items-start justify-between gap-2 md:mb-10 md:flex-row md:items-end md:gap-6">
          <div>
            <h2 id="kb-title">Знання, що допомагають розуміти рух</h2>
            <p className="mt-3 max-w-[600px] text-[16px] text-[var(--rg-text-secondary)] md:text-[17px]">
              Бібліотека освітніх і навчальних матеріалів. Один матеріал може
              бути корисним кільком аудиторіям — ми позначаємо, для кого він.
            </p>
          </div>
          <div className="flex flex-wrap gap-x-5 md:gap-x-6">
            <Link
              href="/knowledge"
              className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
            >
              Уся база знань
              <ArrowIcon
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-[3px]"
              />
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

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
          {TOPICS.map((topic) => {
            const TopicIcon = topic.icon;
            return (
              <article
                key={topic.href}
                className="relative flex flex-col gap-3 overflow-hidden rounded-[16px] border border-[var(--rg-border)] bg-white p-[22px] text-[var(--rg-text)] md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:content-start md:gap-x-9 md:gap-y-[10px] md:p-7 lg:flex lg:flex-col lg:gap-3"
              >
                <div className="mb-[6px] flex flex-wrap items-center justify-between gap-3 md:col-start-1 md:flex-nowrap">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-[var(--rg-teal-bg)] text-[var(--rg-brand)]">
                    <TopicIcon size={24} />
                  </span>
                  <span className="flex flex-wrap justify-start gap-[6px] md:justify-end">
                    {topic.audiences.map((aud) => (
                      <span
                        key={aud}
                        className="inline-flex h-[26px] items-center rounded-full border border-[var(--rg-border-soft)] bg-white px-[10px] text-[12px] font-semibold text-[var(--rg-text-secondary)]"
                      >
                        {aud}
                      </span>
                    ))}
                  </span>
                </div>

                <h3 className="m-0 text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--rg-navy)] md:col-start-1">
                  {topic.title}
                </h3>

                <p className="m-0 hidden text-[15px] leading-[1.55] text-[var(--rg-text-secondary)] md:col-start-1 md:block">
                  {topic.description}
                </p>

                <ul className="m-0 mt-[10px] list-none border-t border-[var(--rg-border-inner)] p-0 md:col-start-2 md:row-span-4 md:row-start-1 md:mt-0 lg:mt-[10px]">
                  {topic.articles.map((article) => (
                    <li key={article.href}>
                      <Link
                        href={article.href}
                        className="flex min-h-[48px] items-center justify-between gap-4 border-b border-[var(--rg-border-inner)] py-[10px] text-[15px] font-medium text-[var(--rg-navy)] hover:text-[var(--rg-brand)]"
                      >
                        {article.title}
                        <span className="inline-flex items-center gap-[6px] text-[13px] font-normal whitespace-nowrap text-[var(--rg-text-muted)]">
                          <ClockIcon size={14} />
                          {article.time}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <Link
                  href={topic.href}
                  className="group mt-1 inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)] md:col-start-1 lg:mt-auto"
                >
                  Відкрити розділ
                  <ArrowIcon
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-[3px]"
                  />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="mt-3 flex items-start gap-[10px] rounded-[10px] border border-dashed border-[#B88A2E] bg-[#FFFBF2] px-[14px] py-[10px] text-[13px] leading-[1.45] text-[#5C4510]">
          <span className="shrink-0 rounded-[6px] bg-[var(--rg-accent)] px-2 py-[2px] text-[11px] font-bold uppercase leading-[1.5] tracking-[0.06em] text-[#3D2C05]">
            Прототип
          </span>
          <span>
            Назви матеріалів і час читання демонстраційні. У робочій версії
            час читання рахується автоматично з кількості слів.
          </span>
        </p>
      </div>
    </section>
  );
}

