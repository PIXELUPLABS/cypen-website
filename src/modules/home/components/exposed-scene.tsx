import type { ReactNode } from "react";
import {
  callDot,
  newsBars,
  PLAYED_BARS,
  voiceBars,
} from "./exposed-scene.paths";

const SPRITE = "/images/home/exposed-scene.svg";

/** The storyboard frames, plus the moments between frames 4 and 5. */
export const sceneSteps = {
  laptop: 1,
  news: 2,
  ringing: 3,
  answered: 4,
  thinking: 5,
  secondQuestion: 6,
  thirdQuestion: 7,
  newsAgain: 8,
} as const;

type StepProps = { step: number };

/** One drawing from the sprite. */
function Part({ name }: { name: string }) {
  return <use href={`${SPRITE}#${name}`} />;
}

/** Every layer shares the coordinates of the Figma scene, so they line up. */
function Layer({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 1073.48 574.34"
      className={`absolute inset-0 size-full overflow-visible ease-glide ${className}`}
    >
      {children}
    </svg>
  );
}

/** Words appear one after another once `isShown`. */
function Words({
  name,
  count,
  isShown,
  gap,
}: {
  name: string;
  count: number;
  isShown: boolean;
  gap: number;
}) {
  return Array.from({ length: count }, (_, index) => (
    <g
      key={index}
      className={`transition-opacity duration-300 ${isShown ? "" : "opacity-0"}`}
      style={{ transitionDelay: isShown ? `${index * gap}ms` : undefined }}
    >
      <Part name={`${name}-${index + 1}`} />
    </g>
  ));
}

function NewsCard({ step }: StepProps) {
  const isShown = step >= sceneSteps.news;
  let look = "opacity-100";
  if (!isShown) look = "-translate-x-[4%] -translate-y-[4.3%] opacity-0";
  else if (step < sceneSteps.ringing) look = "opacity-100";
  else if (step < sceneSteps.thinking) look = "opacity-45";
  else if (step < sceneSteps.newsAgain) look = "opacity-30";

  return (
    <Layer
      className={`transition-[opacity,translate] duration-600 will-change-[opacity,translate] ${look}`}
    >
      <Part name="news" />
      {newsBars.map((bar, index) => (
        <path
          key={bar}
          d={bar}
          fill="#F2A35B"
          className={`origin-bottom transition-transform duration-400 ease-out [transform-box:fill-box] ${isShown ? "" : "scale-y-0"}`}
          style={{
            transitionDelay: isShown ? `${300 + index * 25}ms` : undefined,
          }}
        />
      ))}
    </Layer>
  );
}

const TICK = 480;

/** Counts from 00:00 up to the 00:04 in the design. */
function CallTimer({ step }: StepProps) {
  const isShown = step >= sceneSteps.answered;
  const isCounting = isShown && step < sceneSteps.newsAgain;

  return (
    <g
      className={`transition-opacity duration-300 ${isShown ? "delay-150" : "opacity-0"}`}
    >
      <Part name="time" />
      {isCounting &&
        [0, 1, 2, 3].map((digit) => (
          <text
            key={digit}
            transform="matrix(0.866 0.5 0 1 690.4 194.6)"
            fill="#fff"
            fillOpacity="0.8"
            className="animate-tick font-paper text-[11.4px] opacity-0"
            style={{
              animationDuration: `${TICK}ms`,
              animationDelay: `${digit * TICK}ms`,
            }}
          >
            {digit}
          </text>
        ))}
      <g
        className={`transition-opacity duration-0 ${isShown ? "" : "opacity-0"}`}
        style={{ transitionDelay: isShown ? `${4 * TICK}ms` : undefined }}
      >
        <Part name="time-4" />
      </g>
    </g>
  );
}

function CallCard({ step }: StepProps) {
  const isShown = step >= sceneSteps.ringing;
  const isAnswered = step >= sceneSteps.answered;
  const isRinging = isShown && !isAnswered;
  const isSpeaking = isAnswered && step < sceneSteps.thinking;
  let look = "translate-x-[3.6%] -translate-y-[3.9%] opacity-0";
  if (isShown) look = step < sceneSteps.thinking ? "" : "opacity-60";

  return (
    <Layer
      className={`transition-[opacity,translate] duration-600 will-change-[opacity,translate] ${look}`}
    >
      <Part name="call" />
      <path
        d={callDot}
        fill="#65CC5C"
        className={isRinging ? "animate-ring" : ""}
      />
      <g
        className={`transition-opacity duration-200 ${isAnswered ? "opacity-0" : ""}`}
      >
        <Part name="ringing" />
      </g>
      <g
        className={`transition-opacity duration-300 ${isAnswered ? "delay-150" : "opacity-0"}`}
      >
        <Part name="answered" />
      </g>
      <CallTimer step={step} />
      <Words name="quote" count={3} isShown={isAnswered} gap={220} />
      {voiceBars.map((bar, index) => (
        <g
          key={bar}
          className={`transition-opacity duration-300 ${isAnswered ? "" : "opacity-15"}`}
          style={{
            transitionDelay: isAnswered ? `${index * 30}ms` : undefined,
          }}
        >
          <path
            d={bar}
            fill="#B182C2"
            fillOpacity={index < PLAYED_BARS ? 1 : 0.35}
            className="origin-center [transform-box:fill-box] data-speaking:animate-voice"
            data-speaking={isSpeaking && index < PLAYED_BARS ? "" : undefined}
            style={{
              animationDelay: `${(index * 137) % 500}ms`,
              animationDuration: `${420 + ((index * 73) % 240)}ms`,
            }}
          />
        </g>
      ))}
    </Layer>
  );
}

function ThinkingCard({ step }: StepProps) {
  const isShown = step >= sceneSteps.thinking;

  return (
    <Layer
      className={`transition-[opacity,translate] duration-600 will-change-[opacity,translate] ${isShown ? "" : "translate-x-[3.6%] -translate-y-[3.9%] opacity-0"}`}
    >
      <Part name="thinking" />
      <g className="[&>g]:[transition-duration:200ms]">
        <Words name="q1" count={5} isShown={isShown} gap={90} />
        <Words
          name="q2"
          count={2}
          isShown={step >= sceneSteps.secondQuestion}
          gap={120}
        />
        <Words
          name="q3"
          count={5}
          isShown={step >= sceneSteps.thirdQuestion}
          gap={90}
        />
      </g>
    </Layer>
  );
}

type ExposedSceneProps = StepProps & {
  alt: string;
  /** Until this is true only the empty space is kept. */
  isLoaded: boolean;
  className?: string;
};

/** The laptop with its news, call and thinking cards, at one step of the story. */
export function ExposedScene({
  step,
  alt,
  isLoaded,
  className = "",
}: ExposedSceneProps) {
  return (
    <div
      role="img"
      aria-label={alt}
      // The part of the Figma scene that holds the drawing: 725 × 512 from 195, 36.
      className={`relative aspect-[725/512] w-full max-w-[725px] ${className}`}
    >
      {isLoaded && (
        <div className="absolute top-[-7.03%] left-[-26.9%] h-[112.18%] w-[148.07%]">
          <Layer
            className={`transition-[opacity,translate] duration-600 ${step >= sceneSteps.laptop ? "" : "translate-y-[4%] opacity-0"}`}
          >
            <Part name="laptop" />
          </Layer>
          <NewsCard step={step} />
          <CallCard step={step} />
          <ThinkingCard step={step} />
        </div>
      )}
    </div>
  );
}
