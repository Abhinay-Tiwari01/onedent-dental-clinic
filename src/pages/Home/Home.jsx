import React from "react";
import { motion } from "framer-motion";
import {
  Shield,
  Award,
  Heart,
  CheckCircle2,
  Star,
  Calendar,
  ArrowRight,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button/Button";
import { CLINIC_INFO, SERVICES, REVIEWS } from "../../utils/constants";
import { CLINIC_IMAGES } from "../../assets/clinic-photos";
import { generateWhatsAppLink } from "../../utils/whatsapp";
import { updatePageSEO } from "../../utils/seo";
import { translations } from "../../utils/translations";
import "./Home.css";

const Home = () => {
  const t = translations.en.home;
  const tc = translations.en;

  React.useEffect(() => {
    updatePageSEO({
      title: "Home",
      description:
        "OneDent Dental Clinic - Gentle, modern dental care by Dr. Siddhi Nandgaonkar Patekar in Mira Road East.",
    });
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="badge">
              <Star size={14} fill="#00A6C8" color="#00A6C8" />
              <span>{t.ratingBadge}</span>
            </div>
            <h1 className="hero-title">
              OneDent Dental Clinic - Gentle, Modern Dental Care in Mira Road
              East
            </h1>
            <p className="hero-desc">
              {t.heroDesc} <strong>{CLINIC_INFO.doctor.name}</strong> (
              {CLINIC_INFO.doctor.degrees}).
            </p>
            <div className="hero-actions">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button size="large" icon={Calendar}>
                  {tc.cta}
                </Button>
              </a>
              <Link to="/services">
                <Button variant="outline" size="large">
                  {t.exploreBtn}
                </Button>
              </Link>
            </div>
            <div className="hero-trust">
              <div className="trust-item">
                <CheckCircle2 size={16} /> {t.trust1}
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} /> {t.trust2}
              </div>
              <div className="trust-item">
                <CheckCircle2 size={16} /> {t.trust3}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-image-box"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <img
              src={CLINIC_IMAGES.reception}
              alt="OneDent Clinic Reception Desk with Fluted Wall"
            />
            <div className="glass-card doctor-badge">
              <div className="doc-avatar-dot"></div>
              <div>
                <strong>{CLINIC_INFO.doctor.name}</strong>
                <p>Ex-Assistant Professor, JJ Hospital</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Doctor Highlight Section */}
      <section className=" doctor-section">
        <div className="container doctor-grid">
          <div className="doc-image-frame">
            <img src={CLINIC_IMAGES.doctor} alt={CLINIC_INFO.doctor.name} />
          </div>
          <div className="doc-info-content">
            <span className="section-tag">{t.docTag}</span>
            <h2 className="section-title">{t.meetDoc}</h2>
            <p className="doc-qualifications">
              <strong>{CLINIC_INFO.doctor.degrees}</strong> |{" "}
              {CLINIC_INFO.doctor.role}
            </p>
            <p className="doc-bio">{t.bioText}</p>
            <ul className="doc-checklist">
              <li>
                <Shield size={18} /> {t.check1}
              </li>
              <li>
                <Award size={18} /> {t.check2}
              </li>
              <li>
                <Heart size={18} /> {t.check3}
              </li>
            </ul>

            <div className="doc-extra-info">
              <div className="bio-section">
                <h3>{t.academicStand}</h3>
                <p>{t.academicDesc}</p>
              </div>

              <div className="bio-section">
                <h3>{t.clinicalExp}</h3>
                <ul className="expertise-tags">
                  <li>{t.exp1}</li>
                  <li>{t.exp2}</li>
                  <li>{t.exp3}</li>
                  <li>{t.exp4}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Treatments */}
      <section className=" services-preview">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">{t.servicesTag}</span>
            <h2 className="section-title">{t.servicesTitle}</h2>
            <p className="section-subtitle">{t.servicesSubtitle}</p>
          </div>

          <div className="services-grid">
            {SERVICES.slice(0, 6).map((item) => (
              <Link to="/services" className="service-link">
                <div key={item.id} className="service-card">
                  <div className="service-icon-wrap">
                    <Shield size={24} color="#00A6C8" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  {t.learnMore} <ArrowRight size={14} />
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-5">
            <Link to="/services">
              <Button variant="secondary">{t.viewAllServices}</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="reviews-section">
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-tag">{t.reviewsTag}</span>
            <h2 className="section-title">{t.reviewsTitle}</h2>
            <p className="section-subtitle">{t.reviewsSubtitle}</p>
          </div>

          <div className="reviews-grid">
            {REVIEWS.map((r) => (
              <Link
                to="/reviews"
                className="review-card-link"
                key={r.id}
                aria-label={`Read full review by ${r.name}`}
              >
                <div className="review-card">
                  <div className="review-header">
                    <div className="reviewer-info">
                      <strong>{r.name}</strong>
                      <div className="star-row">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill="#00A6C8"
                            color="#00A6C8"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="review-text">"{r.comment}"</p>
                  <div className="review-footer">
                    <span className="review-author">{r.name}</span>
                    <span className="review-date">{r.date}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="text-center mt-5">
          <Link to="/reviews" className="view-all-reviews-btn">
            <Button variant="outline" size="large" icon={ArrowRight}>
              View All Reviews
            </Button>
          </Link>
        </div>
      </section>

      {/* Map & CTA */}
      <section className="cta-location">
        <div className="container cta-box">
          <div className="cta-info">
            <h2>{t.visitTitle}</h2>
            <div className="cta-address">
              <MapPin size={20} />
              <span>{CLINIC_INFO.address}</span>
            </div>
            <div className="cta-buttons">
              <a
                href={generateWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="primary" size="large" icon={MessageCircle}>
                  {t.waBtn}
                </Button>
              </a>
              <a href={`tel:${CLINIC_INFO.phone}`}>
                <Button variant="secondary" size="large" icon={Phone}>
                  {t.callBtn}
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
