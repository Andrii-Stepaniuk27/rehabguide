import Link from "next/link";
import {
  ArrowIcon,
  BookIcon,
  CheckIcon,
  ChevronIcon,
  ClipboardIcon,
  CompassIcon,
} from "./PatientsIcons";

const START_LINKS = [
  {
    href: "/knowledge/basics/what-is-physical-therapy",
    title: "Що таке фізична терапія",
    subtitle: "Стаття бази знань",
    icon: BookIcon,
  },
  {
    href: "/knowledge/basics/first-assessment",
    title: "Як проходить перше оцінювання",
    subtitle: "Стаття бази знань",
    icon: ClipboardIcon,
  },
  {
    href: "/knowledge/basics",
    title: "Усі матеріали розділу «Основи»",
    subtitle: "База знань",
    icon: CompassIcon,
  },
] as const;

const DIRECTIONS_LINKS = [
  { label: "Ортопедія", href: "/conditions/orthopedics" },
  { label: "Неврологія", href: "/conditions/neurology" },
  { label: "Кардіореспіраторна", href: "/conditions/cardiorespiratory" },
  { label: "Інші напрямки", href: "/conditions/other" },
] as const;

const HOWTO_STEPS = [
  {
    num: 1,
    title: "Почніть із рекомендацій фахівця",
    description:
      "Вправи в бібліотеці — освітні приклади. Виконуйте ті, які погодив ваш фізичний терапевт.",
  },
  {
    num: 2,
    title: "Скористайтеся фільтрами",
    description:
      "Ділянка тіла, мета, обладнання й тип вправи допоможуть швидко знайти потрібну.",
  },
  {
    num: 3,
    title: "Прочитайте опис повністю",
    description:
      "Кожна вправа описана за однією схемою: мета, техніка виконання, типові помилки.",
  },
  {
    num: 4,
    title: "Зупиніться, якщо щось не так",
    description:
      "Якщо під час вправи з’явилися біль чи незвичні відчуття, припиніть і порадьтеся з фахівцем.",
  },
] as const;

const FAMILY_CARDS = [
  {
    title: "Будьте поруч на консультаціях",
    description:
      "Допоможіть поставити запитання й записати рекомендації, якщо людина цього хоче.",
  },
  {
    title: "Уточніть, що людина може робити сама",
    description:
      "Запитайте фахівця, у яких діях потрібна допомога, а з якими краще дати впоратися самостійно.",
  },
  {
    title: "Підтримуйте регулярність",
    description:
      "Нагадування та спільний розклад допомагають не пропускати заняття, які рекомендував фахівець.",
  },
  {
    title: "Дбайте і про себе",
    description:
      "Догляд за близькою людиною — це навантаження. Не соромтеся просити про допомогу.",
  },
] as const;

const STEP_BADGE_CLASSES =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--rg-teal-bg)] text-[18px] font-semibold text-[var(--rg-brand)]";

const STEP_TITLE_CLASSES =
  "mt-[14px] text-[26px] md:mt-[18px] md:text-[32px]";

const STEP_LEAD_CLASSES =
  "mt-[14px] text-[16px] text-[var(--rg-text-secondary)] md:text-[17px] lg:max-w-none md:max-w-[640px]";

export function PatientsSteps() {
  return (
    <>
      {/* 1. Знайомство з реабілітацією */}
      <section
        id="start"
        className="rg-section bg-white"
        aria-labelledby="s1-title"
      >
        <div className="rg-wrap grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-16">
          <div>
            <span className={STEP_BADGE_CLASSES} aria-hidden="true">
              1
            </span>
            <h2 id="s1-title" className={STEP_TITLE_CLASSES}>
              Знайомство з реабілітацією
            </h2>
            <p className={STEP_LEAD_CLASSES}>
              Почніть із базових матеріалів: вони пояснюють, хто такий фізичний
              терапевт, як проходить оцінювання і з чого складаються заняття.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {START_LINKS.map((item) => {
              const ItemIcon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex min-h-[72px] items-center gap-4 rounded-[16px] border border-[#E6ECF0] bg-[var(--rg-bg)] px-5 py-4 text-[var(--rg-text)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--rg-brand)] hover:text-[var(--rg-text)] hover:shadow-[var(--rg-shadow-hover)]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--rg-teal-bg)] text-[var(--rg-brand)]">
                    <ItemIcon size={22} />
                  </span>
                  <span>
                    <strong className="block text-[17px] font-semibold leading-[1.3] text-[var(--rg-navy)]">
                      {item.title}
                    </strong>
                    <small className="mt-[2px] block text-[14px] text-[var(--rg-text-secondary)]">
                      {item.subtitle}
                    </small>
                  </span>
                  <ChevronIcon
                    size={20}
                    className="ml-auto text-[var(--rg-brand)]"
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Підготовка до консультації */}
      <section
        id="consultation"
        className="rg-section"
        aria-labelledby="s2-title"
      >
        <div className="rg-wrap grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-16">
          <div>
            <span className={STEP_BADGE_CLASSES} aria-hidden="true">
              2
            </span>
            <h2 id="s2-title" className={STEP_TITLE_CLASSES}>
              Як підготуватися до консультації фізичного терапевта
            </h2>
            <p className={STEP_LEAD_CLASSES}>
              Підготовка допомагає краще використати час консультації. Ось що
              варто зібрати й обдумати заздалегідь.
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[16px] border border-[var(--rg-border)] bg-white p-5 md:p-6">
                <h3>Що взяти з собою</h3>
                <ul className="mt-[14px] flex list-none flex-col gap-[10px] p-0">
                  <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                    <CheckIcon
                      size={18}
                      className="mt-[2px] text-[var(--rg-brand)]"
                    />
                    <span>
                      Медичні документи, виписки й результати обстежень, якщо
                      вони є
                    </span>
                  </li>
                  <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                    <CheckIcon
                      size={18}
                      className="mt-[2px] text-[var(--rg-brand)]"
                    />
                    <span>Список ліків, які ви зараз приймаєте</span>
                  </li>
                  <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                    <CheckIcon
                      size={18}
                      className="mt-[2px] text-[var(--rg-brand)]"
                    />
                    <span>Зручний одяг і взуття, у яких легко рухатися</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-[16px] border border-[var(--rg-border)] bg-white p-5 md:p-6">
                <h3>Що обдумати заздалегідь</h3>
                <ul className="mt-[14px] flex list-none flex-col gap-[10px] p-0">
                  <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                    <CheckIcon
                      size={18}
                      className="mt-[2px] text-[var(--rg-brand)]"
                    />
                    <span>Які щоденні дії зараз даються важко</span>
                  </li>
                  <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                    <CheckIcon
                      size={18}
                      className="mt-[2px] text-[var(--rg-brand)]"
                    />
                    <span>
                      Чого ви хочете досягти: наприклад, знову гуляти, працювати
                      чи займатися спортом
                    </span>
                  </li>
                  <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                    <CheckIcon
                      size={18}
                      className="mt-[2px] text-[var(--rg-brand)]"
                    />
                    <span>Запитання, які хочете поставити фахівцеві</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/knowledge/basics/preparing-for-consultation"
                className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
              >
                Пам’ятка «Підготовка до консультації»
                <ArrowIcon
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-[3px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Захворювання та стани */}
      <section
        id="conditions"
        className="rg-section bg-white"
        aria-labelledby="s3-title"
      >
        <div className="rg-wrap grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-16">
          <div>
            <span className={STEP_BADGE_CLASSES} aria-hidden="true">
              3
            </span>
            <h2 id="s3-title" className={STEP_TITLE_CLASSES}>
              Де знайти інформацію про захворювання та стани
            </h2>
            <p className={STEP_LEAD_CLASSES}>
              Шлях залежить від того, чи відомий вам діагноз.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-[16px] border border-[#E6ECF0] bg-[var(--rg-bg)] p-5 md:p-6">
              <h3>Діагноз відомий</h3>
              <p className="mt-[10px] text-[15px] text-[var(--rg-text-secondary)]">
                Знайдіть свій стан у каталозі. Він згрупований за напрямками
                реабілітації.
              </p>
              <div className="mt-4 flex min-w-0 flex-wrap gap-2">
                {DIRECTIONS_LINKS.map((dir) => (
                  <Link
                    key={dir.href}
                    href={dir.href}
                    className="inline-flex h-11 items-center gap-[6px] rounded-[10px] bg-[var(--rg-teal-bg)] px-[14px] text-[14px] font-medium whitespace-nowrap text-[var(--rg-navy)] transition-colors duration-150 hover:bg-[var(--rg-teal-bg-mid)] hover:text-[var(--rg-navy)]"
                  >
                    {dir.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/conditions"
                className="mt-5 inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] border border-transparent bg-[var(--rg-brand)] px-6 text-[16px] font-semibold leading-none whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--rg-brand-hover)] hover:text-white active:bg-[var(--rg-brand-active)] md:w-auto"
              >
                Каталог захворювань
                <ArrowIcon size={18} />
              </Link>
            </div>

            <div className="rounded-[16px] border border-[#E6ECF0] bg-[var(--rg-bg)] p-5 md:p-6">
              <h3>Діагнозу немає або він незрозумілий</h3>
              <p className="mt-[10px] text-[15px] text-[var(--rg-text-secondary)]">
                Діагноз встановлює лікар — не намагайтеся визначити його
                самостійно. Поки чекаєте на консультацію, можна:
              </p>
              <ul className="mt-[14px] flex list-none flex-col gap-[10px] p-0">
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                  <CheckIcon
                    size={18}
                    className="mt-[2px] text-[var(--rg-brand)]"
                  />
                  <span>
                    почитати{" "}
                    <Link
                      href="/knowledge/basics"
                      className="underline underline-offset-[3px]"
                    >
                      загальні матеріали про реабілітацію
                    </Link>
                    ;
                  </span>
                </li>
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                  <CheckIcon
                    size={18}
                    className="mt-[2px] text-[var(--rg-brand)]"
                  />
                  <span>
                    знайти матеріали за вашою ситуацією —{" "}
                    <Link
                      href="/conditions?scenario=after-surgery"
                      className="underline underline-offset-[3px]"
                    >
                      після операцій
                    </Link>
                    ,{" "}
                    <Link
                      href="/conditions?scenario=after-injury"
                      className="underline underline-offset-[3px]"
                    >
                      після травм
                    </Link>{" "}
                    чи{" "}
                    <Link
                      href="/conditions?scenario=after-hospital"
                      className="underline underline-offset-[3px]"
                    >
                      після тривалої госпіталізації
                    </Link>
                    ;
                  </span>
                </li>
                <li className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-[var(--rg-text)]">
                  <CheckIcon
                    size={18}
                    className="mt-[2px] text-[var(--rg-brand)]"
                  />
                  <span>
                    з’ясувати значення термінів із медичних документів у{" "}
                    <Link
                      href="/glossary"
                      className="underline underline-offset-[3px]"
                    >
                      словнику
                    </Link>
                    .
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Як користуватися бібліотекою вправ */}
      <section
        id="exercises"
        className="rg-section"
        aria-labelledby="s4-title"
      >
        <div className="rg-wrap grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-16">
          <div>
            <span className={STEP_BADGE_CLASSES} aria-hidden="true">
              4
            </span>
            <h2 id="s4-title" className={STEP_TITLE_CLASSES}>
              Як користуватися бібліотекою вправ
            </h2>
            <p className={STEP_LEAD_CLASSES}>
              Бібліотека допомагає зрозуміти й пригадати вправи. Вона не замінює
              програму, яку складає фахівець.
            </p>
          </div>

          <div>
            <ol className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
              {HOWTO_STEPS.map((step) => (
                <li key={step.num} className="flex items-start gap-4">
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] bg-[var(--rg-teal-bg)] text-[15px] font-semibold text-[var(--rg-brand)]"
                    aria-hidden="true"
                  >
                    {step.num}
                  </span>
                  <div>
                    <h3 className="mt-1 text-[17px] font-semibold leading-[1.3] text-[var(--rg-navy)]">
                      {step.title}
                    </h3>
                    <p className="mt-[6px] text-[15px] text-[var(--rg-text-secondary)]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/exercises"
                className="inline-flex h-[52px] items-center justify-center gap-2 rounded-[12px] border border-transparent bg-[var(--rg-brand)] px-6 text-[16px] font-semibold leading-none whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--rg-brand-hover)] hover:text-white active:bg-[var(--rg-brand-active)]"
              >
                Відкрити бібліотеку вправ
                <ArrowIcon size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Як родичі можуть підтримати */}
      <section
        id="family"
        className="rg-section bg-white"
        aria-labelledby="s5-title"
      >
        <div className="rg-wrap grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)] lg:gap-16">
          <div>
            <span className={STEP_BADGE_CLASSES} aria-hidden="true">
              5
            </span>
            <h2 id="s5-title" className={STEP_TITLE_CLASSES}>
              Як родичі можуть підтримати відновлення
            </h2>
            <p className={STEP_LEAD_CLASSES}>
              Підтримка близьких важлива. Найкраще вона працює, коли узгоджена з
              фахівцями.
            </p>
          </div>

          <div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {FAMILY_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[16px] border border-[#E6ECF0] bg-[var(--rg-bg)] p-5 md:p-6"
                >
                  <h3>{card.title}</h3>
                  <p className="mt-[10px] text-[15px] text-[var(--rg-text-secondary)]">
                    {card.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/knowledge/basics/family-role"
                className="group inline-flex min-h-[44px] items-center gap-[6px] text-[15px] font-semibold whitespace-nowrap text-[var(--rg-brand)] hover:text-[var(--rg-brand-hover)]"
              >
                Стаття «Роль родини у відновленні»
                <ArrowIcon
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-[3px]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

