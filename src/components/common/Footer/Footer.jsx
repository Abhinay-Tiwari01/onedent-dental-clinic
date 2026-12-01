import React from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, MessageCircle, Clock, Heart } from "lucide-react";
import { CLINIC_INFO } from "../../../utils/constants";
import { generateWhatsAppLink } from "../../../utils/whatsapp";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="footer-logo">
              <span className="footer-logo-title">OneDent</span>
              <span className="footer-logo-sub">{CLINIC_INFO.hindiName}</span>
            </div>
            <p className="footer-desc">{CLINIC_INFO.tagline}</p>
            <p className="footer-doc">
              {CLINIC_INFO.doctor.name}
              <br />
              <small>{CLINIC_INFO.doctor.degrees}</small>
            </p>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Clinic</Link>
              </li>
              <li>
                <Link to="/services">Dental Treatments</Link>
              </li>
              <li>
                <Link to="/gallery">Clinic Tour</Link>
              </li>
              <li>
                <Link to="/contact">Book Consultation</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Operating Hours</h4>
            <div className="footer-hours">
              {CLINIC_INFO.hours.map((h, i) => (
                <div key={i} className="hours-row">
                  <span className="day">{h.days}:</span>
                  <span className="time">
                    {h.morning}
                    <br />
                    {h.evening}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact Clinic</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="icon" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li>
                <Phone size={18} className="icon" />
                <a href={`tel:${CLINIC_INFO.phone}`}>{CLINIC_INFO.phone}</a>
              </li>
              <li>
                <MessageCircle size={18} className="icon" />
                <a
                  href={generateWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Direct Line
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} OneDent Dental Clinic. All Rights
            Reserved.
          </p>
          <p className="credit">
            Designed for gentle & compassionate dental care{" "}
            <Heart size={14} color="#00A6C8" fill="#00A6C8" />
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
