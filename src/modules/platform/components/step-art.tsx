import type { Step } from "../platform.content";
import { Drawing } from "./drawing";
import { DiscoverDrawing } from "./step-discover";
import { FindDrawing } from "./step-find";
import { FixDrawing } from "./step-fix";
import { RetestDrawing } from "./step-retest";

/** `top` is where the picture starts in the coordinates of the drawing. */
const drawings = {
  "step-discover": { Scene: DiscoverDrawing, top: -38 },
  "step-find": { Scene: FindDrawing, top: 0 },
  "step-fix": { Scene: FixDrawing, top: -80 },
  "step-test": { Scene: RetestDrawing, top: -32.36 },
} satisfies Record<Step["image"], unknown>;

type StepArtProps = {
  image: Step["image"];
  alt: string;
  isPaused?: boolean;
};

/** The illustration of a step, without the paper behind it. */
export function StepArt({ image, alt, isPaused }: StepArtProps) {
  const { Scene, top } = drawings[image];

  return (
    <Drawing
      viewBox={`0 ${top} 864 640`}
      alt={alt}
      isPaused={isPaused}
      className="absolute inset-0"
    >
      <Scene />
    </Drawing>
  );
}
