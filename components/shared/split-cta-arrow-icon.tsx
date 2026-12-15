import { cn } from "@/lib/utils";

type SplitCtaArrowIconProps = {
  className?: string;
  fill?: string;
};

export function SplitCtaArrowIcon({
  className,
  fill = "white",
}: SplitCtaArrowIconProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("block size-full", className)}
      aria-hidden
    >
      <path
        d="M17.2686 11.2011L13.0343 6.96675C12.7223 6.65475 12.7223 6.14756 13.0343 5.83556C13.3463 5.52356 13.8535 5.52356 14.1655 5.83556L19.7654 11.4355C20.0782 11.7475 20.0782 12.2547 19.7654 12.5667L14.1655 18.1666C13.8535 18.4786 13.3463 18.4786 13.0343 18.1666C12.7223 17.8546 12.7223 17.3474 13.0343 17.0354L17.2686 12.8011H4.79999C4.3584 12.8011 4 12.4427 4 12.0011C4 11.5595 4.3584 11.2011 4.79999 11.2011H17.2686Z"
        fillRule="evenodd"
        clipRule="evenodd"
        fill={fill}
      />
    </svg>
  );
}