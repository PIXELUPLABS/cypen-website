import { PlusIcon } from "@/components/ui/icons";

type PlusesProps = {
  /** Where each one goes in the 1440px frame. */
  positions: readonly string[];
  className: string;
};

/** Small crosses scattered behind a section. */
export function Pluses({ positions, className }: PlusesProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 left-1/2 -z-10 w-full max-w-[1440px] -translate-x-1/2"
    >
      {positions.map((position) => (
        <PlusIcon
          key={position}
          preserveAspectRatio="none"
          className={`absolute h-[18px] w-[17px] ${className} ${position}`}
        />
      ))}
    </div>
  );
}
