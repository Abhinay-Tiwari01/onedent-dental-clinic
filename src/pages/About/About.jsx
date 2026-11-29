import React from 'react';
import { CLINIC_INFO } from '../../utils/constants';
import { CLINIC_IMAGES } from '../../assets/clinic-photos';
import { updatePageSEO } from '../../utils/seo';
import { translations } from '../../utils/translations';
import './About.css';

const About = () => {
  const t = translations.en.about;

  React.useEffect(() => {
    updatePageSEO({ title: 'About Us', description: 'Learn about OneDent Dental Clinic and Dr. Siddhi Nandgaonkar Patekar.' });
  }, []);

  return (
    <div className="about-page ">
      <div className="container">
        <div className="about-header text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">About OneDent Dental Clinic - Dr. Siddhi Nandgaonkar Patekar</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h2>{t.philosophy}</h2>
            <p>{t.p1}</p>
            <p>{t.p2}</p>

            <div className="philosophy-bullets">
              <div className="p-bullet">
                <strong>{t.bullet1}</strong>
                <p>{t.bullet1Desc}</p>
              </div>
              <div className="p-bullet">
                <strong>{t.bullet2}</strong>
                <p>{t.bullet2Desc}</p>
              </div>
            </div>
          </div>
          <div className="about-image-wrap">
            <img src={CLINIC_IMAGES.waiting} alt="OneDent Clinic Interior Waiting Area" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;