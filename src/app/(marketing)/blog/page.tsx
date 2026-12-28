import { createPageMetadata } from "@/lib/metadata";
import { BlogPage } from "@/modules/blog";

export const metadata = createPageMetadata({
  title: "Blog",
  description:
    "Security research, product updates and practical insights to help you reduce your attack surface exposure.",
  path: "/blog",
});

export default function Page() {
  return <BlogPage />;
}
