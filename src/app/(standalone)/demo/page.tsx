import { createPageMetadata } from "@/lib/metadata";
import { DemoPage } from "@/modules/demo";

export const metadata = createPageMetadata({
  title: "Get a demo",
  description:
    "See Cypen in action. Request a demo of continuous AI penetration testing across your attack surface.",
  path: "/demo",
});

export default function Page() {
  return <DemoPage />;
}
