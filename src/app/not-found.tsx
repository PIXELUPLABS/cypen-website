import type { Metadata } from "next";
import { NotFoundPage } from "@/modules/not-found";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <NotFoundPage />;
}
