import { Container } from "@/components/ui/container";
import { FounderCard } from "./founder-card";
import { MissionCard } from "./mission-card";

/** Lines both cards up with the design's 1217px column. */
const column = "xl:pr-[113px] xl:pl-[110px]";

export function StorySection() {
  return (
    <section
      aria-label="Our mission and our founder’s story"
      className="relative isolate overflow-clip bg-midnight pt-10 pb-12 lg:pt-[109px] lg:pb-[94px]"
    >
      <Container className={`relative z-10 ${column}`}>
        <MissionCard />
      </Container>
      <FounderCard containerClassName={column} />
    </section>
  );
}
