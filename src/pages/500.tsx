import type { NextPage } from 'next'
import Head from 'next/head'

import LandingError from '@/features/landing/components/landingError'
import LandingShell from '@/features/landing/components/landingShell'

const ErrorPage: NextPage = () => {
  return (
    <>
      <Head>
        <title>Something went wrong — Blayer</title>
        <meta name="robots" content="noindex" />
      </Head>
      <LandingShell>
        <LandingError code="500" title="Something broke on our side." subtitle="Try reloading the page. If it keeps happening, give us a minute." />
      </LandingShell>
    </>
  )
}

export default ErrorPage
