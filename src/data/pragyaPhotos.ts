export type PhotoCategory =
  | 'Elegance & Grace'
  | 'Candid Smiles'
  | 'Focused & Ambitious'
  | 'Golden Hour'
  | 'Festive Joy';

export interface PragyaPhoto {
  id: number;
  src: string;
  title: string;
  tag: string;
  category: PhotoCategory;
  caption: string;
  hint: string;
  highlight?: boolean;
}

const TITLES = [
  'Effortless Poise',
  'Warm Smile, Sharp Mind',
  'Golden Hour Calm',
  'Unstoppable Aura',
  'Quiet Brilliance',
  'Pure Radiance',
  'Simply Unforgettable',
  'The Subtle Spark',
  'Grace Under Pressure',
  'After-Hours Glow',
  'Candid Sunlight',
  'Zero-Trust Focus',
  'Natural Charm',
  'Softly Captivating',
  'Future Google Star',
  'Brightest Presence',
  'Warmth in Every Frame',
  'Poised & Fearless',
  'Gentle Confidence',
  'Rare Energy',
];

const CATEGORIES: PhotoCategory[] = [
  'Elegance & Grace',
  'Candid Smiles',
  'Focused & Ambitious',
  'Golden Hour',
  'Festive Joy',
];

const TAGS = [
  'Future Google Sec',
  'Candid Grace',
  'Pure Charm',
  'Cyber Brilliance',
  'Golden Light',
  'Quietly Stunning',
  'Effortless Smile',
  'Main Character',
  'Sharp Mind',
  'Favorite Frame',
];

const CAPTIONS = [
  'The rare balance of serious cybersecurity brilliance and effortless warmth.',
  'That calm, confident smile that quietly steals everyone’s attention.',
  'Focused on big goals, yet carrying the lightest, warmest energy.',
  'One of those candid frames you pause on a little longer than planned.',
  'Zero pretense, all grace — effortlessly bright in any light.',
  'Future Cybersecurity Expert at Google, turning ambition into art.',
  'Soft warmth, sharp instincts, and a smile worth cheering for.',
  'Somehow every snapshot feels naturally memorable when it’s you.',
  'Calm composure paired with the kindest presence in the room.',
  'A glimpse of pure elegance that makes an ordinary day feel brighter.',
  'The quiet confidence of someone who knows exactly where she’s going.',
  'Golden light suits you — though honestly, you bring the glow yourself.',
  'Focused enough to break complex systems, warm enough to brighten a room.',
  'Just an honest reminder that your genuine smile never goes unnoticed.',
  'Classy, driven, and quietly one of my favorite people to root for.',
  'Unfiltered charm in a single frame — impossible not to admire.',
  'Even outside the terminal and security labs, that aura shines effortlessly.',
  'Proof that brilliance and warmth can coexist so gracefully.',
  'Catching a moment like this is reason enough to keep building something special.',
  'Here’s a subtle hint: this frame made scrolling way slower than usual.',
];

const HINTS = [
  'Hint: Someone definitely noticed how bright your smile looks here.',
  'Mountain View doesn’t even know how lucky their security team will be.',
  'Subtle note: Talking to you beats any coffee break.',
  'Half admiring the future Googler, half just smiling at this photo.',
  'If catching every little detail counts as a hint, consider this one.',
  'Sharpest security instincts paired with the warmest vibe.',
  'You make hard work look remarkably effortless, Pragya.',
  'Small confession: Your presence makes good days even better.',
  'Protected systems and genuine smiles — quite the combination.',
  'Consider this portrait Exhibit A for why I really like you.',
];

const HIGHLIGHT_IDS = new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 14, 17, 20, 24, 30]);

export const ALL_PRAGYA_PHOTOS: PragyaPhoto[] = Array.from({ length: 87 }, (_, index) => {
  const id = index + 1;
  return {
    id,
    src: `/images/pragya/pragya-${id}.jpeg`,
    title: `${TITLES[index % TITLES.length]}`,
    tag: TAGS[index % TAGS.length],
    category: CATEGORIES[index % CATEGORIES.length],
    caption: CAPTIONS[index % CAPTIONS.length],
    hint: HINTS[index % HINTS.length],
    highlight: HIGHLIGHT_IDS.has(id),
  };
});

