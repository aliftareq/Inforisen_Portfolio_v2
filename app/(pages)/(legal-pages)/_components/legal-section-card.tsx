import type { LegalSection } from "@/types/legal/page";
import { cn } from "@/lib/utils";

type LegalSectionCardProps = {
  section: LegalSection;
  className?: string;
};

export function LegalSectionCard({ section, className }: LegalSectionCardProps) {
  return (
    <article
      className={cn(
        "flex w-full flex-col gap-6 rounded-2xl border border-n30 bg-n20 p-5",
        className,
      )}
    >
      <div className="flex w-full items-center rounded-xl bg-white px-3 py-1">
        <div className="flex min-w-0 flex-1 items-center p-2.5">
          <h2 className="text-base font-medium leading-[1.18] text-[#202020]">
            {section.title}
          </h2>
        </div>
      </div>
      <p className="w-full text-base leading-[1.35] font-normal text-n700">
        {section.body}
      </p>
    </article>
  );
}
