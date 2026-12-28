"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import "@/styles/globals.css";

type GlobalErrorProps = { error: unknown; retry: () => void };

/** Last resort: only shown when the root layout itself fails, so it replaces it. */
export default function GlobalError({ error, retry }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-dvh flex-col">
        <title>Something went wrong</title>
        <main className="flex flex-1 flex-col items-center justify-center gap-6 px-6 text-center">
          <h1 className="type-heading">Something went wrong</h1>
          <Button onClick={() => retry()}>Try again</Button>
        </main>
      </body>
    </html>
  );
}
