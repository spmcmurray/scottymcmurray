import type { Metadata } from 'next'
import Link from 'next/link'
import PhoneShot from '@/components/PhoneShot'
import { ArrowIcon } from '@/components/Icons'
import { appsIntro, assets, clubhouse, customApps, radicalRush, tenfold } from '@/content/apps'
import { ogImage } from '@/content/og'

export const metadata: Metadata = {
  title: 'Apps - Scott McMurray',
  description:
    'Consumer apps built and shipped by Scott McMurray (TENFOLD, Clubhouse Golf, RADICAL RUSH), and custom iOS and web apps for businesses.',
  keywords: [
    'Scott McMurray',
    'iOS apps',
    'custom app development',
    'React Native developer',
    'Ohio app developer',
    'TENFOLD',
    'Clubhouse Golf',
    'RADICAL RUSH',
  ],
  openGraph: {
    title: 'Apps - Scott McMurray',
    description: 'Consumer apps I’ve built and shipped, and custom iOS and web apps for businesses.',
    type: 'website',
    locale: 'en_US',
    images: [ogImage],
  },
  alternates: {
    canonical: '/apps',
  },
}

export default function AppsPage() {
  return (
    <div className="ag inner-wash apps-page">
      <section className="sec" aria-labelledby="apps-title">
        <div className="sec-h page-intro">
          <div>
            <p className="eyebrow">{appsIntro.eyebrow}</p>
            <h1 className="page-title" id="apps-title">
              {appsIntro.titleLead}
              <br />
              <em>{appsIntro.titleEmphasis}</em>
            </h1>
          </div>
          <p className="sub">{appsIntro.sub}</p>
        </div>

        <div className="plate golf" data-bg="golf">
          <div className="phead">
            <div className="row">
              <Link href={clubhouse.href} className="ico" aria-label={clubhouse.name}>
                <img src={assets.iconGolf} alt="" />
              </Link>
              <span className="tag">{clubhouse.tag}</span>
            </div>
            <h2>
              <Link href={clubhouse.href}>{clubhouse.name}</Link>
            </h2>
            <p>{clubhouse.body}</p>
          </div>
          <div className="caps">
            {clubhouse.captions.map((cap) => (
              <div className="cap glass" key={cap.n}>
                <i>{cap.n}</i>
                <b>{cap.title}</b>
                <span>{cap.body}</span>
              </div>
            ))}
          </div>
          <div className="trio">
            <PhoneShot
              href={clubhouse.href}
              src={assets.golfMap}
              width={780}
              height={1696}
              loading="eager"
              alt="Clubhouse Golf hole map showing 216 yards to the middle of the green"
            />
            <PhoneShot
              className="c2"
              href={clubhouse.href}
              src={assets.golfScore}
              width={780}
              height={1696}
              priority
              alt="Clubhouse Golf score, putts, and fairway controls over the hole map"
            />
            <PhoneShot
              href={clubhouse.href}
              src={assets.golfCard}
              width={780}
              height={1696}
              loading="eager"
              alt="Clubhouse Golf scorecard with par, yards, and handicap for each hole"
            />
          </div>
        </div>

        <div className="duo">
          <article className="plate" data-bg="tenfold">
            <div className="phead">
              <div className="row">
                <Link href={tenfold.href} className="ico" aria-label={tenfold.name}>
                  <img src={assets.iconTenfold} alt="" />
                </Link>
                <span className="tag">{tenfold.tag}</span>
              </div>
              <h2>
                <Link href={tenfold.href}>{tenfold.name}</Link>
              </h2>
              <p>{tenfold.body}</p>
              <div className="mini">
                {tenfold.pills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </div>
            <PhoneShot
              href={tenfold.href}
              src={assets.tenfoldHome}
              width={780}
              height={1688}
              alt="TENFOLD workout screen with the exercise demo and countdown timer"
            />
          </article>
          <article className="plate" data-bg="rush">
            <div className="phead">
              <div className="row">
                <Link href={radicalRush.href} className="ico" aria-label={radicalRush.name}>
                  <img src={assets.iconRr} alt="" />
                </Link>
                <span className="tag">{radicalRush.tag}</span>
              </div>
              <h2>
                <Link href={radicalRush.href}>{radicalRush.name}</Link>
              </h2>
              <p>{radicalRush.body}</p>
              <div className="mini">
                {radicalRush.pills.map((pill) => (
                  <span key={pill}>{pill}</span>
                ))}
              </div>
            </div>
            <PhoneShot
              href={radicalRush.href}
              src={assets.rrSwipe}
              width={780}
              height={1688}
              alt="RADICAL RUSH swipe-up game screen"
            />
          </article>
        </div>
      </section>

      <section className="sec custom" id="custom" aria-labelledby="custom-title">
        <div className="sec-h">
          <div>
            <p className="eyebrow">{customApps.eyebrow}</p>
            <h2 id="custom-title">
              {customApps.titleLead}
              <br />
              <em>{customApps.titleEmphasis}</em>
            </h2>
          </div>
        </div>
        <div className="three">
          {customApps.columns.map((column) => (
            <div key={column.title}>
              <h3>{column.title}</h3>
              <p>{column.body}</p>
            </div>
          ))}
        </div>
        <div className="chips" aria-label="Tools I build with">
          {customApps.tools.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>
        <div className="ctas custom-cta">
          <a className="pill white" href={customApps.cta.href}>
            {customApps.cta.label} <ArrowIcon />
          </a>
        </div>
      </section>
    </div>
  )
}
