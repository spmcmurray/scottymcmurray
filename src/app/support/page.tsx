import { Metadata } from 'next'
import { LineIcon } from '@/components/Icons'
import styles from './support.module.css'

export const metadata: Metadata = {
  title: 'Support - Scott McMurray',
  description: 'Get help with any of my applications. Contact information and support resources for app assistance.',
  openGraph: {
    title: 'Support - Scott McMurray',
    description: 'Get help with any of my applications',
    type: 'website',
  },
  alternates: {
    canonical: '/support',
  },
}

export default function SupportPage() {
  return (
    <div className={`${styles.page} inner-wash`}>
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={`${styles.title} animate-in`}>App Support</h1>
          <p className={`${styles.subtitle} animate-in animate-in-delay-1`}>
            Help with TENFOLD, RADICAL RUSH and Clubhouse Golf. For anything else, see my <a href="/contact">contact page</a>.
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.contactCard} data-rise data-lift>
              <div className={styles.contactIcon}><LineIcon name="mail" /></div>
              <h2>Email Support</h2>
              <p>Bug reports, feature requests, or a question about one of the apps? I reply myself.</p>
              <a href="mailto:scottymcmurray@gmail.com" className={styles.contactLink}>
                scottymcmurray@gmail.com
              </a>
            </div>
          </div>

          <div className={styles.faqSection}>
            <h2 className={styles.sectionTitle} data-rise>Frequently Asked Questions</h2>
            
            <div className={styles.faq} data-rise data-lift>
              <h3>How do I report a bug?</h3>
              <p>Send me an email at scottymcmurray@gmail.com with details about the issue, including what you were doing when it occurred and any error messages you saw. Screenshots are always helpful!</p>
            </div>

            <div className={styles.faq} data-rise data-lift>
              <h3>Can I request a new feature?</h3>
              <p>Absolutely! I love hearing from users. Send your feature ideas to scottymcmurray@gmail.com. While I can't implement every request, I carefully consider all feedback.</p>
            </div>

            <div className={styles.faq} data-rise data-lift>
              <h3>Is my data private and secure?</h3>
              <p>Yes. Privacy is a core principle in all my applications. Your data stays on your device whenever possible, and I never track or sell your information. See my <a href="/privacy">Privacy Policy</a> for details.</p>
            </div>

            <div className={styles.faq} data-rise data-lift>
              <h3>How often are apps updated?</h3>
              <p>I regularly release updates with bug fixes, performance improvements, and new features based on user feedback. Updates are submitted as soon as they're ready and pass quality checks.</p>
            </div>

            <div className={styles.faq} data-rise data-lift>
              <h3>Do you offer refunds?</h3>
              <p>Refunds for App Store purchases are handled by Apple. You can request a refund through your purchase history in the App Store or at reportaproblem.apple.com within 90 days of purchase.</p>
            </div>

            <div className={styles.faq} data-rise data-lift>
              <h3>Which devices are supported?</h3>
              <p>My iOS apps support the latest versions of iOS and iPadOS. The web app works on any modern browser (Chrome, Safari, Firefox, Edge) on desktop and mobile devices.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
