import { Container } from "@/components/ui/container";
import { exploreContent } from "../report.content";
import { ReportViewer } from "./report-viewer";

export function ExploreSection() {
  const { title, text } = exploreContent;

  return (
    <section
      aria-labelledby="explore-title"
      className="overflow-clip py-16 lg:pt-[120px] lg:pb-0"
    >
      <Container>
        <div className="flex flex-col gap-4 lg:min-h-28 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
          <h2
            id="explore-title"
            className="type-heading max-lg:leading-[31px] max-lg:tracking-[0.002em]"
          >
            {title[0]} <br className="max-lg:hidden" />
            {title[1]}
          </h2>
          <p className="text-sm leading-5 text-white/65 max-md:max-w-[343px] lg:w-[639px] lg:text-base lg:leading-7">
            {text}
          </p>
        </div>
        <ReportViewer />
      </Container>
    </section>
  );
}
