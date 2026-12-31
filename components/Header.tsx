import React, { useEffect, useState } from 'react';
import { Globe, Menu, Moon, Sun, X, ArrowUpRight } from 'lucide-react';
import { Lang, SITE_LINKS, UI_COPY } from '../data/portfolioData';

interface HeaderProps {
  lang: Lang;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const scrollPos = window.scrollY + 140;
      let current = '';
      for (const item of UI_COPY.nav) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPos) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <a
            href="#home"
            id="nav-brand"
            className="brand-mark"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>{UI_COPY.brand[lang]}</span>
            <span className="brand-dot">.</span>
          </a>

          <nav className="nav-desktop" aria-label="Primary navigation">
            {UI_COPY.nav.map((item) => (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>

          <div className="header-controls">
            <button
              id="lang-toggle"
              type="button"
              onClick={onToggleLang}
              className="icon-control"
              aria-label={lang === 'en' ? 'Switch to Arabic' : 'Switch to English'}
              title={lang === 'en' ? 'التبديل للعربية' : 'Switch to English'}
            >
              <Globe size={15} />
              <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            <button
              id="theme-toggle"
              type="button"
              onClick={onToggleTheme}
              className="icon-control icon-control--square"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              className="icon-control icon-control--square menu-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`mobile-backdrop ${isMenuOpen ? 'is-open' : ''}`}
        onClick={() => setIsMenuOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`mobile-drawer ${isMenuOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
      >
        <nav className="mobile-nav-list">
          {UI_COPY.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              <span>{item.label[lang]}</span>
              <ArrowUpRight size={17} />
            </a>
          ))}
        </nav>

        <div className="mobile-drawer-footer">
          <a
            href={SITE_LINKS.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            {lang === 'en' ? 'YouTube Channel' : 'قناة اليوتيوب'}
          </a>
          <a
            href={SITE_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            {lang === 'en' ? 'Chat on WhatsApp' : 'تواصل عبر واتساب'}
          </a>
        </div>
      </aside>
    </>
  );
};

export default Header;
