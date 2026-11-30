import type { Metadata } from 'next'
import Redirect from '@/components/Redirect'

export const metadata: Metadata = {
  title: 'Scott McMurray - Simple Apps, Smarter Data',
  robots: { index: false, follow: true },
  alternates: { canonical: '/' },
}

export default function WorkWithMeRedirect() {
  return <Redirect to="/" label="the homepage" />
}
