"use client";

import { useEffect, useRef } from "react";

type RequestSentProps = {
  firstName: string;
  email: string;
  nextStep: string;
};

/** Takes the place of the form once the request is sent. */
export function RequestSent({ firstName, email, nextStep }: RequestSentProps) {
  const ref = useRef<HTMLDivElement>(null);

  // The button that had the focus is gone, and may have been far down.
  useEffect(() => ref.current?.focus(), []);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      className="flex scroll-mt-24 flex-col gap-4 py-6 wrap-anywhere transition-[opacity,translate] duration-500 ease-out outline-none starting:translate-y-2 starting:opacity-0"
    >
      <p className="flex items-center gap-2.5 font-paper text-xs leading-4 tracking-[-0.02em] text-green uppercase">
        <span aria-hidden="true" className="size-1.5 bg-green" />
        Request sent
      </p>
      <h2 className="type-title text-[28px] leading-[34px] tracking-(--display-tracking-offset) lg:text-[40px] lg:leading-[48px]">
        Thanks, {firstName}. We’ll be in touch.
      </h2>
      <p className="leading-6 text-white/60 lg:text-lg lg:leading-7">
        We’ll email {email} within one business day {nextStep}.
      </p>
    </div>
  );
}
