"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { routes } from "@/config/routes";

/** The header's row. The design sets it slightly higher on the home page. */
export function HeaderBar({ children }: { children: ReactNode }) {
  const isHome = usePathname() === routes.home;

  return (
    <Container
      className={`flex items-center justify-between pt-6 ${isHome ? "lg:pt-[25px]" : "lg:pt-8"}`}
    >
      {children}
    </Container>
  );
}
