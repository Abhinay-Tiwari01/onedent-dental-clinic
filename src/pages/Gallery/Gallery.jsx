import React, { useState } from 'react';
import { CLINIC_IMAGES } from '../../assets/clinic-photos';
import { updatePageSEO } from '../../utils/seo';
import { translations } from '../../utils/translations';
import './Gallery.css';

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);
  const t = translations.en.gallery;

  React.useEffect(() => {
    updatePageSEO({ title: 'Clinic Gallery', description: 'Photos of OneDent Dental Clinic interior and operatory.' });
  }, []);

  const photos = [
    { url: CLINIC_IMAGES.reception, title: "Reception Desk & Fluted Accent Wall" },
    { url: CLINIC_IMAGES.operatory, title: "Dental Operatory & Consultation Desk" },
    { url: CLINIC_IMAGES.chair, title: "Advanced Dental Treatment Chair" },
    { url: CLINIC_IMAGES.waiting, title: "Comfortable Patient Waiting Lounge" },
    { url: CLINIC_IMAGES.exterior, title: "Clinic Exterior Signboard at Night" }
  ];

  return (
    <div className="gallery-page ">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">OneDent Dental Clinic Gallery - Modern Dental Clinic Tour Mira Road</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="gallery-grid">
          {photos.map((p, idx) => (
            <div key={idx} className="gallery-item" onClick={() => setSelectedImg(p.url)}>
              <img src={p.url} alt={p.title} />
              <div className="gallery-caption">{p.title}</div>
            </div>
          ))}
        </div>

        {selectedImg && (
          <div className="lightbox" onClick={() => setSelectedImg(null)}>
            <div className="lightbox-content">
              <img src={selectedImg} alt="Enlarged OneDent view" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;