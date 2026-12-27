import type { ProcessStep, Service } from "./types";

export const services: Service[] = [
  {
    slug: "full-development",
    prompt: "“We have an idea and no team.”",
    title: "Game development",
    body: "We take a game from first prototype to release build: design, code, art, sound and the dull but vital parts in between. You get playable builds along the way, not status slides.",
    deliverables: ["Game design", "Engineering", "Art and animation", "Release builds"],
  },
  {
    slug: "game-feel",
    prompt: "“It works. It just isn’t fun yet.”",
    title: "Game feel and co-development",
    body: "We join your team and tune the part players touch: movement, camera, timing, feedback. We leave behind settings your designers can keep adjusting without us.",
    deliverables: ["Controls and camera", "Physics tuning", "Feedback and juice", "Playtest notes"],
  },
  {
    slug: "branded-play",
    prompt: "“We want people to play with our brand, not scroll past it.”",
    title: "Branded games",
    body: "Small games with one good idea, built for the browser, an event or a campaign. Quick to understand, hard to put down, and still clearly yours.",
    deliverables: ["Concept", "Browser and event builds", "Launch assets", "Measurement setup"],
  },
  {
    slug: "prototypes",
    prompt: "“We need to know if this is worth making.”",
    title: "Prototypes",
    body: "A rough, honest, playable answer to one question. If the idea holds up, you have the start of a game. If it doesn’t, you found out cheaply.",
    deliverables: ["Playable build", "Test plan", "Findings", "Next-step estimate"],
  },
  {
    slug: "animation",
    prompt: "“Our trailer looks like everyone else’s.”",
    title: "Trailers and animation",
    body: "Trailers, idents and short animated pieces, timed like a good jump: a clear set-up, one unexpected result, then out.",
    deliverables: ["Storyboard", "Animation", "Sound design", "Platform exports"],
  },
];

export const process: ProcessStep[] = [
  {
    title: "Talk",
    body: "Tell us what you want players to do, and what you need from it. We say early if we’re the wrong studio.",
  },
  {
    title: "Prototype",
    body: "We build the riskiest part first, ugly and playable, and put it in your hands.",
  },
  {
    title: "Tune",
    body: "We watch people play, change one thing at a time, and write down why.",
  },
  {
    title: "Build",
    body: "Production in short stretches. Each one ends with a build you can open, not a promise.",
  },
  {
    title: "Land",
    body: "Release, fixes and a clean handover, with source and notes your team can use.",
  },
];
