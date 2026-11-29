import Link from "next/link";
import type { ReactNode } from "react";
import { ActivityIcon, ArrowIcon, InfoIcon } from "./Icons";

type ExerciseCardData = {
  href: string;
  kind: string;
  title: string;
  description: string;
  areaTag: string;
  goalTag: string;
  goalColor: string;
  equipmentTag: string;
  ariaLabel: string;
  illustration: ReactNode;
};

const EXERCISES: readonly ExerciseCardData[] = [
  {
    href: "/exercises/glute-bridge",
    kind: "Вправа · динамічна силова",
    title: "Сідничний місток",
    description: "Зміцнення сідничних м’язів і стабілізація таза.",
    areaTag: "Кульшовий суглоб",
    goalTag: "Сила",
    goalColor: "#16324F",
    equipmentTag: "Без обладнання",
    ariaLabel: "Схема вправи «Сідничний місток»",
    illustration: (
      <svg
        className="h-auto w-[78%]"
        viewBox="0 0 240 180"
        role="img"
        aria-label="Схема вправи «Сідничний місток»"
      >
        <rect x="24" y="142" width="192" height="7" rx="3.5" fill="#BFDCD8" />
        <g
          fill="none"
          stroke="#16324F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="44" cy="128" r="11" fill="#fff" />
          <path d="M58 133 L118 98" />
          <path d="M60 136 L104 141" />
          <path d="M118 98 L158 84 L170 141 L184 141" />
        </g>
        <g
          fill="none"
          stroke="#2A9D8F"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M118 80 V52" />
          <path d="M108 62 L118 52 L128 62" />
        </g>
      </svg>
    ),
  },
  {
    href: "/exercises/single-leg-balance",
    kind: "Вправа · баланс і координація",
    title: "Баланс на одній нозі",
    description: "Тренування балансу та контролю положення тіла.",
    areaTag: "Гомілковостопний суглоб і стопа",
    goalTag: "Баланс",
    goalColor: "#E9B44C",
    equipmentTag: "Без обладнання",
    ariaLabel: "Схема вправи «Баланс на одній нозі»",
    illustration: (
      <svg
        className="h-auto w-[78%]"
        viewBox="0 0 240 180"
        role="img"
        aria-label="Схема вправи «Баланс на одній нозі»"
      >
        <ellipse cx="120" cy="154" rx="48" ry="6" fill="#BFDCD8" />
        <g
          fill="none"
          stroke="#16324F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="120" cy="32" r="12" fill="#fff" />
          <path d="M120 46 V100" />
          <path d="M84 76 L120 60 L156 76" />
          <path d="M120 100 L117 151" />
          <path d="M120 100 L142 116 L134 138" />
        </g>
        <path
          d="M74 150 Q120 172 166 150"
          fill="none"
          stroke="#2A9D8F"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeDasharray="2 9"
        />
      </svg>
    ),
  },
  {
    href: "/exercises/cat-cow",
    kind: "Вправа · мобілізаційна",
    title: "«Кішка — корова»",
    description: "Рухливість грудного та поперекового відділів хребта.",
    areaTag: "Спина та поперек",
    goalTag: "Рухливість",
    goalColor: "#2A9D8F",
    equipmentTag: "Без обладнання",
    ariaLabel: "Схема вправи «Кішка — корова»",
    illustration: (
      <svg
        className="h-auto w-[78%]"
        viewBox="0 0 240 180"
        role="img"
        aria-label="Схема вправи «Кішка — корова»"
      >
        <rect x="24" y="148" width="192" height="7" rx="3.5" fill="#BFDCD8" />
        <g
          fill="none"
          stroke="#16324F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M66 106 Q108 70 150 106" />
          <path d="M66 106 L64 148" />
          <path d="M150 106 L152 148 L196 148" />
          <circle cx="50" cy="118" r="11" fill="#fff" />
        </g>
        <g
          fill="none"
          stroke="#2A9D8F"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M108 74 V40" />
          <path d="M100 48 L108 40 L116 48" />
          <path d="M100 66 L108 74 L116 66" />
        </g>
      </svg>
    ),
  },
  {
    href: "/exercises/band-external-rotation",
    kind: "Вправа · динамічна силова",
    title: "Зовнішня ротація з еластичною стрічкою",
    description: "Зміцнення м’язів ротаторної манжети плеча.",
    areaTag: "Плече",
    goalTag: "Сила",
    goalColor: "#16324F",
    equipmentTag: "Еластична стрічка",
    ariaLabel: "Схема вправи «Зовнішня ротація з еластичною стрічкою»",
    illustration: (
      <svg
        className="h-auto w-[78%]"
        viewBox="0 0 240 180"
        role="img"
        aria-label="Схема вправи «Зовнішня ротація з еластичною стрічкою»"
      >
        <ellipse cx="120" cy="156" rx="44" ry="6" fill="#BFDCD8" />
        <path
          d="M82 104 L176 86"
          fill="none"
          stroke="#2A9D8F"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g
          fill="none"
          stroke="#16324F"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="120" cy="30" r="12" fill="#fff" />
          <path d="M120 44 V108" />
          <path d="M100 60 H140" />
          <path d="M100 60 L98 96 L82 104" />
          <path d="M140 60 L142 96 L176 86" />
          <path d="M120 108 L106 152" />
          <path d="M120 108 L134 152" />
        </g>
        <g
          fill="none"
          stroke="#2A9D8F"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M148 114 Q172 114 182 100" />
          <path d="M174 98 L182 100 L182 108" />
        </g>
      </svg>
    ),
  },
];

const SELECT_CLASSES =
  "h-12 w-full cursor-pointer rounded-[10px] border border-[var(--rg-border-mid)] bg-white px-3 text-[15px] font-normal text-[var(--rg-text)] hover:border-[var(--rg-text-disabled)]";

export function ExerciseLibrary() {
  return (
    <section
      id="vpravy"
      className="rg-section bg-white"
      aria-labelledby="ex-title"
    >
      <div className="rg-wrap">
        <div className="mb-7 flex flex-col items-start justify-between gap-2 md:mb-10 md:flex-row md:items-end md:gap-6">
          <div>
            <h2 id="ex-title">Бібліотека вправ</h2>
            <p className="mt-3 max-w-[600px] text-[16px] text-[var(--rg-text-secondary)] md:text-[17px]">
              Кожна вправа описана за однією схемою: мета, техніка виконання,
              типові помилки.
            </p>
          </div>
          <Link
            href="/exercises"
            className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
          >
            Уся бібліотека
            <ArrowIcon
              size={16}
              className="transition-transform duration-200 group-hover:translate-x-[3px]"
            />
          </Link>
        </div>

        <form action="/exercises" method="get">
          <fieldset className="mb-6 grid grid-cols-1 items-end gap-[10px] rounded-[16px] border border-[var(--rg-border)] bg-[var(--rg-bg)] p-4 md:grid-cols-2 md:gap-3 md:p-5 lg:grid-cols-[repeat(4,minmax(0,1fr))_auto]">
            <legend className="col-span-full mb-1 w-full p-0 text-[15px] font-semibold text-[var(--rg-navy)]">
              Підібрати вправи
            </legend>

            <label className="flex min-w-0 flex-col gap-[6px] text-[13px] font-semibold text-[var(--rg-text-mid)]">
              Ділянка тіла
              <select name="area" className={SELECT_CLASSES}>
                <option value="">Усі ділянки</option>
                <option value="neck">Шия</option>
                <option value="shoulder">Плече</option>
                <option value="back">Спина та поперек</option>
                <option value="hip">Кульшовий суглоб</option>
                <option value="knee">Коліно</option>
                <option value="ankle-foot">Гомілковостопний суглоб і стопа</option>
              </select>
            </label>

            <label className="flex min-w-0 flex-col gap-[6px] text-[13px] font-semibold text-[var(--rg-text-mid)]">
              Мета
              <select name="goal" className={SELECT_CLASSES}>
                <option value="">Будь-яка мета</option>
                <option value="strength">Сила</option>
                <option value="mobility">Рухливість</option>
                <option value="balance">Баланс</option>
                <option value="coordination">Координація</option>
                <option value="endurance">Витривалість</option>
                <option value="motor-control">Контроль руху</option>
              </select>
            </label>

            <label className="flex min-w-0 flex-col gap-[6px] text-[13px] font-semibold text-[var(--rg-text-mid)]">
              Обладнання
              <select name="equipment" className={SELECT_CLASSES}>
                <option value="">Будь-яке</option>
                <option value="none">Без обладнання</option>
                <option value="band">Еластична стрічка</option>
                <option value="dumbbells">Гантелі</option>
                <option value="ball">Фітбол</option>
                <option value="step">Степ-платформа</option>
              </select>
            </label>

            <label className="flex min-w-0 flex-col gap-[6px] text-[13px] font-semibold text-[var(--rg-text-mid)]">
              Тип вправи
              <select name="type" className={SELECT_CLASSES}>
                <option value="">Усі типи</option>
                <option value="isometric">Ізометричні</option>
                <option value="dynamic-strength">Динамічні силові</option>
                <option value="mobilization">Мобілізаційні</option>
                <option value="stretching">Розтягування</option>
                <option value="balance-coordination">Баланс і координація</option>
                <option value="breathing">Дихальні</option>
                <option value="functional">Функціональні</option>
              </select>
            </label>

            <button
              type="submit"
              className="col-span-full inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-[12px] border border-transparent bg-[var(--rg-brand)] px-6 text-[16px] font-semibold leading-none whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--rg-brand-hover)] active:bg-[var(--rg-brand-active)] lg:col-span-1"
            >
              Показати вправи
            </button>
          </fieldset>
        </form>

        <div className="-mx-5 grid snap-x snap-mandatory auto-cols-[78%] grid-flow-col gap-3 overflow-x-auto px-5 pb-2 [scroll-padding:0_20px] [scrollbar-width:none] md:mx-0 md:grid-flow-row md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-4 [&::-webkit-scrollbar]:hidden">
          {EXERCISES.map((ex) => (
            <Link
              key={ex.href}
              href={ex.href}
              className="group relative flex snap-start flex-col overflow-hidden rounded-[16px] border border-[var(--rg-border)] bg-[var(--rg-bg)] text-[var(--rg-text)] transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-[2px] hover:border-[var(--rg-border-mid)] hover:text-[var(--rg-text)] hover:shadow-[var(--rg-shadow-card)] focus-visible:outline-offset-4"
            >
              <div className="flex aspect-[4/3] items-center justify-center border-b border-[var(--rg-border)] bg-[var(--rg-teal-bg)]">
                {ex.illustration}
              </div>
              <div className="flex flex-1 flex-col gap-[10px] px-[22px] pt-5 pb-[14px]">
                <span className="inline-flex items-center gap-[6px] text-[12px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-brand)]">
                  <ActivityIcon size={14} />
                  {ex.kind}
                </span>
                <h3 className="m-0 text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[var(--rg-navy)]">
                  {ex.title}
                </h3>
                <p className="m-0 text-[15px] leading-[1.55] text-[var(--rg-text-secondary)]">
                  {ex.description}
                </p>
                <div className="flex flex-wrap gap-[6px]">
                  <span className="inline-flex h-7 items-center gap-[6px] rounded-[8px] border border-[var(--rg-border-soft)] bg-white px-[10px] text-[13px] font-medium text-[var(--rg-text-mid)]">
                    {ex.areaTag}
                  </span>
                  <span className="inline-flex h-7 items-center gap-[6px] rounded-[8px] border border-[var(--rg-border-soft)] bg-white px-[10px] text-[13px] font-medium text-[var(--rg-text-mid)]">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: ex.goalColor }}
                    />
                    {ex.goalTag}
                  </span>
                  <span className="inline-flex h-7 items-center gap-[6px] rounded-[8px] border border-[var(--rg-border-soft)] bg-white px-[10px] text-[13px] font-medium text-[var(--rg-text-mid)]">
                    {ex.equipmentTag}
                  </span>
                </div>
                <span className="mt-auto inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)]">
                  Переглянути вправу
                  <ArrowIcon
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-[3px]"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div
          role="note"
          className="mt-7 flex items-start gap-3 rounded-[12px] bg-[var(--rg-warn-bg)] px-5 py-4 text-[14px] leading-[1.55] text-[var(--rg-warn-text)]"
        >
          <InfoIcon
            size={18}
            className="mt-px text-[var(--rg-warn-icon)]"
          />
          <span>
            Вправи наведено як освітні приклади, а не індивідуальні призначення.
            Перед початком програми порадьтеся з фізичним терапевтом: він
            підбере вправи й навантаження з урахуванням вашого стану.
          </span>
        </div>

        <p className="mt-3 flex items-start gap-[10px] rounded-[10px] border border-dashed border-[#B88A2E] bg-[#FFFBF2] px-[14px] py-[10px] text-[13px] leading-[1.45] text-[#5C4510]">
          <span className="shrink-0 rounded-[6px] bg-[var(--rg-accent)] px-2 py-[2px] text-[11px] font-bold uppercase leading-[1.5] tracking-[0.06em] text-[#3D2C05]">
            Прототип
          </span>
          <span>
            Схеми — навчальні ілюстрації. Перед публікацією кожну перевіряє
            фізичний терапевт: чи відповідає вона текстовому опису і чи
            правильно показано рух.
          </span>
        </p>
      </div>
    </section>
  );
}

