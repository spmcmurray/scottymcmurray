'use client'

import { useEffect } from 'react'

/** Static export has no server redirects, so moved pages redirect in the browser. */
export default function Redirect({ to, label }: { to: string; label: string }) {
  useEffect(() => {
    window.location.replace(to)
  }, [to])

  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${to}`} />
      <p style={{ padding: 'calc(var(--header-height) + 4rem) 1.5rem 4rem', textAlign: 'center' }}>
        This page has moved. <a href={to} style={{ textDecoration: 'underline' }}>Go to {label}</a>.
      </p>
    </>
  )
}
