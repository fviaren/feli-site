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
    title: "Family and friends",
    description:
      "Grilling, cooking a meal, playing board games, going for a coffee, a video call or just hanging out. Spending time with loved ones and staying open to meeting new people keeps me connected.",
    picture: placeholder(1, "A long table on deck, set for the whole crew"),
  },
  {
    title: "Well-being",
    description:
      "I'm always learning and practicing for my well-being. I do yoga, learn how to eat healthier, and try to be more conscious of the products I use in my kitchen and on my body. I've been replacing plastics with glass, wood and metal, and polyester clothes with natural fibers. Sometimes I meditate, journal, do breathing exercises, or find music that fits what I need at the moment. Lately I've started baking sourdough bread and making my own toothpaste, and fermenting vegetables is coming next, with garlic, red cabbage and cucumbers as my first experiments. I improve my lifestyle in small steps, everything in balance.",
    picture: placeholder(2, "Flat water at dawn, with no sail in sight"),
  },
  {
    title: "Crafts",
    description:
      "I love making things with my hands, and I often get inspired by something I see at a market, on Pinterest or on YouTube. Home decor, jewelry, knitting, sewing, scrapbooking, and more. I enjoy the planning, the process and the result, and I keep trying different things to stay interested.",
    picture: placeholder(3, "A sail being patched with needle and thread"),
  },
  {
    title: "Reading and watching",
    description:
      "I read fantasy and science fiction and watch series of all genres, mostly for entertainment. I turn to YouTube to learn new things, or just for fun, and sometimes pick up a book on self-development.",
    picture: placeholder(4, "A stack of salt-stained books by a lantern"),
  },
  {
    title: "Singing",
    description:
      "I started singing lessons in 2024, after years of singing in the shower. It's a new way to work with my body, feeling the vibration, and another way to express myself. I always leave my lessons feeling energized.",
    picture: placeholder(1, "A sheet of shanty lyrics pinned to the mast"),
  },
  {
    title: "Dancing",
    description:
      "I've taken dance lessons on and off since I was a kid, in different styles. I love moving my body, as a way to express myself, release stress and exercise. These days I mostly dance during house chores or just for fun.",
    picture: placeholder(2, "Footprints in spilled flour on the galley floor"),
  },
  {
    title: "Skiing",
    description:
      "I've been skiing since I was a child, and whenever I get the chance I go for a week or so. I tried snowboarding, but skiing feels more like me, facing forward. I'm a lot more careful than I was 15 years ago. My knees aren't what they used to be.",
    picture: placeholder(3, "Snow on the rigging after a cold night"),
  },
  {
    title: "Sailing",
    description:
      "I took a sailing course and got my skipper license just before moving to Paris. I didn't get to sail much in Europe, but I enjoyed it a lot, and I look forward to getting back to it when the time is right.",
    picture: placeholder(4, "A ship's wheel, polished and waiting"),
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
