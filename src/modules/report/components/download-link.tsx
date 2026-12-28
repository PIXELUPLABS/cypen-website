"use client";

import { ButtonLink } from "@/components/ui/button";
import { routes } from "@/config/routes";
import { downloadFormId, downloadLabel } from "../report.content";

/** Leads to the download form in the viewer, further down the page. */
export function DownloadLink() {
  return (
    <ButtonLink
      size="fit"
      href={`${routes.sampleReport}#${downloadFormId}`}
      onClick={(event) => {
        const form = document.getElementById(downloadFormId);
        if (!form || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        const isReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        form.scrollIntoView({ behavior: isReduced ? "instant" : "smooth" });
        form
          .querySelector<HTMLInputElement>("input[type=email]")
          ?.focus({ preventScroll: true });
      }}
    >
      {downloadLabel}
    </ButtonLink>
  );
}
