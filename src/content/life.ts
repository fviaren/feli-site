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
  "places" | "art" | "cat" | "interests",
  string
> = {
  places:
    "I grew up in Buenos Aires, Argentina. Since my university years, I've moved to different places in search of new experiences.",
  art: "Painting has been my hobby since school, where art had a big place in the classes. I kept painting at university and picked it up again in Berlin, where I also started drawing and painting with watercolors. For me it's about learning new techniques and trying new things, through classes, videos or just experimenting.",
  cat: "Fluffy came into my life during my first year in Berlin. He doesn't like other cats, and he only lets my partner and me cuddle him, mostly in winter, when he snuggles up with us. Every night he hunts his favorite toy. During the day he joins me in my home office, sometimes for company and sometimes waiting for food. He's the king of the family.",
  interests: "A few more things that keep me curious, moving and connected.",
};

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
    picture: {
      image: familyAndFriends,
      alt: "Ink drawing of five people lying in a circle, heads together and arms stretched out",
    },
  },
  {
    title: "Well-being",
    description:
      "I'm always learning and practicing for my well-being. I do yoga, learn how to eat healthier, and try to be more conscious of the products I use in my kitchen and on my body. I've been replacing plastics with glass, wood and metal, and polyester clothes with natural fibers. Sometimes I meditate, journal, do breathing exercises, or find music that fits what I need at the moment. Lately I've started baking sourdough bread and making my own toothpaste, and fermenting vegetables is coming next, with garlic, red cabbage and cucumbers as my first experiments. I improve my lifestyle in small steps, everything in balance.",
    picture: {
      image: wellBeing,
      alt: "Ink drawing of a lotus flower in bloom",
    },
  },
  {
    title: "Crafts",
    description:
      "I love making things with my hands, and I often get inspired by something I see at a market, on Pinterest or on YouTube. Home decor, jewelry, knitting, sewing, scrapbooking, and more. I enjoy the planning, the process and the result, and I keep trying different things to stay interested.",
    picture: {
      image: crafts,
      alt: "Ink drawing of two open hands, palms up",
    },
  },
  {
    title: "Gardening",
    description:
      "I'm no expert, just learning and trying to grow as much as I can, for the planet and for my home. I've germinated avocados, planted herbs, struggled with a few indoor plants, and now have lots of succulents. I'm also growing some citrus and making the most of my garden.",
    picture: {
      image: gardening,
      alt: "Ink drawing of a young plant with a curving stem and broad leaves",
    },
  },
  {
    title: "Singing",
    description:
      "I started singing lessons in 2024, after years of singing in the shower. It's a new way to work with my body, feeling the vibration, and another way to express myself. I always leave my lessons feeling energized.",
    picture: {
      image: singing,
      alt: "Ink drawing of a face lifted slightly upwards, mouth open in song",
    },
  },
  {
    title: "Dancing",
    description:
      "I've taken dance lessons on and off since I was a kid, in different styles. I love moving my body, as a way to express myself, release stress and exercise. These days I mostly dance during house chores or just for fun.",
    picture: {
      image: dancing,
      alt: "Ink drawing of a figure seen from behind, arms raised above the head",
    },
  },
  {
    title: "Skiing",
    description:
      "I've been skiing since I was a child, and whenever I get the chance I go for a week or so. I tried snowboarding, but skiing feels more like me, facing forward. I'm a lot more careful than I was 15 years ago. My knees aren't what they used to be.",
    picture: {
      image: skiing,
      alt: "Ink drawing of crossed skis and two poles standing in the snow",
    },
  },
  {
    title: "Sailing",
    description:
      "I took a sailing course and got my skipper license just before moving to Paris. I didn't get to sail much in Europe, but I enjoyed it a lot, and I look forward to getting back to it when the time is right.",
    picture: {
      image: sailing,
      alt: "Ink drawing of a small sailboat on gentle waves",
    },
  },
];

export const ART: readonly Picture[] = [
  {
    image: pourPalette,
    alt: "Acrylic pour in deep teal, turquoise and gold flowing across a white canvas. The colors of this site come from it",
  },
  {
    image: octopus,
    alt: "Watercolor of an octopus with a spotted brown head and long blue tentacles curling around it",
  },
  {
    image: figures,
    alt: "Acrylic painting of two tall figures outlined in blue, side by side on a background of orange, yellow and red brushstrokes",
  },
  {
    image: pourBlue,
    alt: "Acrylic pour in blue-grey and white, spreading out from a dark center",
  },
  {
    image: autumnTrees,
    alt: "Watercolor of autumn trees in orange and red, with blue-grey trees behind them",
  },
  {
    image: eye,
    alt: "Pencil drawing of an eye, with the iris and lashes shaded in fine detail",
  },
  {
    image: album,
    alt: "An album page with four small watercolors: a blue dragon, a blue and green mandala, a rainbow-colored figure with raised arms, and pink and purple flowers",
  },
  {
    image: pourPurple,
    alt: "Acrylic pour in purple and plum on white",
  },
];

// Photos are 1600px on the long side, without their camera metadata
export const CAT: readonly Picture[] = [
  {
    image: drawer,
    alt: "Fluffy, a round grey cat with yellow eyes, sitting like a loaf on a wooden chest of drawers and looking straight at the camera",
    focusY: 25,
  },
  {
    image: box,
    alt: "Fluffy in a cardboard box with his front paws over the edge, looking up with wide eyes",
  },
  {
    image: desk,
    alt: "Fluffy lying next to my mouse on the desk, paws on the wrist rest, looking unimpressed",
    focusY: 0,
  },
  {
    image: paws,
    alt: "Fluffy curled up on a white floor with his paws crossed, looking at the camera",
  },
  {
    image: bed,
    alt: "Fluffy asleep on a rumpled duvet, his eyes almost closed",
  },
  {
    image: cuddle,
    alt: "Me cuddling Fluffy, his head pressed against my cheek",
  },
  {
    image: peek,
    alt: "Fluffy peeking out from a half-open drawer full of clothes",
  },
  {
    image: wall,
    alt: "Fluffy stretched out on red tiles in front of a brick wall, looking up at something",
  },
  {
    image: towel,
    alt: "Fluffy lying on a green towel, seen from above, looking up at the camera",
  },
  {
    image: closeUp,
    alt: "Close-up of Fluffy lying on his side, one yellow eye on the camera",
  },
];
