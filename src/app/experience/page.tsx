import type { Metadata } from 'next'
import Redirect from '@/components/Redirect'

export const metadata: Metadata = {
  title: 'Data & AI - Scott McMurray',
  robots: { index: false, follow: true },
  alternates: { canonical: '/data-ai' },
}

export default function ExperienceRedirect() {
  return <Redirect to="/data-ai/" label="Data & AI" />
}
