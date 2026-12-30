import type { ReactNode } from "react";
import { cardSteps } from "./attack-surface-card.steps";
import {
  cameras,
  cveSystems,
  edges,
  grownSystems,
  knownSystems,
  tiles,
} from "./attack-surface-map.data";

const SPRITE = "/images/home/attack-surface-map.svg";
const CAMERA_MOVE = "transition-transform duration-1400 ease-glide";
const FADE = "transition-opacity duration-500";

/** On phones the design starts closer to the known systems. */
const PHONE_CLOSE_UP =
  "max-md:transform-[translate(-1.92%,-3.76%)_scale(1.1795)]";

type Camera = keyof typeof cameras;
type System = (typeof grownSystems)[number];

function getCamera(step: number): Camera {
  if (step >= cardSteps.cve) return "cve";
  if (step >= cardSteps.merged) return "merged";
  if (step >= cardSteps.grown) return "grown";
  return "known";
}

/** One drawing from the sprite. */
function Part({ name }: { name: string }) {
  return <use href={`${SPRITE}#${name}`} />;
}

const cameraOrder: Camera[] = ["known", "grown", "merged", "cve"];

/**
 * The ground lines look the same at every zoom level. Each camera has its own
 * set, which grows or shrinks as it hands over to the next.
 */
function GroundLines({ camera }: { camera: Camera }) {
  const active = cameraOrder.indexOf(camera);

  return cameraOrder.map((name, index) => {
    // The view zooms out until the last camera, which zooms back in.
    const isZoomIn = name === "cve" || (name === "merged" && active > index);
    const isPast = index < active;
    let scale = 1;
    if (index !== active) scale = isPast === isZoomIn ? 1.6 : 0.6;

    return (
      <g
        key={name}
        className={`origin-[544px_318px] transition-[transform,opacity] duration-1400 ease-glide ${index === active ? "" : "opacity-0"}`}
        style={{ transform: `scale(${scale})` }}
      >
        <rect
          x="-1000"
          y="-600"
          width="3110"
          height="1811"
          fill="url(#ground-lines)"
          transform={name === "known" ? "translate(12.5 17)" : undefined}
        />
      </g>
    );
  });
}

type SystemsProps = {
  systems: readonly System[];
  camera: Camera;
  isShown: boolean;
  delay: number;
  gap: number;
  isUnsure?: boolean;
};

/** Systems keep a readable size while the ground under them zooms. */
function Systems({
  systems,
  camera,
  isShown,
  delay,
  gap,
  isUnsure,
}: SystemsProps) {
  const { scale, systemSize } = cameras[camera];

  return systems.map(({ kind, x, y }, index) => (
    <g key={`${x},${y}`} transform={`translate(${x} ${y})`}>
      <g
        className={CAMERA_MOVE}
        style={{ transform: `scale(${systemSize / scale})` }}
      >
        <g
          className={`transition-[transform,opacity] ease-out ${isShown ? "duration-500" : "translate-y-[-14px] opacity-0 duration-300"}`}
          style={{
            transitionDelay: isShown ? `${delay + index * gap}ms` : undefined,
          }}
        >
          <Part name={`system-${kind}`} />
          {isUnsure !== undefined && (
            <g
              className={`transition-opacity duration-300 ${isUnsure ? "" : "opacity-0"}`}
              style={{
                transitionDelay: isUnsure
                  ? `${(index * 7) % 25}0ms`
                  : undefined,
              }}
            >
              <Part name="unsure" />
            </g>
          )}
        </g>
      </g>
    </g>
  ));
}

/** Text drawn on the map. Larger on phones, where the map is small. */
function Label({
  name,
  isShown,
  delay = 0,
  className = "",
}: {
  name: string;
  isShown: boolean;
  delay?: number;
  className?: string;
}) {
  return (
    <g
      className={`${FADE} [transform-box:fill-box] ${isShown ? "" : "opacity-0"} ${className}`}
      style={{ transitionDelay: isShown ? `${delay}ms` : undefined }}
    >
      <Part name={`label-${name}`} />
    </g>
  );
}

const pings = [
  { x: 677.7, y: 135.6, colour: "#DBABF2", label: "443", origin: "" },
  {
    x: 776,
    y: 218,
    colour: "#F5BF8F",
    label: "3389",
    origin: "max-md:origin-right max-md:-translate-x-5 max-md:-translate-y-2",
  },
  { x: 390.8, y: 438.1, colour: "#DBABF2", label: "22", origin: "" },
];

const rings = [
  { rx: 11.5, ry: 6.35, opacity: 0.7 },
  { rx: 21.1, ry: 11.83, opacity: 0.35 },
  { rx: 31.9, ry: 18, opacity: 0.15 },
];

/** Systems that were just spotted, with rings spreading from them. */
function Pings({ step }: { step: number }) {
  const isShown = step === cardSteps.spotted;

  return pings.map(({ x, y, colour, label, origin }, index) => (
    <g key={label}>
      <g transform={`translate(${x} ${y})`} stroke={colour}>
        {rings.map(({ rx, ry, opacity }, ring) => (
          <ellipse
            key={rx}
            rx={rx}
            ry={ry}
            strokeOpacity={opacity}
            className={`transition-[transform,opacity] ease-out ${isShown ? "duration-700" : "scale-30 opacity-0 duration-300"}`}
            style={{
              transitionDelay: isShown
                ? `${index * 300 + ring * 130}ms`
                : undefined,
            }}
          />
        ))}
      </g>
      <Label
        name={label}
        isShown={isShown}
        delay={index * 300 + 200}
        className={`origin-left max-md:scale-150 ${origin}`}
      />
    </g>
  ));
}

/**
 * The design's blurred glow, as see-through lines on top of each other. A real
 * blur is redrawn on every frame of the zoom, which makes Safari stutter.
 */
const glow = [
  { width: 20, opacity: 0.008 },
  { width: 16, opacity: 0.014 },
  { width: 12, opacity: 0.024 },
  { width: 8, opacity: 0.029 },
  { width: 4, opacity: 0.022 },
];

/** The purple line around everything that faces the internet. */
function Edge({
  shape,
  isShown,
  delay,
}: {
  shape: keyof typeof edges;
  isShown: boolean;
  delay: number;
}) {
  return (
    <g
      strokeLinejoin="round"
      className={`transition-opacity ${isShown ? "duration-800" : "opacity-0 duration-400"}`}
      style={{ transitionDelay: isShown ? `${delay}ms` : undefined }}
    >
      {glow.map(({ width, opacity }) => (
        <path
          key={width}
          d={edges[shape]}
          stroke="#990DD9"
          strokeOpacity={opacity}
          vectorEffect="non-scaling-stroke"
          style={{ strokeWidth: `calc(var(--unit) * ${width})` }}
        />
      ))}
      <path
        d={edges[shape]}
        stroke="#fff"
        strokeOpacity="0.2"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

/** Moves with the camera. */
function World({ camera, children }: { camera: Camera; children: ReactNode }) {
  const { x, y, scale } = cameras[camera];

  return (
    <g
      className={CAMERA_MOVE}
      style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
    >
      {children}
    </g>
  );
}

function Tiles({ step, isFront }: { step: number; isFront: boolean }) {
  return tiles
    .filter(({ y }) => y > 0 === isFront)
    .map(({ id, x, y, pulse, isLate }) => {
      const isShown = step >= (isLate ? cardSteps.cve : cardSteps.grown);
      // Nearest to the known tile first.
      const delay = 350 + Math.hypot(x, y * 1.75) * (isLate ? 1.5 : 3.5);

      return (
        <g key={id} transform={`translate(${x} ${y})`}>
          <g
            className={`transition-[transform,opacity] duration-600 ease-out ${isShown ? "" : "translate-y-[16px] opacity-0"}`}
            style={{ transitionDelay: isShown ? `${delay}ms` : undefined }}
          >
            <Part name="tile" />
            {pulse > 0 && (
              <g
                className={`transition-opacity duration-900 ${isShown ? "" : "opacity-40"}`}
                style={{
                  opacity:
                    step === cardSteps.grown || step === cardSteps.spotted
                      ? pulse
                      : undefined,
                  transitionDelay: isShown ? `${delay + 350}ms` : undefined,
                }}
              >
                <g className={step >= cardSteps.merged ? "opacity-0" : ""}>
                  <Part name="pulse" />
                </g>
              </g>
            )}
            <Part name={`rooms-${id}`} />
          </g>
        </g>
      );
    });
}

type AttackSurfaceMapProps = { step: number };

/** Frames 1a, 1b, 1c and 2 of the storyboard: one map, seen by four cameras. */
export function AttackSurfaceMap({ step }: AttackSurfaceMapProps) {
  const camera = getCamera(step);
  const isGrown = step >= cardSteps.grown;
  const isMerged = step >= cardSteps.merged && step < cardSteps.cve;
  const isCve = step >= cardSteps.cve;
  const isNextEdge = step === cardSteps.nextEdge;

  return (
    <svg
      viewBox="0 0 1110 611"
      fill="none"
      className={`absolute top-0 left-1/2 aspect-[1110/611] h-full max-w-none -translate-x-1/2 overflow-visible [transition:opacity_700ms,transform_1400ms_var(--ease-glide)] ${camera === "known" ? PHONE_CLOSE_UP : ""} ${step >= cardSteps.report ? "opacity-0" : ""}`}
    >
      <defs>
        <pattern
          id="ground-lines"
          width="210"
          height="120"
          patternUnits="userSpaceOnUse"
          patternTransform="translate(30 15.5)"
        >
          <path
            d="M0 0L210 120M0 120L210 0"
            stroke="#fff"
            strokeOpacity="0.075"
          />
        </pattern>
        <linearGradient
          id="cve-beam"
          x1="544"
          y1="96.82"
          x2="544"
          y2="520"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#F28C33" stopOpacity="0.16" />
          <stop offset="1" stopColor="#F28C33" stopOpacity="0" />
        </linearGradient>
      </defs>

      <GroundLines camera={camera} />

      <g
        className={`${FADE} ${isNextEdge ? "duration-900" : "opacity-0"} origin-[555px_318px] transition-[transform,opacity] ease-out ${step >= cardSteps.nextEdge ? "" : "scale-60"}`}
      >
        <Part name="next-ring" />
      </g>

      <World camera={camera}>
        <Tiles step={step} isFront={false} />
        <image
          href="/images/home/known-assets-tile-1221.webp"
          x="-85.31"
          y="-49.05"
          width="170.88"
          height="102.44"
        />
        <Part name="wall" />
        {[1, 2, 3, 4, 5, 6].map((group) => (
          <g
            key={group}
            className={step === cardSteps.known ? "animate-shimmer" : ""}
            style={{ animationDelay: `${group * -370}ms` }}
          >
            <Part name={`dots-${group}`} />
          </g>
        ))}
        <Tiles step={step} isFront />
        <path
          d="M0 -145.71L255 0L0 145.71L-255 0L0 -145.71Z"
          stroke="#fff"
          strokeOpacity="0.35"
          vectorEffect="non-scaling-stroke"
          className={`${FADE} ${isMerged ? "delay-900" : "opacity-0"}`}
        />
      </World>

      <World camera={camera}>
        <Edge shape="known" isShown={!isGrown} delay={0} />
        <Edge shape="grown" isShown={isGrown && !isCve} delay={1300} />
        <Edge shape="cve" isShown={isCve} delay={900} />
      </World>

      {/* The question falls on every system at once. */}
      <path
        d="M544 96.82L320 264L544 520L768 392L544 96.82Z"
        fill="url(#cve-beam)"
        className={`origin-[544px_96.82px] transition-[transform,opacity] duration-900 ease-glide ${step >= cardSteps.beam ? "" : "scale-y-0 opacity-0"}`}
      />
      <g
        className={`origin-[544px_96.82px] transition-[transform,opacity] duration-900 ease-glide ${step >= cardSteps.beam ? "" : "scale-y-0 opacity-0"}`}
      >
        <Part name="rays" />
      </g>

      <World camera={camera}>
        <Systems
          systems={knownSystems}
          camera={camera}
          isShown={step === cardSteps.known}
          delay={200}
          gap={180}
        />
        <Systems
          systems={grownSystems}
          camera={camera}
          isShown={isGrown && !isCve}
          delay={1000}
          gap={60}
        />
        <Systems
          systems={cveSystems}
          camera={camera}
          isShown={isCve}
          delay={600}
          gap={25}
          isUnsure={step >= cardSteps.unsure}
        />
      </World>

      <Label
        name="known"
        isShown={step === cardSteps.grown || step === cardSteps.spotted}
        delay={step === cardSteps.grown ? 1400 : 0}
      />
      <Pings step={step} />
      <Label name="yesterday" isShown={isMerged} delay={1200} />
      <Label
        name="next"
        isShown={isNextEdge}
        delay={700}
        className="max-md:hidden"
      />
      <Label
        name="outside"
        isShown={isNextEdge}
        delay={900}
        className="max-md:hidden"
      />

      <g
        className={`transition-[transform,opacity] duration-700 ease-out ${isCve ? "delay-700" : "-translate-y-[40px] opacity-0"}`}
      >
        <image
          href="/images/home/cve-beacon-344.webp"
          x="503"
          y="47"
          width="86"
          height="61"
        />
      </g>
      <Label
        name="cve"
        isShown={isCve}
        delay={1100}
        className="origin-left max-md:scale-150"
      />
      <Label
        name="question"
        isShown={isCve}
        delay={1400}
        className="origin-left max-md:translate-y-[6px] max-md:scale-150"
      />
      <Label name="known-far" isShown={isCve} delay={1400} />
    </svg>
  );
}
