import React, { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import ScrollManifesto from './components/ScrollManifesto';
import About from './components/About';
import Projects from './components/Projects';
import YouTubeSection from './components/YouTubeSection';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import PreloaderCurtain from './components/PreloaderCurtain';
import CustomCursor from './components/CustomCursor';
import LiveEngagementBar from './components/LiveEngagementBar';
import { CursorSpotlight, ScrollProgressBar } from './components/MotionPrimitives';
import { Lang } from './data/portfolioData';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('portfolio_theme');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [lang, setLang] = useState<Lang>(() => {
    const saved = localStorage.getItem('portfolio_lang');
    return saved === 'ar' ? 'ar' : 'en';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio_theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0B0D' : '#F7F5F0');
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title =
      lang === 'ar'
        ? 'عبدالرحمن عادل — مهندس برمجيات وذكاء اصطناعي'
        : 'Abdulrahman Adel — Full-Stack Software & AI Engineer';
    localStorage.setItem('portfolio_lang', lang);
  }, [lang]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ar' : 'en'));

  return (
    <div className="app-shell">
      <PreloaderCurtain lang={lang} />
      <ScrollProgressBar />
      <CursorSpotlight />
      <CustomCursor />
      <Header
        lang={lang}
        onToggleLang={toggleLang}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main>
        <Hero lang={lang} theme={theme} />
        <TechMarquee lang={lang} />
        <ScrollManifesto lang={lang} />
        <hr className="section-divider" />
        <About lang={lang} />
        <hr className="section-divider" />
        <Projects lang={lang} />
        <hr className="section-divider" />
        <YouTubeSection lang={lang} />
        <hr className="section-divider" />
        <Services lang={lang} />
        <hr className="section-divider" />
        <Contact lang={lang} />
      </main>
      <LiveEngagementBar lang={lang} />
      <Footer lang={lang} />
    </div>
  );
};

export default App;
