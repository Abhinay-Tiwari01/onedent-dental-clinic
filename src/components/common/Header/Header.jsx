import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../../../utils/constants';
import { generateWhatsAppLink } from '../../../utils/whatsapp';
import { useLanguage } from '../../../context/LanguageContext';
import { translations } from '../../../utils/translations';
import LanguageSwitcher from '../LanguageSwitcher/LanguageSwitcher';
import './Header.css';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { language } = useLanguage();
  const t = translations.en || translations[language];

  const navLinks = [
    { name: (t && t.nav && t.nav.home) || 'Home', path: '/' },
    { name: (t && t.nav && t.nav.about) || 'About', path: '/about' },
    { name: (t && t.nav && t.nav.services) || 'Treatments', path: '/services' },
    { name: (t && t.nav && t.nav.reviews) || 'Reviews', path: '/reviews' },
    { name: (t && t.nav && t.nav.gallery) || 'Gallery', path: '/gallery' },
    { name: (t && t.nav && t.nav.contact) || 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const ctaText = (t && t.cta) || 'Book Appointment';

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="container header-container">
        <Link to="/" className="brand-logo">
          <div className="logo-icon-wrap">
            <svg viewBox="0 0 240 240" fill="none" className="header-svg-logo">
              <path d="M120 30C95 30 75 42 65 65C55 88 55 125 70 155C82 179 105 205 116 214C118 216 122 216 124 214C135 205 158 179 170 155C185 125 185 88 175 65C165 42 145 30 120 30Z" stroke="#1B3A57" strokeWidth="16" fill="none"/>
              <path d="M90 120C100 135 140 135 150 120" stroke="#00A6C8" strokeWidth="12" strokeLinecap="round"/>
              <path d="M148 70L152 82L164 86L152 90L148 102L144 90L132 86L144 82L148 70Z" fill="#00A6C8"/>
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">OneDent</span>
            <span className="brand-subtitle">{CLINIC_INFO.hindiName}</span>
          </div>
        </Link>

        <nav className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.name}
            </Link>
          ))}
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-cta-btn"
          >
            <Calendar size={18} />
            {ctaText}
          </a>
        </nav>

        <div className="header-actions">
          {/* LanguageSwitcher hidden via CSS - will implement later */}
          <LanguageSwitcher />
          <a
            href={generateWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta-btn pulse-button"
          >
            <Calendar size={16} />
            <span>{ctaText}</span>
          </a>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Navigation">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;