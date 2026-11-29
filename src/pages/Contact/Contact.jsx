import React, { useState } from 'react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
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
    time: '10:30 AM',
    service: SERVICES[0].title,
    notes: ''
  });

  React.useEffect(() => {
    updatePageSEO({ title: 'Contact Us', description: 'Book an appointment at OneDent Dental Clinic Mira Road.' });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    openWhatsAppAppointment(formData);
  };

  return (
    <div className="contact-page ">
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
            <div className="form-group">
              <label>{t.name}</label>
              <input
                type="text"
                required
                placeholder="e.g. Ramesh Kumar"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>{t.phone}</label>
              <input
                type="tel"
                required
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
              />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>{t.date}</label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>{t.time}</label>
                <input
                  type="text"
                  placeholder="e.g. 6:00 PM"
                  value={formData.time}
                  onChange={(e) => setFormData({...formData, time: e.target.value})}
                />
              </div>
            </div>
            <div className="form-group">
              <label>{t.treatment}</label>
              <select
                value={formData.service}
                onChange={(e) => setFormData({...formData, service: e.target.value})}
              >
                {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>{t.notes}</label>
              <textarea
                rows="3"
                placeholder="Describe your issue or preferred time"
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              ></textarea>
            </div>
            <Button type="submit" size="large" icon={MessageCircle}>{t.submit}</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;