// BANK THE POT - OR MIT TAKES IT: catalogue of 12 rainy afternoons at Grandma Sau's stall.
// 12 afternoons x 10 changes = 120 changes: EASY 48 + MED 48 + HARD 24, six kinds, 48 memories.
export const KINDS = ['VANISHED', 'MOVED', 'RECOLOUR', 'GROWN', 'SWAPPED', 'LIT-OUT'];
export const KIND_VERB = {
  VANISHED: 'vanished', MOVED: 'moved across', RECOLOUR: 'changed colour',
  GROWN: 'grew twice as big', SWAPPED: 'swapped sides', 'LIT-OUT': 'went dark',
};

// Every named thing on the stall. x,y is its centre in panel space (628x536), r its click radius.
// main/alt are the two colours a RECOLOUR swaps between; both are strong, never a pale tint.
export const OBJECTS = [
  { id: 'sun',       name: 'low sun',        x: 74,  y: 74,  r: 52, main: '#ffb52e', alt: '#ff5d47', zone: 'high left sky' },
  { id: 'kite',      name: 'paper kite',     x: 512, y: 66,  r: 44, main: '#e63b2e', alt: '#27348b', zone: 'high right sky' },
  { id: 'lanterns',  name: 'lantern string', x: 314, y: 58,  r: 56, main: '#ffcf3f', alt: '#39c2a5', zone: 'across the top' },
  { id: 'tower',     name: 'bell tower',     x: 566, y: 196, r: 50, main: '#c96f4a', alt: '#5b7fa6', zone: 'far right rooftops' },
  { id: 'awning',    name: 'wet awning',     x: 250, y: 150, r: 62, main: '#1f8a70', alt: '#d64541', zone: 'over the stall' },
  { id: 'sign',      name: 'SAU sign',       x: 250, y: 104, r: 46, main: '#7a4a21', alt: '#1d5c99', zone: 'above the awning' },
  { id: 'chili',     name: 'chili string',   x: 118, y: 206, r: 42, main: '#d92b20', alt: '#2e9e4f', zone: 'hanging left' },
  { id: 'banana',    name: 'banana bunch',   x: 392, y: 200, r: 44, main: '#ffd23f', alt: '#8e44ad', zone: 'hanging right' },
  { id: 'lamp',      name: 'oil lamp',       x: 452, y: 238, r: 42, main: '#ff9f1c', alt: '#4361ee', zone: 'right of the counter' },
  { id: 'umbrella',  name: 'red umbrella',   x: 540, y: 322, r: 56, main: '#e63946', alt: '#118ab2', zone: 'far right' },
  { id: 'grandma',   name: "Grandma Sau's scarf", x: 252, y: 286, r: 58, main: '#7b2d8b', alt: '#e07a1f', zone: 'centre of the stall' },
  { id: 'mit',       name: "Mit's cap",      x: 392, y: 322, r: 52, main: '#e63946', alt: '#06d6a0', zone: 'beside Grandma' },
  { id: 'price',     name: 'CAM 20K board',  x: 96,  y: 322, r: 48, main: '#20312b', alt: '#8c2f39', zone: 'left of the counter' },
  { id: 'scale',     name: 'brass scale',    x: 322, y: 372, r: 46, main: '#c99700', alt: '#7f5539', zone: 'on the counter' },
  { id: 'teapot',    name: 'blue teapot',    x: 196, y: 380, r: 40, main: '#1d6fb8', alt: '#e76f51', zone: 'left of the counter' },
  { id: 'mango',     name: 'mango pile',     x: 452, y: 402, r: 50, main: '#f4a261', alt: '#2a9d8f', zone: 'right end of counter' },
  { id: 'flowers',   name: 'flower bucket',  x: 74,  y: 428, r: 46, main: '#ef476f', alt: '#ffd166', zone: 'front left' },
  { id: 'oranges',   name: 'orange crate',   x: 188, y: 470, r: 62, main: '#f77f00', alt: '#90be6d', zone: 'front, big crate' },
  { id: 'cat',       name: 'Mun the cat',    x: 356, y: 474, r: 48, main: '#e07a1f', alt: '#3a506b', zone: 'front centre' },
  { id: 'basket',    name: "Mit's basket",   x: 492, y: 476, r: 50, main: '#b07d3c', alt: '#c1121f', zone: 'front right' },
  { id: 'jar',       name: 'water jar',      x: 578, y: 446, r: 44, main: '#6a4c93', alt: '#1982c4', zone: 'right edge' },
  { id: 'bicycle',   name: 'old bicycle',    x: 86,  y: 250, r: 48, main: '#386641', alt: '#bc4749', zone: 'leaning left' },
];
export const objectById = Object.fromEntries(OBJECTS.map((o) => [o.id, o]));

// sky/ground/awning palettes per afternoon: after-rain gold, returning rain, festival dusk...
export const SCENES = [
  { name: '16:40 After the Rain', sky: ['#ffe3a3', '#a8d8ea'], ground: '#8a6a4b', wet: '#c9a86a', weather: 'gold', note: 'sun through wet canvas' },
  { name: 'Rain Returns at Five', sky: ['#9db8c4', '#5f7f8f'], ground: '#5d4c3a', wet: '#7d94a0', weather: 'rain', note: 'the awning drums again' },
  { name: 'Tet Eve Rush',         sky: ['#ffd9a0', '#f2a65a'], ground: '#7c5a3d', wet: '#b98a5a', weather: 'gold', note: 'everyone buys oranges' },
  { name: 'Mango Season Saturday',sky: ['#fff3b0', '#90e0c0'], ground: '#8a6a4b', wet: '#c9a86a', weather: 'gold', note: 'mangoes by the kilo' },
  { name: "Grandma Sau's Birthday",sky: ['#ffe5ec', '#ffc2d4'], ground: '#7c5a3d', wet: '#c99a7a', weather: 'gold', note: 'Mit hid a cake somewhere' },
  { name: 'The Day the Scale Broke',sky: ['#fde2b8', '#a8c3a0'], ground: '#6e563e', wet: '#a98a5f', weather: 'gold', note: 'sold by eye and by trust' },
  { name: 'School-Out Stampede',  sky: ['#ffdf9e', '#8ecae6'], ground: '#8a6a4b', wet: '#c9a86a', weather: 'gold', note: 'twenty kids, one umbrella' },
  { name: 'First Durian of June', sky: ['#fff1c9', '#b7e4c7'], ground: '#75603f', wet: '#b39a68', weather: 'gold', note: 'the smell arrives first' },
  { name: 'Floodwater Market',    sky: ['#b8d0dc', '#7fa6b8'], ground: '#4f4438', wet: '#8fb4c4', weather: 'rain', note: 'sandals off, trousers up' },
  { name: 'Mooncake Week',        sky: ['#ffe8c2', '#e8b4b8'], ground: '#7c5a3d', wet: '#bd9264', weather: 'gold', note: 'round cakes, round moon' },
  { name: 'The Bell Tower Fair',  sky: ['#ffd6a5', '#cdb4db'], ground: '#6e563e', wet: '#ab8a5f', weather: 'gold', note: 'the bell rings at six' },
  { name: 'Lantern Festival Dusk',sky: ['#5b4a8a', '#e88ca0'], ground: '#4a3a34', wet: '#7a6a8a', weather: 'dusk', note: 'paper moons over the stall' },
];

// 48 memories: one surfaces on every find, four to an afternoon.
export const MEMORIES = [
  'Sau counts oranges twice, trusts nobody once.', 'Mit races the rain home and loses by a sleeve.',
  'Mun sleeps on the warmest crate.', 'The scale once weighed a wedding ring by mistake.',
  'Rain on canvas sounds like applause.', 'Mit trades a marble for two plums.',
  'Sau hums a song older than the market.', 'A puddle keeps the whole sky for free.',
  'The bell tower clock is seven minutes kind.', 'Mit can carry six oranges, drops the seventh.',
  'Sau writes prices in chalk, debts in memory.', 'Wet sandals squeak the whole way home.',
  'The lamp oil smells of somebody\'s grandfather.', 'Mit names every cat in the alley.',
  'Oranges roll downhill toward trouble.', 'Sau saves the bruised fruit for the neighbours.',
  'Thunder far away means tea first.', 'Mit\'s basket has carried frogs before.',
  'The awning drips in perfect rhythm.', 'A kite once landed in the mango pile.',
  'Sau can tell rain by the smell of dust.', 'Mit owes the flower lady one secret.',
  'The bicycle bell still works. Mostly.', 'Chilies dry redder than any sunset.',
  'Sau folds banknotes into triangles.', 'Mit counts change faster than the rain.',
  'The jar water is coldest at dusk.', 'A stranger once paid with a poem.',
  'Mun chases only butterflies she can catch.', 'The teapot has one chip, from 1998.',
  'Sau keeps a spare umbrella for strangers.', 'Mit hides under the counter at thunder.',
  'Bananas ripen fastest near gossip.', 'The sign was painted by Sau\'s brother.',
  'Every puddle is a small second market.', 'Mit learned sums on the price board.',
  'The lantern string survives every storm.', 'Sau gives the last orange to the sweeper.',
  'Rain makes the whole street shine like fruit.', 'Mit\'s cap has seen three rainy seasons.',
  'The counter wood remembers a thousand elbows.', 'A durian once emptied the whole row.',
  'Sau laughs first, bargains second.', 'Mit can spot a bruised mango at ten paces.',
  'The festival lanterns are lit one by one.', 'Home is where the basket gets emptied.',
  'Sau says: bank the good days, spend the rest.', 'Mit says: one more, then we bank it.',
];

// Curated object order per afternoon (rotated), so the ten changes spread across the whole panel.
const ORDER = ['umbrella', 'oranges', 'lamp', 'grandma', 'kite', 'cat', 'awning', 'mango', 'sun', 'basket',
  'price', 'mit', 'lanterns', 'flowers', 'scale', 'tower', 'chili', 'teapot', 'banana', 'jar', 'sign', 'bicycle'];
const TIER_PATTERN = ['EASY', 'EASY', 'MED', 'EASY', 'MED', 'HARD', 'EASY', 'MED', 'MED', 'HARD']; // 4/4/2

// Afternoon 1 is hand-curated so its ten changes spread corner to corner.
const SCENE_ONE = [
  ['umbrella', 'VANISHED', 'EASY'], ['lamp', 'MOVED', 'EASY'], ['kite', 'RECOLOUR', 'MED'],
  ['awning', 'GROWN', 'MED'], ['cat', 'MOVED', 'EASY'], ['price', 'LIT-OUT', 'HARD'],
  ['lanterns', 'VANISHED', 'EASY'], ['scale', 'MOVED', 'MED'], ['chili', 'RECOLOUR', 'MED'],
  ['banana', 'GROWN', 'HARD'],
];
export function diffsForScene(sceneIndex) {
  if (sceneIndex === 0) return SCENE_ONE.map(([id, kind, tier], i) => {
    const obj = objectById[id];
    return {
      id: `0-${id}`, objectId: id, name: obj.name, kind, tier,
      x: obj.x, y: obj.y, r: obj.r + 14, zone: obj.zone,
      label: `${obj.name} ${KIND_VERB[kind]}`,
      memory: MEMORIES[i % 4],
    };
  });
  const start = (sceneIndex * 7) % ORDER.length;
  const picked = [];
  for (let i = 0; i < 10; i++) picked.push(ORDER[(start + i * 2) % ORDER.length]);
  const uniq = [...new Set(picked)];
  for (let k = 0; uniq.length < 10; k++) if (!uniq.includes(ORDER[k])) uniq.push(ORDER[k]);
  return uniq.map((id, i) => {
    const obj = objectById[id];
    const kind = KINDS[(i + sceneIndex) % KINDS.length];
    return {
      id: `${sceneIndex}-${id}`, objectId: id, name: obj.name, kind,
      tier: TIER_PATTERN[i], x: obj.x, y: obj.y, r: obj.r + 14, zone: obj.zone,
      label: `${obj.name} ${KIND_VERB[kind]}`,
      memory: MEMORIES[(sceneIndex * 4 + (i % 4)) % MEMORIES.length],
    };
  });
}

export const CATALOGUE = { afternoons: 12, changes: 120, easy: 48, med: 48, hard: 24, kinds: 6, memories: 48 };
export function catalogueTotals() {
  let easy = 0, med = 0, hard = 0, total = 0;
  for (let s = 0; s < 12; s++) for (const d of diffsForScene(s)) {
    total++; if (d.tier === 'EASY') easy++; else if (d.tier === 'MED') med++; else hard++;
  }
  return { total, easy, med, hard };
}
