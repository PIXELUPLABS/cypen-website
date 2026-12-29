import { createPageMetadata } from "@/lib/metadata";
import { PartnersPage } from "@/modules/partners";

export const metadata = createPageMetadata({
  title: "Partner with Cypen",
  description:
    "Deliver continuous offensive security to your customers through resale or managed services. Apply to become a Cypen partner.",
  path: "/partners",
});

export default function Page() {
  return <PartnersPage />;
}
