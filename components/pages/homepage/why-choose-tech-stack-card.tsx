import { OrbitalStack } from "@/components/OrbitalStack";
import { cn } from "@/lib/utils";

type WhyChooseTechStackCardProps = {
  className?: string;
};

export function WhyChooseTechStackCard({ className }: WhyChooseTechStackCardProps) {
  return (
    <div
      className={cn(
        "relative flex min-h-[280px] w-full items-center justify-center overflow-hidden rounded-2xl bg-white sm:min-h-[354px]",
        className,
      )}
    >
      <OrbitalStack className="h-full w-full" />
    </div>
  );
}