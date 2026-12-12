import { useEffect, useRef, useState } from 'react';
import { AboutFaqSection } from './components/AboutFaqSection.tsx';
import { CaseStudiesSection } from './components/CaseStudiesSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { CyberNetworkBackground } from './components/CyberNetworkBackground.tsx';
import { Footer } from './components/Footer.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { Navbar } from './components/Navbar.tsx';
import { ProcessSection } from './components/ProcessSection.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { initPortfolioMotion } from './motion/portfolioMotion.ts';
import './styles/portfolio.css';

const HUD_SECTIONS = [
  { id: 'top', code: '00', label: 'BOOT' },
  { id: 'services', code: '01', label: 'DỊCH VỤ' },
  { id: 'case-studies', code: '02', label: 'DỰ ÁN' },
  { id: 'process', code: '03', label: 'QUY TRÌNH' },
  { id: 'about-faq', code: '04', label: 'HỒ SƠ' },
  { id: 'contact', code: '05', label: 'LIÊN HỆ' },
] as const;

export function App() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [reducedEffects, setReducedEffects] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [activeSectionId, setActiveSectionId] = useState<string>('top');
  const [activeServiceIndex, setActiveServiceIndex] = useState<number>(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedEffects(event.matches);
    };
    mq.addEventListener('change', handleChange);
    return () => {
      mq.removeEventListener('change', handleChange);
    };
  }, []);

  useEffect(() => {
    if (!rootRef.current) return;
    return initPortfolioMotion(rootRef.current, {
      reducedEffects,
      onActiveServiceChange: setActiveServiceIndex,
    });
  }, [reducedEffects]);

  useEffect(() => {
    const sections = HUD_SECTIONS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const updateActiveSection = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        setActiveSectionId('contact');
        return;
      }

      const triggerY = 140;
      let currentId = sections[0]?.id ?? 'top';
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= triggerY) {
          currentId = section.id;
        }
      }
      setActiveSectionId(currentId);
    };

    const handleHashOrClick = () => {
      window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('hashchange', handleHashOrClick);
    window.addEventListener('popstate', handleHashOrClick);

    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('hashchange', handleHashOrClick);
      window.removeEventListener('popstate', handleHashOrClick);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="cyber-shell"
      data-reduced-effects={reducedEffects ? 'true' : 'false'}
    >
      <CyberNetworkBackground reducedEffects={reducedEffects} />

      <a href="#main-content" className="skip-link">
        Chuyển đến nội dung chính
      </a>

      <Navbar
        reducedEffects={reducedEffects}
        onToggleReducedEffects={() => setReducedEffects((prev) => !prev)}
        activeSectionId={activeSectionId}
      />

      <main id="main-content" className="cyber-main">
        <HeroSection />
        <ServicesSection
          reducedEffects={reducedEffects}
          activeIndex={activeServiceIndex}
        />
        <CaseStudiesSection />
        <ProcessSection />
        <AboutFaqSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
