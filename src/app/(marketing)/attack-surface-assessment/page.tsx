import { createPageMetadata } from "@/lib/metadata";
import { AttackSurfacePage } from "@/modules/attack-surface";

export const metadata = createPageMetadata({
  title: "Continuous Attack Surface Management",
  description:
    "Know what your organisation has exposed to the internet, around the clock. Request a free attack surface assessment from Cypen.",
  path: "/attack-surface-assessment",
});

export default function Page() {
  return <AttackSurfacePage />;
}
