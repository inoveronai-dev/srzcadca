import { ClubRacesSection } from "@/components/home/ClubRacesSection";
import { ContactSection } from "@/components/home/ContactSection";
import { DigitalSection } from "@/components/home/DigitalSection";
import { EventsSection } from "@/components/home/EventsSection";
import { HatcherySection } from "@/components/home/HatcherySection";
import { MilosovaSection } from "@/components/home/MilosovaSection";
import { MottoSection } from "@/components/home/MottoSection";
import { Hero } from "@/components/home/Hero";
import { NewsSection } from "@/components/home/NewsSection";
import { PermitsSection } from "@/components/home/PermitsSection";
import { QuickTiles } from "@/components/home/QuickTiles";
import { Splash } from "@/components/home/Splash";
import { WatersSection } from "@/components/home/WatersSection";

export default function HomePage() {
  return (
    <>
      <Splash />
      <Hero />
      <QuickTiles />
      <NewsSection />
      <EventsSection />
      <MilosovaSection />
      <DigitalSection />
      <WatersSection />
      <PermitsSection />
      <HatcherySection />
      <ClubRacesSection />
      <MottoSection />
      <ContactSection />
    </>
  );
}
