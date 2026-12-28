import { createPageMetadata } from "@/lib/metadata";
import { AboutPage } from "@/modules/about";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Cypen is an Australian cyber security platform which continuously discovers, validates and remediates vulnerabilities across your attack surface.",
  path: "/about",
});

export default function Page() {
  return <AboutPage />;
}
