import React from 'react';
import AnimatedSection from './AnimatedSection';
import { CAPABILITIES, Lang, UI_COPY } from '../data/portfolioData';

interface AboutProps {
  lang: Lang;
}

const About: React.FC<AboutProps> = ({ lang }) => {
  const { about } = UI_COPY;

  return (
    <AnimatedSection id="about" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{about.kicker[lang]}</span>
          <h2 className="section-title">{about.title[lang]}</h2>
        </div>

        <div className="about-layout">
          <div className="about-story">
            {about.paragraphs[lang].map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <div className="principles-list">
              {about.principles.map((item) => (
                <div key={item.num} className="principle-row">
                  <span className="principle-num">{item.num}</span>
                  <span className="principle-text">{item.text[lang]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="capabilities-grid">
            {CAPABILITIES.map((group) => (
              <article key={group.title.en} className="capability-card">
                <h3 className="capability-title">{group.title[lang]}</h3>
                <p className="capability-desc">{group.description[lang]}</p>
                <div className="tag-row">
                  {group.skills.map((skill) => (
                    <span key={skill} className="tag-chip">
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;
