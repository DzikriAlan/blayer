import type { NextPage } from 'next'
import Head from 'next/head'

import LandingShell from '@/features/landing/components/landingShell'
import {
  LandingClosing,
  LandingEditing,
  LandingFaq,
  LandingFeatures,
  LandingHero,
  LandingPricing,
  LandingSell,
  LandingTemplates,
  LandingTestimonials,
  LandingTrusted,
} from '@/features/landing/components/landingSections'

const Home: NextPage = () => {
  return (
    <>
      <Head>
        <title>Blayer — Dashboard and CRM templates that look designed</title>
        <meta name="description" content="Production-ready dashboard and CRM templates in Next.js and Tailwind, taken from real product work." />
      </Head>
      <LandingShell>
        <LandingHero />
        <LandingTrusted />
        <LandingTemplates />
        <LandingTestimonials />
        <LandingEditing />
        <LandingFeatures />
        <LandingSell />
        <LandingPricing />
        <LandingFaq />
        <LandingClosing />
      </LandingShell>
    </>
  )
}

export default Home
