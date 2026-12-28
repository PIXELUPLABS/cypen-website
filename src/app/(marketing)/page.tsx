import { createPageMetadata } from "@/lib/metadata";
import { HomePage } from "@/modules/home";

export const metadata = createPageMetadata({ path: "/" });

export default function Page() {
  return <HomePage />;
}
