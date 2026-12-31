import React from 'react';
import { Lang } from '../data/portfolioData';

interface TechMarqueeProps {
  lang: Lang;
}

const ITEMS_EN = [
  'C# & .NET Architecture',
  'React 19 & TypeScript',
  'AI Engineering & Agents',
  'ERP & Accounting Systems',
  'SwiftUI Native iOS',
  'OpenAI SDK & OpenRouter',
  'Bilingual Arabic RTL UX',
  'Angular & SQL Server',
  'YouTube AI Educator',
];

const ITEMS_AR = [
  'هندسة الأنظمة بـ ASP.NET',
  'React 19 و TypeScript',
  'هندسة الذكاء الاصطناعي',
  'أنظمة ERP والمحاسبة',
  'تطبيقات iOS بـ SwiftUI',
  'وكلاء AI و OpenRouter',
  'تصميم ثنائي اللغة RTL',
  'Angular و SQL Server',
  'محتوى تعليمي على يوتيوب',
];

const TechMarquee: React.FC<TechMarqueeProps> = ({ lang }) => {
  const items = lang === 'ar' ? ITEMS_AR : ITEMS_EN;

  return (
    <div className="marquee-band" aria-label={lang === 'ar' ? 'المهارات والتخصصات' : 'Core expertise'}>
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div key={dup} className="marquee-group" aria-hidden={dup === 1}>
            {items.map((label, idx) => (
              <span key={`${dup}-${idx}`} className="marquee-item">
                <span className="marquee-sep" aria-hidden="true">✦</span>
                <span>{label}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechMarquee;
