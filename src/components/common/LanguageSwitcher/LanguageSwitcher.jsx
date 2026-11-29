import { useState, useEffect, useRef } from "react";
import { Globe, ChevronDown } from "lucide-react";
import { useLanguage } from "../../../context/LanguageContext";
import "./LanguageSwitcher.css";

const LanguageSwitcher = () => {
  const { language, toggleLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const languages = [
    { code: "en", name: "English" },
    { code: "hi", name: "हिन्दी" },
    { code: "mr", name: "मराठी" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLang = languages.find((l) => l.code === language);

  return (
    <div className="lang-switcher-container" ref={dropdownRef}>
      <button
        className="lang-toggle-btn"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        <Globe size={18} />
        <span>{currentLang?.name}</span>
        <ChevronDown size={16} />
      </button>

      {isOpen && (
        <ul className="lang-dropdown">
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                onClick={() => {
                  toggleLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={language === lang.code ? "active" : ""}
                style={{ fontWeight: language === lang.code ? "600" : "400" }}
              >
                {lang.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
