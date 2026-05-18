import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { AboutSection } from "@/components/about-section";
import { MenuSection } from "@/components/menu-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <div className="h-[100dvh]">
        <Header />
        <Hero />
      </div>
      <AboutSection />
      <MenuSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
