import type { CarouselImage } from "@/components/ui/Carousel/Carousel";

export type Place = {
  name: string;
  /** Free text, since a stay can span several separate periods */
  period: string;
  work: string;
  life: string;
};

export type Interest = {
  title: string;
  description: string;
};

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
    description: "Long dinners on deck with the people who matter most.",
  },
  {
    title: "The galley",
    description: "Baking ship's bread and finding out what keeps a sailor strong.",
  },
  {
    title: "Games at anchor",
    description: "Dice, cards, and the occasional mutiny over the rules.",
  },
  {
    title: "Books in the hold",
    description: "Tales of other voyages, read by lantern light.",
  },
  {
    title: "Calm seas",
    description: "Quiet mornings and steady breathing before the wind picks up.",
  },
  {
    title: "Taking the helm",
    description: "A captain's papers in the sea chest, and a longing for open water.",
  },
  {
    title: "Shanties",
    description: "Lessons in the hold, and a song or two for the crew on shore leave.",
  },
  {
    title: "Jigs on deck",
    description: "Dancing between chores, whenever the fiddle starts playing.",
  },
];

// Until the real photos exist; all placeholders share one size
const placeholder = (number: number, alt: string): CarouselImage => ({
  src: `/placeholders/placeholder-${number}.svg`,
  alt,
  width: 800,
  height: 600,
});

export const ART: readonly CarouselImage[] = [
  placeholder(1, "Ink map of an island shaped like a sleeping whale"),
  placeholder(2, "Watercolour of a ship at dusk"),
  placeholder(3, "Charcoal sketch of the harbour at low tide"),
  placeholder(4, "Painted sea chest with a compass rose on the lid"),
];

export const GARDEN: readonly CarouselImage[] = [
  placeholder(3, "Lime saplings in crates on the quarterdeck"),
  placeholder(1, "Herbs drying from the rigging"),
  placeholder(4, "A single tomato, guarded by the parrot"),
  placeholder(2, "Seedlings in old rum barrels"),
];

export const CAT: readonly CarouselImage[] = [
  placeholder(2, "The ship's cat asleep on a coil of rope"),
  placeholder(4, "The ship's cat inspecting the cargo"),
  placeholder(1, "The ship's cat on watch at the bow"),
];
