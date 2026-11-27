import type { Picture } from "@/content/picture";

export type Place = {
  name: string;
  /** A length or a moment rather than dates, which tell the story better */
  period: string;
  /** One string per paragraph, in reading order. Life or work comes first,
   * whichever tells that place's story better */
  story: readonly [string, ...string[]];
};

export type Interest = {
  title: string;
  /** Clamped to two lines on the card; the full text opens in a dialog */
  description: string;
  picture: Picture;
};

export const LIFE_INTRO =
  "I'm curious by nature, always making room to start something new or pick up something old. I feel most balanced when I do something with my body, something with my hands and something with people. Sometimes that means taking action, sometimes being creative, and sometimes just surrendering to the experience.";

/** One short intro per section of the page */
export const LIFE_SECTION_INTROS: Record<
  "places" | "art" | "garden" | "cat" | "interests",
  string
> = {
  places:
    "I grew up in Buenos Aires, Argentina. Since my university years, I've moved to different places in search of new experiences.",
  art: "I've been painting since school, where art had a big place in the classes. I kept painting at university and picked it up again in Berlin, where I also started drawing portraits and painting with watercolors. I take classes or watch videos to improve my technique and try new things.",
  garden:
    "I'm no expert, just learning and trying to grow as much as I can, for the planet and for my home. I've germinated avocados, planted herbs, struggled with a few indoor plants, and now have lots of succulents. I'm also growing some citrus and making the most of my garden.",
  cat: "Fluffy came into my life during my first year in Berlin. He doesn't like other cats, and he only lets my partner and me cuddle him, mostly in winter, when he snuggles up with us. Every night he hunts his favorite toy. During the day he joins me in my home office, sometimes for company and sometimes waiting for food. He's the king of the family.",
  interests: "A few more things that keep me curious, moving and connected.",
};

// Until the real photos exist; all placeholders share one size
const placeholder = (number: number, alt: string): Picture => ({
  src: `/placeholders/placeholder-${number}.svg`,
  alt,
  width: 800,
  height: 600,
});

/** In the order they were lived in */
export const PLACES: readonly Place[] = [
  {
    name: "Buenos Aires, Argentina",
    period: "Where it all started",
    story: [
      "Grew up here, and it's where most of my interests and hobbies began.",
      "Studied business at university and started my professional life.",
    ],
  },
  {
    name: "Colorado, USA",
    period: "Three seasons, during university",
    story: [
      "Went on a work and travel program, and each season was a new and great experience.",
      "Worked at a ski rental shop in Beaver Creek and became a ski instructor.",
    ],
  },
  {
    name: "Lyon, France",
    period: "About eight months",
    story: [
      "Studied a semester on a university exchange, after learning French for six months before I left.",
      "Stayed a couple of months longer to travel and spend more time with the people I met.",
    ],
  },
  {
    name: "Paris, France",
    period: "A year and a half",
    story: [
      "Did a Master in Management, a double degree with my university, and worked at an Argentinian restaurant and a cinema.",
      "Stayed six more months to enjoy the city and decide what came next.",
    ],
  },
  {
    name: "Berlin, Germany",
    period: "Around twelve years",
    story: [
      "Moved for one year, to work in a city full of startups and learn a new language, and stayed around twelve. It's my second home.",
    ],
  },
  {
    name: "Buenos Aires, Argentina",
    period: "Now",
    story: [
      "Back in my home city, ready for a new chapter.",
      "Building advertising products at Wolt, remotely.",
    ],
  },
];

export const INTERESTS: readonly Interest[] = [
  {
    title: "Crew and kin",
    description:
      "Long dinners on deck with the people who matter most. No voyage is worth much without someone to tell the tale to when the anchor drops.",
    picture: placeholder(1, "A long table on deck, set for the whole crew"),
  },
  {
    title: "The galley",
    description:
      "Baking ship's bread and finding out what keeps a sailor strong. The bread starter has sailed with this ship longer than most of the crew, and the cook has opinions about limes, oats, and fish. Most of them are right. Every morning before the first bell, the dough is folded, turned, and left to rise beside the warm stones of the galley stove. On stormy days it rises slower, as if it too were waiting for calmer water. The crew has learned to read the bread like a barometer: a flat loaf means rough seas, a tall one means a fair wind by noon. Nobody has proven this wrong yet. The cook keeps a log of every bake, with notes on flour, salt, weather, and which sailor tried to steal a slice before it cooled. That last column is the longest. Between bakes there are experiments: seaweed crackers, a lime and honey tonic, a stew that the parrot refuses to discuss. Some recipes make it into the log for good. Others are thrown overboard with ceremony, and the fish seem grateful for neither.",
    picture: placeholder(2, "A loaf of ship's bread cooling on a barrel"),
  },
  {
    title: "Games at anchor",
    description: "Dice, cards, and the occasional mutiny over the rules.",
    picture: placeholder(3, "Dice and cards spread across a sea chest"),
  },
  {
    title: "Books in the hold",
    description: "Tales of other voyages, read by lantern light.",
    picture: placeholder(4, "A stack of salt-stained books by a lantern"),
  },
  {
    title: "Calm seas",
    description:
      "Quiet mornings and steady breathing before the wind picks up. Fewer town criers, more sunrises. The crew sleeps better for it.",
    picture: placeholder(1, "Flat water at dawn, with no sail in sight"),
  },
  {
    title: "Taking the helm",
    description:
      "A captain's papers in the sea chest, and a longing for open water. The papers say captain. The calendar says not this season. The sea can wait a little longer.",
    picture: placeholder(2, "A ship's wheel, polished and waiting"),
  },
  {
    title: "Shanties",
    description:
      "Lessons in the hold, and a song or two for the crew on shore leave. Twice now, the whole harbour has gathered to listen. Both times the parrot sang along.",
    picture: placeholder(3, "A sheet of shanty lyrics pinned to the mast"),
  },
  {
    title: "Jigs on deck",
    description: "Dancing between chores, whenever the fiddle starts playing.",
    picture: placeholder(4, "Footprints in spilled flour on the galley floor"),
  },
];

export const ART: readonly Picture[] = [
  placeholder(1, "Ink map of an island shaped like a sleeping whale"),
  placeholder(2, "Watercolour of a ship at dusk"),
  placeholder(3, "Charcoal sketch of the harbour at low tide"),
  placeholder(4, "Painted sea chest with a compass rose on the lid"),
];

export const GARDEN: readonly Picture[] = [
  placeholder(3, "Lime saplings in crates on the quarterdeck"),
  placeholder(1, "Herbs drying from the rigging"),
  placeholder(4, "A single tomato, guarded by the parrot"),
  placeholder(2, "Seedlings in old rum barrels"),
];

export const CAT: readonly Picture[] = [
  placeholder(2, "The ship's cat asleep on a coil of rope"),
  placeholder(4, "The ship's cat inspecting the cargo"),
  placeholder(1, "The ship's cat on watch at the bow"),
];
