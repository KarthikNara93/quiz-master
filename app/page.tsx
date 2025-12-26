import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/landing/hero-section"
import { HotQuizzesSection } from "@/components/landing/hot-quizzes-section"
import { FeaturesSection } from "@/components/landing/features-section"
import { HowItWorksSection } from "@/components/landing/how-it-works-section"
import { GenresPreview } from "@/components/landing/genres-preview"
import { CTASection } from "@/components/landing/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <HeroSection />
      <HotQuizzesSection />
      <FeaturesSection />
      <HowItWorksSection />
      <GenresPreview />
      <CTASection />
      <Footer />
    </main>
  )
}
