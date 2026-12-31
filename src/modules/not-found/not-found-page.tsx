import { ButtonLink } from "@/components/ui/button";
import { Backdrop } from "./components/backdrop";

const dash =
  "absolute text-white/25 bg-repeat-round! [--dash-length:6px] [--dash-period:8px]";

export function NotFoundPage() {
  return (
    <main className="relative isolate grid flex-1 place-items-center overflow-clip p-6">
      <Backdrop />
      <div className="w-full max-w-[400px] bg-panel p-3 max-sm:mb-[0.8px] sm:mb-[7px]">
        <div className="relative flex flex-col items-center gap-6 px-[9px] py-[33px] text-center sm:px-[25px]">
          <span className={`inset-x-0 top-0 dash-x-fit ${dash}`} />
          <span className={`inset-x-0 bottom-0 dash-x-fit ${dash}`} />
          <span className={`inset-y-0 left-0 dash-y-fit ${dash}`} />
          <span className={`inset-y-0 right-0 dash-y-fit ${dash}`} />
          <div className="flex flex-col gap-3">
            <h1 className="type-title text-[32px] leading-[1.1] font-medium sm:text-[40px]">
              Page not found
            </h1>
            <p className="leading-[21px] tracking-[-0.02em] text-balance text-white/70">
              This page doesn’t exist, or it has moved.
            </p>
          </div>
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
