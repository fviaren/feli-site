import type { Picture } from "@/content/picture";

export type Place = {
  name: string;
  /** Free text, since a stay can span several separate periods */
  period: string;
  work: string;
  life: string;
};

export type Interest = {
  title: string;
  /** Clamped to two lines on the card; the full text opens in a dialog */
  description: string;
  picture: Picture;
};

export const LIFE_INTRO =
  "When the ship is at anchor, the crew has a life of its own, arr.";

/** One short intro per section of the page */
export const LIFE_SECTION_INTROS: Record<
  "places" | "art" | "garden" | "cat" | "interests",
  string
> = {
  places:
    "Many harbours, one compass. Each port left a little salt in the blood and a new word in the log.",
  art: "Maps of islands no one has found yet, sketched in ink and finished with whatever paint was left in the hold.",
  garden:
    "A few crates of soil on the quarterdeck, where limes grow to keep the scurvy away.",
  cat: "Keeper of the hold, terror of the rats, and the true captain of this vessel.",
  interests:
    "What keeps a sailor happy between voyages, from the galley to the crow's nest.",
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
    name: "Tortuga",
    period: "Three summers",
    work: "Swabbed the decks by day and learned to read the stars by night.",
    life: "Found a crew worth sailing with, and a parrot that never stopped talking.",
  },
  {
    name: "Port Royal",
    period: "Eight moons",
    work: "Studied the old charts and the art of the fair trade.",
    life: "Ate well, sang loudly, and learned the local tongue one shanty at a time.",
  },
  {
    name: "Nassau",
    period: "A year and a half",
    work: "Kept the ship's books, every doubloon counted twice.",
    life: "Walked the harbour at dawn and filled a sketchbook with sails.",
  },
  {
    name: "Havana",
    period: "A long voyage",
    work: "Joined a bigger ship and helped her crew build new decks.",
    life: "Made friends from every port, and a few rivals too.",
  },
  {
    name: "Home port",
    period: "Now",
    work: "Charting the next course from familiar shores.",
    life: "Back where the story began, with family close and the sea in sight.",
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
