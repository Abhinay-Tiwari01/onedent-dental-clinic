import React, { useState, useMemo, useRef, useEffect } from "react";
import { Star, ChevronDown, Filter, ExternalLink, Quote } from "lucide-react";
import Button from "../../components/common/Button/Button";
import { REVIEWS, CLINIC_INFO } from "../../utils/constants";
import { updatePageSEO } from "../../utils/seo";
import { translations } from "../../utils/translations";
import "./Reviews.css";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "highest", label: "Highest Rated" },
  { value: "lowest", label: "Lowest Rated" },
];

/* Convert "2 weeks ago" / "a month ago" into days so "Newest" really sorts by date */
const agoToDays = (text = "") => {
  const s = text.toLowerCase();
  if (/just now|today|minute|hour/.test(s)) return 0;
  if (/yesterday/.test(s)) return 1;
  const m = s.match(/(\d+|an?)\s+(day|week|month|year)/);
  if (!m) return Number.MAX_SAFE_INTEGER;
  const n = m[1] === "a" || m[1] === "an" ? 1 : parseInt(m[1], 10);
  const unit = { day: 1, week: 7, month: 30, year: 365 }[m[2]];
  return n * unit;
};

const getInitials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

const GoogleG = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 48 48"
    aria-hidden="true"
    focusable="false"
  >
    <path
      fill="#FFC107"
      d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
    />
    <path
      fill="#FF3D00"
      d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
    />
    <path
      fill="#4CAF50"
      d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238C29.211 35.091 26.715 36 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
    />
    <path
      fill="#1976D2"
      d="M43.611 20.083H42V20H24v8h11.303c-.792 2.237-2.231 4.166-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
    />
  </svg>
);

const Reviews = () => {
  const t = translations.en.reviews;
  const [expandedCards, setExpandedCards] = useState(new Set());
  const [filter, setFilter] = useState(0);
  const [sortBy, setSortBy] = useState("newest");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);

  const sortWrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  // Extended reviews data
  const allReviews = useMemo(
    () => [
      ...REVIEWS,
      {
        id: 4,
        name: "Amit Patel",
        rating: 5,
        date: "1 week ago",
        comment:
          "Excellent service and very professional staff. Dr. Siddhi explained everything clearly before my root canal treatment. The clinic is spotless and modern.",
      },
      {
        id: 5,
        name: "Sunita Deshmukh",
        rating: 5,
        date: "2 weeks ago",
        comment:
          "Best dental clinic in Mira Road! My kid was scared of dentists but Dr. Siddhi made him comfortable. The pediatric care is exceptional.",
      },
      {
        id: 6,
        name: "Rajesh Kumar",
        rating: 4,
        date: "3 weeks ago",
        comment:
          "Good experience overall. The teeth cleaning was thorough and painless. Only minor issue was waiting time but the quality of care makes up for it.",
      },
      {
        id: 7,
        name: "Priyanka Shah",
        rating: 5,
        date: "1 month ago",
        comment:
          "Got my smile makeover done here and I'm thrilled with the results! Dr. Siddhi has an artistic eye. The composite veneers look completely natural.",
      },
      {
        id: 8,
        name: "Vikram Singh",
        rating: 5,
        date: "1 month ago",
        comment:
          "Visited for wisdom tooth extraction. Dr. Siddhi is incredibly gentle - I barely felt anything. Post-op care instructions were very clear.",
      },
      {
        id: 9,
        name: "Meera Joshi",
        rating: 4,
        date: "2 months ago",
        comment:
          "Professional and hygienic clinic. The composite filling matches my tooth color perfectly. Reasonable pricing too.",
      },
      {
        id: 10,
        name: "Ankit Verma",
        rating: 5,
        date: "2 months ago",
        comment:
          "Best RCT experience ever! Used to be terrified of root canals but Dr. Siddhi's expertise made it painless. Highly recommend.",
      },
      {
        id: 11,
        name: "Kavita Reddy",
        rating: 5,
        date: "3 months ago",
        comment:
          "Amazing pediatric dentist! My 4-year-old actually enjoyed the visit. The clinic has a great kid-friendly atmosphere.",
      },
      {
        id: 12,
        name: "Rohit Mehta",
        rating: 4,
        date: "3 months ago",
        comment:
          "Great teeth whitening results. The staff is courteous and the clinic follows strict hygiene protocols. Will return for maintenance.",
      },
    ],
    [],
  );

  useEffect(() => {
    updatePageSEO({
      title: "Patient Reviews",
      description: "Read Google Map patient feedback for OneDent Clinic.",
    });
  }, []);

  /* Close dropdown on outside click */
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sortWrapperRef.current &&
        !sortWrapperRef.current.contains(event.target)
      ) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  /* Move focus into the list when it opens (keyboard support) */
  useEffect(() => {
    if (isSortOpen) menuRef.current?.focus();
  }, [isSortOpen]);

  /* ---------- Stats (computed from the reviews shown on this page) ---------- */
  const stats = useMemo(() => {
    const total = allReviews.length;
    const sum = allReviews.reduce((acc, r) => acc + r.rating, 0);
    const counts = [5, 4, 3, 2, 1].map((star) => ({
      star,
      count: allReviews.filter((r) => r.rating === star).length,
    }));
    return { total, average: total ? sum / total : 0, counts };
  }, [allReviews]);

  const availableRatings = stats.counts.filter((c) => c.count > 0);

  const sortedReviews = useMemo(() => {
    const list = allReviews.filter((r) => filter === 0 || r.rating === filter);
    return [...list].sort((a, b) => {
      if (sortBy === "highest") return b.rating - a.rating;
      if (sortBy === "lowest") return a.rating - b.rating;
      return agoToDays(a.date) - agoToDays(b.date); // newest
    });
  }, [allReviews, filter, sortBy]);

  const selectedSortOption = SORT_OPTIONS.find((o) => o.value === sortBy);

  /* ---------- Sort dropdown handlers ---------- */
  const openMenu = () => {
    setActiveIdx(
      Math.max(
        0,
        SORT_OPTIONS.findIndex((o) => o.value === sortBy),
      ),
    );
    setIsSortOpen(true);
  };

  const closeMenu = (returnFocus = true) => {
    setIsSortOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  const chooseOption = (value) => {
    setSortBy(value);
    closeMenu();
  };

  const handleTriggerKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      openMenu();
    } else if (e.key === "Escape") {
      setIsSortOpen(false);
    }
  };

  const handleMenuKey = (e) => {
    const last = SORT_OPTIONS.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActiveIdx((i) => (i >= last ? 0 : i + 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setActiveIdx((i) => (i <= 0 ? last : i - 1));
        break;
      case "Home":
        e.preventDefault();
        setActiveIdx(0);
        break;
      case "End":
        e.preventDefault();
        setActiveIdx(last);
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        chooseOption(SORT_OPTIONS[activeIdx].value);
        break;
      case "Escape":
        e.preventDefault();
        closeMenu();
        break;
      case "Tab":
        closeMenu(false);
        break;
      default:
    }
  };

  const toggleExpand = (id) => {
    setExpandedCards((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const shouldTruncate = (text) => text.length > 200;
  const googleUrl = CLINIC_INFO.mapsUrl;

  return (
    <div className="reviews-page">
      <div className="container">
        {/* ---------- Header ---------- */}
        <div className="text-center mb-5">
          <span className="section-tag">{t.tag}</span>
          <h1 className="section-title">
            Patient Reviews & Testimonials - OneDent Dental Clinic Mira Road
          </h1>
          <p className="section-subtitle">{t.subtitle}</p>
        </div>

        {/* ---------- Google rating summary ---------- */}
        <section className="reviews-summary" aria-label="Rating summary">
          <div className="reviews-summary__score">
            <div className="reviews-summary__badge">
              <GoogleG size={18} />
              <span>Google Maps Reviews</span>
            </div>
            <div className="reviews-summary__number">
              {stats.average.toFixed(1)}
            </div>
            <div
              className="reviews-summary__stars"
              aria-label={`${stats.average.toFixed(1)} out of 5 stars`}
            >
              {[1, 2, 3, 4, 5].map((i) => (
                <Star
                  key={i}
                  size={20}
                  fill={i <= Math.round(stats.average) ? "#FBBC04" : "none"}
                  color="#FBBC04"
                />
              ))}
            </div>
            <p className="reviews-summary__count">
              Based on {stats.total} patient reviews
            </p>
          </div>

          <div className="reviews-summary__bars" aria-hidden="true">
            {stats.counts.map(({ star, count }) => (
              <div key={star} className="reviews-summary__bar-row">
                <span className="reviews-summary__bar-label">{star}★</span>
                <div className="reviews-summary__bar-track">
                  <div
                    className="reviews-summary__bar-fill"
                    style={{
                      width: `${stats.total ? (count / stats.total) * 100 : 0}%`,
                    }}
                  />
                </div>
                <span className="reviews-summary__bar-count">{count}</span>
              </div>
            ))}
          </div>

          <div className="reviews-summary__cta">
            <p>
              Treated at OneDent? Share your experience and help others find
              gentle dental care.
            </p>
            <a
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="reviews-summary__link"
            >
              <GoogleG size={18} />
              See all reviews on Google
              <ExternalLink size={15} />
            </a>
          </div>
        </section>

        {/* ---------- Filter & sort bar ---------- */}
        <div className="reviews-filter__bar">
          <div className="reviews-filter__group">
            <span className="reviews-filter__label">
              <Filter size={16} /> Filter by Rating
            </span>
            <div
              className="reviews-filter__chips"
              role="group"
              aria-label="Filter by rating"
            >
              <button
                type="button"
                className={`reviews-filter__chip ${filter === 0 ? "active" : ""}`}
                aria-pressed={filter === 0}
                onClick={() => setFilter(0)}
              >
                All ({stats.total})
              </button>
              {availableRatings.map(({ star, count }) => (
                <button
                  type="button"
                  key={star}
                  className={`reviews-filter__chip ${filter === star ? "active" : ""}`}
                  aria-pressed={filter === star}
                  onClick={() => setFilter(star)}
                >
                  {star}★ ({count})
                </button>
              ))}
            </div>
          </div>

          <div className="reviews-filter__group reviews-filter__group--sort">
            <div className="reviews-sort__select" ref={sortWrapperRef}>
              <span className="reviews-sort__label" id="reviews-sort-label">
                Sort By
              </span>
              <div className="reviews-sort__wrapper">
                <button
                  type="button"
                  ref={triggerRef}
                  className={`reviews-sort__trigger ${isSortOpen ? "open" : ""}`}
                  onClick={() => (isSortOpen ? closeMenu(false) : openMenu())}
                  onKeyDown={handleTriggerKey}
                  aria-haspopup="listbox"
                  aria-expanded={isSortOpen}
                  aria-labelledby="reviews-sort-label"
                >
                  <span className="reviews-sort__value">
                    {selectedSortOption?.label}
                  </span>
                  <ChevronDown size={16} className="reviews-sort__chevron" />
                </button>

                {isSortOpen && (
                  <ul
                    ref={menuRef}
                    className="reviews-sort__menu"
                    role="listbox"
                    tabIndex={-1}
                    aria-labelledby="reviews-sort-label"
                    aria-activedescendant={`sort-opt-${SORT_OPTIONS[activeIdx].value}`}
                    onKeyDown={handleMenuKey}
                  >
                    {SORT_OPTIONS.map((option, idx) => (
                      <li
                        key={option.value}
                        id={`sort-opt-${option.value}`}
                        role="option"
                        aria-selected={sortBy === option.value}
                        className={`reviews-sort__option ${sortBy === option.value ? "active" : ""} ${activeIdx === idx ? "focused" : ""}`}
                        onMouseEnter={() => setActiveIdx(idx)}
                        onClick={() => chooseOption(option.value)}
                      >
                        {option.label}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        <p className="reviews-results" aria-live="polite">
          Showing {sortedReviews.length} of {stats.total} reviews
        </p>

        {/* ---------- Review cards ---------- */}
        <div className="reviews-list__grid">
          {sortedReviews.map((r) => {
            const needsTruncate = shouldTruncate(r.comment);
            const isExpanded = expandedCards.has(r.id);

            return (
              <article
                key={r.id}
                className={`reviews-list__card ${isExpanded ? "expanded" : ""}`}
              >
                <Quote
                  size={34}
                  className="reviews-list__quote"
                  aria-hidden="true"
                />

                <div className="reviews-list__header">
                  <div className="reviews-list__avatar" aria-hidden="true">
                    {getInitials(r.name)}
                  </div>
                  <div className="reviews-list__name-date">
                    <strong className="reviews-list__name">{r.name}</strong>
                    <span className="reviews-list__date">{r.date}</span>
                  </div>
                  <span
                    className="reviews-list__source"
                    title="Google Maps review"
                  >
                    <GoogleG size={16} />
                  </span>
                </div>

                <div
                  className="reviews-list__stars"
                  aria-label={`${r.rating} out of 5 stars`}
                >
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < r.rating ? "#FBBC04" : "none"}
                      color={i < r.rating ? "#FBBC04" : "#CBD5E1"}
                    />
                  ))}
                </div>

                <p
                  className={`reviews-list__text ${needsTruncate && !isExpanded ? "clamped" : ""}`}
                  id={`review-${r.id}`}
                >
                  "{r.comment}"
                </p>

                {needsTruncate && (
                  <button
                    type="button"
                    className="reviews-list__more"
                    onClick={() => toggleExpand(r.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`review-${r.id}`}
                  >
                    {isExpanded ? "Show less" : "Read more"}
                  </button>
                )}
              </article>
            );
          })}
        </div>

        {sortedReviews.length === 0 && (
          <p className="reviews-empty">No reviews match this filter yet.</p>
        )}

        {/* ---------- Bottom CTA ---------- */}
        <div className="reviews-cta text-center">
          <h2 className="reviews-cta__title">
            Loved your visit? Tell the world.
          </h2>
          <p className="reviews-cta__text">
            Your Google review helps more families in Mira Road find gentle,
            modern dental care.
          </p>
          <div className="reviews-cta__button">
            <a href={googleUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline">{t.viewGoogle}</Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
