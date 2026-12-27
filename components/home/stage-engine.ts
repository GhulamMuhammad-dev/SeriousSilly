import {
  BALL_RADIUS,
  COUNTED_SPEED,
  STEP,
  fatigue,
  isResting,
  simulate,
  step,
  throwFromPull,
  tune,
  type Ball,
  type Box,
  type Vector,
  type World,
} from "@/lib/bounce";
import { gsap } from "@/lib/gsap";

export type FlightResult = { bounces: number; silliness: number };

type StageParts = {
  stage: HTMLElement;
  type: HTMLElement;
  letters: HTMLElement[];
  ball: HTMLElement;
  bumper: HTMLElement;
  canvas: HTMLCanvasElement;
};

type StageOptions = {
  reducedMotion: boolean;
  getSilliness: () => number;
  onBounce: (count: number) => void;
  onLand: (result: FlightResult) => void;
};

type Wobble = { y: number; angle: number; vy: number; va: number };
type Phase = "resting" | "aiming" | "flying" | "returning";

/** Barlow Condensed: capitals fill 0.11 to 0.81 em of a 0.82 em line box. */
const CAP_TOP = 0.11;
const CAP_BOTTOM = 0.81;
const RETURN_SECONDS = 0.55;
const TAP_THROW: Vector = { x: 0.32, y: 1.05 };

export function createStageEngine(parts: StageParts, options: StageOptions) {
  const { stage, type, letters, ball: ballElement, bumper, canvas } = parts;
  const face = ballElement.firstElementChild as HTMLElement;
  const context = canvas.getContext("2d")!;

  let em = 1;
  let home: Vector = { x: 0, y: 0 };
  let world: World = {
    width: 1,
    floor: 1,
    letters: [],
    bumper: { left: 0, top: 0, right: 0, bottom: 0 },
  };
  let phase: Phase = "resting";
  let ball: Ball = { position: { x: 0, y: 0 }, velocity: { x: 0, y: 0 } };
  let pull: Vector = { x: 0, y: 0 };
  let trail: Vector[] = [];
  let bounces = 0;
  let clock = 0;
  let leftover = 0;
  let returnFrom: Vector = { x: 0, y: 0 };
  let squash = 0;
  let counts = true;
  let onScreen = true;
  const wobbles: Wobble[] = letters.map(() => ({ y: 0, angle: 0, vy: 0, va: 0 }));

  /* ---------------------------------------------------------------- */
  /* Measuring                                                         */
  /* ---------------------------------------------------------------- */

  function measure() {
    gsap.set([ballElement, ...letters], { clearProps: "transform" });
    em = parseFloat(getComputedStyle(type).fontSize);
    const frame = stage.getBoundingClientRect();
    const toWorld = (rect: DOMRect): Box => ({
      left: (rect.left - frame.left) / em,
      right: (rect.right - frame.left) / em,
      top: (rect.top - frame.top) / em,
      bottom: (rect.bottom - frame.top) / em,
    });
    const homeBox = toWorld(ballElement.getBoundingClientRect());
    home = { x: (homeBox.left + homeBox.right) / 2, y: (homeBox.top + homeBox.bottom) / 2 };
    world = {
      width: frame.width / em,
      floor: home.y + BALL_RADIUS,
      bumper: toWorld(bumper.getBoundingClientRect()),
      letters: letters.map((letter) => {
        const box = toWorld(letter.getBoundingClientRect());
        return {
          left: box.left + 0.03,
          right: box.right - 0.03,
          top: box.top + CAP_TOP,
          bottom: box.top + CAP_BOTTOM,
        };
      }),
    };
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(frame.width * ratio);
    canvas.height = Math.round(frame.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    reset();
  }

  function reset() {
    phase = "resting";
    ball = { position: { ...home }, velocity: { x: 0, y: 0 } };
    trail = [];
    pull = { x: 0, y: 0 };
    squash = 0;
    clear();
    renderBall();
  }

  /* ---------------------------------------------------------------- */
  /* Drawing                                                           */
  /* ---------------------------------------------------------------- */

  const clear = () => context.clearRect(0, 0, canvas.width, canvas.height);

  function echoColours(): [string, string] {
    return options.getSilliness() > 0.5 ? ["#141311", "#fff3dd"] : ["#c9b8ff", "#fff3dd"];
  }

  function dot(at: Vector, radius: number, colour: string) {
    context.fillStyle = colour;
    context.beginPath();
    context.arc(at.x * em, at.y * em, radius * em, 0, Math.PI * 2);
    context.fill();
  }

  function renderBall() {
    gsap.set(ballElement, {
      x: (ball.position.x - home.x) * em,
      y: (ball.position.y - home.y) * em,
    });
    gsap.set(face, { scaleX: 1 + squash * 0.7, scaleY: 1 - squash });
  }

  function renderTrail() {
    clear();
    const [a, b] = echoColours();
    trail.forEach((at, i) => {
      dot(at, BALL_RADIUS * (0.25 + (0.65 * i) / trail.length), i % 2 ? a : b);
    });
  }

  /** Serious gets the whole flight. Silly gets three dots and a shrug. */
  function renderPrediction() {
    clear();
    const silliness = options.getSilliness();
    const tuning = tune(silliness);
    const start = { position: { ...home }, velocity: throwFromPull(pull, tuning) };
    const { path } = simulate(start, world, tuning, { seconds: 2.4, sampleEvery: 0.055 });
    const colour = echoColours()[silliness > 0.5 ? 0 : 1];
    const isSilly = silliness > 0.5;
    const visible = isSilly ? path.slice(1, 4) : path;
    visible.forEach((at, i) => {
      dot(at, isSilly ? 0.035 : 0.034 - 0.018 * (i / visible.length), colour);
    });
    const next = path[5];
    if (isSilly && next) {
      context.fillStyle = colour;
      context.font = `700 ${0.34 * em}px ${getComputedStyle(type).fontFamily}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText("?", next.x * em, next.y * em);
    }
  }

  /** The kit's Skip motif: a flight as a row of circles, growing toward the end. */
  function renderStillFlight(path: Vector[]) {
    clear();
    const [a, b] = echoColours();
    path.forEach((at, i) => {
      dot(at, BALL_RADIUS * (0.2 + (0.7 * i) / path.length), i % 2 ? a : b);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Letters                                                           */
  /* ---------------------------------------------------------------- */

  function knock(index: number, speed: number, from: Vector) {
    const silliness = options.getSilliness();
    if (silliness < 0.35) return;
    const strength = speed * (silliness - 0.25);
    const box = world.letters[index];
    const side = from.x < (box.left + box.right) / 2 ? 1 : -1;
    wobbles[index].va += side * strength * 95;
    wobbles[index].vy -= strength * 0.7;
  }

  function moveLetters(delta: number) {
    wobbles.forEach((wobble, i) => {
      const moving =
        Math.abs(wobble.y) + Math.abs(wobble.angle) * 0.01 + Math.abs(wobble.vy) + Math.abs(wobble.va) * 0.01;
      if (moving === 0) return;
      if (moving < 0.004) {
        Object.assign(wobble, { y: 0, angle: 0, vy: 0, va: 0 });
        letters[i].style.transform = "";
        return;
      }
      wobble.va += (-190 * wobble.angle - 7 * wobble.va) * delta;
      wobble.vy += (-150 * wobble.y - 9 * wobble.vy) * delta;
      wobble.angle = Math.max(-38, Math.min(38, wobble.angle + wobble.va * delta));
      wobble.y = Math.min(0, wobble.y + wobble.vy * delta);
      letters[i].style.transform = `translateY(${wobble.y * em}px) rotate(${wobble.angle}deg)`;
    });
  }

  /* ---------------------------------------------------------------- */
  /* Loop                                                              */
  /* ---------------------------------------------------------------- */

  function fly(delta: number) {
    const tuning = tune(options.getSilliness());
    leftover += delta;
    while (leftover >= STEP && phase === "flying") {
      leftover -= STEP;
      clock += STEP;
      for (const hit of step(ball, world, tuning, fatigue(clock))) {
        if (hit.letter !== null) knock(hit.letter, hit.speed, hit.at);
        if (hit.speed > COUNTED_SPEED) {
          squash = Math.min(0.32, hit.speed * 0.045);
          if (counts) options.onBounce(++bounces);
        }
      }
      if (Math.round(clock / STEP) % 4 === 0) {
        trail.push({ ...ball.position });
        if (trail.length > 7) trail.shift();
      }
      if (isResting(ball, world) || clock > 13) startReturn();
    }
  }

  function startReturn() {
    phase = "returning";
    clock = 0;
    returnFrom = { ...ball.position };
  }

  function returnHome(delta: number) {
    clock += delta;
    const t = Math.min(clock / RETURN_SECONDS, 1);
    const distance = Math.abs(home.x - returnFrom.x);
    const height = distance < 0.05 ? 0 : Math.max(0.5, home.y - world.letters[0].top + 0.35);
    ball.position.x = returnFrom.x + (home.x - returnFrom.x) * t;
    ball.position.y = returnFrom.y + (home.y - returnFrom.y) * t - 4 * height * t * (1 - t);
    trail.shift();
    if (t < 1) return;
    phase = "resting";
    squash = 0.25;
    ball.position = { ...home };
    if (counts) options.onLand({ bounces, silliness: options.getSilliness() });
  }

  function tick(_time: number, deltaMs: number) {
    if (!onScreen) return;
    const delta = Math.min(deltaMs / 1000, 0.05);
    if (phase === "flying") fly(delta);
    else if (phase === "returning") returnHome(delta);

    const lettersMoving = wobbles.some((w) => w.angle || w.y || w.va || w.vy);
    if (lettersMoving) {
      moveLetters(delta / 2);
      moveLetters(delta / 2);
    }
    if (phase === "aiming") return;
    if (phase === "resting" && squash === 0 && trail.length === 0) return;

    squash *= Math.exp(-14 * delta);
    if (squash < 0.004) squash = 0;
    if (phase === "resting") trail.shift();
    renderBall();
    renderTrail();
  }

  /* ---------------------------------------------------------------- */
  /* Controls                                                          */
  /* ---------------------------------------------------------------- */

  function launch(velocity: Vector, { counted = true } = {}) {
    counts = counted;
    bounces = 0;
    clock = 0;
    leftover = 0;
    trail = [];
    if (counted) options.onBounce(0);
    ball = { position: { ...home }, velocity };

    if (options.reducedMotion) {
      const tuning = tune(options.getSilliness());
      const flight = simulate(ball, world, tuning, { seconds: 6, sampleEvery: 0.07 });
      renderStillFlight(flight.path);
      ball = { position: { ...home }, velocity: { x: 0, y: 0 } };
      phase = "resting";
      options.onBounce(flight.bounces);
      options.onLand({ bounces: flight.bounces, silliness: options.getSilliness() });
      return;
    }
    phase = "flying";
  }

  return {
    measure,
    aim(offset: Vector) {
      if (phase === "flying" || phase === "returning") return;
      phase = "aiming";
      pull = { x: offset.x / em, y: offset.y / em };
      // The ball leans into the pull and squashes against the floor.
      const reach = Math.min(Math.hypot(pull.x, pull.y) / 1.1, 1);
      const lean = Math.max(-0.12, Math.min(0.12, pull.x * 0.2));
      squash = reach * 0.38;
      ball.position = { x: Math.max(home.x, home.x + lean), y: home.y };
      renderBall();
      renderPrediction();
    },
    release() {
      if (phase !== "aiming") return;
      squash = 0;
      launch(throwFromPull(pull, tune(options.getSilliness())));
    },
    cancelAim() {
      if (phase === "aiming") reset();
    },
    /** For taps and the keyboard. Silly adds a little chance. */
    tap() {
      if (phase !== "resting") return;
      const silliness = options.getSilliness();
      const chance = silliness > 0.5 ? (Math.random() - 0.5) * 0.5 : 0;
      launch(throwFromPull({ x: TAP_THROW.x + chance, y: TAP_THROW.y }, tune(silliness)));
    },
    /** A small hop that says "you can touch this". */
    beckon() {
      if (phase !== "resting" || options.reducedMotion || !onScreen) return;
      launch({ x: 0, y: -5.2 }, { counted: false });
    },
    setOnScreen(value: boolean) {
      onScreen = value;
      if (!value && phase !== "resting") reset();
    },
    /** Where the lilac field should open from, in stage pixels. */
    ballCentre: () => ({ x: ball.position.x * em, y: ball.position.y * em }),
    tick,
  };
}

export type StageEngine = ReturnType<typeof createStageEngine>;
