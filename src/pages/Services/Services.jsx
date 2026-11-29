import React from 'react';
import { Shield, ArrowRight } from 'lucide-react';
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

  return (
    <div className="services-page ">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">Dental Treatments & Services - OneDent Dental Clinic Mira Road</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="full-services-list">
          {SERVICES.map((s) => (
            <div key={s.id} className="service-card">
              <div className="service-icon">
                <Shield size={28} color="#00A6C8" />
              </div>
              <div className="service-content">
                <h3>{s.title}</h3>
                <p>{s.description}</p>
              </div>
              <div className="service-footer">
                <a
                  href={generateWhatsAppLink(`Hello OneDent Clinic, I want to inquire about ${s.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="small" icon={ArrowRight}>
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