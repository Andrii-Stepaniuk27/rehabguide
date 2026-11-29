import Link from "next/link";
import { AlertIcon, ArrowIcon } from "./PatientsIcons";

export function PatientsSafety() {
  return (
    <section
      className="bg-white pb-16 md:pb-20 lg:pb-24"
      aria-labelledby="safety-title"
    >
      <div className="rg-wrap">
        <div className="grid grid-cols-1 items-center gap-[14px] rounded-[16px] bg-[var(--rg-safety-bg)] px-5 py-6 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-5 md:px-8 md:py-7">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-[var(--rg-safety-ico-bg)] text-[var(--rg-safety-ico)]">
            <AlertIcon size={24} />
          </span>
          <div>
            <h2
              id="safety-title"
              className="m-0 text-[22px] font-semibold leading-[1.3] text-[var(--rg-navy)]"
            >
              Коли потрібна невідкладна допомога
            </h2>
            <p className="mt-[6px] text-[15px] text-[var(--rg-warn-text)]">
              Ознаки невідкладних станів та екстрені номери зібрано на сторінці
              медичного застереження.
            </p>
          </div>
          <Link
            href="/medical-disclaimer"
            className="inline-flex h-[52px] w-full items-center justify-center gap-2 rounded-[12px] border border-[var(--rg-border-mid)] bg-transparent px-6 text-[16px] font-semibold leading-none whitespace-nowrap text-[var(--rg-navy)] transition-colors duration-150 hover:border-[var(--rg-navy)] hover:bg-white hover:text-[var(--rg-navy)] md:w-auto"
          >
            Медичне застереження
            <ArrowIcon size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

