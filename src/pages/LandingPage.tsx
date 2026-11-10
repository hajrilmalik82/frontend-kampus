import { Navbar, Footer } from '@/components/layout'
import {
  HeroSection,
  FacultySection,
  AdmissionInfoSection,
} from '@/features/landing'

export const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FacultySection />
        <AdmissionInfoSection />
      </main>
      <Footer />
    </div>
  )
}

export default LandingPage
