import { Helmet } from 'react-helmet-async';
import MagneticCursor from '@/components/MagneticCursor';
import FloatingShapes from '@/components/FloatingShapes';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Madhav Kumar Yadav – Data Science Portfolio</title>
        <meta name="description" content="Madhav Kumar Yadav - Software Developer, Data Science Enthusiast, and Machine Learning Explorer. View my portfolio showcasing data-driven projects and technical expertise." />
        <meta name="keywords" content="Madhav Kumar Yadav, Data Science, Machine Learning, Python, Software Developer, Portfolio" />
        <meta property="og:title" content="Madhav Kumar Yadav – Data Science Portfolio" />
        <meta property="og:description" content="Transforming data into actionable insights through advanced analytics and algorithmic innovation." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/" />
      </Helmet>
      
      <div className="relative min-h-screen">
        <MagneticCursor />
        <FloatingShapes />
        <Navigation />
        
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        
        <footer className="py-8 text-center text-muted-foreground border-t border-border/50">
          <p>© 2024 Madhav Kumar Yadav. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
};

export default Index;
