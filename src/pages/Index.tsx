import { Navbar } from "@/components/gym/Navbar";
import { HeroSection } from "@/components/gym/HeroSection";
import { AboutSection } from "@/components/gym/AboutSection";
import { ProgramsSection } from "@/components/gym/ProgramsSection";
import { TrainersSection } from "@/components/gym/TrainersSection";
import { MembershipSection } from "@/components/gym/MembershipSection";
import { TestimonialsSection } from "@/components/gym/TestimonialsSection";
import { GallerySection } from "@/components/gym/GallerySection";
import { ContactSection } from "@/components/gym/ContactSection";
import { Footer } from "@/components/gym/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProgramsSection />
      <TrainersSection />
      <MembershipSection />
      <TestimonialsSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
