import { type IdOf, withText } from "@/content/by-id";
import { LIFE_EN } from "@/content/life.en";
import type { Locale } from "@/content/locale";
import type { Picture } from "@/content/picture";
import album from "./images/art/album.jpg";
import autumnTrees from "./images/art/autumn-trees.jpg";
import eye from "./images/art/eye.jpg";
import figures from "./images/art/figures.jpg";
import octopus from "./images/art/octopus.jpg";
import pourBlue from "./images/art/pour-blue.jpg";
import pourPalette from "./images/art/pour-palette.jpg";
import pourPurple from "./images/art/pour-purple.jpg";
import bed from "./images/fluffy/bed.jpg";
import box from "./images/fluffy/box.jpg";
import closeUp from "./images/fluffy/close-up.jpg";
import cuddle from "./images/fluffy/cuddle.jpg";
import desk from "./images/fluffy/desk.jpg";
import drawer from "./images/fluffy/drawer.jpg";
import paws from "./images/fluffy/paws.jpg";
import peek from "./images/fluffy/peek.jpg";
import towel from "./images/fluffy/towel.jpg";
import wall from "./images/fluffy/wall.jpg";
import crafts from "./images/interests/crafts.png";
import dancing from "./images/interests/dancing.png";
import familyAndFriends from "./images/interests/family-and-friends.png";
import gardening from "./images/interests/gardening.png";
import sailing from "./images/interests/sailing.png";
import singing from "./images/interests/singing.png";
import skiing from "./images/interests/skiing.png";
import wellBeing from "./images/interests/well-being.png";

export type Place = {
  /** Matches the language files' entry, and is the React key */
  id: string;
  name: string;
  /** A length or a moment rather than dates, which tell the story better */
  period: string;
  /** One string per paragraph, in reading order. Life or work comes first,
   * whichever tells that place's story better */
  story: readonly [string, ...string[]];
};

export type Interest = {
  /** Matches the language files' entry, and is the React key */
  id: string;
  title: string;
  /** Clamped to two lines on the card; the full text opens in a dialog */
  description: string;
  picture: Picture;
};

type PictureFacts = { id: string } & Omit<Picture, "alt">;

/** In the order they were lived in. Only ids: everything about a place is
 * words, but the order is shared */
const PLACE_FACTS = [
  { id: "buenos-aires-start" },
  { id: "colorado" },
  { id: "lyon" },
  { id: "paris" },
  { id: "berlin" },
  { id: "buenos-aires-now" },
] as const satisfies readonly { id: string }[];

const INTEREST_FACTS = [
  { id: "family-and-friends", image: familyAndFriends },
  { id: "well-being", image: wellBeing },
  { id: "crafts", image: crafts },
  { id: "gardening", image: gardening },
  { id: "singing", image: singing },
  { id: "dancing", image: dancing },
  { id: "skiing", image: skiing },
  { id: "sailing", image: sailing },
] as const satisfies readonly PictureFacts[];

const ART_FACTS = [
  { id: "pour-palette", image: pourPalette },
  { id: "octopus", image: octopus },
  { id: "figures", image: figures },
  { id: "pour-blue", image: pourBlue },
  { id: "autumn-trees", image: autumnTrees },
  { id: "eye", image: eye },
  { id: "album", image: album },
  { id: "pour-purple", image: pourPurple },
] as const satisfies readonly PictureFacts[];

// Photos are 1600px on the long side, without their camera metadata
const CAT_FACTS = [
  { id: "drawer", image: drawer, focusY: 25 },
  { id: "box", image: box },
  { id: "desk", image: desk, focusY: 0 },
  { id: "paws", image: paws },
  { id: "bed", image: bed },
  { id: "cuddle", image: cuddle },
  { id: "peek", image: peek },
  { id: "wall", image: wall },
  { id: "towel", image: towel },
  { id: "close-up", image: closeUp },
] as const satisfies readonly PictureFacts[];

type PictureText = Pick<Picture, "alt">;

/** Everything a language file writes, checked by `satisfies LifeText`, so
 * a missing field or entry fails the build */
export type LifeText = {
  intro: string;
  /** One short intro per section of the page */
  sectionIntros: Record<"places" | "art" | "cat" | "interests", string>;
  places: Record<IdOf<typeof PLACE_FACTS>, Omit<Place, "id">>;
  interests: Record<
    IdOf<typeof INTEREST_FACTS>,
    Pick<Interest, "title" | "description"> & PictureText
  >;
  art: Record<IdOf<typeof ART_FACTS>, PictureText>;
  cat: Record<IdOf<typeof CAT_FACTS>, PictureText>;
};

// A Record over every Locale, so adding a language to LOCALES fails the
// build until its text exists
const LIFE_TEXT: Record<Locale, LifeText> = {
  en: LIFE_EN,
  // English until the Spanish text is written
  es: LIFE_EN,
};

/** The Beyond code page's content in one language */
export const getLife = (lang: Locale) => {
  const { places, interests, art, cat, ...text } = LIFE_TEXT[lang];

  return {
    ...text,
    places: withText(PLACE_FACTS, places),
    interests: withText(INTEREST_FACTS, interests).map(
      ({ id, title, description, image, alt }): Interest => ({
        id,
        title,
        description,
        picture: { image, alt },
      }),
    ),
    art: withText(ART_FACTS, art),
    cat: withText(CAT_FACTS, cat),
  };
};
