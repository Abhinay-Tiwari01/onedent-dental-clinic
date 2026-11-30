import React from 'react';
import { Shield, ArrowRight, Activity, Sparkles, Heart, Scissors, ClipboardCheck, Sun, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../../utils/constants';
import Button from '../../components/common/Button/Button';
import { generateWhatsAppLink } from '../../utils/whatsapp';
import { updatePageSEO } from '../../utils/seo';
import { translations } from '../../utils/translations';
import './Services.css';

const Services = () => {
  const t = translations.en.services;

  React.useEffect(() => {
    updatePageSEO({ title: 'Treatments & Services', description: 'Comprehensive dental treatments at OneDent Dental Clinic.' });
  }, []);

  const getServiceIcon = (id) => {
    switch (id) {
      case 'rct': return <Activity size={32} />;
      case 'fillings': return <Sparkles size={32} />;
      case 'extractions': return <Heart size={32} />;
      case 'cleaning': return <Shield size={32} />;
      case 'whitening': return <Sun size={32} />;
      case 'pediatric': return <Stethoscope size={32} />;
      case 'consultation': return <ClipboardCheck size={32} />;
      default: return <Shield size={32} />;
    }
  };

  return (
    <div className="services-page">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">Dental Treatments & Services - OneDent Dental Clinic Mira Road</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="full-services-list">
          {SERVICES.map((s) => (
            <div key={s.id} className="service-card redesigned-card">
              {s.tag && <span className="service-tag-label">{s.tag}</span>}

              <div className="service-icon-box">
                {getServiceIcon(s.id)}
              </div>

              <div className="service-content">
                <h3>{s.title}</h3>
                <p className="service-description">{s.description}</p>
              </div>

              <div className="service-divider"></div>

              <div className="service-action">
                <a
                  href={generateWhatsAppLink(`Hello OneDent Clinic, I want to inquire about ${s.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="full-width-link"
                >
                  <Button variant="primary" className="book-btn" icon={ArrowRight}>
                    {t.bookSlot}
                  </Button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;