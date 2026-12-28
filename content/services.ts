import type { ProcessStep, Service } from "./types";

export const services: Service[] = [
  {
    slug: "films-and-series",
    prompt: "“We have a story and no pictures.”",
    title: "Short films and series",
    body: "We take a story from first idea to finished film: script, boards, design, animation and sound. You see it moving early, in rough drawings, while changing your mind is still cheap.",
    deliverables: ["Script", "Storyboard and animatic", "Animation", "Sound and final mix"],
  },
  {
    slug: "story-development",
    prompt: "“We know the ending. Nothing else.”",
    title: "Story development",
    body: "We help you find what the story is about, who it happens to and why anyone would stay until the end. You leave with something you can pitch, fund or hand to any team.",
    deliverables: ["Story outline", "Characters and world", "Script", "Pitch document"],
  },
  {
    slug: "brand-stories",
    prompt: "“We want people to watch it, not skip it.”",
    title: "Brand stories",
    body: "Short animated pieces that explain, launch or introduce something. One idea, one character with a problem, and your brand in the scene for a reason.",
    deliverables: ["Concept", "Script and boards", "Animation", "Cuts for every platform"],
  },
  {
    slug: "cinematics",
    prompt: "“Our trailer looks like everyone else’s.”",
    title: "Game cinematics and trailers",
    body: "Openings, story scenes and trailers for other people’s games. We learn your world first, then stage the moment that makes someone want to be in it.",
    deliverables: ["Storyboard", "Camera and staging", "Character animation", "Trailer edit"],
  },
  {
    slug: "characters",
    prompt: "“They look right. They don’t feel alive.”",
    title: "Character design and animation",
    body: "We work out how a character stands, hesitates and falls over, then draw the version that does all three best. You get a character other artists can pick up and keep moving.",
    deliverables: ["Character design", "Expression and pose sheets", "Movement tests", "Animation-ready files"],
  },
];

export const process: ProcessStep[] = [
  {
    title: "Talk",
    body: "Tell us the story, or the reason you need one. We say early if we’re the wrong studio.",
  },
  {
    title: "Write",
    body: "We find the one thing the audience should feel, then cut whatever gets in its way.",
  },
  {
    title: "Board",
    body: "The whole story in rough drawings, timed with sound. Ugly, complete and easy to change.",
  },
  {
    title: "Animate",
    body: "Scenes in short stretches. Each one ends with something you can watch, not a promise.",
  },
  {
    title: "Land",
    body: "Sound, final picture and a clean handover, in every size and format you need.",
  },
];
