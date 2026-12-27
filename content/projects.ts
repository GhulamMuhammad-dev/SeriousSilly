import type { Project, ProjectType } from "./types";

export const projectTypes: Record<ProjectType, { label: string; plural: string }> = {
  game: { label: "Game", plural: "Games" },
  branded: { label: "Branded game", plural: "Branded games" },
  film: { label: "Animation", plural: "Animation" },
  prototype: { label: "Prototype", plural: "Prototypes" },
};

/**
 * Add a project by adding an object to this list. Order here is order on the site.
 *
 * Everything marked `sample: true` is placeholder content. Sample pages carry a
 * visible label, are kept out of the sitemap and are not indexed by search engines.
 */
export const projects: Project[] = [
  {
    slug: "loose-marbles",
    title: "Loose Marbles",
    type: "game",
    sample: true,
    featured: true,
    summary: "You and a friend have one job. Get the marble home. The floor has other plans.",
    year: "Year",
    platforms: ["PC"],
    field: "lilac",
    cover: { kind: "scene", scene: "seesaw", field: "lilac" },
    overview: [
      "Loose Marbles is a two-player physics game about carrying one marble across rooms that would rather you didn’t. Each player controls half the floor. Tilt together and the marble rolls home. Tilt separately and it goes exploring.",
      "Every room can be finished in under a minute, so a bad idea never costs more than a minute to try.",
    ],
    role: ["Game design", "Physics programming", "Art direction", "Sound"],
    challenge: {
      heading: "The best-looking jump was the worst one to play",
      body: [
        "We tested three versions of the final jump. The highest bounce looked great in a replay.",
        "Then we handed someone the controller and watched them overshoot the exit six times.",
      ],
    },
    solution: {
      heading: "Two landings, two amounts of bounce",
      body: [
        "We kept the big bounce on the side route, where people go looking for trouble. The main landing is softer now.",
        "Players who want the finish get the finish. Players who want the replay know where to find it.",
      ],
    },
    gallery: [
      { kind: "scene", scene: "stairs", field: "tangerine", caption: "The side route. Nobody takes it once." },
      { kind: "scene", scene: "skip", field: "ink", caption: "Bounce test, version two of three." },
      { kind: "scene", scene: "spring", field: "vanilla", caption: "The final platform, before we softened it." },
    ],
    tech: ["Unity", "C#", "Custom physics solver", "Local and online co-op"],
    credits: [
      { role: "Developed by", name: "serioussilly" },
      { role: "Design, code, art and sound", name: "Names to be added" },
    ],
  },
  {
    slug: "one-more-try",
    title: "One More Try",
    type: "game",
    sample: true,
    featured: true,
    summary: "A climbing game with one staircase, one button and no good reason to stop.",
    year: "Year",
    platforms: ["iOS", "Android"],
    field: "tangerine",
    cover: { kind: "scene", scene: "stairs", field: "tangerine" },
    overview: [
      "One More Try fits in one thumb. Hold to crouch, release to jump, land on the next step. The steps are different every day and the same for everyone.",
      "A run lasts about as long as a kettle takes to boil, which is where we did most of the testing.",
    ],
    role: ["Game design", "Engineering", "Interface", "Live tuning"],
    challenge: {
      heading: "Players blamed the button",
      body: [
        "In early builds people swore they had released in time. They were right, by about four frames. The game was accurate and it felt like cheating.",
      ],
    },
    solution: {
      heading: "We moved the rules closer to the player",
      body: [
        "The jump now counts for a few frames after the foot leaves the step. Nobody has ever noticed, which is how we know it works.",
      ],
    },
    gallery: [
      { kind: "scene", scene: "echo", field: "ink", caption: "Input window, before and after." },
      { kind: "scene", scene: "launch", field: "lilac", caption: "Full crouch, released." },
    ],
    tech: ["Unity", "C#", "Daily seeded levels"],
    credits: [
      { role: "Developed by", name: "serioussilly" },
      { role: "Design, code, art and sound", name: "Names to be added" },
    ],
  },
  {
    slug: "queue-jumper",
    title: "Queue Jumper",
    type: "branded",
    sample: true,
    featured: true,
    summary: "A browser game that turns a waiting page into the best part of the visit.",
    year: "Year",
    platforms: ["Web"],
    field: "ink",
    cover: { kind: "scene", scene: "skip", field: "ink" },
    overview: [
      "Queue Jumper runs inside an online waiting room. You hop along the line while you wait in it, and the game hands you over the moment your turn comes.",
      "It loads before the visitor has time to be annoyed and never costs anyone their place.",
    ],
    role: ["Concept", "Game design", "Web engineering"],
    challenge: {
      heading: "A game that has to end at any second",
      body: [
        "Most games choose their own ending. This one gets interrupted by the thing people actually came for.",
      ],
    },
    solution: {
      heading: "Every hop is a finished hop",
      body: [
        "We cut anything that takes longer than two seconds to resolve, and froze the score the moment the queue opens. Leaving feels like winning.",
      ],
    },
    gallery: [
      { kind: "scene", scene: "launch", field: "tangerine", caption: "Your turn. Off you go." },
      { kind: "scene", scene: "echo", field: "vanilla", caption: "The line, at rush hour." },
    ],
    tech: ["TypeScript", "Canvas 2D", "Web Audio"],
    credits: [
      { role: "Developed by", name: "serioussilly" },
      { role: "Client", name: "To be added with permission" },
    ],
  },
  {
    slug: "the-last-bounce",
    title: "The Last Bounce",
    type: "film",
    sample: true,
    featured: true,
    summary: "A short film about a ball that refuses to come to rest.",
    year: "Year",
    field: "vanilla",
    cover: { kind: "scene", scene: "echo", field: "vanilla" },
    overview: [
      "One ball, one room, no dialogue. The Last Bounce follows a ball through its final ten bounces and its many objections to stopping.",
    ],
    role: ["Direction", "Animation", "Sound design"],
    challenge: {
      heading: "Physics is a terrible comedian",
      body: ["An accurate ball loses energy at a steady rate. Accurate is predictable, and predictable gets no laughs."],
    },
    solution: {
      heading: "Nine honest bounces, one liar",
      body: ["We kept the first nine bounces true to life so the audience would trust them. The tenth goes up."],
    },
    gallery: [
      { kind: "scene", scene: "rings", field: "lilac", caption: "Impact, seen from below." },
      { kind: "scene", scene: "spring", field: "ink", caption: "Bounce ten." },
    ],
    tech: ["Blender", "Hand-keyed animation", "Recorded foley"],
    credits: [
      { role: "Produced by", name: "serioussilly" },
      { role: "Direction, animation and sound", name: "Names to be added" },
    ],
  },
  {
    slug: "sprung",
    title: "Sprung",
    type: "prototype",
    sample: true,
    summary: "A movement test that asked one question: how high is too high?",
    year: "Year",
    platforms: ["PC"],
    field: "ink",
    cover: { kind: "scene", scene: "spring", field: "ink" },
    overview: [
      "Sprung is a single room with a spring in it. We built it to find the point where a bigger jump stops being exciting and starts being a wait.",
    ],
    role: ["Prototyping", "Playtesting"],
    challenge: {
      heading: "Everyone asks for a higher jump",
      body: ["Testers wanted more height in every round. They also got bored faster in every round."],
    },
    solution: {
      heading: "Faster, not higher",
      body: ["We kept the height and shortened the time in the air. Testers told us it now jumped much higher."],
    },
    gallery: [{ kind: "scene", scene: "stairs", field: "lilac", caption: "Height test, round four." }],
    tech: ["Godot", "GDScript"],
    credits: [{ role: "Developed by", name: "serioussilly" }],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
