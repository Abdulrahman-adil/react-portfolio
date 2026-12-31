import React, { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { Lang, SERVICE_PLANS, SITE_LINKS, UI_COPY } from '../data/portfolioData';

interface ServicesProps {
  lang: Lang;
}

const Services: React.FC<ServicesProps> = ({ lang }) => {
  const [currency, setCurrency] = useState<'USD' | 'AED'>('USD');
  const { services } = UI_COPY;

  const getWhatsAppPlanUrl = (planName: string, price: string) => {
    const message =
      lang === 'en'
        ? `Hi Abdulrahman, I'm interested in the "${planName}" package (${price}). Let's discuss my project.`
        : `مرحباً عبدالرحمن، مهتم بباقة "${planName}" (${price}) وأحب نناقش تفاصيل مشروعي.`;
    return `${SITE_LINKS.whatsapp}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AnimatedSection id="services" className="section">
      <div className="container">
        <div className="services-topbar">
          <div className="section-header">
            <span className="section-kicker">{services.kicker[lang]}</span>
            <h2 className="section-title">{services.title[lang]}</h2>
            <p className="section-subtitle">{services.subtitle[lang]}</p>
          </div>

          <div className="currency-switch" role="group" aria-label="Currency selector">
            <button
              id="currency-usd"
              type="button"
              onClick={() => setCurrency('USD')}
              className={`currency-btn ${currency === 'USD' ? 'is-active' : ''}`}
            >
              USD ($)
            </button>
            <button
              id="currency-aed"
              type="button"
              onClick={() => setCurrency('AED')}
              className={`currency-btn ${currency === 'AED' ? 'is-active' : ''}`}
            >
              AED (د.إ)
            </button>
          </div>
        </div>

        <div className="plans-grid">
          {SERVICE_PLANS.map((plan) => {
            const displayPrice = currency === 'USD' ? plan.priceUsd : plan.priceAed;
            return (
              <article
                key={plan.id}
                className={`plan-card ${plan.featured ? 'is-featured' : ''}`}
              >
                <div className="plan-header">
                  <h3 className="plan-name">{plan.name[lang]}</h3>
                  {plan.badge && <span className="plan-badge">{plan.badge[lang]}</span>}
                </div>

                <div>
                  <div className="plan-price-row">
                    <span className="plan-price">{displayPrice}</span>
                  </div>
                  <div className="plan-timeline">{plan.timeline[lang]}</div>
                </div>

                <p className="plan-desc">{plan.description[lang]}</p>

                <ul className="plan-features">
                  {plan.features[lang].map((feature, idx) => (
                    <li key={idx}>
                      <Check size={16} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a
                  id={`plan-cta-${plan.id}`}
                  href={getWhatsAppPlanUrl(plan.name[lang], displayPrice)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn plan-cta ${plan.featured ? 'btn-primary' : 'btn-secondary'}`}
                >
                  <MessageCircle size={16} />
                  <span>{services.startPlan[lang]}</span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Services;
