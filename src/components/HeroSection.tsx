import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  const fullText = "Software Developer | Data Science Enthusiast | Machine Learning Explorer | Problem Solver";
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    if (!isTyping) return;
    
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setDisplayText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
        setIsTyping(false);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [isTyping]);

  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="container max-w-4xl text-center">
        <div className="w-44 h-44 mx-auto mb-8 rounded-full p-1.5 bg-gradient-to-br from-primary to-secondary animate-pulse">
          <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden border-4 border-foreground/10">
            <span className="text-6xl">👨‍💻</span>
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold mb-4 gradient-text">
          Madhav Kumar Yadav
        </h1>
        
        <p className="text-lg md:text-2xl mb-4 text-foreground/90 min-h-[2em] font-medium">
          {displayText}
          {isTyping && <span className="animate-pulse">|</span>}
        </p>
        
        <p className="text-muted-foreground mb-10 text-lg max-w-2xl mx-auto">
          Transforming data into actionable insights through advanced analytics and algorithmic innovation
        </p>
        
        <div className="flex gap-4 justify-center flex-wrap">
          <Button
            onClick={() => scrollTo('#projects')}
            className="rounded-full px-8 py-6 text-lg font-bold"
            variant="gradient"
          >
            View My Projects
          </Button>
          <Button
            onClick={() => scrollTo('#contact')}
            variant="outline"
            className="rounded-full px-8 py-6 text-lg font-bold border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all"
          >
            Get In Touch
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
