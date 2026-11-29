import Link from "next/link";
import {
  ArrowIcon,
  CameraIcon,
  ChevronIcon,
  ClipboardIcon,
  GradIcon,
  InfoIcon,
  PersonIcon,
  SearchIcon,
} from "./Icons";

const AUDIENCE_PATHS = [
  {
    href: "/patients",
    title: "Я пацієнт або родич",
    description: "З чого почати, консультація, поради родичам",
    icon: PersonIcon,
  },
  {
    href: "/professionals",
    title: "Я фахівець",
    description: "Шкали, тести, клінічні інструменти",
    icon: ClipboardIcon,
  },
  {
    href: "/students",
    title: "Я студент",
    description: "Анатомія, конспекти, підготовка до практики",
    icon: GradIcon,
  },
] as const;

export function Hero() {
  return (
    <section
      className="pt-7 pb-14 md:pt-11 md:pb-[72px] lg:pt-16 lg:pb-[88px]"
      aria-labelledby="hero-title"
    >
      <div className="rg-wrap grid grid-cols-1 items-center gap-7 md:gap-9 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-x-16 lg:gap-y-12">
        <div className="lg:col-start-1 lg:row-start-1">
          <span className="inline-flex items-center gap-[10px] text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-brand)]">
            <i className="h-2 w-2 rounded-full bg-[var(--rg-teal)]" aria-hidden="true" />
            Зрозуміло · Доказово · Доступно
          </span>

          <h1 id="hero-title" className="mt-[14px] md:mt-5">
            Відновлення починається з{"\u00A0"}розуміння
          </h1>

          <p className="mt-[14px] text-[17px] leading-[1.6] text-[var(--rg-warn-text)] md:mt-[22px] md:text-[19px] lg:max-w-[560px]">
            Зрозуміла та доказова інформація про фізичну терапію, реабілітацію,
            вправи й відновлення руху — для пацієнтів, фахівців і студентів.
          </p>

          <form
            id="hero-search"
            role="search"
            action="/search"
            method="get"
            className="mt-6 md:mt-8 lg:max-w-[600px]"
          >
            <div className="flex h-[58px] items-center gap-3 rounded-[14px] border-2 border-[var(--rg-border-mid)] bg-white pr-[6px] pl-4 text-[var(--rg-text-muted)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--rg-text-disabled)] focus-within:border-[var(--rg-teal)] focus-within:shadow-[0_0_0_4px_var(--rg-focus-ring)] md:h-16 md:rounded-[16px] md:pr-2 md:pl-5">
              <SearchIcon size={22} />
              <label htmlFor="rg-q" className="sr-only">
                Пошук на платформі
              </label>
              <input
                id="rg-q"
                name="q"
                type="search"
                placeholder="Вправа, захворювання, шкала або тема…"
                autoComplete="off"
                aria-describedby="rg-q-help"
                className="h-full min-w-0 flex-1 text-ellipsis border-0 bg-transparent text-[16px] text-[var(--rg-text)] outline-none placeholder:text-[var(--rg-text-subtle)] md:text-[17px]"
              />
              <button
                type="submit"
                aria-label="Знайти"
                className="inline-flex h-[46px] w-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-transparent bg-[var(--rg-brand)] p-0 text-[16px] font-semibold leading-none whitespace-nowrap text-white transition-colors duration-150 hover:bg-[var(--rg-brand-hover)] active:bg-[var(--rg-brand-active)] md:h-12 md:w-auto md:rounded-[12px] md:px-[22px]"
              >
                <span className="hidden md:inline">Знайти</span>
                <ArrowIcon size={18} />
              </button>
            </div>

            <p
              id="rg-q-help"
              className="mt-3 flex items-start gap-2 text-[13px] leading-[1.45] text-[var(--rg-text-muted)]"
            >
              <InfoIcon size={15} className="mt-px" />
              <span>
                Шукайте серед вправ, захворювань, статей, шкал і тестів, а також
                у словнику термінів.
              </span>
            </p>

            <p className="mt-3 flex items-start gap-[10px] rounded-[10px] border border-dashed border-[#B88A2E] bg-[#FFFBF2] px-[14px] py-[10px] text-[13px] leading-[1.45] text-[#5C4510]">
              <span className="shrink-0 rounded-[6px] bg-[var(--rg-accent)] px-2 py-[2px] text-[11px] font-bold uppercase leading-[1.5] tracking-[0.06em] text-[#3D2C05]">
                Прототип
              </span>
              <span>
                Тимчасова примітка: пошук ще не підключено. Прибрати після
                запуску справжнього пошуку.
              </span>
            </p>
          </form>
        </div>

        <figure className="relative order-3 m-0 aspect-[16/10] overflow-hidden rounded-[20px] bg-[var(--rg-teal-bg-mid)] md:aspect-auto md:h-[300px] md:rounded-[24px] lg:order-none lg:col-start-2 lg:row-start-1 lg:h-[440px]">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 400 440"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <circle
              cx="300"
              cy="130"
              r="140"
              fill="none"
              stroke="#fff"
              strokeOpacity=".6"
              strokeWidth="1.5"
            />
            <circle cx="300" cy="130" r="82" fill="#fff" fillOpacity=".28" />
            <path
              d="M-20 360 C 90 320, 160 250, 250 250 S 380 290, 430 210"
              fill="none"
              stroke="#fff"
              strokeOpacity=".7"
              strokeWidth="2"
            />
          </svg>
          <figcaption className="absolute right-[10px] bottom-[10px] left-[10px] flex items-start gap-[10px] rounded-[12px] bg-white/92 px-3 py-[10px] text-[12px] leading-[1.45] text-[var(--rg-text-mid)] md:right-4 md:bottom-4 md:left-4 md:px-[14px] md:py-3 md:text-[13px]">
            <CameraIcon size={16} className="mt-[2px] text-[var(--rg-brand)]" />
            <span>
              <strong className="block font-semibold text-[var(--rg-navy)]">
                Місце для головного фото
              </strong>
              Фізичний терапевт і пацієнт під час вправи: природна взаємодія,
              підтримка рукою, денне світло, без білих халатів.
            </span>
          </figcaption>
        </figure>

        <nav
          aria-labelledby="paths-title"
          className="order-2 lg:order-none lg:col-span-2 lg:row-start-2"
        >
          <p
            id="paths-title"
            className="mb-3 text-[13px] font-semibold uppercase tracking-[0.06em] text-[var(--rg-text-muted)]"
          >
            Оберіть, з чого почати
          </p>
          <div className="grid grid-cols-1 gap-[10px] md:grid-cols-3 md:gap-4">
            {AUDIENCE_PATHS.map((path) => {
              const PathIcon = path.icon;
              return (
                <Link
                  key={path.href}
                  href={path.href}
                  className="group flex min-h-[76px] items-center gap-[14px] rounded-[16px] border border-[var(--rg-border)] bg-white p-[14px] text-[var(--rg-text)] transition-[border-color,box-shadow] duration-150 hover:border-[var(--rg-brand)] hover:text-[var(--rg-text)] hover:shadow-[var(--rg-shadow-hover)] lg:px-[18px] lg:py-[14px]"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[var(--rg-teal-bg)] text-[var(--rg-brand)]">
                    <PathIcon size={22} />
                  </span>
                  <span>
                    <strong className="block text-[17px] font-semibold leading-[1.3] text-[var(--rg-navy)]">
                      {path.title}
                    </strong>
                    <small className="mt-[2px] block text-[13px] leading-[1.4] text-[var(--rg-text-secondary)] lg:text-[14px]">
                      {path.description}
                    </small>
                  </span>
                  <ChevronIcon
                    size={20}
                    className="ml-auto text-[var(--rg-brand)] transition-transform duration-200 group-hover:translate-x-[3px]"
                  />
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </section>
  );
}
