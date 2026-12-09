import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowIcon } from '@/components/Icons'
import SemanticLayerDemo from '@/components/SemanticLayerDemo'
import { approach, background, dataContact, dataIntro, demoPlate, guide, tools, useCases } from '@/content/data-ai'
import { ogImage } from '@/content/og'

export const metadata: Metadata = {
  title: 'Data & AI - Scott McMurray',
  description:
    'Practical, hands-on AI for small businesses: one job at a time, built on the tools you already use, and left running in your team’s hands. Includes an interactive demo.',
  keywords: [
    'Scott McMurray',
    'AI for small business',
    'small business AI implementation',
    'AI training',
    'AI agents',
    'business intelligence',
    'semantic layer',
    'AI analyst agent',
  ],
  openGraph: {
    title: 'Data & AI - Scott McMurray',
    description:
      'Practical AI for small businesses, one job at a time, built on tools you already use. Try the demo.',
    type: 'website',
    locale: 'en_US',
    images: [ogImage],
  },
  alternates: {
    canonical: '/data-ai',
  },
}

export default function DataAiPage() {
  return (
    <div className="ag inner-wash data-page">
      <section className="sec intro-sec" aria-labelledby="data-title">
        <div className="sec-h page-intro">
          <div>
            <p className="eyebrow">{dataIntro.eyebrow}</p>
            <h1 className="page-title" id="data-title">
              {dataIntro.titleLead}
              <br />
              <em>{dataIntro.titleEmphasis}</em>
            </h1>
          </div>
          <p className="sub">{dataIntro.sub}</p>
        </div>
      </section>

      <section className="sec" aria-labelledby="uses-title">
        <p className="eyebrow">{useCases.eyebrow}</p>
        <h2 id="uses-title">
          {useCases.titleLead} <em>{useCases.titleEmphasis}</em>
        </h2>
        <p className="sub uses-sub">{useCases.sub}</p>
        <ul className="layer-cards flat">
          {useCases.items.map((item) => (
            <li key={item.title}>
              <span className="layer-n">{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec" aria-labelledby="demo-title">
        <p className="eyebrow">{demoPlate.eyebrow}</p>
        <div className="plate demo-plate" data-bg="nexus" id="demo">
          <div className="phead">
            <h2 id="demo-title">{demoPlate.title}</h2>
            <p>{demoPlate.body}</p>
          </div>
          <div className="demo-host">
            <SemanticLayerDemo />
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="approach-title">
        <p className="eyebrow">{approach.eyebrow}</p>
        <h2 id="approach-title">
          {approach.titleLead} <em>{approach.titleEmphasis}</em>
        </h2>
        <ol className="layer-cards">
          {approach.columns.map((column) => (
            <li key={column.title}>
              <span className="layer-n">{column.label}</span>
              <h3>{column.title}</h3>
              <p>{column.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="sec" aria-labelledby="background-title">
        <p className="eyebrow">{background.eyebrow}</p>
        <h2 className="statement" id="background-title">
          {background.statementLead} <span>{background.statementRest}</span>
        </h2>
        <div className="three">
          {background.columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              <p>{column.body}</p>
            </div>
          ))}
        </div>
        <ul className="roles" aria-label="Roles">
          {background.roles.map((role) => (
            <li key={role.title}>
              <span>{role.title}</span>
              <span className="role-dates">{role.dates}</span>
            </li>
          ))}
        </ul>
        <p className="edu">{background.education}</p>
        <p className="eyebrow chips-label">Under the hood</p>
        <div className="chips" aria-label="Tools I work with">
          {tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
      </section>

      <section className="sec" aria-label="Writing">
        <Link href={guide.href} className="plate guide-plate" data-bg="guide">
          <span className="eyebrow">{guide.kicker}</span>
          <span className="guide-title">{guide.title}</span>
          <span className="guide-body">{guide.body}</span>
          <span className="pill white">
            {guide.cta} <ArrowIcon />
          </span>
        </Link>
      </section>

      <section className="sec" id="contact" aria-labelledby="data-contact-title">
        <div className="contact stage" data-bg="contact">
          <p className="eyebrow">{dataContact.eyebrow}</p>
          <h2 id="data-contact-title">
            {dataContact.titleLead}
            <br />
            <em>{dataContact.titleEmphasis}</em>
          </h2>
          <div className="ctas">
            <a className="pill white" href={dataContact.email.href}>
              {dataContact.email.label} <ArrowIcon />
            </a>
            <a className="pill glass" href={dataContact.linkedin.href} target="_blank" rel="noopener noreferrer">
              {dataContact.linkedin.label}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
