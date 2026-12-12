import type { NextPage } from 'next'
import Head from 'next/head'

import LandingError from '@/features/landing/components/landingError'
import LandingShell from '@/features/landing/components/landingShell'

const ErrorPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Page not found — Blayer</title>
        <meta name="robots" content="noindex" />
      </Head>
      <LandingShell>
        <LandingError code="404" title="This page wandered off." subtitle="The address may be mistyped, or the page no longer exists." />
      </LandingShell>
    </>
  )
}

export default ErrorPage
