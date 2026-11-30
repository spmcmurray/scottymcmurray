/**
 * Copy for /data-ai. Keep the employer anonymous: no company name, no revenue
 * figures, no internal program names. No em dashes.
 */

export const dataIntro = {
  eyebrow: 'Data & AI',
  titleLead: 'Ask a business question.',
  titleEmphasis: 'Get an answer you can trust.',
  sub: 'I build BI and AI systems that let people across a company ask questions in plain language and get answers from their own data.',
} as const

export const demoPlate = {
  title: 'Try it',
  body: 'Pick a question. It resolves the same way the real platform does: context first, then the right metric, then the answer.',
} as const

export const layers = {
  eyebrow: 'How it works',
  titleLead: 'Three layers,',
  titleEmphasis: 'one answer.',
  columns: [
    {
      title: 'Context layer',
      body: 'Explains how the business actually runs: its terms, its rules, and the way things get done day to day. So "win rate" means what your team means by it.',
    },
    {
      title: 'Semantic layer',
      body: 'Reusable metrics for every department, defined once. The same question gets the same number, no matter who asks it.',
    },
    {
      title: 'AI agent',
      body: 'Built on Claude and connected through MCP. It reads the context, picks the right metric, and answers in plain language, showing the measure it used.',
    },
  ],
} as const

export const background = {
  eyebrow: 'Background',
  statementLead: 'I came to data from the sales side,',
  statementRest: 'so I start with the business question, not the dashboard.',
  columns: [
    {
      title: 'Sales first',
      body: 'Years in sales at a manufacturer showed me how the business really runs: the customers, the plants, and the numbers people argue about.',
    },
    {
      title: 'Then data',
      body: 'I taught myself Power BI, Fabric and SQL, then earned a graduate certificate in Data Analytics. That became a BI Analyst role, and then BI Lead.',
    },
    {
      title: 'Both languages',
      body: 'I can work through a model with data engineers, then explain it to the people who use it. That handoff is where most data projects get lost.',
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
  'Power BI',
  'Microsoft Fabric',
  'SQL Server',
  'DAX and star schemas',
  'Azure Machine Learning',
  'Python',
  'Claude and MCP',
  'OpenAI and Anthropic APIs',
] as const

export const guide = {
  href: '/guides/ai-analyst-agent',
  kicker: 'The guide',
  title: 'Building an AI Analyst Agent',
  body: 'A practical walkthrough of the same architecture: a governed semantic layer, a context layer, and an agent that shows the measure it used.',
  cta: 'Read the guide',
} as const

export const dataContact = {
  eyebrow: 'Let’s talk',
  titleLead: 'Working on something similar?',
  titleEmphasis: 'I’d love to compare notes.',
  email: { label: 'Email me', href: 'mailto:scottymcmurray@gmail.com' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/scottymcmurray/' },
} as const
