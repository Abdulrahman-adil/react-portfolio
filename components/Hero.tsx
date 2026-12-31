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
import {
  InteractiveTiltCard,
  Magnetic,
  PhraseRotator,
} from './MotionPrimitives';

interface HeroProps {
  lang: Lang;
}

const HERO_PHRASES = {
  en: ['scales with clarity.', 'powers real business.', 'ships with AI.'],
  ar: ['بجودة وتأثير حقيقي.', 'لتطوير أعمالك.', 'بقوة الذكاء الاصطناعي.'],
};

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
            <p className="hero-eyebrow hero-enter" style={{ '--delay': '0ms' } as React.CSSProperties}>
              {hero.eyebrow[lang]}
            </p>
            <h1 className="hero-title hero-enter" style={{ '--delay': '80ms' } as React.CSSProperties}>
              {hero.titleStart[lang]}
              <br />
              <PhraseRotator
                phrases={HERO_PHRASES[lang]}
                className="hero-serif"
              />
            </h1>
            <p
              className="hero-description hero-enter"
              style={{ '--delay': '170ms' } as React.CSSProperties}
            >
              {hero.description[lang]}
            </p>

            <div
              className="hero-actions hero-enter"
              style={{ '--delay': '250ms' } as React.CSSProperties}
            >
              <Magnetic>
                <a
                  id="hero-cta-projects"
                  href="#projects"
                  onClick={(e) => scrollTo(e, 'projects')}
                  className="btn btn-primary"
                >
                  <span>{hero.primaryCta[lang]}</span>
                  <ArrowDownRight size={18} />
                </a>
              </Magnetic>
              <Magnetic strength={0.18}>
                <a
                  id="hero-cta-contact"
                  href="#contact"
                  onClick={(e) => scrollTo(e, 'contact')}
                  className="btn btn-secondary"
                >
                  <span>{hero.secondaryCta[lang]}</span>
                  <ArrowUpRight size={17} />
                </a>
              </Magnetic>
            </div>

            <div
              className="hero-socials hero-enter"
              style={{ '--delay': '330ms' } as React.CSSProperties}
            >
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

          <div
            className="hero-portrait-wrap hero-enter"
            style={{ '--delay': '180ms' } as React.CSSProperties}
          >
            <InteractiveTiltCard className="portrait-frame" maxTilt={6}>
              <img
                src={abdoPortrait}
                alt={
                  lang === 'en'
                    ? 'Abdulrahman Adel — Software Engineer'
                    : 'عبدالرحمن عادل — مهندس برمجيات'
                }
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
            </InteractiveTiltCard>

            <div className="hero-metrics">
              {hero.metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="metric-item hero-enter"
                  style={{ '--delay': `${320 + idx * 70}ms` } as React.CSSProperties}
                >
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
