import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** The design's 1440px frame: 24px side padding on phones, 32px on desktop. */
export function Container({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={cn("mx-auto w-full max-w-[1440px] px-6 md:px-8", className)}
      {...props}
    />
  );
}
