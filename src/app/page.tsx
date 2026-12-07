import { ConnectFooter } from '@/components/ConnectFooter'
import { FloatingNav } from '@/components/FloatingNav'
import { HeroSection } from '@/components/HeroSection'
import { JourneySection } from '@/components/JourneySection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { SkillsSection } from '@/components/SkillsSection'

export default function HomePage(): React.ReactElement {
  return (
    <div className="min-h-screen">
      <FloatingNav />
      <main>
        <HeroSection />
        <ProjectsSection />
        <JourneySection />
        <SkillsSection />
      </main>
      <ConnectFooter />
    </div>
  )
}
