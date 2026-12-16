import { useEffect, useRef } from "react";
import { Navbar } from "../components/Navbar";
import { StarBackground } from "../components/StarBackground";
import { HeroSection } from "../components/HeroSection";
import { AboutSection } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";

export const Home = () => {
  const portfolioRef = useRef(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-out-of-view", !entry.isIntersecting);
      }
    }, { rootMargin: "-64px 0px -56px" });

    const sections = portfolioRef.current.querySelectorAll(":scope > main > section, :scope > footer");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={portfolioRef} className="portfolio min-h-screen bg-background text-foreground overflow-x-hidden motion-safe:animate-portfolio-enter">
      {/* Background effects */}
      <StarBackground />

      {/* Navbar */}
      <Navbar />
      {/* Main section */} 
      <main>
        <HeroSection/>
        <AboutSection/>
        <SkillsSection/>
        <ProjectsSection/>
        <ContactSection/>
        </main>  
      {/* Footer */}
      <Footer/>
    </div>
  );
};
