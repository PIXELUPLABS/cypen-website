/**
 * The footer's jump game. It moves existing elements with transforms, outside
 * React, so nothing re-renders while it runs.
 */

import {
  createParts,
  DRONE_BOTTOM,
  getLevel,
  getNewKind,
  LIFT,
  type ObstacleKind,
  pickKind,
  TONES,
} from "./jump-obstacles";

export type GameState = "idle" | "playing" | "over";

type GameElements = {
  /** Gets `data-state` and `data-tone`, for the styles. */
  root: HTMLElement;
  /** The visible strip. Its right edge is where blocks come in. */
  stage: HTMLElement;
  /** Gets `data-gait`, which moves the feet of the `Eyebrow` inside it. */
  runner: HTMLElement;
  ground: HTMLElement;
  /** Reused in turn. The first one is part of the resting layout. */
  blocks: readonly HTMLElement[];
  /** Crosses in the background, which drift by more slowly. */
  crosses: readonly HTMLElement[];
  score: HTMLElement;
  /** Stays empty until there is a high score. */
  best: HTMLElement;
};

type Block = {
  element: HTMLElement;
  picture: HTMLElement;
  isUsed: boolean;
  kind: ObstacleKind;
  x: number;
  width: number;
  height: number;
  /** How high its lower edge is. Below the ground it is out of sight. */
  bottom: number;
  /** How fast it comes in, compared to the ground. */
  pace: number;
  /** When it came in or, for a riser, when it started to rise. */
  since: number;
};

/** The speed triples. Most of it is gained early, and it never quite stops. */
const START_SPEED = 400;
const MAX_SPEED = 1250;
/** After this many seconds, 63% of the way to the top speed. */
const SPEED_UP_TIME = 28;
/** Time to get from standing still to full speed. */
const EASE_IN = 0.5;

const GRAVITY = 2600;
/** Jumps stay as high, but get quicker along with the game, up to this much. */
const MAX_GRAVITY = 1.6;
const JUMP_HEIGHT = 175;
/** The height of the small hop when a game starts. */
const HOP_HEIGHT = 53;
/** The speed of cutting a jump short. */
const DIVE_VELOCITY = -1100;
/** A press this long before landing still counts. */
const JUMP_BUFFER = 0.13;

/** How far the runner may overlap a block before it counts as a crash. */
const FORGIVENESS = 8;
/** How much too early or late a jump can be and still clear a block. */
const JUMP_LEEWAY = 0.15;
/** Time a block takes to cross the strip at top speed. */
const MIN_REACTION_TIME = 0.6;
/** The same for a rushing block, and how much faster than the rest it can be. */
const MIN_RUSH_TIME = 0.5;
const MAX_RUSH = 1.35;
/** Time between landing and the next obstacle, at first and at top speed. */
const REST_TIME = { first: 0.35, last: 0.15 };
/** At most this much is added to it by chance. */
const EXTRA_TIME = { first: 0.7, last: 0.2 };
/** From the runner's feet to its head, a little less than it looks. */
const RUNNER_HEIGHT = 40;

/** A riser starts this long before it reaches the runner. */
const RISER_WARNING = 0.75;
const RISER_TIME = 0.26;
/** How much of a riser shows before it rises. */
const RISER_STUB = 14;
/** Stops the press that caused a crash from starting a new game. */
const RESTART_DELAY = 450;

const PICTURE = { width: 213, height: 100 };
const FIRST_BLOCK = { width: 64, height: 60 };
const DASH = 8;

/** Points per pixel, as in Chrome's game: about ten a second at first. */
const POINTS = 0.025;
/** The score blinks each time it passes this many points. */
const MILESTONE = 100;
const BLINK_TIME = 1.5;
const BLINK_PERIOD = 0.5;
const BEST_KEY = "cypen-jump-best";

/** Time the runner takes for two steps, in seconds. */
const STRIDE = { first: 0.25, last: 0.12 };

const random = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const mix = (from: number, to: number, amount: number) =>
  from + (to - from) * amount;

const formatPoints = (points: number) => String(points).padStart(5, "0");

// Storage can be blocked, in which case the high score lasts until a reload.
function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(points: number) {
  try {
    localStorage.setItem(BEST_KEY, String(points));
  } catch {}
}

export function createJumpGame(elements: GameElements) {
  const { root, stage, runner, ground, crosses } = elements;
  const blocks: Block[] = elements.blocks.map((element) => ({
    element,
    picture: element.firstElementChild as HTMLElement,
    isUsed: false,
    kind: "block",
    x: 0,
    width: 0,
    height: 0,
    bottom: 0,
    pace: 1,
    since: 0,
  }));

  let state: GameState = "idle";
  let frame = 0;
  let lastTime = 0;
  let overAt = 0;

  let elapsed = 0;
  let speed = 0;
  let distance = 0;
  /** From 0 at the first speed to 1 at the top speed. */
  let progress = 0;
  let level = 0;
  let nextKind: ObstacleKind = "block";
  let nextObstacleAt = 0;

  let best = loadBest();
  let points = 0;
  let blinkUntil = 0;

  let height = 0;
  let velocity = 0;
  let gravity = GRAVITY;
  let bufferedJump = 0;

  // Measured when a game starts.
  let stageLeft = 0;
  let stageRight = 0;
  let runnerLeft = 0;
  let runnerWidth = 0;
  let restHeight = 0;
  let maxSpeed = MAX_SPEED;
  let crossLefts: number[] = [];
  let restingBlock = { x: 0, width: 0, height: 0 };

  function setState(next: GameState) {
    state = next;
    root.dataset.state = next;
  }

  function measure() {
    const origin = root.getBoundingClientRect();
    const strip = stage.getBoundingClientRect();
    stageLeft = strip.left - origin.left;
    stageRight = strip.right - origin.left;
    runnerLeft = runner.offsetLeft;
    runnerWidth = runner.offsetWidth;
    restHeight =
      root.offsetHeight - 1 - (runner.offsetTop + runner.offsetHeight);
    crossLefts = crosses.map((cross) => cross.offsetLeft);
    maxSpeed = Math.min(
      MAX_SPEED,
      (stageRight - runnerLeft - runnerWidth) / MIN_REACTION_TIME,
    );

    const { element } = blocks[0];
    restingBlock = {
      x: element.offsetLeft,
      width: element.offsetWidth,
      height: element.offsetHeight,
    };
  }

  function clearStyles() {
    for (const element of [runner, ground, ...crosses]) {
      element.style.transform = "";
    }
    elements.score.style.opacity = "";
    runner.style.removeProperty("--stride");
    for (const block of blocks) {
      block.isUsed = false;
      block.element.removeAttribute("style");
      block.picture.style.transform = "";
      delete block.element.dataset.hit;
      delete block.element.dataset.tone;
    }
  }

  function placeBlock(block: Block, x: number, width: number, tall: number) {
    Object.assign(block, { isUsed: true, x, width, height: tall });
    const { style } = block.element;
    style.visibility = "visible";
    style.left = "0";
    style.width = `${width}px`;
    style.height = `${tall}px`;
  }

  const getGravity = () => GRAVITY * mix(1, MAX_GRAVITY, progress);
  const getJumpTime = () => 2 * Math.sqrt((2 * JUMP_HEIGHT) / getGravity());

  /** How much faster than the ground a rushing block is at this speed. */
  function getRush() {
    const fastest = (stageRight - runnerLeft - runnerWidth) / MIN_RUSH_TIME;
    return clamp(fastest / speed, 1, MAX_RUSH);
  }

  function addObstacle() {
    const kind = nextKind;
    const pace = kind === "rush" ? getRush() : 1;
    const parts = createParts(kind, (tall) => {
      const room = JUMP_HEIGHT - tall - 4;
      const timeAbove = 2 * Math.sqrt((2 * room) / getGravity());
      return (
        speed * pace * (timeAbove - JUMP_LEEWAY) -
        (runnerWidth - 2 * FORGIVENESS)
      );
    });
    const free = blocks.filter(({ isUsed }) => !isUsed);
    if (free.length < parts.length) return;

    parts.forEach(({ offset, width, height: tall }, index) => {
      const block = free[index];
      placeBlock(block, stageRight + offset, width, tall);
      Object.assign(block, { kind, pace, bottom: 0, since: elapsed });
      if (kind === "riser") block.since = Infinity;
      block.element.dataset.tone = TONES[level % TONES.length];
      // Each block shows another part of the picture, at the same scale.
      const x = -Math.round(random(0, PICTURE.width - width));
      const y = Math.round(random(0, Math.max(PICTURE.height - tall, 0)));
      block.picture.style.transform = `translate(${x}px, ${y}px)`;
    });

    const last = parts[parts.length - 1];
    const newLevel = getLevel(points);
    nextKind =
      (newLevel > level && getNewKind(newLevel)) || pickKind(newLevel, kind);
    level = newLevel;
    root.dataset.tone = TONES[level % TONES.length];

    // Always leaves room to land and jump again.
    const rest =
      mix(REST_TIME.first, REST_TIME.last, progress) +
      random(0, mix(EXTRA_TIME.first, EXTRA_TIME.last, progress));
    nextObstacleAt =
      distance + last.offset + last.width + speed * (getJumpTime() + rest);
    // A rushing block catches up with the one before it.
    if (nextKind === "rush") {
      nextObstacleAt += (stageRight - runnerLeft) * (1 - 1 / getRush());
    }
  }

  function jump(tall = JUMP_HEIGHT) {
    gravity = getGravity();
    velocity = Math.sqrt(2 * gravity * tall);
    height = Math.max(height, 0.01);
    bufferedJump = 0;
    runner.dataset.gait = "still";
  }

  function moveRunner(delta: number) {
    bufferedJump = Math.max(0, bufferedJump - delta);
    if (height > 0) {
      height += velocity * delta - (gravity * delta * delta) / 2;
      velocity -= gravity * delta;
      if (height <= 0) {
        height = 0;
        runner.dataset.gait = "walk";
        const stride = mix(STRIDE.first, STRIDE.last, progress);
        runner.style.setProperty("--stride", `${stride.toFixed(3)}s`);
        if (bufferedJump > 0) jump();
      }
    }
    runner.style.transform = `translateY(${restHeight - height}px)`;
  }

  /** Moves the kinds that go up and down. */
  function getBottom(block: Block) {
    const time = elapsed - block.since;
    if (block.kind === "drone") return DRONE_BOTTOM + 4 * Math.sin(time * 7);
    if (block.kind === "lift") {
      const turn = (time / LIFT.period) * 2 * Math.PI;
      return (LIFT.travel * (1 - Math.cos(turn))) / 2;
    }
    if (block.kind === "riser") {
      const gap = block.x - runnerLeft - runnerWidth;
      if (time < 0 && gap < speed * RISER_WARNING) block.since = elapsed;
      const rise = clamp((elapsed - block.since) / RISER_TIME, 0, 1);
      return (RISER_STUB - block.height) * (1 - rise) ** 3;
    }
    return 0;
  }

  function moveBlocks(step: number) {
    for (const block of blocks) {
      if (!block.isUsed) continue;
      block.x -= step * block.pace;
      if (block.x + block.width < stageLeft) {
        block.isUsed = false;
        block.element.style.visibility = "hidden";
      } else {
        block.bottom = getBottom(block);
        block.element.style.transform = `translate(${block.x}px, ${-block.bottom}px)`;
      }
    }
    if (distance >= nextObstacleAt) addObstacle();
  }

  /** The wide block of the resting layout shrinks to a size one can jump. */
  function shrinkFirstBlock() {
    const block = blocks[0];
    const eased = 1 - (1 - clamp(elapsed / EASE_IN, 0, 1)) ** 3;
    placeBlock(
      block,
      block.x,
      mix(restingBlock.width, FIRST_BLOCK.width, eased),
      mix(restingBlock.height, FIRST_BLOCK.height, eased),
    );
  }

  function moveBackground() {
    ground.style.transform = `translateX(${-(distance % DASH)}px)`;
    const span = stageRight - stageLeft + 40;
    crosses.forEach((cross, index) => {
      const start = crossLefts[index] - stageLeft + 20;
      const now = (((start - distance * 0.15) % span) + span) % span;
      cross.style.transform = `translateX(${now - start}px)`;
    });
  }

  function showBest() {
    elements.best.textContent = best > 0 ? `HI ${formatPoints(best)}` : "";
  }

  function countPoints() {
    const next = Math.floor(distance * POINTS);
    if (Math.floor(next / MILESTONE) > Math.floor(points / MILESTONE)) {
      blinkUntil = elapsed + BLINK_TIME;
      elements.score.textContent = formatPoints(next);
    }
    const isBlinking = elapsed < blinkUntil;
    // The number holds still while it blinks.
    if (!isBlinking && next !== points) {
      elements.score.textContent = formatPoints(next);
    }
    const isOff =
      isBlinking && (blinkUntil - elapsed) % BLINK_PERIOD > BLINK_PERIOD / 2;
    elements.score.style.opacity = isOff ? "0" : "";
    points = next;
  }

  function finish(hit: Block) {
    hit.element.dataset.hit = "";
    overAt = performance.now();
    elements.score.textContent = formatPoints(points);
    elements.score.style.opacity = "";
    if (points > best) {
      best = points;
      saveBest(best);
      showBest();
    }
    runner.dataset.gait = "still";
    setState("over");
  }

  function findHit() {
    const left = runnerLeft + FORGIVENESS;
    const right = runnerLeft + runnerWidth - FORGIVENESS;
    return blocks.find(
      (block) =>
        block.isUsed &&
        block.x + 2 < right &&
        block.x + block.width - 2 > left &&
        height < block.bottom + block.height - 4 &&
        height + RUNNER_HEIGHT > block.bottom,
    );
  }

  function tick(time: number) {
    const delta = Math.min((time - lastTime) / 1000, 0.034);
    lastTime = time;
    elapsed += delta;

    progress = 1 - Math.exp(-elapsed / SPEED_UP_TIME);
    const cruising = mix(START_SPEED, MAX_SPEED, progress);
    speed = Math.min(cruising, maxSpeed) * Math.min(elapsed / EASE_IN, 1);
    const step = speed * delta;
    distance += step;

    if (blocks[0].isUsed && isFirstGame && elapsed < EASE_IN + 0.1) {
      shrinkFirstBlock();
    }
    moveRunner(delta);
    moveBlocks(step);
    moveBackground();

    const hit = findHit();
    countPoints();
    if (hit) {
      finish(hit);
    } else {
      frame = requestAnimationFrame(tick);
    }
  }

  /** Whether the resting layout's block is still in place as the first one. */
  let isFirstGame = true;

  function start() {
    if (state === "playing") return;
    if (state === "over" && performance.now() - overAt < RESTART_DELAY) return;

    isFirstGame = state === "idle";
    clearStyles();
    measure();
    elapsed = 0;
    speed = 0;
    distance = 0;
    progress = 0;
    level = 0;
    nextKind = "block";
    height = 0;
    bufferedJump = 0;
    points = 0;
    blinkUntil = 0;
    elements.score.textContent = formatPoints(0);
    showBest();

    if (isFirstGame) {
      const { x, width, height: tall } = restingBlock;
      placeBlock(blocks[0], x, width, tall);
      Object.assign(blocks[0], { kind: "block", pace: 1, bottom: 0 });
      blocks[0].element.style.transform = `translateX(${x}px)`;
      nextObstacleAt = START_SPEED * 1.1;
    } else {
      blocks[0].element.style.visibility = "hidden";
      nextObstacleAt = START_SPEED * 0.3;
    }

    root.dataset.tone = TONES[0];
    setState("playing");
    jump(HOP_HEIGHT);
    lastTime = performance.now();
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(tick);
  }

  /** Jumps while playing, and starts again after a crash. */
  function press() {
    if (state !== "playing") start();
    else if (height > 0) bufferedJump = JUMP_BUFFER;
    else jump();
  }

  /** Cuts a jump short, to be ready for the next one. */
  function dive() {
    if (state === "playing" && height > 0) {
      velocity = Math.min(velocity, DIVE_VELOCITY);
    }
  }

  /** Puts everything back where the page layout has it. */
  function reset() {
    cancelAnimationFrame(frame);
    if (state === "idle") return;
    clearStyles();
    delete runner.dataset.gait;
    delete root.dataset.tone;
    setState("idle");
  }

  return { press, dive, reset, getState: () => state };
}
