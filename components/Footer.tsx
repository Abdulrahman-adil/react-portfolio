import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { Lang, SITE_LINKS, UI_COPY } from '../data/portfolioData';

interface FooterProps {
  lang: Lang;
}

const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} {UI_COPY.footer.rights[lang]}
        </p>

        <div className="footer-links">
          <a href={SITE_LINKS.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={SITE_LINKS.youtube} target="_blank" rel="noopener noreferrer">
            YouTube
          </a>
          <a href={SITE_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={SITE_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${SITE_LINKS.email}`}>Email</a>
        </div>
      </div>

      {showTop && (
        <button
          id="back-to-top"
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top"
          aria-label={lang === 'en' ? 'Back to top' : 'العودة للأعلى'}
        >
          <ArrowUp size={19} />
        </button>
      )}
    </footer>
  );
};

export default Footer;
