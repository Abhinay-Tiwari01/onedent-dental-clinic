import React, { useState, useRef, useEffect } from "react";
import { MapPin, Phone, MessageCircle, Clock, ChevronDown } from "lucide-react";
import { CLINIC_INFO, SERVICES } from "../../utils/constants";
import Button from "../../components/common/Button/Button";
import { openWhatsAppAppointment } from "../../utils/whatsapp";
import { updatePageSEO } from "../../utils/seo";
import { translations } from "../../utils/translations";
import "./Contact.css";

/**
 * Builds a valid 12-hour "HH:MM" string from whatever the user typed/pasted.
 * Any digit that would make the time invalid (hour not 01-12, minute > 59)
 * is rejected, so the user simply can't type it.
 *  - 1st digit 2-9 is auto-padded ("5" -> "05")
 *  - if hour starts with 0, 2nd digit must be 1-9 (no "00")
 *  - if hour starts with 1, 2nd digit must be 0-2 (10, 11, 12)
 *  - minute tens digit must be 0-5
 */
const buildValidTime = (rawValue, isDeleting) => {
  const digits = rawValue.replace(/\D/g, "").slice(0, 4);
  let clean = "";

  for (const ch of digits) {
    const n = Number(ch);

    if (clean.length === 0) {
      clean = n > 1 ? `0${ch}` : ch;
    } else if (clean.length === 1) {
      if (clean === "0" && n === 0) break; // 00 not allowed
      if (clean === "1" && n > 2) break; // 13-19 not allowed
      clean += ch;
    } else if (clean.length === 2) {
      if (n > 5) break; // minutes 60-99 not allowed
      clean += ch;
    } else {
      clean += ch;
    }
  }

  if (clean.length > 2) return `${clean.slice(0, 2)}:${clean.slice(2)}`;
  if (clean.length === 2 && !isDeleting) return `${clean}:`;
  return clean;
};

const Contact = () => {
  const t = translations.en.contact;

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    ampm: "AM",
    service: SERVICES[0].title,
    notes: "",
  });

  const [ampmOpen, setAmpmOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const ampmWrapperRef = useRef(null);
  const treatmentWrapperRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        ampmWrapperRef.current &&
        !ampmWrapperRef.current.contains(event.target)
      ) {
        setAmpmOpen(false);
      }
      if (
        treatmentWrapperRef.current &&
        !treatmentWrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setAmpmOpen(false);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    updatePageSEO({
      title: "Contact Us",
      description: "Book an appointment at OneDent Dental Clinic Mira Road.",
    });
  }, []);

  const handlePhoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 10);
    setFormData((prev) => ({ ...prev, phone: value }));
  };

  const handleTimeInputChange = (e) => {
    const isDeleting = e.nativeEvent?.inputType?.startsWith("delete") ?? false;
    const value = buildValidTime(e.target.value, isDeleting);
    setFormData((prev) => ({ ...prev, time: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const timeValue =
      formData.time && formData.ampm
        ? `${formData.time} ${formData.ampm}`
        : formData.time || "";

    const formattedData = {
      ...formData,
      phone: formData.phone ? `+91${formData.phone}` : "",
      time: timeValue,
    };
    openWhatsAppAppointment(formattedData);
  };

  const treatmentOptions = SERVICES.map((s) => ({
    value: s.title,
    label: s.title,
  }));
  const selectedOption = treatmentOptions.find(
    (o) => o.value === formData.service,
  );

  return (
    <div className="contact-page">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">
            Contact OneDent Dental Clinic - Book Appointment Mira Road East
          </h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="contact-grid">
          {/* Left: Clinic Info Card */}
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
                  <p>
                    <a href={`tel:${CLINIC_INFO.phone}`}>{CLINIC_INFO.phone}</a>
                  </p>
                </div>
              </li>
              <li>
                <Clock className="icon" />
                <div>
                  <strong>{t.hoursTitle}</strong>
                  <p>
                    Mon-Sat: 10am-2pm, 5pm-9:30pm
                    <br />
                    Sun: By Appointment
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right: Appointment Form */}
          <form className="appointment-form" onSubmit={handleSubmit}>
            <h3>{t.formTitle}</h3>

            {/* Name */}
            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-name">
                {t.name}
              </label>
              <input
                id="contact-name"
                type="text"
                className="contact-form__input"
                required
                placeholder="e.g. Ramesh Kumar"
                value={formData.name}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, name: e.target.value }))
                }
                autoComplete="name"
              />
            </div>

            {/* Phone */}
            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-phone">
                {t.phone}
              </label>
              <div className="contact-form__phone-wrapper">
                <span className="contact-form__country-code">+91</span>
                <input
                  id="contact-phone"
                  type="tel"
                  className="contact-form__phone-input"
                  required
                  maxLength={10}
                  placeholder="98765 43210"
                  value={formData.phone}
                  onChange={handlePhoneChange}
                  inputMode="numeric"
                  pattern="[0-9]*"
                  autoComplete="tel-national"
                />
              </div>
              {formData.phone && formData.phone.length < 10 && (
                <span className="contact-form__error">
                  Enter 10-digit mobile number
                </span>
              )}
            </div>

            {/* Date & Time */}
            <div className="contact-form__row">
              <div className="contact-form__group">
                <label className="contact-form__label" htmlFor="contact-date">
                  {t.date}
                </label>
                <input
                  id="contact-date"
                  type="date"
                  className="contact-form__input"
                  required
                  value={formData.date}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, date: e.target.value }))
                  }
                  min={new Date().toISOString().split("T")[0]}
                />
              </div>

              <div className="contact-form__group">
                <label className="contact-form__label" htmlFor="contact-time">
                  {t.time}
                </label>
                <div className="contact-form__time-group">
                  <input
                    id="contact-time"
                    type="text"
                    className="contact-form__time-input"
                    required
                    placeholder="HH:MM"
                    value={formData.time}
                    onChange={handleTimeInputChange}
                    maxLength={5}
                    inputMode="numeric"
                    pattern="(0[1-9]|1[0-2]):[0-5][0-9]"
                    title="Enter time in 12-hour format, e.g. 09:30 or 12:45, then choose AM or PM"
                    aria-label="Preferred time (HH:MM)"
                  />

                  {/* AM/PM dropdown */}
                  <div
                    className="contact-form__ampm-wrapper"
                    ref={ampmWrapperRef}
                  >
                    <button
                      type="button"
                      className={`contact-form__ampm-trigger ${ampmOpen ? "open" : ""}`}
                      onClick={() => setAmpmOpen(!ampmOpen)}
                      aria-haspopup="listbox"
                      aria-expanded={ampmOpen}
                      aria-label="AM or PM"
                    >
                      {formData.ampm}
                    </button>
                    {ampmOpen && (
                      <ul
                        className="contact-form__ampm-menu"
                        role="listbox"
                        aria-label="AM or PM"
                      >
                        {["AM", "PM"].map((option) => (
                          <li
                            key={option}
                            role="option"
                            aria-selected={formData.ampm === option}
                            tabIndex={0}
                            className={`contact-form__ampm-option ${formData.ampm === option ? "active" : ""}`}
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                ampm: option,
                              }));
                              setAmpmOpen(false);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setFormData((prev) => ({
                                  ...prev,
                                  ampm: option,
                                }));
                                setAmpmOpen(false);
                              }
                            }}
                          >
                            {option}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Treatment dropdown */}
            <div className="contact-form__group">
              <div className="contact-form__treatment-select">
                <label className="contact-form__label" id="treatment-label">
                  {t.treatment}
                </label>
                <div
                  className="contact-form__treatment-wrapper"
                  ref={treatmentWrapperRef}
                >
                  <button
                    type="button"
                    className={`contact-form__treatment-trigger ${isOpen ? "open" : ""}`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    aria-labelledby="treatment-label"
                  >
                    <span className="contact-form__treatment-value">
                      {selectedOption?.label}
                    </span>
                    <ChevronDown
                      size={16}
                      className="contact-form__treatment-chevron"
                    />
                  </button>
                  {isOpen && (
                    <ul
                      className="contact-form__treatment-menu"
                      role="listbox"
                      aria-labelledby="treatment-label"
                    >
                      {treatmentOptions.map((option) => (
                        <li
                          key={option.value}
                          role="option"
                          aria-selected={formData.service === option.value}
                          tabIndex={0}
                          className={`contact-form__treatment-option ${formData.service === option.value ? "active" : ""}`}
                          onClick={() => {
                            setFormData((prev) => ({
                              ...prev,
                              service: option.value,
                            }));
                            setIsOpen(false);
                          }}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setFormData((prev) => ({
                                ...prev,
                                service: option.value,
                              }));
                              setIsOpen(false);
                            } else if (e.key === "Escape") {
                              setIsOpen(false);
                            }
                          }}
                        >
                          {option.label}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>

            {/* Notes */}
            <div className="contact-form__group">
              <label className="contact-form__label" htmlFor="contact-notes">
                {t.notes}
              </label>
              <textarea
                id="contact-notes"
                className="contact-form__textarea"
                rows="3"
                placeholder="Describe your issue or preferred time"
                value={formData.notes}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, notes: e.target.value }))
                }
              ></textarea>
            </div>

            <Button
              type="submit"
              size="large"
              icon={MessageCircle}
              className="contact-form__submit"
            >
              {t.submit}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
