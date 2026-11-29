import React, { useState, useMemo } from 'react';
import { Star, ChevronDown, Filter } from 'lucide-react';
import Button from '../../components/common/Button/Button';
import { REVIEWS, CLINIC_INFO } from '../../utils/constants';
import { updatePageSEO } from '../../utils/seo';
import { translations } from '../../utils/translations';
import './Reviews.css';

const Reviews = () => {
  const t = translations.en.reviews;
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [filter, setFilter] = useState(0);
  const [sortBy, setSortBy] = useState('newest');

  // Extended reviews data - in production, this would come from Google Places API
  const allReviews = useMemo(() => [
    ...REVIEWS,
    {
      id: 4,
      name: "Amit Patel",
      rating: 5,
      date: "1 week ago",
      comment: "Excellent service and very professional staff. Dr. Siddhi explained everything clearly before my root canal treatment. The clinic is spotless and modern."
    },
    {
      id: 5,
      name: "Sunita Deshmukh",
      rating: 5,
      date: "2 weeks ago",
      comment: "Best dental clinic in Mira Road! My kid was scared of dentists but Dr. Siddhi made him comfortable. The pediatric care is exceptional."
    },
    {
      id: 6,
      name: "Rajesh Kumar",
      rating: 4,
      date: "3 weeks ago",
      comment: "Good experience overall. The teeth cleaning was thorough and painless. Only minor issue was waiting time but the quality of care makes up for it."
    },
    {
      id: 7,
      name: "Priyanka Shah",
      rating: 5,
      date: "1 month ago",
      comment: "Got my smile makeover done here and I'm thrilled with the results! Dr. Siddhi has an artistic eye. The composite veneers look completely natural."
    },
    {
      id: 8,
      name: "Vikram Singh",
      rating: 5,
      date: "1 month ago",
      comment: "Visited for wisdom tooth extraction. Dr. Siddhi is incredibly gentle - I barely felt anything. Post-op care instructions were very clear."
    },
    {
      id: 9,
      name: "Meera Joshi",
      rating: 4,
      date: "2 months ago",
      comment: "Professional and hygienic clinic. The composite filling matches my tooth color perfectly. Reasonable pricing too."
    },
    {
      id: 10,
      name: "Ankit Verma",
      rating: 5,
      date: "2 months ago",
      comment: "Best RCT experience ever! Used to be terrified of root canals but Dr. Siddhi's expertise made it painless. Highly recommend."
    },
    {
      id: 11,
      name: "Kavita Reddy",
      rating: 5,
      date: "3 months ago",
      comment: "Amazing pediatric dentist! My 4-year-old actually enjoyed the visit. The clinic has a great kid-friendly atmosphere."
    },
    {
      id: 12,
      name: "Rohit Mehta",
      rating: 4,
      date: "3 months ago",
      comment: "Great teeth whitening results. The staff is courteous and the clinic follows strict hygiene protocols. Will return for maintenance."
    }
  ], []);

  React.useEffect(() => {
    updatePageSEO({ title: 'Patient Reviews', description: 'Read Google Map patient feedback for OneDent Clinic.' });
  }, []);

  const filteredReviews = allReviews.filter(r => filter === 0 || r.rating === filter);

  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'newest') return 0; // Already in order
    if (sortBy === 'highest') return b.rating - a.rating;
    if (sortBy === 'lowest') return a.rating - b.rating;
    return 0;
  });

  const toggleExpand = (id) => {
    setExpandedCards(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const shouldTruncate = (text) => {
    // Only show expand if text is longer than ~200 chars or more than 3 lines
    return text.length > 200;
  };

  return (
    <div className="reviews-page ">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">Patient Reviews & Testimonials - OneDent Dental Clinic Mira Road</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="filter-group">
            <label className="filter-label">
              <Filter size={16} /> Filter by Rating
            </label>
            <div className="filter-chips">
              <button
                className={`filter-chip ${filter === 0 ? 'active' : ''}`}
                onClick={() => setFilter(0)}
              >
                All ({allReviews.length})
              </button>
              <button
                className={`filter-chip ${filter === 5 ? 'active' : ''}`}
                onClick={() => setFilter(5)}
              >
                5★ ({allReviews.filter(r => r.rating === 5).length})
              </button>
              <button
                className={`filter-chip ${filter === 4 ? 'active' : ''}`}
                onClick={() => setFilter(4)}
              >
                4★ ({allReviews.filter(r => r.rating === 4).length})
              </button>
            </div>
          </div>

          <div className="filter-group">
            <label className="filter-label">Sort By</label>
            <select
              className="filter-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="highest">Highest Rated</option>
              <option value="lowest">Lowest Rated</option>
            </select>
          </div>
        </div>

        <div className="reviews-full-list">
          {sortedReviews.map((r) => {
            const needsTruncate = shouldTruncate(r.comment);
            const isExpanded = expandedCards.has(r.id);

            return (
              <div
                key={r.id}
                className={`review-card ${isExpanded ? 'expanded' : ''}`}
              >
                <div className="review-header">
                  <div className="reviewer-info">
                    <strong>{r.name}</strong>
                    <div className="star-row">
                      {[...Array(r.rating)].map((_, i) => (
                        <Star key={i} size={14} fill="#00A6C8" color="#00A6C8" />
                      ))}
                    </div>
                  </div>
                </div>
                <p
                  className="review-text"
                  id={`review-${r.id}`}
                >
                  "{r.comment}"
                </p>
                {needsTruncate && (
                  <button
                    className="expand-toggle"
                    onClick={() => toggleExpand(r.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`review-${r.id}`}
                  >
                    {isExpanded ? (
                      <>
                        <ChevronDown size={14} /> Show Less
                      </>
                    ) : (
                      <>
                        Read More <ChevronDown size={14} />
                      </>
                    )}
                  </button>
                )}
                <div className="review-footer">
                  <span className="review-author">{r.name}</span>
                  <span className="review-date">{r.date}</span>
                </div>
              </div>
            );
          })}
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