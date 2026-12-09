/**
 * Copy for /data-ai. Keep the employer anonymous: no company name, no revenue
 * figures, no internal program names. No em dashes.
 */

export const dataIntro = {
  eyebrow: 'Data & AI',
  titleLead: 'Put AI to work',
  titleEmphasis: 'in the business you already run.',
  sub: 'Most small businesses don’t need an AI strategy. They need one job off their plate this month. I help owners and their teams use AI on the work in front of them, with tools they already have, in a way they can keep running on their own.',
} as const

export const useCases = {
  eyebrow: 'Where it helps first',
  titleLead: 'Start with one job,',
  titleEmphasis: 'not a strategy deck.',
  sub: 'The owner picks the project. These are the kinds that pay off fastest for a small team.',
  items: [
    {
      label: 'Customers',
      title: 'Answer the same questions faster',
      body: 'Draft replies to the emails and messages you get every day, in your voice, so you review and send instead of starting from scratch.',
    },
    {
      label: 'Numbers',
      title: 'Ask your numbers in plain English',
      body: '“Which products made money last month?” Get a straight answer from your sales or accounting exports, without building a report.',
    },
    {
      label: 'Sales',
      title: 'Quotes and proposals in minutes',
      body: 'Turn your notes from a call into a clean quote or proposal that matches how you price and how you write.',
    },
    {
      label: 'Marketing',
      title: 'Show up without a marketing team',
      body: 'Posts, emails and ad copy that sound like you, planned a month at a time, so marketing stops being the thing that never gets done.',
    },
    {
      label: 'Paperwork',
      title: 'Less typing things in twice',
      body: 'Pull the details out of invoices, receipts and intake forms and put them where they belong, so nobody re-keys them by hand.',
    },
    {
      label: 'Your own tool',
      title: 'A small tool your team keeps using',
      body: 'A simple tracker, checklist or dashboard built around how you actually work, instead of software that almost fits.',
    },
  ],
} as const

export const demoPlate = {
  eyebrow: 'One example',
  title: 'Try it',
  body: 'Pick a question. The AI first checks what it knows about the business, then picks the right number, then answers, with its work shown so you can check it.',
} as const

export const approach = {
  eyebrow: 'How I approach it',
  titleLead: 'Practical, hands-on,',
  titleEmphasis: 'and yours to keep.',
  columns: [
    {
      label: 'Use what you have',
      title: 'Built on tools you already pay for',
      body: 'Your email, your spreadsheets, your accounting software, and an AI assistant your team can log into. No new system to learn unless it earns its place.',
    },
    {
      label: 'Learn by doing',
      title: 'Your team does it with me',
      body: 'We work on real tasks side by side, not slides. People learn faster when the example is their own inbox or their own numbers.',
    },
    {
      label: 'Leave it running',
      title: 'Nothing that breaks when I leave',
      body: 'Every setup is written down in plain language, with clear limits on what the AI should and shouldn’t touch, so your team can run it and trust it.',
    },
  ],
} as const

export const background = {
  eyebrow: 'Background',
  statementLead: 'I came to AI from the sales side,',
  statementRest: 'so I start with the work, not the tool.',
  columns: [
    {
      title: 'Sales first',
      body: 'Years in sales at a manufacturer showed me how the business really runs: the customers, the operations, and the numbers people argue about.',
    },
    {
      title: 'Then data',
      body: 'I taught myself BI tools, data modeling and SQL, then earned a graduate certificate in Data Analytics. That became a BI Analyst role, and then BI Lead.',
    },
    {
      title: 'Plain language',
      body: 'I can work through the technical side, then explain it to the owner and the people at the front desk. That handoff is where most AI projects get lost.',
    },
  ],
  roles: [
    { title: 'Business Intelligence Lead', dates: '2026 to now' },
    { title: 'Business Intelligence Analyst II', dates: '2025 to 2026' },
    { title: 'Account Executive Team Lead', dates: '2019 to 2025' },
    { title: 'Account Executive', dates: '2016 to 2019' },
  ],
  education: 'B.S. in Business Administration and Marketing, and a Graduate Certificate in Data Analytics, both from Youngstown State University.',
} as const

export const tools = [
  'ChatGPT and Claude',
  'AI agents',
  'Automations',
  'Spreadsheets',
  'BI and dashboards',
  'SQL',
  'Python',
  'LLM APIs',
  'Semantic layers',
] as const

export const guide = {
  href: '/guides/ai-analyst-agent',
  kicker: 'For your technical team',
  title: 'Building an AI Analyst Agent',
  body: 'A practical walkthrough of the numbers example above, written for the people who would build it.',
  cta: 'Read the guide',
} as const

export const dataContact = {
  eyebrow: 'Let’s talk',
  titleLead: 'Figuring out where AI fits?',
  titleEmphasis: 'I’d love to compare notes.',
  email: { label: 'Email me', href: 'mailto:scottymcmurray@gmail.com' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/scottymcmurray/' },
} as const
