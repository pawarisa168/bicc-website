import { AnnouncementSection } from "@/components/announcement-section";
import { DepartmentSection } from "@/components/department-section";
import { HeroCarousel } from "@/components/hero-carousel";
import { InformationSystemsSection } from "@/components/information-systems-section";
import { JournalSection } from "@/components/journal-section";
import { NewsSection } from "@/components/news-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-950">
      <HeroCarousel />
      <NewsSection />
      <JournalSection />
      <DepartmentSection />
      <AnnouncementSection />
      <InformationSystemsSection />
    </main>
  );
}
