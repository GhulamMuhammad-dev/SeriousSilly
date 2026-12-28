import type { Project, ProjectType } from "./types";

export const projectTypes: Record<ProjectType, { label: string; plural: string }> = {
  film: { label: "Short film", plural: "Short films" },
  series: { label: "Series", plural: "Series" },
  brand: { label: "Brand story", plural: "Brand stories" },
  cinematic: { label: "Cinematic", plural: "Cinematics" },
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
    type: "film",
    sample: true,
    featured: true,
    summary: "Two friends have one job. Get the marble home. The floor has other plans.",
    year: "Year",
    formats: ["2D animation"],
    field: "lilac",
    cover: { kind: "scene", scene: "seesaw", field: "lilac" },
    overview: [
      "Loose Marbles is a short film about two friends carrying one marble across a house that would rather they didn’t. They agree on the destination. They agree on nothing else.",
      "There is no dialogue. Everything you need to know about them is in how they each hold their end of the floor.",
    ],
    role: ["Story", "Direction", "Animation", "Sound"],
    challenge: {
      heading: "The biggest fall got the smallest laugh",
      body: [
        "We boarded three versions of the final fall. The highest one looked spectacular in drawings.",
        "Then we timed it with sound, and the audience had worked out the ending long before the marble did.",
      ],
    },
    solution: {
      heading: "A smaller fall, a longer wait",
      body: [
        "We cut the height in half and gave the time to the moment before it. The marble stops at the edge. Everybody hopes.",
        "The fall is over in a blink now. The wait is the scene.",
      ],
    },
    gallery: [
      { kind: "scene", scene: "stairs", field: "tangerine", caption: "The staircase. It gets worse from here." },
      { kind: "scene", scene: "skip", field: "ink", caption: "Timing test, version two of three." },
      { kind: "scene", scene: "spring", field: "vanilla", caption: "The wait, one frame before it ends." },
    ],
    tech: ["Pencil storyboards", "Hand-drawn 2D animation", "Recorded foley"],
    credits: [
      { role: "Produced by", name: "serioussilly" },
      { role: "Story, animation and sound", name: "Names to be added" },
    ],
  },
  {
    slug: "one-more-try",
    title: "One More Try",
    type: "series",
    sample: true,
    featured: true,
    summary: "A series about one staircase, one determined climber and no good reason to stop.",
    year: "Year",
    formats: ["2D animation"],
    field: "tangerine",
    cover: { kind: "scene", scene: "stairs", field: "tangerine" },
    overview: [
      "Every episode of One More Try starts at the bottom of the same stairs and ends a little higher, or a lot lower. The climber never learns. The stairs do.",
      "Each one lasts about as long as a kettle takes to boil, and each one can be the first you see.",
    ],
    role: ["Series concept", "Writing", "Character design", "Animation"],
    challenge: {
      heading: "Failing every week gets sad",
      body: [
        "In the first scripts the climber fell, sighed and went home. By the third episode it had stopped being funny and started being a documentary.",
      ],
    },
    solution: {
      heading: "We changed what counts as winning",
      body: [
        "Now every fall leaves the climber with something: a hat, a friend, a better idea. The top step is still up there. Nobody is in a hurry.",
      ],
    },
    gallery: [
      { kind: "scene", scene: "echo", field: "ink", caption: "One fall, drawn five ways." },
      { kind: "scene", scene: "launch", field: "lilac", caption: "Episode four. The better idea." },
    ],
    tech: ["Series outline", "Character pose sheets", "2D animation"],
    credits: [
      { role: "Produced by", name: "serioussilly" },
      { role: "Writing, design and animation", name: "Names to be added" },
    ],
  },
  {
    slug: "queue-jumper",
    title: "Queue Jumper",
    type: "brand",
    sample: true,
    featured: true,
    summary: "A brand story about waiting in line, short enough to watch while you do it.",
    year: "Year",
    formats: ["2D animation", "Web and social"],
    field: "ink",
    cover: { kind: "scene", scene: "skip", field: "ink" },
    overview: [
      "Queue Jumper follows one impatient ball along a very patient line. It introduces a booking service without anyone on screen ever saying the word “booking”.",
      "The whole story works with the sound off, because that is how most people would meet it.",
    ],
    role: ["Concept", "Script", "Design", "Animation"],
    challenge: {
      heading: "Nobody waits for an advert about waiting",
      body: [
        "The honest version of this story is a queue, and a queue is the last thing anyone wants to look at. We had about two seconds before people left.",
      ],
    },
    solution: {
      heading: "Start with the jump",
      body: [
        "We opened on the moment the ball breaks the line and explained it afterwards. The product arrives as the answer to a question the viewer is already asking.",
      ],
    },
    gallery: [
      { kind: "scene", scene: "launch", field: "tangerine", caption: "Second one. No introduction." },
      { kind: "scene", scene: "echo", field: "vanilla", caption: "The line, at rush hour." },
    ],
    tech: ["Animatic", "2D animation", "Wide, square and tall versions"],
    credits: [
      { role: "Produced by", name: "serioussilly" },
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
    formats: ["3D animation"],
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
    type: "cinematic",
    sample: true,
    summary: "A game opening that had to introduce a hero before anyone pressed start.",
    year: "Year",
    formats: ["3D animation"],
    field: "ink",
    cover: { kind: "scene", scene: "spring", field: "ink" },
    overview: [
      "Sprung opens a game about a very small hero with a very large jump. The scene has to show who they are, what they want and how high they can go, then get out of the player’s way.",
    ],
    role: ["Storyboard", "Camera", "Character animation"],
    challenge: {
      heading: "Everyone asked for a bigger jump",
      body: ["Each round of notes made the jump higher. Each round also made the hero look less brave."],
    },
    solution: {
      heading: "We animated the doubt",
      body: ["The jump stayed the same. We added one look down before it. Now it reads as the biggest jump in the world."],
    },
    gallery: [{ kind: "scene", scene: "stairs", field: "lilac", caption: "The look down, storyboard four." }],
    tech: ["Storyboards", "Blender", "Real-time camera tests"],
    credits: [{ role: "Produced by", name: "serioussilly" }],
  },
];

export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
