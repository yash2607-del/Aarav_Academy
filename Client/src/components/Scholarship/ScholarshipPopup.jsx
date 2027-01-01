import React, { useEffect, useState, useCallback } from 'react';
import { FaArrowRight, FaTimes } from 'react-icons/fa';
import studentsBg from '../../assets/hero/about_us.png';
import logoImg from '../../assets/logo/logo_nobg.png';

// Resets on every browser refresh / first visit, while staying dismissed during in-app navigation
let hasShownOnThisLoad = false;

const ScholarshipPopup = ({ onStartTest, onStartPracticeTest }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = useCallback(() => {
    hasShownOnThisLoad = true;
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!hasShownOnThisLoad) {
      const timer = window.setTimeout(() => {
        hasShownOnThisLoad = true;
        setIsOpen(true);
      }, 450);
      return () => window.clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, handleClose]);

  const handleStartScholarship = () => {
    hasShownOnThisLoad = true;
    setIsOpen(false);
    if (typeof onStartTest === 'function') {
      onStartTest();
    }
  };

  const handleStartPractice = () => {
    hasShownOnThisLoad = true;
    setIsOpen(false);
    if (typeof onStartPracticeTest === 'function') {
      onStartPracticeTest();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="scholarship-popup-backdrop"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="scholarship-popup-title"
    >
      <style>{`
        .scholarship-popup-backdrop {
          position: fixed;
          inset: 0;
          z-index: 2000;
          background: rgba(0, 18, 42, 0.68);
          backdrop-filter: blur(5px);
          -webkit-backdrop-filter: blur(5px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: clamp(4.2rem, 11vh, 7rem) 1.25rem 1.5rem;
          overflow-y: auto;
          animation: popupFadeIn 0.28s ease-out;
        }

        .popup-cards-wrapper {
          position: relative;
          width: 100%;
          max-width: 960px;
          animation: popupSlideUp 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .popup-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1.35rem;
          align-items: stretch;
        }

        .scholarship-popup-card {
          position: relative;
          width: 100%;
          border-radius: 22px;
          overflow: hidden;
          background: linear-gradient(140deg, #002347 0%, #003c75 48%, #00529e 100%);
          color: #ffffff;
          box-shadow: 0 26px 65px rgba(0, 16, 40, 0.52), 0 0 0 1px rgba(255, 255, 255, 0.18);
          font-family: "Inter", sans-serif;
          display: flex;
          flex-direction: column;
        }

        .scholarship-popup-card.practice-card {
          background: linear-gradient(140deg, #062847 0%, #0a466e 48%, #0b638f 100%);
        }

        .scholarship-popup-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.24;
          pointer-events: none;
          z-index: 0;
        }

        .scholarship-popup-gradient-overlay {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top right, rgba(56, 189, 248, 0.22), transparent 55%),
                      linear-gradient(180deg, rgba(0, 28, 60, 0.45) 0%, rgba(0, 35, 75, 0.72) 100%);
          pointer-events: none;
          z-index: 1;
        }

        .scholarship-popup-close {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 5;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: rgba(0, 25, 55, 0.55);
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }

        .scholarship-popup-close:hover {
          background: #ffffff;
          color: #003c75;
          transform: rotate(90deg);
        }

        .scholarship-popup-content {
          position: relative;
          z-index: 2;
          padding: 2.15rem 1.85rem 2rem;
          text-align: center;
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
        }

        .scholarship-popup-top {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .scholarship-popup-logo {
          width: 62px;
          height: 62px;
          margin: 0 auto 0.9rem;
          border-radius: 15px;
          background: #ffffff;
          padding: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 8px 22px rgba(0, 0, 0, 0.28);
        }

        .scholarship-popup-logo img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .scholarship-popup-org {
          font-family: "Poppins", "Inter", sans-serif;
          font-size: 1.9rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: 0.9px;
          text-transform: uppercase;
          color: #ffffff;
          margin-bottom: 0.3rem;
          text-shadow: 0 3px 12px rgba(0, 0, 0, 0.3);
        }

        .scholarship-popup-title {
          font-family: "Poppins", "Inter", sans-serif;
          font-size: 1.18rem;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: 1.6px;
          text-transform: uppercase;
          color: #bae6fd;
          margin-bottom: 0.8rem;
        }

        .scholarship-session-badge {
          display: inline-block;
          padding: 0.3rem 0.95rem;
          border-radius: 50px;
          background: transparent;
          border: 1.5px solid rgba(255, 255, 255, 0.7);
          color: #ffffff;
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 1.1px;
          text-transform: uppercase;
          margin-bottom: 1rem;
        }

        .scholarship-popup-subtitle {
          font-size: 0.92rem;
          color: rgba(255, 255, 255, 0.88);
          line-height: 1.55;
          max-width: 390px;
          margin: 0 auto 1.4rem;
        }

        .scholarship-start-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.55rem;
          padding: 0.65rem 1.5rem;
          border: 1.5px solid #ffffff;
          border-radius: 0;
          background: #ffffff;
          color: #00529e;
          font-size: 0.88rem;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25);
          transition: all 0.24s ease;
        }

        .scholarship-start-btn:hover {
          background: #00529e;
          color: #ffffff;
          border-color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(0, 82, 158, 0.45);
        }

        @keyframes popupFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes popupSlideUp {
          from { opacity: 0; transform: translateY(24px) scale(0.96); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }

        /* Below desktop/laptop: stack Practice Sheet card below Scholarship Test card */
        @media (max-width: 991.98px) {
          .scholarship-popup-backdrop {
            padding: 3.8rem 1rem 1.5rem;
          }
          .popup-cards-wrapper {
            max-width: 480px;
          }
          .popup-cards-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .scholarship-popup-card {
            border-radius: 18px;
          }
          .scholarship-popup-content {
            padding: 1.65rem 1.25rem 1.55rem;
          }
          .scholarship-popup-logo {
            width: 52px;
            height: 52px;
            margin-bottom: 0.7rem;
          }
          .scholarship-popup-org {
            font-size: 1.45rem;
          }
          .scholarship-popup-title {
            font-size: 0.98rem;
            letter-spacing: 1.2px;
          }
          .scholarship-popup-subtitle {
            font-size: 0.85rem;
            margin-bottom: 1.15rem;
          }
        }
      `}</style>

      <div className="popup-cards-wrapper" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="scholarship-popup-close"
          onClick={handleClose}
          aria-label="Close popup"
        >
          <FaTimes />
        </button>

        <div className="popup-cards-grid">
          {/* Card 1: Scholarship Test */}
          <div className="scholarship-popup-card">
            <img
              src={studentsBg}
              alt="Aarav Academy Students"
              className="scholarship-popup-bg-img"
            />
            <div className="scholarship-popup-gradient-overlay" />

            <div className="scholarship-popup-content">
              <div className="scholarship-popup-top">
                <div className="scholarship-popup-logo">
                  <img src={logoImg} alt="Aarav Academy Logo" />
                </div>

                <h2 id="scholarship-popup-title" className="scholarship-popup-org">
                  Aarav Academy
                </h2>

                <div className="scholarship-popup-title">
                  Scholarship Test
                </div>

                <div className="scholarship-session-badge">
                  Session 2027
                </div>

                <p className="scholarship-popup-subtitle">
                  Showcase your academic talent for <strong>Session 2027</strong> and unlock merit-based scholarships for Classes 6th to 10th.
                </p>
              </div>

              <button
                type="button"
                className="scholarship-start-btn"
                onClick={handleStartScholarship}
              >
                <span>Start Now</span>
                <FaArrowRight />
              </button>
            </div>
          </div>

          {/* Card 2: Class 10 Practice Sheet Test */}
          <div className="scholarship-popup-card practice-card">
            <img
              src={studentsBg}
              alt="Aarav Academy Practice Test"
              className="scholarship-popup-bg-img"
            />
            <div className="scholarship-popup-gradient-overlay" />

            <div className="scholarship-popup-content">
              <div className="scholarship-popup-top">
                <div className="scholarship-popup-logo">
                  <img src={logoImg} alt="Aarav Academy Logo" />
                </div>

                <h2 className="scholarship-popup-org">
                  Aarav Academy
                </h2>

                <div className="scholarship-popup-title">
                  Practice Sheet Test
                </div>

                <div className="scholarship-session-badge">
                  Class 10 &bull; Session 2027
                </div>

                <p className="scholarship-popup-subtitle">
                  Strengthen your <strong>Class 10</strong> board exam preparation and test your readiness with curated practice papers.
                </p>
              </div>

              <button
                type="button"
                className="scholarship-start-btn"
                onClick={handleStartPractice}
              >
                <span>Start Now</span>
                <FaArrowRight />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipPopup;
