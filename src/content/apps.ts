/** Copy and assets for the /apps page and the homepage Apps doorway. */

export const appsIntro = {
  eyebrow: 'Apps',
  titleLead: 'What I’ve built so far:',
  titleEmphasis: 'a workout, a golf card, and a game.',
  sub: 'Tap any of them to see more.',
} as const

export const clubhouse = {
  href: '/apps/app5',
  name: 'Clubhouse Golf',
  tag: 'iOS · In beta',
  body: 'A golf GPS and scorecard for iPhone. See the distance to the green, keep your score, and skip the typing: hold the mic and say how the hole went.',
  captions: [
    { n: '01', title: 'The hole', body: 'Distance to the green, front to back, with the hole drawn out.' },
    { n: '02', title: 'The score', body: 'Score, putts, fairway and a note, right over the map.' },
    { n: '03', title: 'The card', body: 'A real scorecard that fills in as you play.' },
  ],
} as const

export const tenfold = {
  href: '/apps/app1',
  name: 'TENFOLD',
  tag: 'iOS',
  body: 'A workout that takes ten minutes and needs no equipment. Follow a training plan or just start, and watch your streak and Strength Score climb.',
  pills: ['No equipment', 'Training plans', 'Strength Score'],
} as const

export const radicalRush = {
  href: '/apps/app3',
  name: 'RADICAL RUSH',
  tag: 'iOS Game · In beta',
  body: 'A reaction game with six gestures: tap, hold, and swipe in four directions. Get one wrong and the run is over.',
  pills: ['Classic and Zen modes', 'Game Center leaderboards', 'Haptics'],
} as const

export const howIBuild = {
  eyebrow: 'How I build',
  titleLead: 'Small, focused, shipped.',
  titleEmphasis: 'From the first sketch to the App Store.',
  columns: [
    {
      title: 'Start with a person',
      body: 'Every app starts with who it’s for and what they do today without it. If I can’t say that in a sentence, I don’t build it.',
    },
    {
      title: 'Ship early',
      body: 'I get a working version on my own phone fast, use it every day, and let that decide what comes next.',
    },
    {
      title: 'End to end',
      body: 'Design, code, App Store submission, and updates after launch. The same person thinks it up and builds it.',
    },
  ],
  tools: ['TypeScript', 'React Native and Expo', 'Next.js', 'Firebase and Supabase', 'iOS and web'],
} as const

export const assets = {
  tenfoldHome: '/afterglow/tenfold-workout.jpg',
  rrSwipe: '/afterglow/rr-swipe.jpg',
  golfScore: '/afterglow/golf-score.jpg',
  golfMap: '/afterglow/golf-map.jpg',
  golfCard: '/afterglow/golf-card.jpg',
  iconTenfold: '/afterglow/icon-tenfold.png',
  iconGolf: '/afterglow/icon-golf.png',
  iconRr: '/afterglow/icon-rr.png',
} as const
