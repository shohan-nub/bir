export const bookPages = [
  {
    id: "forest", eyebrow: "THE JOURNEY BEGINS", title: "Beyond the Tower",
    story: "The tower slowly disappeared behind the trees. A quiet forest stretched before them, filled with flowers, golden light and mysteries yet to be discovered. Together, they had stepped into a world beyond their imagination.",
    moments: [{ id: "forest", at: 166, alt: "Khadijah and the traveller stand together on a sunlit woodland path." }],
  },
  {
    id: "watching", eyebrow: "THE FOREST WHISPERS", title: "Something Was Watching",
    story: "But the forest was not as peaceful as it seemed. Beyond the ancient trees, unseen figures were watching their every move.",
    moments: [
      { id: "quiet", at: 194, alt: "The couple pauses beside the trees. The path ahead is empty." },
      { id: "watchers", at: 206, alt: "Two witches emerge among the trees above the bend." },
    ],
  },
  {
    id: "courage", eyebrow: "COURAGE IN THE DARK", title: "He Stood Between Her and Danger",
    story: "When the shadowy figures stepped into their path, he moved forward without hesitation. His sword caught the golden light as he stood ready to protect her.",
    moments: [{ id: "guard", at: 220, alt: "The traveller stands ahead of Khadijah, sword raised defensively across his chest. Two witches block the path." }],
  },
  {
    id: "gulti", eyebrow: "A CLEVER HEART", title: "Her Courage Shone Too",
    story: "But she was no helpless princess. With a small stone and a steady aim, Khadijah prepared a surprise of her own.",
    moments: [
      { id: "stone", at: 246, alt: "Khadijah holds a pale pebble between her fingers." },
      { id: "load", at: 257, alt: "She fits the pebble into the pouch of her wooden gulti." },
      { id: "aim", at: 268, alt: "She raises the fork and pulls the elastic back to her cheek." },
      { id: "release", at: 281, alt: "The band falls slack. The stone flies toward the bend in the path." },
    ],
  },
  {
    id: "retreat", eyebrow: "THE SHADOWS RETREAT", title: "Together, They Won",
    story: "The little stone struck nearby, startling the creatures. The witches turned and vanished among the ancient trees, leaving the forest quiet once more.",
    moments: [
      { id: "retreat", at: 296, alt: "A puff of dust rises where the pebble lands. The witches turn away; the traveller lowers his sword and Khadijah rests her gulti." },
      { id: "lights", at: 311, alt: "The witches have vanished. Together again, the couple watches a trail of golden lights lead beyond the flowers." },
    ],
  },
  {
    id: "sunset", eyebrow: "BEYOND THE LAST SHADOW", title: "The Hidden Passage",
    story: "When the forest finally fell silent, a trail of golden lights appeared among the flowers. Beyond the hanging purple blossoms lay a world they had never seen. Hand in hand, they stood before the path that awaited them.",
    moments: [{ id: "sunset", at: 332, alt: "Hand in hand beneath a purple arch, the couple looks toward the sunset reflected in the shallow water." }],
  },
] as const;

export type BookMoment = typeof bookPages[number]["moments"][number];
export const adventureEnd = 365;
