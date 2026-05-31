import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/sections/HeroSection'
import { WhySeasonSection } from '@/sections/WhySeasonSection'
import { FeaturesSection } from '@/sections/FeaturesSection'
import { ServicesCTASection } from '@/sections/ServicesCTASection'
import { RedefineSection } from '@/sections/RedefineSection'
import { FinalCTASection } from '@/sections/FinalCTASection'

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <WhySeasonSection />
      <FeaturesSection />
      <ServicesCTASection />
      <RedefineSection />
      <FinalCTASection />
      <Footer />
    </main>
  )
}