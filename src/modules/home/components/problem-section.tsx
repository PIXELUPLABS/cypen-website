import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { problemContent } from "../home.content";
import { ProblemIntro } from "./problem-intro";

export function ProblemSection() {
  const { eyebrow, title, description, sceneAlt, slides, slidesAlt } =
    problemContent;

  return (
    <section
      aria-labelledby="problem-title"
      className="relative overflow-clip bg-panel-raised lg:bg-panel"
    >
      <Image
        src="/images/home/dither-texture.webp"
        alt=""
        width={850}
        height={431}
        sizes="100vw"
        className="absolute top-0 hidden w-full opacity-[0.012] lg:block"
      />
      <Container className="relative flex flex-col items-center pt-16 pb-[65px] lg:pt-[120px] lg:pb-[116.2px]">
        <Eyebrow>{eyebrow}</Eyebrow>
        <ProblemIntro
          title={title}
          description={description}
          sceneAlt={sceneAlt}
          slides={slides}
          slidesAlt={slidesAlt}
        />
      </Container>
    </section>
  );
}
