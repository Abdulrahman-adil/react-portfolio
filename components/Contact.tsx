import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Youtube,
} from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import { Lang, SITE_LINKS, UI_COPY } from '../data/portfolioData';

interface ContactProps {
  lang: Lang;
}

const Contact: React.FC<ContactProps> = ({ lang }) => {
  const { contact } = UI_COPY;
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('web');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_LINKS.email}`;
    }
  };

  const getSelectedScopeLabel = () =>
    contact.form.scopes.find((s) => s.value === scope)?.label[lang] || scope;

  const buildInquiryText = () => {
    const scopeText = getSelectedScopeLabel();
    if (lang === 'ar') {
      return `مرحباً عبدالرحمن،\nالاسم: ${name || '-'}\nالبريد: ${email || '-'}\nنوع المشروع: ${scopeText}\nالتفاصيل:\n${message || '-'}`;
    }
    return `Hi Abdulrahman,\nName: ${name || '-'}\nEmail: ${email || '-'}\nProject Type: ${scopeText}\nDetails:\n${message || '-'}`;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = `${SITE_LINKS.whatsapp}?text=${encodeURIComponent(buildInquiryText())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleEmailSubmit = () => {
    const subject =
      lang === 'ar'
        ? `طلب مشروع جديد — ${getSelectedScopeLabel()}`
        : `Project Inquiry — ${getSelectedScopeLabel()}`;
    window.location.href = `mailto:${SITE_LINKS.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildInquiryText())}`;
  };

  return (
    <AnimatedSection id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">{contact.kicker[lang]}</span>
          <h2 className="section-title">{contact.title[lang]}</h2>
          <p className="section-subtitle">{contact.subtitle[lang]}</p>
        </div>

        <div className="contact-layout">
          <div className="contact-channels">
            <div className="channel-card">
              <div className="channel-info">
                <div className="channel-icon">
                  <Mail size={19} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div className="channel-label">
                    {lang === 'en' ? 'Direct Email' : 'البريد المباشر'}
                  </div>
                  <div className="channel-value" dir="ltr">{SITE_LINKS.email}</div>
                </div>
              </div>
              <button
                id="copy-email-btn"
                type="button"
                onClick={handleCopyEmail}
                className="copy-btn"
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? contact.copied[lang] : contact.copyEmail[lang]}</span>
              </button>
            </div>

            <a
              id="contact-whatsapp-card"
              href={SITE_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
            >
              <div className="channel-info">
                <div className="channel-icon">
                  <MessageCircle size={19} />
                </div>
                <div>
                  <div className="channel-label">
                    {lang === 'en' ? 'WhatsApp (UAE)' : 'واتساب (الإمارات)'}
                  </div>
                  <div className="channel-value" dir="ltr">
                    {SITE_LINKS.whatsappDisplay}
                  </div>
                </div>
              </div>
              <span className="copy-btn">
                <span>{contact.openLink[lang]}</span>
                <ExternalLink size={13} />
              </span>
            </a>

            <a
              href={SITE_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
            >
              <div className="channel-info">
                <div className="channel-icon">
                  <Youtube size={19} />
                </div>
                <div>
                  <div className="channel-label">YouTube</div>
                  <div className="channel-value" dir="ltr">@Abdulrahman_adil</div>
                </div>
              </div>
              <span className="copy-btn">
                <span>{contact.openLink[lang]}</span>
                <ExternalLink size={13} />
              </span>
            </a>

            <a
              href={SITE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
            >
              <div className="channel-info">
                <div className="channel-icon">
                  <Linkedin size={19} />
                </div>
                <div>
                  <div className="channel-label">LinkedIn</div>
                  <div className="channel-value">Abdulrahman Adel</div>
                </div>
              </div>
              <span className="copy-btn">
                <span>{contact.openLink[lang]}</span>
                <ExternalLink size={13} />
              </span>
            </a>

            <a
              href={SITE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              className="channel-card"
            >
              <div className="channel-info">
                <div className="channel-icon">
                  <Github size={19} />
                </div>
                <div>
                  <div className="channel-label">GitHub</div>
                  <div className="channel-value" dir="ltr">Abdulrahman-adil</div>
                </div>
              </div>
              <span className="copy-btn">
                <span>{contact.openLink[lang]}</span>
                <ExternalLink size={13} />
              </span>
            </a>
          </div>

          <form className="contact-form" onSubmit={handleWhatsAppSubmit}>
            <div className="form-row-2">
              <div className="field">
                <label htmlFor="contact-name">{contact.form.nameLabel[lang]}</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={contact.form.namePlaceholder[lang]}
                />
              </div>

              <div className="field">
                <label htmlFor="contact-email">{contact.form.emailLabel[lang]}</label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={contact.form.emailPlaceholder[lang]}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-scope">{contact.form.scopeLabel[lang]}</label>
              <select
                id="contact-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value)}
              >
                {contact.form.scopes.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div className="field">
              <label htmlFor="contact-message">{contact.form.messageLabel[lang]}</label>
              <textarea
                id="contact-message"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={contact.form.messagePlaceholder[lang]}
              />
            </div>

            <div className="form-actions">
              <button id="submit-whatsapp" type="submit" className="btn btn-primary">
                <MessageCircle size={17} />
                <span>{contact.form.sendWhatsapp[lang]}</span>
              </button>
              <button
                id="submit-email"
                type="button"
                onClick={handleEmailSubmit}
                className="btn btn-secondary"
              >
                <Send size={16} />
                <span>{contact.form.sendEmail[lang]}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Contact;
