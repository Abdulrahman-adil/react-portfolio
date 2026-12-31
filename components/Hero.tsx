import React from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  MapPin,
  MessageCircle,
  Youtube,
} from 'lucide-react';
import abdoPortrait from '../assets/abdo.jpg';
import { Lang, SITE_LINKS, UI_COPY } from '../data/portfolioData';

interface HeroProps {
  lang: Lang;
}

const Hero: React.FC<HeroProps> = ({ lang }) => {
  const { hero } = UI_COPY;

  const socials = [
    { id: 'hero-github', href: SITE_LINKS.github, label: 'GitHub', icon: Github },
    { id: 'hero-youtube', href: SITE_LINKS.youtube, label: 'YouTube', icon: Youtube },
    { id: 'hero-linkedin', href: SITE_LINKS.linkedin, label: 'LinkedIn', icon: Linkedin },
    {
      id: 'hero-whatsapp',
      href: SITE_LINKS.whatsapp,
      label: lang === 'en' ? 'WhatsApp' : 'واتساب',
      icon: MessageCircle,
    },
  ];

  const scrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="hero-grid">
          <div>
            <p className="hero-eyebrow">{hero.eyebrow[lang]}</p>
            <h1 className="hero-title">
              {hero.titleStart[lang]}
              <span className="hero-serif">{hero.titleAccent[lang]}</span>
            </h1>
            <p className="hero-description">{hero.description[lang]}</p>

            <div className="hero-actions">
              <a
                id="hero-cta-projects"
                href="#projects"
                onClick={(e) => scrollTo(e, 'projects')}
                className="btn btn-primary"
              >
                <span>{hero.primaryCta[lang]}</span>
                <ArrowDownRight size={18} />
              </a>
              <a
                id="hero-cta-contact"
                href="#contact"
                onClick={(e) => scrollTo(e, 'contact')}
                className="btn btn-secondary"
              >
                <span>{hero.secondaryCta[lang]}</span>
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="hero-socials">
              {socials.map((item) => (
                <a
                  key={item.id}
                  id={item.id}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <item.icon size={16} />
                  <span>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="hero-portrait-wrap">
            <div className="portrait-frame">
              <img
                src={abdoPortrait}
                alt={lang === 'en' ? 'Abdulrahman Adel — Software Engineer' : 'عبدالرحمن عادل — مهندس برمجيات'}
                className="portrait-img"
              />
              <div className="portrait-caption">
                <div>
                  <div className="portrait-name">{hero.portraitRole[lang]}</div>
                  <div className="portrait-loc">
                    <MapPin size={13} />
                    <span>{hero.portraitLoc[lang]}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-metrics">
              {hero.metrics.map((metric, idx) => (
                <div key={idx} className="metric-item">
                  <div className="metric-value">{metric.value[lang]}</div>
                  <div className="metric-label">{metric.label[lang]}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
