import { Nav } from '@/components/Nav'
import { Hero } from '@/components/Hero'
import { HowItWorks } from '@/components/HowItWorks'
import { StickyCategories } from '@/components/StickyCategories'
import { WaveTimeline } from '@/components/WaveTimeline'
import { AssetPipeline } from '@/components/AssetPipeline'
import { Scenarios } from '@/components/Scenarios'
import { QuickStart } from '@/components/QuickStart'
import { Footer } from '@/components/Footer'
import { DitherFilter } from '@/lib/dither-filter'

export default function Home() {
  return (
    <>
      <DitherFilter />
      <Nav />
      <main>
        <Hero />
        <HowItWorks />
        <StickyCategories />
        <WaveTimeline />
        <AssetPipeline />
        <Scenarios />
        <QuickStart />
      </main>
      <Footer />
    </>
  )
}
