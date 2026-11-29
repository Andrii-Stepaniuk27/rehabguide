import Link from "next/link";
import {
  ActivityIcon,
  BookIcon,
  ChatIcon,
  ClipboardIcon,
  FileIcon,
  PulseIcon,
} from "./Icons";

const BODY_AREAS = [
  { label: "Шия", href: "/exercises?area=neck" },
  { label: "Плече", href: "/exercises?area=shoulder" },
  { label: "Спина та поперек", href: "/exercises?area=back" },
  { label: "Кульшовий суглоб", href: "/exercises?area=hip" },
  { label: "Коліно", href: "/exercises?area=knee" },
  { label: "Гомілковостопний суглоб і стопа", href: "/exercises?area=ankle-foot" },
] as const;

const MATERIAL_TYPES = [
  { label: "Вправи", href: "/exercises", icon: ActivityIcon },
  { label: "Захворювання", href: "/conditions", icon: PulseIcon },
  { label: "Статті", href: "/knowledge", icon: BookIcon },
  {
    label: "Шкали й тести",
    href: "/professionals/scales-and-tests",
    icon: ClipboardIcon,
  },
  { label: "Конспекти", href: "/students/notes", icon: FileIcon },
  { label: "Словник", href: "/glossary", icon: ChatIcon },
] as const;

const PILL_LINK_CLASSES =
  "inline-flex h-11 shrink-0 items-center gap-[6px] whitespace-nowrap rounded-[10px] bg-[var(--rg-teal-bg)] px-[14px] text-[14px] font-medium text-[var(--rg-navy)] transition-colors duration-150 hover:bg-[var(--rg-teal-bg-mid)] hover:text-[var(--rg-navy)]";

export function QuickBrowse() {
  return (
    <section
      className="bg-[var(--rg-teal-bg)] py-10 md:py-16"
      aria-labelledby="browse-title"
    >
      <div className="rg-wrap">
        <div className="rounded-[20px] bg-white px-5 py-6 shadow-[0_1px_2px_rgba(22,50,79,0.05)] md:rounded-[24px] md:px-8 md:py-7 lg:px-11 lg:py-9">
          <div className="mb-5 flex flex-col items-start justify-between gap-2 lg:flex-row lg:items-end lg:gap-6">
            <h2 id="browse-title">Що вас цікавить?</h2>
            <p className="max-w-[460px] text-[16px] text-[var(--rg-text-secondary)]">
              Почніть із ділянки тіла або з типу матеріалу.
            </p>
          </div>

          <div className="grid grid-cols-1 items-center gap-[10px] border-t border-[var(--rg-border-inner)] py-[14px] md:grid-cols-[170px_minmax(0,1fr)] md:gap-4 md:py-4">
            <span className="text-[14px] font-semibold text-[var(--rg-navy)]">
              Ділянка тіла
            </span>
            <div className="-mx-5 flex min-w-0 flex-nowrap gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
              {BODY_AREAS.map((area) => (
                <Link
                  key={area.href}
                  href={area.href}
                  className={PILL_LINK_CLASSES}
                >
                  {area.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 items-center gap-[10px] border-t border-[var(--rg-border-inner)] py-[14px] md:grid-cols-[170px_minmax(0,1fr)] md:gap-4 md:py-4">
            <span className="text-[14px] font-semibold text-[var(--rg-navy)]">
              Тип матеріалу
            </span>
            <div className="-mx-5 flex min-w-0 flex-nowrap gap-2 overflow-x-auto px-5 pb-1 [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden">
              {MATERIAL_TYPES.map((item) => {
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={PILL_LINK_CLASSES}
                  >
                    <ItemIcon size={16} className="text-[var(--rg-brand)]" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

