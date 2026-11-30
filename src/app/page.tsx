import type { Metadata } from 'next'
import Link from 'next/link'
import SiteNav from '@/components/SiteNav'
import Footer from '@/components/Footer'
import PhoneShot from '@/components/PhoneShot'
import { ArrowIcon } from '@/components/Icons'
import { about, appsPreview, contactBand, dataPreview, doorExample, doors, heroCopy } from '@/content/home'
import { assets, clubhouse, radicalRush, tenfold } from '@/content/apps'

export const metadata: Metadata = {
  title: 'Scott McMurray - Simple Apps, Smarter Data',
  description:
    'Designed by Scott McMurray in Ohio. Consumer apps, custom apps for businesses, and BI and AI systems that help companies get answers from their own data.',
  keywords: [
    'Scott McMurray',
    'app developer',
    'custom app development',
    'Ohio developer',
    'business intelligence',
    'AI analyst agent',
    'semantic layer',
  ],
  openGraph: {
    title: 'Scott McMurray - Simple Apps, Smarter Data',
    description: 'Consumer apps, custom apps for businesses, and BI and AI systems built by Scott McMurray in Ohio.',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: 'https://scottymcmurray.com/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'TENFOLD, Clubhouse Golf and Radical Rush on three iPhones, under the headline Simple apps for a simpler life',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Scott McMurray - Simple Apps, Smarter Data',
    description: 'Consumer apps, custom apps for businesses, and BI and AI systems built by Scott McMurray in Ohio.',
    images: ['https://scottymcmurray.com/og-image.jpg'],
  },
  alternates: {
    canonical: '/',
  },
}

function DoorVisual({ kind }: { kind: 'apps' | 'data' }) {
  if (kind === 'apps') {
    return (
      <span className="door-icons" aria-hidden="true">
        <img src={assets.iconTenfold} alt="" width={56} height={56} />
        <img src={assets.iconGolf} alt="" width={56} height={56} />
        <img src={assets.iconRr} alt="" width={56} height={56} />
      </span>
    )
  }
  return (
    <span className="door-qa" aria-hidden="true">
      <span className="q">{doorExample.question}</span>
      <span className="a">
        <b>{doorExample.answerStrong}</b>
        {doorExample.answerRest}
      </span>
    </span>
  )
}

export default function Home() {
  return (
    <>
      <SiteNav variant="hero" />
      <div className="ag">
        <main id="main" tabIndex={-1}>
          <section className="stage hero fork" data-bg="hero" aria-labelledby="hero-title">
            <div className="copy">
              <p className="signature">{heroCopy.eyebrow}</p>
              <h1 id="hero-title">
                {heroCopy.headlineLead} <em>{heroCopy.headlineEmphasis}</em> {heroCopy.headlineTail}
              </h1>
              <p className="lede">{heroCopy.lede}</p>
            </div>

            <nav className="doors" aria-label="Choose a track">
              {doors.map((door) => (
                <Link key={door.key} href={door.href} className="door">
                  <h2>{door.title}</h2>
                  <p>{door.body}</p>
                  <DoorVisual kind={door.key} />
                  <span className="pill white">
                    {door.cta} <ArrowIcon />
                  </span>
                </Link>
              ))}
            </nav>
          </section>

          <section className="sec track" aria-labelledby="apps-preview-title">
            <div className="track-copy">
              <p className="eyebrow">{appsPreview.eyebrow}</p>
              <h2 id="apps-preview-title">
                {appsPreview.titleLead} <em>{appsPreview.titleEmphasis}</em>
              </h2>
              <p className="track-body">{appsPreview.body}</p>
              <div className="ctas track-ctas">
                <Link className="pill white" href={appsPreview.primary.href}>
                  {appsPreview.primary.label} <ArrowIcon />
                </Link>
                <Link className="pill glass" href={appsPreview.secondary.href}>
                  {appsPreview.secondary.label}
                </Link>
              </div>
            </div>
            <div className="plate track-visual track-phones" data-bg="tenfold">
              <PhoneShot className="tp1" href={tenfold.href} src={assets.tenfoldHome} alt={`${tenfold.name} workout screen`} width={1170} height={2532} />
              <PhoneShot className="tp2" href={clubhouse.href} src={assets.golfScore} alt={`${clubhouse.name} score entry over the hole map`} width={1170} height={2532} />
              <PhoneShot className="tp3" href={radicalRush.href} src={assets.rrSwipe} alt={`${radicalRush.name} swipe up prompt`} width={1170} height={2532} />
            </div>
          </section>

          <section className="sec track flip" aria-labelledby="data-preview-title">
            <div className="track-copy">
              <p className="eyebrow">{dataPreview.eyebrow}</p>
              <h2 id="data-preview-title">
                {dataPreview.titleLead} <em>{dataPreview.titleEmphasis}</em>
              </h2>
              <p className="track-body">{dataPreview.body}</p>
              <div className="ctas track-ctas">
                <Link className="pill white" href={dataPreview.primary.href}>
                  {dataPreview.primary.label} <ArrowIcon />
                </Link>
                <Link className="pill glass" href={dataPreview.secondary.href}>
                  {dataPreview.secondary.label}
                </Link>
              </div>
            </div>
            <figure className="plate track-visual track-demo" data-bg="nexus">
              <p className="demo-q">{dataPreview.example.question}</p>
              <ol className="demo-steps">
                {dataPreview.example.steps.map((step) => (
                  <li key={step.label} className={'isAnswer' in step ? 'is-answer' : undefined}>
                    <span className="demo-label">{step.label}</span>
                    <span className="demo-text">{step.text}</span>
                  </li>
                ))}
              </ol>
              <figcaption>{dataPreview.example.caption}</figcaption>
            </figure>
          </section>

          <section className="sec" id="about" aria-labelledby="about-title">
            <p className="eyebrow">{about.eyebrow}</p>
            <h2 className="statement" id="about-title">
              {about.statementLead} <span>{about.statementRest}</span>
            </h2>
            <div className="three">
              {about.columns.map((column) => (
                <div key={column.title}>
                  <h3>{column.title}</h3>
                  <p>
                    {column.parts.map((part, index) =>
                      'strong' in part ? <strong key={index}>{part.strong}</strong> : <span key={index}>{part.text}</span>
                    )}
                  </p>
                </div>
              ))}
            </div>
            <ul className="stats" aria-label="At a glance">
              {about.stats.map((stat) => (
                <li className="stat" key={stat.label}>
                  <p className="stat-number">{stat.number}</p>
                  <p className="stat-label">{stat.label}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="sec" id="contact" aria-labelledby="contact-title">
            <div className="contact stage" data-bg="contact">
              <p className="eyebrow">{contactBand.eyebrow}</p>
              <h2 id="contact-title">
                {contactBand.titleLead}
                <br />
                <em>{contactBand.titleEmphasis}</em>
              </h2>
              <div className="ctas">
                <Link className="pill white" href={contactBand.primary.href}>
                  {contactBand.primary.label} <ArrowIcon />
                </Link>
                <a className="pill glass" href={contactBand.linkedin.href} target="_blank" rel="noopener noreferrer">
                  {contactBand.linkedin.label}
                </a>
                <a className="pill glass" href={contactBand.github.href} target="_blank" rel="noopener noreferrer">
                  {contactBand.github.label}
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </>
  )
}
