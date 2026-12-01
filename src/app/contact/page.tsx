import { Metadata } from 'next'
import { LineIcon } from '@/components/Icons'
import styles from '../support/support.module.css'

export const metadata: Metadata = {
  title: 'Contact - Scott McMurray',
  description: 'Get in touch with Scott McMurray by email, LinkedIn or GitHub.',
  openGraph: {
    title: 'Contact - Scott McMurray',
    description: 'Get in touch with Scott McMurray.',
    type: 'website',
  },
  alternates: {
    canonical: '/contact',
  },
}

export default function ContactPage() {
  return (
    <div className={`${styles.page} inner-wash`}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={`${styles.title} animate-in`}>Say hi</h1>
          <p className={`${styles.subtitle} animate-in animate-in-delay-1`}>
            A question about the apps, a thought on data and AI, or just hello. I read every note
            and reply myself.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.contactCard} data-rise data-lift>
              <div className={styles.contactIcon}><LineIcon name="mail" /></div>
              <h2>Email me</h2>
              <p>The quickest way to reach me.</p>
              <div className={styles.contactLinks}>
                <a href="mailto:scottymcmurray@gmail.com" className={styles.contactLink}>
                  scottymcmurray@gmail.com
                </a>
                <a
                  href="https://www.linkedin.com/in/scottymcmurray/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLinkGlass}
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/spmcmurray"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLinkGlass}
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          <p className={styles.helpNote} data-rise>
            Need help with one of my apps? The <a href="/support">app support page</a> has answers
            to common questions.
          </p>
        </div>
      </section>
    </div>
  )
}
