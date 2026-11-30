import React, { useState, useRef, useEffect } from 'react';
import { MapPin, Phone, MessageCircle, Clock, ChevronDown } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../../utils/constants';
import Button from '../../components/common/Button/Button';
import { openWhatsAppAppointment } from '../../utils/whatsapp';
import { updatePageSEO } from '../../utils/seo';
import { translations } from '../../utils/translations';
import './Contact.css';

const Contact = () => {
  const t = translations.en.contact;

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    ampm: 'AM',
    service: SERVICES[0].title,
    notes: ''
  });

  const [ampmOpen, setAmpmOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const ampmWrapperRef = useRef(null);
  const treatmentWrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ampmWrapperRef.current && !ampmWrapperRef.current.contains(event.target)) {
        setAmpmOpen(false);
      }
      if (treatmentWrapperRef.current && !treatmentWrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setAmpmOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  React.useEffect(() => {
    updatePageSEO({ title: 'Contact Us', description: 'Book an appointment at OneDent Dental Clinic Mira Road.' });
  }, []);

  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 10) value = value.slice(0, 10);
    setFormData(prev => ({ ...prev, phone: value }));
  };

  const handleTimeInputChange = (e) => {
    let value = e.target.value.replace(/[^0-9:]/g, '');

    if (value.length === 2 && !value.includes(':')) {
      value += ':';
    }

    if (value.length > 5) {
      value = value.slice(0, 5);
    }

    setFormData(prev => ({ ...prev, time: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const timeValue = formData.time && formData.ampm
      ? `${formData.time} ${formData.ampm}`
      : formData.time || '';

    const formattedData = {
      ...formData,
      phone: formData.phone ? `+91${formData.phone}` : '',
      time: timeValue
    };
    openWhatsAppAppointment(formattedData);
  };

  const treatmentOptions = SERVICES.map(s => ({ value: s.title, label: s.title }));
  const selectedOption = treatmentOptions.find((o) => o.value === formData.service);

  return (
    <div className="contact-page">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">Contact OneDent Dental Clinic - Book Appointment Mira Road East</h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info-card">
            <h2>OneDent Dental Clinic</h2>
            <p className="sub-txt">{CLINIC_INFO.hindiName}</p>

            <ul className="info-list">
              <li>
                <MapPin className="icon" />
                <div>
                  <strong>{t.addressLabel}</strong>
                  <p>{CLINIC_INFO.address}</p>
                </div>
              </li>
              <li>
                <Phone className="icon" />
                <div>
                  <strong>{t.phoneLabel}</strong>
                  <p><a href={`tel:${CLINIC_INFO.phone}`}>{CLINIC_INFO.phone}</a></p>
                </div>
              </li>
              <li>
                <Clock className="icon" />
                <div>
                  <strong>{t.hoursTitle}</strong>
                  <p>Mon-Sat: 10am-2pm, 5pm-9:30pm<br />Sun: By Appointment</p>
                </div>
              </li>
            </ul>
          </div>

          <form className="appointment-form" onSubmit={handleSubmit}>
            <h3>{t.formTitle}</h3>
            <div className="contact-form__group">
              <label className="contact-form__label">{t.name}</label>
              <input
                type="text"
                className="contact-form__input"
                required
                placeholder="e.g. Ramesh Kumar"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="contact-form__group">
              <label className="contact-form__label">{t.phone}</label>
              <div className="contact-form__phone-wrapper">
                <span className="contact-form__country-code">+91</span>
                <input
                  type="tel"
                  className="contact-form__phone-input"
                  required
                  maxLength={10}
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={(e) => {
                    let value = e.target.value.replace(/\D/g, '');
                    if (value.length > 10) value = value.slice(0, 10);
                    setFormData({...formData, phone: value});
                  }}
                  inputMode="numeric"
                  pattern="[0-9]*"
                />
              </div>
              {formData.phone && formData.phone.length < 10 && (
                <span className="contact-form__error">Enter 10-digit mobile number</span>
              )}
            </div>
            <div className="contact-form__row">
              <div className="contact-form__group">
                <label className="contact-form__label">{t.date}</label>
                <input
                  type="date"
                  className="contact-form__input"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>
              <div className="contact-form__group">
                <label className="contact-form__label">{t.time}</label>
                <div className="contact-form__time-group">
                  <input
                    type="text"
                    className="contact-form__time-input"
                    required
                    placeholder="HH:MM"
                    value={formData.time}
                    onChange={handleTimeInputChange}
                    maxLength={5}
                    inputMode="numeric"
                  />
                  <div className="contact-form__ampm-wrapper" ref={ampmWrapperRef}>
                    <button
                      type="button"
                      className={`contact-form__ampm-trigger ${ampmOpen ? 'open' : ''}`}
                      onClick={() => setAmpmOpen(!ampmOpen)}
                      aria-haspopup="listbox"
                      aria-expanded={ampmOpen}
                      aria-label={t.time}
                    >
                      {formData.ampm}
                    </button>
                    {ampmOpen && (
                      <ul className="contact-form__ampm-menu" role="listbox" aria-label={t.time}>
                        <li
                          role="option"
                          aria-selected={formData.ampm === 'AM'}
                          className={`contact-form__ampm-option ${formData.ampm === 'AM' ? 'active' : ''}`}
                          onClick={() => { setFormData(prev => ({ ...prev, ampm: 'AM' })); setAmpmOpen(false); }}
                        >
                          AM
                        </li>
                        <li
                          role="option"
                          aria-selected={formData.ampm === 'PM'}
                          className={`contact-form__ampm-option ${formData.ampm === 'PM' ? 'active' : ''}`}
                          onClick={() => { setFormData(prev => ({ ...prev, ampm: 'PM' })); setAmpmOpen(false); }}
                        >
                          PM
                        </li>
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-form__group">
              <div className="contact-form__treatment-select">
                <label className="contact-form__label">{t.treatment}</label>
                <div className="contact-form__treatment-wrapper">
                  <button
                    type="button"
                    className={`contact-form__treatment-trigger ${isOpen ? 'open' : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    aria-label={t.treatment}
                  >
                    <span className="contact-form__treatment-value">{selectedOption?.label}</span>
                    <ChevronDown
                      size={16}
                      className="contact-form__treatment-chevron"
                    />
                  </button>
                  {isOpen && (
                    <ul className="contact-form__treatment-menu" role="listbox" aria-label={t.treatment}>
                      {treatmentOptions.map((option, index) => (
                        <li
                          key={option.value}
                          role="option"
                          aria-selected={formData.service === option.value}
                          className={`contact-form__treatment-option ${formData.service === option.value ? 'active' : ''}`}
                          onClick={() => {
                            setFormData(prev => ({ ...prev, service: option.value }));
                            setIsOpen(false);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setFormData(prev => ({ ...prev, service: option.value }));
                              setIsOpen(false);
                            } else if (e.key === 'Escape') {
                              setIsOpen(false);
                            }
                          }}
                          tabIndex={formData.service === option.value ? 0 : -1}
                        >
                          {option.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
            <div className="contact-form__group">
              <label className="contact-form__label">{t.notes}</label>
              <textarea
                className="contact-form__textarea"
                rows="3"
                placeholder="Describe your issue or preferred time"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              ></textarea>
            </div>
            <Button type="submit" size="large" icon={MessageCircle} className="contact-form__submit">{t.submit}</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;