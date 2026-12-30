import type { SolutionIllustrationName } from "../home.types";

const orange = "#d56700";
const green = "#208717";

/** A frame and an eye on the asset that is kept in view. */
function InView() {
  return (
    <g stroke={orange}>
      <path
        d="M156.75 182v-10h10M206.75 182v-10h-10M206.75 212v10h-10M156.75 212v10h10"
        strokeWidth="2"
      />
      <path
        d="M173.8 197c2.2-3.6 4.9-5.3 8-5.3s5.8 1.7 8 5.3c-2.2 3.6-4.9 5.3-8 5.3s-5.8-1.7-8-5.3Z"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="181.8" cy="197" r="2.4" fill={orange} stroke="none" />
    </g>
  );
}

/** Three weaknesses joined into one way in. */
function ExploitPath() {
  return (
    <>
      <path
        d="M201.467 202.747l13.496 23.375a1.417 1.417 0 0 1-1.227 2.125h-26.991a1.417 1.417 0 0 1-1.227-2.125l13.495-23.375a1.417 1.417 0 0 1 2.454 0ZM189.199 225.414h22.083L200.24 206.289 189.199 225.414ZM198.824 221.164h2.833v2.833h-2.833v-2.833ZM198.824 211.247h2.833v7.084h-2.833v-7.084Z"
        fill="#000"
        fillOpacity="0.47"
      />
      <path d="M33.8 49v37h74v74h92.5v14" stroke={orange} strokeWidth="1.5" />
      <path
        d="M196.3 173.5h8l-4 6.5zM29.8 45h8v8h-8zM102.8 81h10v10h-10zM138.8 154h12v12h-12z"
        fill={orange}
      />
    </>
  );
}

/** Every weakness is fixed with a prompt pasted into an assistant. */
function FixPrompt() {
  return (
    <>
      <path
        d="M32.25 51.25l6.5-6.5 1 1-7.5 7.5-4.5-4.5 1-1zM106.25 88.25l6.5-6.5 1 1-7.5 7.5-4.5-4.5 1-1zM143.25 162.25l6.5-6.5 1 1-7.5 7.5-4.5-4.5 1-1zM196.25 221.5l17.333-17.333 2.667 2.666-20 20-12-12 2.667-2.666z"
        fill={green}
      />
      <path d="M174.5 108h98v2.425h-98z" fill="#d76801" />
      <path
        d="M175.125 58.625h96.75v48.75h-96.75z"
        fill="#fdd3ae"
        stroke={orange}
        strokeWidth="1.25"
      />
      <path d="M187.5 73h14v14h-14z" stroke={orange} strokeWidth="2" />
      <path
        d="M193.5 79h14v14h-14z"
        fill="#fdd3ae"
        stroke={orange}
        strokeWidth="2"
      />
      <path
        d="M220.5 72h38v3h-38zM220.5 81h28v3h-28zM220.5 90h34v3h-34z"
        fill={orange}
        fillOpacity="0.7"
      />
      <path
        d="M200.3 108v66"
        stroke={orange}
        strokeWidth="1.5"
        strokeDasharray="3"
        strokeDashoffset="1.5"
      />
      <path d="M196.3 173.5h8l-4 6.5z" fill={orange} />
    </>
  );
}

/** Something changes, it is tested, fixed and tested again. */
function TestingLoop() {
  return (
    <>
      <path
        d="M86.8 86H161M181.8 102v74M165.8 197h-95v-90"
        stroke="#313131"
        strokeWidth="1.5"
      />
      <path
        d="M160 82v8l5.8-4zM177.8 175h8l-4 6zM66.8 108h8l-4-6z"
        fill="#313131"
      />
      <path d="M70.8 80v12M64.8 86h12" stroke="#8a45c4" strokeWidth="1.8" />
      <g stroke={orange} strokeWidth="1.4">
        <path d="M181.8 79.5l7.2 12.5h-14.4z" strokeLinejoin="round" />
        <path d="M181.8 84v4M181.8 89.3v1.2" />
      </g>
      <path d="M175.8 197.2l4.2 4 7.8-8.2" stroke={green} strokeWidth="1.8" />
      <path
        d="M141.301 137C140.461 134.08 138.782 131.471 136.472 129.498C134.161 127.525 131.322 126.274 128.307 125.901C125.292 125.528 122.233 126.049 119.512 127.4C116.791 128.751 114.527 130.872 113.001 133.5M111.301 146C112.14 148.92 113.82 151.528 116.13 153.502C118.44 155.475 121.279 156.726 124.295 157.099C127.31 157.472 130.368 156.95 133.089 155.599C135.811 154.248 138.075 152.127 139.601 149.5M112.602 125.5V134H121.002M140.002 157.5V149H131.602"
        stroke="#fff"
        strokeWidth="2.4"
      />
    </>
  );
}

/** What is drawn on top of the cells. */
export const solutionDetails = {
  visibility: InView,
  depth: ExploitPath,
  remediate: FixPrompt,
  continuous: TestingLoop,
} satisfies Record<SolutionIllustrationName, () => React.ReactNode>;
