
import { HeroSection } from "./components/sections/HeroSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { MenuSection } from "./components/sections/MenuSection";
import { ChefsSection } from "./components/sections/ChefsSection";
import { ReservationsSection } from "./components/sections/ReservationsSection";
import { FooterSection } from "./components/sections/FooterSection";

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />

      <ExperienceSection />

      {/* Signature Dishes */}
      <MenuSection />

      {/* Meet the Chefs */}
      <ChefsSection />

      {/* Reservations */}
      <ReservationsSection />

      {/* Footer */}
      <FooterSection />
    </main>
  );
}