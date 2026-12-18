export const bookTitle = "The Path Beyond the Tower";

export type PageSide = "left" | "right";
export type PageStyle = "classic" | "parchment" | "framed" | "intimate";
export type PageAmbient = "none" | "fireflies" | "shimmer" | "stars" | "petals" | "glow";

const prologue = [
  {
    id: "clouds", chapter: "Prologue", title: "Princess Khadijah Above the Clouds",
    side: "left" as PageSide, style: "classic" as PageStyle, ambient: "none" as PageAmbient,
    passages: [
      { at: 5, paragraphs: [
        "Beyond the mountains, where the evening sky turned violet and gold, stood an enchanted tower covered in flowers.",
        "High above the gardens lived Princess Khadijah.",
      ] },
      { at: 27, paragraphs: [
        "Her world was filled with little wonders: the sound of the wind, the fragrance of flowers, the stars that appeared every evening, and dreams that seemed bigger than the sky itself.",
      ] },
      { at: 51, paragraphs: [
        "Though Princess Khadijah had everything she could wish for, there was one thing she had never known.",
        "What it felt like to discover the world beyond her tower.",
      ] },
    ],
    moments: [],
  },
  {
    id: "meeting", chapter: "Prologue", title: "The Moment Everything Changed",
    side: "left" as PageSide, style: "classic" as PageStyle, ambient: "none" as PageAmbient,
    passages: [
      { at: 74, paragraphs: [
        "One evening, Shohan arrived at the garden.",
        "As he looked up, he saw her standing on the balcony, surrounded by golden light and falling flowers.",
      ] },
      { at: 98, paragraphs: [
        "For a moment, the entire world seemed to become quiet.",
        "He had crossed mountains, followed distant lights and wandered through unfamiliar lands, yet among all the worlds beneath the stars, no one could ever compare to Princess Khadijah—the most beautiful girl in the entire multiverse.",
      ] },
      { at: 123, paragraphs: ["Shohan brought a ladder to the tower."] },
      { at: 145, paragraphs: [
        "And when Princess Khadijah finally descended, their eyes met.",
        "Neither knew what the future held, but something beautiful had begun.",
      ] },
    ],
    moments: [],
  },
] as const;

// Active chapter labels for all chapters whose bespoke or approved artwork is ready.
const chapters = [
  "Chapter I — Beyond the Tower",
  "Chapter II — A Moment of Trust",
  "Chapter III — The Forest Whispers",
  "Chapter IV — Courage in the Dark",
  "Chapter V — The Hidden Passage",
] as const;

const storyArt = "/images/khadijah-fairytale/story-pages";

export type StoryPageId =
  | "forest" | "wonders" | "flower"
  | "stream" | "crossing" | "rest"
  | "quiet" | "watchers" | "blocked"
  | "guard" | "stone" | "load" | "retreat" | "safe"
  | "door" | "pattern" | "awaken"
  | "lights" | "arch" | "sunset"
  | "valley" | "lake" | "leaf"
  | "wishes" | "dreams" | "roads" | "stars"
  | "horizon" | "together";

export type PageSpec = {
  id: StoryPageId;
  chapter: string;
  title: string;
  story: string;
  closingStory?: string;
  alt: string;
  side: PageSide;
  style: PageStyle;
  ambient: PageAmbient;
  plate?: string;
  focal?: string;
  mobileFocal?: string;
};

// The tower prologue keeps its original timing. Each illustrated page then gets
// a full reading interval, including extra time for the slingshot sequence and
// the golden passage into the purple arch.
const pages: readonly PageSpec[] = [
  {
    id: "forest", chapter: chapters[0], title: "The Tower Behind Them",
    story: "The tower slowly disappeared behind the trees. A quiet forest stretched before them, filled with golden light and mysteries yet to be discovered. Together, they had stepped into a world beyond their imagination.",
    alt: "Princess Khadijah and Shohan stand together on the sunlit woodland path.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "wonders", chapter: chapters[0], title: "The World of Wonders",
    story: "Everywhere Princess Khadijah looked, something wonderful waited to be discovered. Tiny lights danced among the flowers, and the forest seemed to whisper stories older than time.",
    alt: "Princess Khadijah gazes in wonder at glowing flowers and floating golden lights beneath ancient trees.",
    side: "left", style: "framed", ambient: "fireflies",
    plate: `${storyArt}/ch1-world-of-wonders.webp`, focal: "64% 44%", mobileFocal: "68% 40%",
  },
  {
    id: "flower", chapter: chapters[0], title: "A Little Flower",
    story: "Shohan had travelled through many unfamiliar lands, yet across every realm and distant sky, he knew no one else possessed the quiet radiance of Princess Khadijah—someone whose smile could make even the simplest woodland flower feel magical.",
    alt: "Shohan gently offers a small woodland flower to Princess Khadijah on the sunlit path.",
    side: "right", style: "intimate", ambient: "petals",
    plate: `${storyArt}/ch1-little-flower.webp`, focal: "34% 40%", mobileFocal: "35% 38%",
  },
  {
    id: "stream", chapter: chapters[1], title: "The Crystal Stream",
    story: "Beyond the flowering trees, they discovered a stream so clear that the evening sky seemed to live beneath its surface.",
    alt: "A crystal-clear forest stream reflects the violet and gold evening sky over smooth mossy stepping stones.",
    side: "left", style: "parchment", ambient: "shimmer",
    plate: `${storyArt}/ch2-crystal-stream.webp`, focal: "62% 55%", mobileFocal: "60% 46%",
  },
  {
    id: "crossing", chapter: chapters[1], title: "A Helping Hand",
    story: "The stones were slippery, but a gentle hand was waiting for her. Princess Khadijah accepted it, and together they crossed the little stream.",
    alt: "Shohan steadies Princess Khadijah by the hand as she crosses the mossy stepping stones of the forest stream.",
    side: "right", style: "intimate", ambient: "shimmer",
    plate: `${storyArt}/ch2-helping-hand.webp`, focal: "38% 42%", mobileFocal: "36% 40%",
  },
  {
    id: "rest", chapter: chapters[1], title: "A Quiet Rest",
    story: "For a little while, they rested beside the shimmering water. As Princess Khadijah spoke of the worlds she had always dreamed of seeing, Shohan listened as though every word mattered—for in all the universes he could imagine, nothing was lovelier than her curiosity, her kindness, and the light in her eyes.",
    alt: "Princess Khadijah and Shohan sit peacefully beside the shimmering stream sharing quiet conversation.",
    side: "left", style: "classic", ambient: "fireflies",
    plate: `${storyArt}/ch2-quiet-rest.webp`, focal: "66% 44%", mobileFocal: "67% 42%",
  },
  {
    id: "quiet", chapter: chapters[2], title: "Something Was Watching",
    story: "But the forest was not as peaceful as it seemed. Beyond the ancient trees, unseen figures were watching their every move.",
    alt: "Princess Khadijah and Shohan pause along the suddenly quiet forest path.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "watchers", chapter: chapters[2], title: "Shadows Among the Trees",
    story: "Old stories spoke of creatures that guarded the forgotten paths. Now, those stories were no longer just stories.",
    alt: "Mysterious shadowed witches appear between the distant forest trees.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "blocked", chapter: chapters[2], title: "The Path Is Blocked",
    story: "The strange figures stepped into their path. Their tangled hair and shadowed faces made it clear that the way ahead would not be easily given.",
    alt: "The witches step onto the woodland path, blocking the way ahead of Princess Khadijah and Shohan.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "guard", chapter: chapters[3], title: "He Stood Between Her and Danger",
    story: "Shohan moved forward without hesitation. His sword caught the fading light as he stood between Princess Khadijah and the creatures blocking their way.",
    alt: "Shohan steps forward with his sword raised defensively in front of Princess Khadijah.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "stone", chapter: chapters[3], title: "Her Courage Shone Too",
    story: "But Princess Khadijah was no helpless dreamer. Courage lived within her, and she had a clever idea of her own.",
    alt: "Princess Khadijah holds a small stone and her traditional wooden slingshot with calm determination.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "load", chapter: chapters[3], title: "The Perfect Aim",
    story: "With a steady hand, Princess Khadijah placed a small stone in her sling. She waited for the perfect moment.",
    alt: "Princess Khadijah fits the stone into her wooden slingshot, draws back the band, and releases it.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "retreat", chapter: chapters[3], title: "The Witches Retreat",
    story: "The stone struck the ground with a sudden crack. Startled, the creatures turned and fled into the darkness between the trees.",
    alt: "Startled by the sudden crack of the stone, the witches turn and flee back into the trees.",
    side: "left", style: "classic", ambient: "none",
  },
  {
    id: "safe", chapter: chapters[3], title: "After the Danger",
    story: "When the forest became quiet again, Princess Khadijah reached for his hand, relieved that he was safe. Looking at her brave, gentle smile, Shohan knew that across a thousand worlds there could never be anyone more extraordinary—or more beautiful—than Princess Khadijah.",
    alt: "In the quiet golden woods, Princess Khadijah gently holds Shohan’s hand to make sure he is unharmed.",
    side: "left", style: "intimate", ambient: "fireflies",
    plate: `${storyArt}/ch4-after-danger.webp`, focal: "66% 40%", mobileFocal: "68% 36%",
  },
  {
    id: "lights", chapter: chapters[4], title: "A Trail of Golden Lights",
    story: "Small golden lights drifted along the mossy path, catching in Princess Khadijah’s hair and illuminating a way neither of them had ever seen—yet even the brightest stars seemed softer beside her.",
    alt: "Princess Khadijah and Shohan stand hand in hand gazing down a curving twilight mossy woodland path illuminated by drifting golden lights.",
    side: "left", style: "framed", ambient: "fireflies",
    plate: `${storyArt}/ch5-golden-lights.webp`, focal: "64% 48%", mobileFocal: "70% 46%",
  },
  {
    id: "sunset", chapter: chapters[4], title: "The World Beyond",
    story: "Beyond the shimmering trees stood an arch of hanging purple blossoms, opening onto a world filled with possibilities. Standing beneath the falling flowers with Princess Khadijah, Shohan felt certain that across every universe, every sky, and every distant galaxy, she would always be the most beautiful girl in the entire multiverse.",
    closingStory: "The road ahead was unknown, filled with places they had never visited and dreams not yet imagined. Yet if there were a thousand worlds waiting beyond the horizon, he would still choose to find Princess Khadijah in every single one—and neither of them would ever face the journey alone.",
    alt: "Beneath an archway of hanging purple wisteria reflecting golden sunset light on wet stones, Princess Khadijah and Shohan stand hand in hand looking toward the horizon.",
    side: "left", style: "framed", ambient: "fireflies",
    focal: "58% 50%", mobileFocal: "57% 44%",
  },
];

// Remaining bespoke pages queued for activation once their illustrations
// are generated into public/images/khadijah-fairytale/story-pages/:
// - Chapter V — The Secret of the Ancient Stones: door, pattern, awaken
// - Chapter VII — Beyond the Hidden Passage: valley, lake, leaf
// - Chapter VIII — A Thousand Little Dreams: wishes, dreams, roads, stars
// - Chapter IX — Where Every Road Leads to You: horizon, together
export const deferredExpansionPages: readonly PageSpec[] = [
  {
    id: "door", chapter: "Chapter V — The Secret of the Ancient Stones", title: "An Ancient Door",
    story: "Beyond the place where the witches had vanished, they discovered an ancient doorway hidden beneath vines and flowers. Strange symbols covered its surface.",
    alt: "An ancient moss-covered stone doorway engraved with star and floral symbols stands hidden among forest vines.",
    side: "left", style: "parchment", ambient: "glow",
    plate: `${storyArt}/ch5-ancient-door.webp`, focal: "64% 48%", mobileFocal: "66% 48%",
  },
  {
    id: "pattern", chapter: "Chapter V — The Secret of the Ancient Stones", title: "A Pattern of Stars",
    story: "The markings seemed impossible to understand. But Princess Khadijah noticed something Shohan had missed: the symbols followed the pattern of the stars.",
    alt: "Princess Khadijah traces the carved star constellation on the ancient stone doorway while Shohan watches beside her.",
    side: "right", style: "classic", ambient: "glow",
    plate: `${storyArt}/ch5-pattern-of-stars.webp`, focal: "36% 40%", mobileFocal: "34% 38%",
  },
  {
    id: "awaken", chapter: "Chapter V — The Secret of the Ancient Stones", title: "The Door Awakens",
    story: "With a gentle touch, Princess Khadijah completed the pattern. The ancient stones began to glow, and a warm golden light appeared beyond the doorway.",
    alt: "At Princess Khadijah’s touch, golden starlight illuminates the carved stone door as it parts to reveal a warm glow.",
    side: "left", style: "framed", ambient: "fireflies",
    plate: `${storyArt}/ch5-door-awakens.webp`, focal: "62% 45%", mobileFocal: "64% 45%",
  },
  {
    id: "valley", chapter: "Chapter VII — Beyond the Hidden Passage", title: "The Valley of Stars",
    story: "Beyond the purple arch lay a valley beneath a thousand stars. The lake reflected the heavens, and glowing flowers floated gently across its surface.",
    alt: "A vast moonlit valley with a starry reflective lake, glowing water blossoms, a distant wooden bridge, and warm golden lights.",
    side: "left", style: "parchment", ambient: "stars",
    plate: `${storyArt}/ch7-valley-of-stars.webp`, focal: "62% 52%", mobileFocal: "60% 52%",
  },
  {
    id: "lake", chapter: "Chapter VII — Beyond the Hidden Passage", title: "Beside the Water",
    story: "They sat beside the water, listening to the quiet night. For once, there was nowhere they needed to hurry and nothing they needed to fear.",
    alt: "Princess Khadijah and Shohan sit side by side beside the mirror-like starlit lake.",
    side: "right", style: "classic", ambient: "stars",
    plate: `${storyArt}/ch7-beside-water.webp`, focal: "36% 45%", mobileFocal: "34% 44%",
  },
  {
    id: "leaf", chapter: "Chapter VII — Beyond the Hidden Passage", title: "A Gentle Smile",
    story: "Princess Khadijah noticed a little leaf caught in his hair. She reached up to remove it, and they shared a small laugh beneath the stars.",
    alt: "Beneath the starlit trees, Princess Khadijah smiles gently as she removes a small leaf from Shohan’s dark curly hair.",
    side: "left", style: "intimate", ambient: "fireflies",
    plate: `${storyArt}/ch7-gentle-smile.webp`, focal: "64% 38%", mobileFocal: "66% 36%",
  },
  {
    id: "wishes", chapter: "Chapter VIII — A Thousand Little Dreams", title: "The Floating Lights",
    story: "Golden lights began to rise from the water, drifting into the night like tiny wishes waiting to be spoken.",
    alt: "Warm golden lights rise from the tranquil moonlit lake into the deep starry night sky like floating wishes.",
    side: "left", style: "parchment", ambient: "fireflies",
    plate: `${storyArt}/ch8-floating-lights.webp`, focal: "60% 50%", mobileFocal: "58% 50%",
  },
  {
    id: "dreams", chapter: "Chapter VIII — A Thousand Little Dreams", title: "Her Dreams",
    story: "Princess Khadijah spoke of the places she wished to see, the beautiful things she hoped to discover and the life she had always imagined beyond the tower.",
    alt: "Princess Khadijah looks toward the starlit horizon with thoughtful wonder as golden wish-lights drift around her.",
    side: "left", style: "intimate", ambient: "stars",
    plate: `${storyArt}/ch8-her-dreams.webp`, focal: "66% 36%", mobileFocal: "68% 35%",
  },
  {
    id: "roads", chapter: "Chapter VIII — A Thousand Little Dreams", title: "His Simple Wishes",
    story: "Some people dreamed of kingdoms and crowns. He dreamed of simpler things: quiet mornings, distant roads, familiar laughter and someone to share them with.",
    alt: "Shohan smiles warmly beside the starlit lake, illuminated by drifting golden lights in his simple olive tunic.",
    side: "right", style: "intimate", ambient: "stars",
    plate: `${storyArt}/ch8-his-wishes.webp`, focal: "34% 36%", mobileFocal: "32% 35%",
  },
  {
    id: "stars", chapter: "Chapter VIII — A Thousand Little Dreams", title: "A Thousand Little Dreams",
    story: "Perhaps their dreams were different, but beneath the endless sky they began to feel like two parts of the same beautiful story.",
    alt: "Princess Khadijah and Shohan stand hand in hand beneath a vast canopy of stars and rising golden lights.",
    side: "left", style: "framed", ambient: "fireflies",
    plate: `${storyArt}/ch8-thousand-dreams.webp`, focal: "62% 48%", mobileFocal: "62% 46%",
  },
  {
    id: "together", chapter: "Chapter IX — Where Every Road Leads to You", title: "Together",
    story: "And perhaps that was the greatest magic of all: finding someone with whom every road felt like home.",
    alt: "A warm golden-hour close composition of Princess Khadijah and Shohan’s joined hands against the luminous horizon.",
    side: "right", style: "framed", ambient: "petals",
    plate: `${storyArt}/ch9-together.webp`, focal: "36% 48%", mobileFocal: "36% 46%",
  },
];

let nextStart = 160;
export const illustratedPages = pages.map(page => {
  const at = nextStart;
  const moments: BookMoment[] = [{
    id: page.id,
    at,
    alt: page.alt,
    plate: page.plate,
    focal: page.focal,
    mobileFocal: page.mobileFocal,
    ambient: page.ambient,
  }];
  if (page.id === "load") {
    moments.push(
      { id: "aim", at: at + 11, alt: "Princess Khadijah draws the elastic of her wooden slingshot to her cheek.", ambient: "none" },
      { id: "release", at: at + 22, alt: "The stone flies from Princess Khadijah’s slingshot toward the bend in the path.", ambient: "none" },
    );
  }
  const passages = page.closingStory
    ? [
        { at, paragraphs: [page.story] },
        { at: at + 23, paragraphs: [page.closingStory] },
      ]
    : [{ at, paragraphs: [page.story] }];
  nextStart += page.id === "load" ? 37 : page.id === "lights" ? 34 : page.closingStory ? 48 : 25;
  return {
    id: page.id,
    chapter: page.chapter,
    title: page.title,
    side: page.side,
    style: page.style,
    ambient: page.ambient,
    moments,
    passages,
  };
});

export type BookMoment = {
  id: StoryPageId | "aim" | "release";
  at: number;
  alt: string;
  plate?: string;
  focal?: string;
  mobileFocal?: string;
  ambient: PageAmbient;
};

export const bookPages = [...prologue, ...illustratedPages];
export const adventureEnd = nextStart;

// Splits a passage into natural reading portions at paragraph or sentence
// boundaries for progressive mobile reveals while preserving every word.
export function splitPassageChunks(paragraphs: readonly string[]): string[][] {
  if (paragraphs.length > 1) {
    return paragraphs.map((paragraph) => [paragraph]);
  }
  const text = paragraphs[0]?.trim() ?? "";
  if (!text) return [];
  const sentences = (text.match(/[^.!?]+[.!?]+(?:\s+|$)/g) ?? [text])
    .map((sentence) => sentence.trim())
    .filter(Boolean);
  if (sentences.length <= 1) return [[text]];
  if (sentences.length === 2) return [[sentences[0]], [sentences[1]]];

  let bestIndex = 1;
  let bestDiff = Number.POSITIVE_INFINITY;
  for (let i = 1; i < sentences.length; i++) {
    const leftLen = sentences.slice(0, i).join(" ").length;
    const rightLen = sentences.slice(i).join(" ").length;
    const diff = Math.abs(leftLen - rightLen);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestIndex = i;
    }
  }
  return [
    [sentences.slice(0, bestIndex).join(" ")],
    [sentences.slice(bestIndex).join(" ")],
  ];
}
