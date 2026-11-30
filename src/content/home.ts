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
    body: 'The consumer apps I’ve built and shipped, and custom iOS and web apps for businesses.',
    cta: 'Explore apps',
  },
  {
    key: 'data',
    href: '/data-ai',
    title: 'Data & AI',
    body: 'BI and AI systems built inside a complex manufacturing business, including an agentic analytics platform.',
    cta: 'See the work',
  },
] as const

export const highlights = [
  {
    title: 'Small on purpose',
    body: 'One job per app',
    icon: 'shield',
  },
  {
    title: 'iOS and web apps',
    body: 'React Native, Expo, Next.js',
    icon: 'phone',
  },
  {
    title: 'Built with AI tools',
    body: 'Claude, Cursor, Expo',
    icon: 'spark',
  },
  {
    title: 'Analytics with AI',
    body: 'Analyst agents and semantic models',
    icon: 'book',
  },
] as const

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
