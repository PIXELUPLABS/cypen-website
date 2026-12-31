import type { ReactNode } from "react";

type SafetyCardProps = {
  title: string;
  text: string;
  children: ReactNode;
  textClassName?: string;
  className?: string;
};

/** An illustration with its title and text under it. */
export function SafetyCard({
  title,
  text,
  children,
  textClassName = "",
  className = "",
}: SafetyCardProps) {
  return (
    <li
      className={`flex flex-col border border-hero/12 bg-[#eee] p-6 md:min-h-[440px] lg:min-h-[490px] ${className}`}
    >
      <div className="flex flex-1 items-center justify-center">{children}</div>
      <SafetyCardText
        title={title}
        text={text}
        className={`mt-6 lg:mt-0 ${textClassName}`}
      />
    </li>
  );
}

type SafetyCardTextProps = {
  title: string;
  text: string;
  className?: string;
};

export function SafetyCardText({
  title,
  text,
  className = "",
}: SafetyCardTextProps) {
  return (
    <div className={`text-hero ${className}`}>
      <h3 className="type-title text-xl leading-[22.5px] font-medium lg:text-2xl lg:leading-[27px]">
        {title}
      </h3>
      <p className="mt-2 leading-[23.1px] tracking-[-0.02em] text-hero/80 max-md:pb-px lg:text-lg lg:leading-[26px]">
        {text}
      </p>
    </div>
  );
}
