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
  lede: 'I build consumer apps, custom apps for businesses, and the BI and AI systems that help companies get answers from their own data.',
} as const

export const signOff = 'Designed by Scott McMurray in Ohio'

export const doors = [
  {
    key: 'apps',
    href: '/apps',
    title: 'Apps',
    body: 'Try the apps I’ve built, or get a custom iOS or web app made for your business.',
    cta: 'Explore apps',
  },
  {
    key: 'data',
    href: '/data-ai',
    title: 'Data & AI',
    body: 'See how a business can ask its own data a question in plain language, and get an answer it can trust.',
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
  titleEmphasis: 'And custom ones for your business.',
  body: 'A ten-minute workout, a golf GPS and scorecard, and a reaction game, all designed and built by me. If your business needs an iOS or web app, I can build that too.',
  primary: { label: 'See the apps', href: '/apps' },
  secondary: { label: 'Get an app built', href: '/apps#custom' },
} as const

/** Homepage preview of the Data & AI track: a frozen frame of the demo. */
export const dataPreview = {
  eyebrow: 'Data & AI',
  titleLead: 'Ask a business question.',
  titleEmphasis: 'Get an answer you can trust.',
  body: 'I build BI and AI systems that answer plain-language questions from a company’s own data. A context layer explains how the business works, a semantic layer defines the metrics, and an AI agent puts the two together.',
  example: {
    question: 'What’s our win rate on quotes over $50k this quarter?',
    steps: [
      { label: 'Context layer', text: '“Win rate” means won ÷ (won + lost), so stalled quotes don’t drag the number down.' },
      { label: 'Semantic layer', text: 'Sales.WinRate, Quote Value > $50,000, Quarter = current.' },
      { label: 'Answer', text: '38% win rate, up from 31% last quarter.', isAnswer: true },
    ],
    caption: 'Simplified example, not real company data.',
  },
  primary: { label: 'Try the demo', href: '/data-ai#demo' },
  secondary: { label: 'Read the story', href: '/data-ai' },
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
    { number: '3', label: 'Apps built' },
    { number: '100%', label: 'Self-Taught' },
    { number: '10+', label: 'Years in sales and BI' },
  ],
} as const

export const contactBand = {
  eyebrow: 'Get in Touch',
  titleLead: 'Have a project in mind?',
  titleEmphasis: 'Or just want to say hi?',
  primary: { label: 'Contact me', href: '/support' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/scottymcmurray/' },
  github: { label: 'GitHub', href: 'https://github.com/spmcmurray' },
} as const
