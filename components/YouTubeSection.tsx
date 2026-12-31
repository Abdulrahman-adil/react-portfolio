import React from 'react';
import { ArrowUpRight, Github, Play, Youtube } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { Lang, SITE_LINKS, UI_COPY } from '../data/portfolioData';

interface YouTubeSectionProps {
  lang: Lang;
}

const YouTubeSection: React.FC<YouTubeSectionProps> = ({ lang }) => {
  const { youtube } = UI_COPY;
  const courseStack = ['Node.js', 'TypeScript', 'OpenAI SDK', 'OpenRouter', 'Arabic Course'];

  return (
    <AnimatedSection id="youtube" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{youtube.kicker[lang]}</span>
          <h2 className="section-title">{youtube.title[lang]}</h2>
          <p className="section-subtitle">{youtube.subtitle[lang]}</p>
        </div>

        <div className="youtube-layout">
          <article className="youtube-feature">
            <div>
              <div className="channel-handle">
                <Youtube size={18} />
                <span className="ltr-inline">@Abdulrahman_adil</span>
                <span>· {youtube.featuredBadge[lang]}</span>
              </div>

              <h3 className="youtube-course-title">{youtube.featuredTitle[lang]}</h3>
              <p className="youtube-course-desc">{youtube.featuredDesc[lang]}</p>

              <div className="course-meta-row">
                {courseStack.map((item) => (
                  <span key={item} className="tag-chip">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-actions" style={{ marginBottom: 0 }}>
              <a
                id="youtube-course-cta"
                href={SITE_LINKS.youtubeCourse}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Play size={16} />
                <span>{youtube.watchPlaylist[lang]}</span>
              </a>

              <a
                id="youtube-channel-cta"
                href={SITE_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Youtube size={16} />
                <span>{youtube.visitChannel[lang]}</span>
              </a>

              <a
                href="https://github.com/Abdulrahman-adil/reply-assist"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <Github size={16} />
                <span>{youtube.courseRepo[lang]}</span>
              </a>
            </div>
          </article>

          <div className="youtube-series-stack">
            {youtube.series.map((item) => (
              <a
                key={item.tag}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="series-card"
              >
                <div className="series-top">
                  <span className="series-tag">{item.tag}</span>
                  <ArrowUpRight size={17} style={{ color: 'var(--ink-muted)' }} />
                </div>
                <h3 className="series-title">{item.title[lang]}</h3>
                <p className="series-desc">{item.desc[lang]}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default YouTubeSection;
