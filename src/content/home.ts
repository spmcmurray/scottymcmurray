/**
 * Homepage copy. The homepage is a fork: a short intro, then one doorway to
 * each track (Apps, Data & AI). Each track's own copy lives with its page.
 *
 * "Designed by Scott McMurray in Ohio" is the hero eyebrow and the footer
 * sign-off.
 */

export const heroCopy = {
  eyebrow: 'Designed by Scott McMurray in Ohio',
  /** Text before the lighter middle word. */
  headlineLead: 'Simple apps.',
  /** Rendered in the lighter weight. */
  headlineEmphasis: 'Smarter',
  /** Includes the trailing period. */
  headlineTail: 'data.',
  lede: 'I build consumer apps, and I help small businesses put AI to work on the jobs in front of them.',
} as const

export const signOff = 'Designed by Scott McMurray in Ohio'

export const doors = [
  {
    key: 'apps',
    href: '/apps',
    title: 'Apps',
    body: 'A ten-minute workout, a golf GPS and scorecard, and a reaction game. Designed and built by me.',
    cta: 'Explore apps',
  },
  {
    key: 'data',
    href: '/data-ai',
    title: 'Data & AI',
    body: 'Practical AI for small businesses: one job at a time, on tools you already use, left running in your team’s hands.',
    cta: 'See the work',
  },
] as const

/** Tiny example on the Data & AI door, taken from the semantic layer demo. */
export const doorExample = {
  question: 'Win rate on big quotes this quarter?',
  answerStrong: '38%',
  answerRest: ', up from 31%',
} as const

/** Homepage preview of the Apps track, shown below the doors. */
export const appsPreview = {
  eyebrow: 'Apps',
  titleLead: 'Small apps that do one job well.',
  titleEmphasis: 'Each one designed and built by me.',
  body: 'A ten-minute workout, a golf GPS and scorecard, and a reaction game. Small on purpose, so each one does its job and gets out of the way.',
  primary: { label: 'See the apps', href: '/apps' },
} as const

/** Homepage preview of the Data & AI track: a frozen frame of the demo. */
export const dataPreview = {
  eyebrow: 'Data & AI',
  titleLead: 'Put AI to work',
  titleEmphasis: 'in the business you already run.',
  body: 'Answering customers, writing quotes, getting a straight answer from your own numbers. Here is one example: ask a question in plain English and get an answer back with its work shown, so you can check it.',
  example: {
    question: 'What’s our win rate on quotes over $50k this quarter?',
    steps: [
      { label: 'What it knows about your business', text: '“Win rate” only counts quotes that were won or lost, so stalled quotes don’t drag the number down.' },
      { label: 'Which number it used', text: 'Sales win rate, quotes over $50,000, this quarter.' },
      { label: 'Answer', text: '38% win rate, up from 31% last quarter.', isAnswer: true },
    ],
    caption: 'Simplified example, not real company data.',
  },
  primary: { label: 'Try the demo', href: '/data-ai#demo' },
  secondary: { label: 'See where AI helps', href: '/data-ai' },
} as const

export const about = {
  eyebrow: 'About Me',
  statementLead: 'I build things that make every day a little simpler,',
  statementRest: 'from a ten-minute workout to an AI agent that answers a business question in plain language.',
  columns: [
    {
      title: 'Background',
      parts: [
        {
          text: 'I taught myself to code. I’m a husband and a dad, so I care about apps that respect people’s time: open it, do the thing, close it.',
        },
      ],
    },
    {
      title: 'Approach',
      parts: [
        { text: 'I come at it from the ' },
        { strong: 'business side as much as the code' },
        { text: '. Before I build anything I ask who it’s for and what they do today without it.' },
      ],
    },
    {
      title: 'AI-first',
      parts: [
        { text: 'I build with ' },
        { strong: 'AI coding tools' },
        { text: ' every day. They get me to a working version faster, and then my time goes to the parts that need a human call.' },
      ],
    },
  ],
  stats: [
    { number: '5', label: 'Apps and web apps built' },
    { number: '100%', label: 'Self-Taught' },
    { number: '10+', label: 'Years in sales and BI' },
  ],
} as const

export const contactBand = {
  eyebrow: 'Get in Touch',
  titleLead: 'Questions about the apps?',
  titleEmphasis: 'Or just want to say hi?',
  primary: { label: 'Contact me', href: '/contact' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/scottymcmurray/' },
  github: { label: 'GitHub', href: 'https://github.com/spmcmurray' },
} as const
