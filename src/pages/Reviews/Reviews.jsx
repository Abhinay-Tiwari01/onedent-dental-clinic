import React from 'react';
import { Star } from 'lucide-react';
import { REVIEWS, CLINIC_INFO } from '../../utils/constants';
import Button from '../../components/common/Button/Button';
import { updatePageSEO } from '../../utils/seo';
import { translations } from '../../utils/translations';
import './Reviews.css';

const Reviews = () => {
  const t = translations.en.reviews;

  React.useEffect(() => {
    updatePageSEO({ title: 'Patient Reviews', description: 'Read Google Map patient feedback for OneDent Clinic.' });
  }, []);

  return (
    <div className="reviews-page section-padding">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">{t.title}</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="reviews-full-list">
          {REVIEWS.map((r) => (
            <div key={r.id} className="review-box">
              <div className="review-header">
                <strong>{r.name}</strong>
                <div className="star-row">
                  {[...Array(r.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="#00A6C8" color="#00A6C8" />
                  ))}
                </div>
              </div>
              <p className="review-text">"{r.comment}"</p>
              <span className="review-date">{r.date}</span>
            </div>
          ))}
        </div>

        <div className="text-center mt-5">
          <a href={CLINIC_INFO.mapsUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">{t.viewGoogle}</Button>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Reviews;