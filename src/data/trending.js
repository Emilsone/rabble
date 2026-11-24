const collections = {
  alexander: { name: 'Alexander', image: '/images/trending/alexander.jpg' },
  marsheee: { name: 'Marsheee', image: '/images/trending/marsheee.jpg' },
  chilledGuy: { name: 'Chilled guy', image: '/images/trending/chilled-guy.jpg' },
  sunny: { name: 'Sunny', image: '/images/trending/sunny.jpg' },
  agbero: { name: 'Agbero', image: '/images/trending/agbero.jpg' },
  happyFace: { name: 'Happy face', image: '/images/trending/happy-face.jpg' },
  madman: { name: 'Madman', image: '/images/trending/madman.jpg' },
  harlem: { name: 'Harlem', image: '/images/trending/harlem.jpg' },
  hella: { name: 'Hella', image: '/images/trending/hella.jpg' },
  travis: { name: 'Travis b.', image: '/images/trending/travis-b.jpg' },
};

const entry = (id, floor, volume) => ({ ...collections[id], floor, volume });

export const periods = [
  { id: '1h', label: '1hr' },
  { id: '6h', label: '6hr' },
  { id: '24h', label: '24hr' },
  { id: '7d', label: '7d' },
];

export const defaultPeriod = '24h';

export const trendingByPeriod = {
  '1h': [
    entry('madman', 26, 41),
    entry('sunny', 31, 38),
    entry('alexander', 36, 35),
    entry('hella', 24, 33),
    entry('marsheee', 34, 30),
    entry('agbero', 30, 29),
    entry('happyFace', 28, 27),
    entry('chilledGuy', 33, 25),
    entry('travis', 21, 22),
    entry('harlem', 24, 20),
  ],
  '6h': [
    entry('alexander', 36, 212),
    entry('happyFace', 28, 204),
    entry('marsheee', 34, 199),
    entry('madman', 26, 190),
    entry('chilledGuy', 33, 186),
    entry('sunny', 31, 181),
    entry('harlem', 24, 177),
    entry('agbero', 30, 170),
    entry('hella', 24, 166),
    entry('travis', 21, 158),
  ],
  '24h': [
    entry('alexander', 36, 711),
    entry('marsheee', 34, 700),
    entry('chilledGuy', 33, 706),
    entry('sunny', 31, 704),
    entry('agbero', 30, 701),
    entry('happyFace', 28, 695),
    entry('madman', 26, 690),
    entry('harlem', 24, 688),
    entry('hella', 24, 680),
    entry('travis', 21, 679),
  ],
  '7d': [
    entry('marsheee', 34, 4920),
    entry('alexander', 36, 4875),
    entry('sunny', 31, 4810),
    entry('chilledGuy', 33, 4766),
    entry('happyFace', 28, 4702),
    entry('agbero', 30, 4688),
    entry('harlem', 24, 4630),
    entry('madman', 26, 4597),
    entry('travis', 21, 4512),
    entry('hella', 24, 4490),
  ],
};
