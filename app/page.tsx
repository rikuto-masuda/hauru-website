import HeroSection from "@/components/hero-section"
import ProfileSection from "@/components/profile-section"
import MessageSection from "@/components/message-section"
import ScheduleSection from "@/components/schedule-section"
import SnsSection from "@/components/sns-section"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <ProfileSection />
      <MessageSection />
      <ScheduleSection />
      <SnsSection />
      <Footer />
    </main>
  )
}
