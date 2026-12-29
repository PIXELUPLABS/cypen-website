import { createPageMetadata } from "@/lib/metadata";
import { PlatformPage } from "@/modules/platform";

export const metadata = createPageMetadata({
  title: "How Cypen Works",
  description:
    "Cypen’s offensive security agent swarms continuously test your applications and infrastructure as they change. Find vulnerabilities sooner and fix them faster.",
  path: "/platform",
});

export default function Page() {
  return <PlatformPage />;
}
