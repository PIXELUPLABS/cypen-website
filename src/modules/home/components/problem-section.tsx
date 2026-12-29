import { problemContent } from "../home.content";
import { ProblemIntro } from "./problem-intro";

export function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-title"
      className="overflow-clip bg-panel-raised lg:bg-panel"
    >
      <ProblemIntro {...problemContent} />
    </section>
  );
}
