
import { HeroSection } from "./components/sections/HeroSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { MenuSection } from "./components/sections/MenuSection";
import { ChefsSection } from "./components/sections/ChefsSection";
import { ReservationsSection } from "./components/sections/ReservationsSection";
import { FooterSection } from "./components/sections/FooterSection";
import Navbar from "./components/Navbar/Navbar";
import RestaurantLocation from "./components/sections/RestaurantLocation";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />

      <ExperienceSection />

      {/* Signature Dishes */}
      <MenuSection />

      {/* Meet the Chefs */}
      <ChefsSection />

      {/* Reservations */}
      <ReservationsSection />
      <RestaurantLocation />

      {/* Footer */}
      <FooterSection />
    </main>
  );
}