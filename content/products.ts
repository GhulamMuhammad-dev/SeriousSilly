import type { Product, ProductType } from "./types";

export const productTypes: Record<ProductType, { label: string; plural: string }> = {
  tool: { label: "Tool", plural: "Tools" },
  course: { label: "Course", plural: "Courses" },
};

const sampleFaq = [
  {
    question: "Can I use it in a commercial game?",
    answer: "Sample answer. Replace this with the real licence terms before launch.",
  },
  {
    question: "How do I get updates?",
    answer: "Sample answer. Explain where buyers find new versions and how long updates are included.",
  },
  {
    question: "What if it doesn’t work for me?",
    answer: "Sample answer. State the refund policy and how to contact support.",
  },
];

/**
 * Add a product by adding an object to this list.
 * Set `checkoutUrl` to a Gumroad, Lemon Squeezy or Stripe link to switch on the buy button.
 */
export const products: Product[] = [
  {
    slug: "bounce-kit",
    title: "Bounce Kit",
    type: "tool",
    sample: true,
    featured: true,
    field: "tangerine",
    summary: "Jump, land and squash settings for Unity that feel right before you touch them.",
    price: { amount: 29, currency: "USD" },
    previews: [
      { kind: "scene", scene: "spring", field: "tangerine", caption: "Squash settings on a default landing." },
      { kind: "scene", scene: "echo", field: "ink", caption: "The jump arc viewer." },
    ],
    description: [
      "A character controller and a set of tuned presets for games where jumping matters. Drop it in, pick the preset closest to your game, then adjust three sliders instead of thirty.",
    ],
    included: [
      "Character controller with full source",
      "Twelve movement presets",
      "Jump arc viewer for the editor",
      "Example scene with every preset side by side",
    ],
    requirements: ["Unity 6 or newer", "Basic C# if you want to extend it"],
    licence: "Sample licence: one seat, unlimited projects.",
    faq: sampleFaq,
  },
  {
    slug: "tuning-the-jump",
    title: "Tuning the Jump",
    type: "course",
    sample: true,
    featured: true,
    field: "lilac",
    summary: "A short course on making movement feel good, taught by changing one number at a time.",
    price: { amount: 79, currency: "USD" },
    previews: [
      { kind: "scene", scene: "seesaw", field: "lilac", caption: "Lesson three: weight." },
      { kind: "scene", scene: "stairs", field: "vanilla", caption: "The practice level." },
    ],
    description: [
      "You start with a jump that is technically correct and no fun at all. By the end you have fixed it, and you know which change did it.",
    ],
    included: [
      "Six recorded lessons with captions",
      "The practice project at every stage",
      "A tuning checklist to keep by your desk",
    ],
    curriculum: [
      { title: "A correct, boring jump", detail: "Set up the project and learn what to measure." },
      { title: "Time in the air", detail: "Gravity, height and why faster often feels higher." },
      { title: "Weight", detail: "Different gravity on the way up and the way down." },
      { title: "Forgiveness", detail: "Late presses, early presses and corners." },
      { title: "Landing", detail: "Squash, sound and a camera that knows when to stop." },
      { title: "Watching someone play", detail: "Run a playtest without helping." },
    ],
    licence: "Sample licence: one learner, lifetime access.",
    faq: sampleFaq,
  },
  {
    slug: "playtest-notebook",
    title: "Playtest Notebook",
    type: "tool",
    sample: true,
    featured: true,
    field: "ink",
    summary: "Printable sheets for watching people play without saying “no, try the other door.”",
    price: { amount: 9, currency: "USD" },
    previews: [{ kind: "scene", scene: "skip", field: "ink", caption: "A session, start to finish." }],
    description: [
      "One sheet to plan a session, one to write on during it, one to decide what to change afterwards. Made to be scribbled on.",
    ],
    included: ["Print-ready PDF in A4 and US Letter", "Editable version", "One filled-in example"],
    requirements: ["A printer, or a tablet and a pen", "Someone who has never seen your game"],
    licence: "Sample licence: one team, unlimited copies.",
    faq: sampleFaq,
  },
];

export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
