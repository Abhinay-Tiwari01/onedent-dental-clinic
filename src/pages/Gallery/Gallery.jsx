import React, { useState, useEffect, useCallback, useRef } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { CLINIC_IMAGES } from "../../assets/clinic-photos";
import { updatePageSEO } from "../../utils/seo";
import { translations } from "../../utils/translations";
import "./Gallery.css";

const photos = [
  {
    url: CLINIC_IMAGES.reception,
    title: "Reception Desk & Fluted Accent Wall",
  },
  {
    url: CLINIC_IMAGES.operatory,
    title: "Dental Operatory & Consultation Desk",
  },
  { url: CLINIC_IMAGES.chair, title: "Advanced Dental Treatment Chair" },
  { url: CLINIC_IMAGES.waiting, title: "Comfortable Patient Waiting Lounge" },
  { url: CLINIC_IMAGES.exterior, title: "Clinic Exterior Signboard at Night" },
];

const Gallery = () => {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const touchStartX = useRef(null);
  const t = translations.en.gallery;

  useEffect(() => {
    updatePageSEO({
      title: "Clinic Gallery",
      description: "Photos of OneDent Dental Clinic interior and operatory.",
    });
  }, []);

  const isOpen = selectedIdx !== null;

  const close = useCallback(() => setSelectedIdx(null), []);
  const showNext = useCallback(
    () => setSelectedIdx((i) => (i === null ? i : (i + 1) % photos.length)),
    [],
  );
  const showPrev = useCallback(
    () =>
      setSelectedIdx((i) =>
        i === null ? i : (i - 1 + photos.length) % photos.length,
      ),
    [],
  );

  /* Keyboard controls + lock page scroll while lightbox is open */
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") showNext();
      else if (e.key === "ArrowLeft") showPrev();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, close, showNext, showPrev]);

  /* Swipe support for phones */
  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 50) {
      if (diff < 0) showNext();
      else showPrev();
    }
    touchStartX.current = null;
  };

  const current = isOpen ? photos[selectedIdx] : null;

  return (
    <div className="gallery-page">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">
            OneDent Dental Clinic Gallery - Modern Dental Clinic Tour Mira Road
          </h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        <div className="gallery-grid">
          {photos.map((p, idx) => (
            <button
              type="button"
              key={idx}
              className="gallery-item"
              onClick={() => setSelectedIdx(idx)}
              aria-label={`Open photo: ${p.title}`}
            >
              <img src={p.url} alt={p.title} loading="lazy" decoding="async" />
              <span className="gallery-zoom" aria-hidden="true">
                <ZoomIn size={18} />
              </span>
              <span className="gallery-caption">{p.title}</span>
            </button>
          ))}
        </div>

        {isOpen && (
          <div
            className="lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
            onClick={close}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <button
              type="button"
              className="lightbox-btn lightbox-close"
              onClick={close}
              aria-label="Close gallery"
            >
              <X size={22} />
            </button>

            <button
              type="button"
              className="lightbox-btn lightbox-prev"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
            >
              <ChevronLeft size={26} />
            </button>

            <figure
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img key={selectedIdx} src={current.url} alt={current.title} />
              <figcaption className="lightbox-caption">
                <span>{current.title}</span>
                <span className="lightbox-counter">
                  {selectedIdx + 1} / {photos.length}
                </span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="lightbox-btn lightbox-next"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
            >
              <ChevronRight size={26} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
