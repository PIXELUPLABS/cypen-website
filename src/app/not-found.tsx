import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="type-heading">Page not found</h1>
      <p className="type-body text-white/60">
        The page you are looking for doesn&apos;t exist or has moved.
      </p>
      <ButtonLink href="/">Back to home</ButtonLink>
    </main>
  );
}
