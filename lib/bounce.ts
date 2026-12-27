/**
 * Physics for the home page stage. Pure functions, no DOM.
 *
 * Distances are in ems of the headline, so the same throw feels the same on a
 * phone and a desktop. The step is fixed, which is what lets the Serious mode
 * draw a prediction the ball then follows exactly.
 */

export const BALL_RADIUS = 0.15;
export const STEP = 1 / 120;

export type Vector = { x: number; y: number };
export type Box = { left: number; top: number; right: number; bottom: number };

export type World = {
  width: number;
  /** Distance from the top of the stage to the floor the letters stand on. */
  floor: number;
  letters: Box[];
  bumper: Box;
};

export type Ball = { position: Vector; velocity: Vector };

export type Tuning = {
  gravity: number;
  bounce: number;
  bumperBounce: number;
  maxThrow: number;
};

export type Hit = { speed: number; letter: number | null; at: Vector };

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

/** @param silliness 0 (serious) to 1 (silly) */
export function tune(silliness: number): Tuning {
  return {
    gravity: mix(17, 8, silliness),
    bounce: mix(0.42, 0.9, silliness),
    bumperBounce: mix(0.6, 1.35, silliness),
    maxThrow: mix(9.5, 12.5, silliness),
  };
}

function bounceOff(ball: Ball, normal: Vector, bounce: number): number {
  const { velocity } = ball;
  const into = velocity.x * normal.x + velocity.y * normal.y;
  if (into >= 0) return 0;
  velocity.x -= (1 + bounce) * into * normal.x;
  velocity.y -= (1 + bounce) * into * normal.y;
  return -into;
}

function collideBox(ball: Ball, box: Box, bounce: number): number {
  const { position } = ball;
  const nearestX = Math.min(Math.max(position.x, box.left), box.right);
  const nearestY = Math.min(Math.max(position.y, box.top), box.bottom);
  const dx = position.x - nearestX;
  const dy = position.y - nearestY;
  const distance = Math.hypot(dx, dy);
  if (distance >= BALL_RADIUS) return 0;

  let normal: Vector;
  let depth: number;
  if (distance > 0.0001) {
    normal = { x: dx / distance, y: dy / distance };
    depth = BALL_RADIUS - distance;
  } else {
    // Centre is inside the box: leave through the nearest side.
    const exits = [
      { normal: { x: 0, y: -1 }, depth: position.y - box.top },
      { normal: { x: -1, y: 0 }, depth: position.x - box.left },
      { normal: { x: 1, y: 0 }, depth: box.right - position.x },
    ].sort((a, b) => a.depth - b.depth);
    normal = exits[0].normal;
    depth = exits[0].depth + BALL_RADIUS;
  }
  position.x += normal.x * depth;
  position.y += normal.y * depth;
  return bounceOff(ball, normal, bounce);
}

/** Moves the ball one step and returns whatever it hit. Mutates `ball`. */
export function step(ball: Ball, world: World, tuning: Tuning, bounceScale = 1): Hit[] {
  const { position, velocity } = ball;
  const bounce = tuning.bounce * bounceScale;
  const hits: Hit[] = [];
  const record = (speed: number, letter: number | null = null) => {
    if (speed > 0) hits.push({ speed, letter, at: { ...position } });
  };

  velocity.y += tuning.gravity * STEP;
  position.x += velocity.x * STEP;
  position.y += velocity.y * STEP;

  if (position.x < BALL_RADIUS) {
    position.x = BALL_RADIUS;
    record(bounceOff(ball, { x: 1, y: 0 }, bounce));
  }
  if (position.x > world.width - BALL_RADIUS) {
    position.x = world.width - BALL_RADIUS;
    record(bounceOff(ball, { x: -1, y: 0 }, bounce));
  }
  // The site header is the ceiling, which keeps strong throws in view.
  if (position.y < BALL_RADIUS) {
    position.y = BALL_RADIUS;
    record(bounceOff(ball, { x: 0, y: 1 }, bounce));
  }
  record(collideBox(ball, world.bumper, tuning.bumperBounce * bounceScale));
  world.letters.forEach((box, index) => record(collideBox(ball, box, bounce), index));

  if (position.y > world.floor - BALL_RADIUS) {
    position.y = world.floor - BALL_RADIUS;
    record(bounceOff(ball, { x: 0, y: -1 }, bounce));
    velocity.x *= 0.992;
  }
  return hits;
}

/** Turns a pull into a throw in the opposite direction. */
export function throwFromPull(pull: Vector, tuning: Tuning): Vector {
  const length = Math.hypot(pull.x, pull.y);
  if (length < 0.01) return { x: 0, y: 0 };
  const power = Math.min(length / 1.1, 1) * tuning.maxThrow;
  return { x: (-pull.x / length) * power, y: (-pull.y / length) * power };
}

export type Flight = { path: Vector[]; bounces: number };

/** Bounces softer than this are rolling, not bouncing. */
export const COUNTED_SPEED = 0.9;

/** Energy drains away after a while, so even a silly ball stops. */
export const fatigue = (seconds: number) => (seconds < 5 ? 1 : Math.max(0.3, 1 - (seconds - 5) * 0.12));

export const isResting = (ball: Ball, world: World) =>
  Math.hypot(ball.velocity.x, ball.velocity.y) < 0.35 &&
  ball.position.y > world.floor - BALL_RADIUS - 0.03;

/** Runs a whole flight at once: for the prediction and for reduced motion. */
export function simulate(
  start: Ball,
  world: World,
  tuning: Tuning,
  { seconds, sampleEvery }: { seconds: number; sampleEvery: number },
): Flight {
  const ball: Ball = { position: { ...start.position }, velocity: { ...start.velocity } };
  const path: Vector[] = [];
  let bounces = 0;
  let nextSample = sampleEvery;
  for (let time = STEP; time <= seconds; time += STEP) {
    const hits = step(ball, world, tuning, fatigue(time));
    bounces += hits.filter((hit) => hit.speed > COUNTED_SPEED).length;
    if (time >= nextSample) {
      path.push({ ...ball.position });
      nextSample += sampleEvery;
    }
    if (isResting(ball, world)) break;
  }
  return { path, bounces };
}
