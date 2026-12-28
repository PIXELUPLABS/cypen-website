/**
 * The footer's jump game. It moves existing elements with transforms, outside
 * React, so nothing re-renders while it runs.
 */

export type GameState = "idle" | "playing" | "over";

type GameElements = {
  /** Gets `data-state`, for the styles. */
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
  x: number;
  width: number;
  height: number;
};

/** The top speed is 13/6 of the first, as in Chrome's dinosaur game. */
const START_SPEED = 400;
const MAX_SPEED = 870;
/** Pixels per second gained every second. Top speed takes half a minute. */
const ACCELERATION = 15;
/** Time to get from standing still to full speed. */
const EASE_IN = 0.5;

const GRAVITY = 2600;
const JUMP_HEIGHT = 175;
const JUMP_VELOCITY = Math.sqrt(2 * GRAVITY * JUMP_HEIGHT);
const JUMP_TIME = (2 * JUMP_VELOCITY) / GRAVITY;
/** The small hop when a game starts. */
const HOP_VELOCITY = JUMP_VELOCITY * 0.55;
/** A press this long before landing still counts. */
const JUMP_BUFFER = 0.13;

/** How far the runner may overlap a block before it counts as a crash. */
const FORGIVENESS = 8;
/** How much too early or late a jump can be and still clear a block. */
const JUMP_LEEWAY = 0.15;
/** Time a block takes to cross the strip at top speed. */
const MIN_REACTION_TIME = 0.65;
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

const random = (min: number, max: number) => min + Math.random() * (max - min);
const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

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
    x: 0,
    width: 0,
    height: 0,
  }));

  let state: GameState = "idle";
  let frame = 0;
  let lastTime = 0;
  let overAt = 0;

  let elapsed = 0;
  let speed = 0;
  let distance = 0;
  let nextBlockAt = 0;

  let best = loadBest();
  let points = 0;
  let blinkUntil = 0;

  let height = 0;
  let velocity = 0;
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
    for (const block of blocks) {
      block.isUsed = false;
      block.element.removeAttribute("style");
      block.picture.style.transform = "";
      delete block.element.dataset.hit;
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

  function addBlock() {
    const block = blocks.find(({ isUsed }) => !isUsed);
    if (!block) return;

    const tall = Math.round(random(34, 100));
    // The widest block of this height that a full jump clears at this speed.
    const timeAbove = 2 * Math.sqrt((2 * (JUMP_HEIGHT - tall - 4)) / GRAVITY);
    const widest =
      speed * (timeAbove - JUMP_LEEWAY) - (runnerWidth - 2 * FORGIVENESS);
    const width = Math.round(random(26, clamp(widest, 28, 130)));

    placeBlock(block, stageRight, width, tall);
    // Each block shows another part of the picture, at the same scale.
    const x = -Math.round(random(0, PICTURE.width - width));
    const y = Math.round(random(0, PICTURE.height - tall));
    block.picture.style.transform = `translate(${x}px, ${y}px)`;

    // Always leaves room to land and jump again.
    nextBlockAt =
      distance + width + speed * (JUMP_TIME + 0.35 + random(0, 0.9));
  }

  function jump(initialVelocity = JUMP_VELOCITY) {
    velocity = initialVelocity;
    height = Math.max(height, 0.01);
    bufferedJump = 0;
    runner.dataset.gait = "still";
  }

  function moveRunner(delta: number) {
    bufferedJump = Math.max(0, bufferedJump - delta);
    if (height > 0) {
      height += velocity * delta - (GRAVITY * delta * delta) / 2;
      velocity -= GRAVITY * delta;
      if (height <= 0) {
        height = 0;
        runner.dataset.gait = "walk";
        if (bufferedJump > 0) jump();
      }
    }
    runner.style.transform = `translateY(${restHeight - height}px)`;
  }

  function moveBlocks(step: number) {
    for (const block of blocks) {
      if (!block.isUsed) continue;
      block.x -= step;
      if (block.x + block.width < stageLeft) {
        block.isUsed = false;
        block.element.style.visibility = "hidden";
      } else {
        block.element.style.transform = `translateX(${block.x}px)`;
      }
    }
    if (distance >= nextBlockAt) addBlock();
  }

  /** The wide block of the resting layout shrinks to a size one can jump. */
  function shrinkFirstBlock() {
    const block = blocks[0];
    const progress = clamp(elapsed / EASE_IN, 0, 1);
    const eased = 1 - (1 - progress) ** 3;
    const mix = (from: number, to: number) => from + (to - from) * eased;
    placeBlock(
      block,
      block.x,
      mix(restingBlock.width, FIRST_BLOCK.width),
      mix(restingBlock.height, FIRST_BLOCK.height),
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
        height < block.height - 4,
    );
  }

  function tick(time: number) {
    const delta = Math.min((time - lastTime) / 1000, 0.034);
    lastTime = time;
    elapsed += delta;

    const cruising = Math.min(START_SPEED + ACCELERATION * elapsed, maxSpeed);
    speed = cruising * Math.min(elapsed / EASE_IN, 1);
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
    height = 0;
    bufferedJump = 0;
    points = 0;
    blinkUntil = 0;
    elements.score.textContent = formatPoints(0);
    showBest();

    if (isFirstGame) {
      const { x, width, height: tall } = restingBlock;
      placeBlock(blocks[0], x, width, tall);
      blocks[0].element.style.transform = `translateX(${x}px)`;
      nextBlockAt = START_SPEED * 1.1;
    } else {
      blocks[0].element.style.visibility = "hidden";
      nextBlockAt = START_SPEED * 0.3;
    }

    setState("playing");
    jump(HOP_VELOCITY);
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

  /** Puts everything back where the page layout has it. */
  function reset() {
    cancelAnimationFrame(frame);
    if (state === "idle") return;
    clearStyles();
    delete runner.dataset.gait;
    setState("idle");
  }

  return { press, reset, getState: () => state };
}
