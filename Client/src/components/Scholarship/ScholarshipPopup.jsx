import React, { useEffect, useState } from 'react';
import { FaArrowRight, FaTimes } from 'react-icons/fa';
import studentsBg from '../../assets/hero/about_us.png';
import logoImg from '../../assets/logo/logo_nobg.png';

// Resets on every browser refresh / first visit, while staying dismissed during in-app navigation
let hasShownOnThisLoad = false;

const ScholarshipPopup = ({ onStartTest }) => {
  const [isOpen, setIsOpen] = useState(false);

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
  }, [isOpen]);

  const handleClose = () => {
    hasShownOnThisLoad = true;
    setIsOpen(false);
  };

  const handleStart = () => {
    hasShownOnThisLoad = true;
    setIsOpen(false);
    if (typeof onStartTest === 'function') {
      onStartTest();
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
          padding: clamp(4.5rem, 15vh, 8.5rem) 1.25rem 1.25rem;
          overflow-y: auto;
          animation: popupFadeIn 0.28s ease-out;
        }

        .scholarship-popup-card {
          position: relative;
          width: 100%;
          max-width: 540px;
          border-radius: 24px;
          overflow: hidden;
          background: linear-gradient(140deg, #002347 0%, #003c75 48%, #00529e 100%);
          color: #ffffff;
          box-shadow: 0 28px 70px rgba(0, 16, 40, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.18);
          animation: popupSlideUp 0.35s cubic-bezier(0.22, 1, 0.36, 1);
          font-family: "Inter", sans-serif;
        }

        .scholarship-popup-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.25;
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
          top: 16px;
          right: 16px;
          z-index: 3;
          width: 36px;
          height: 36px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.14);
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
          padding: 2.5rem 2.2rem 2.3rem;
          text-align: center;
        }

        .scholarship-popup-logo {
          width: 68px;
          height: 68px;
          margin: 0 auto 1rem;
          border-radius: 16px;
          background: #ffffff;
          padding: 7px;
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
          font-size: 2.2rem;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: #ffffff;
          margin-bottom: 0.35rem;
          text-shadow: 0 3px 12px rgba(0, 0, 0, 0.3);
        }

        .scholarship-popup-title {
          font-family: "Poppins", "Inter", sans-serif;
          font-size: 1.3rem;
          font-weight: 700;
          line-height: 1.25;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          color: #bae6fd;
          margin-bottom: 0.85rem;
        }

        .scholarship-session-badge {
          display: inline-block;
          padding: 0.32rem 1rem;
          border-radius: 50px;
          background: transparent;
          border: 1.5px solid rgba(255, 255, 255, 0.7);
          color: #ffffff;
          font-size: 0.82rem;
          font-weight: 700;
          letter-spacing: 1.2px;
          text-transform: uppercase;
          margin-bottom: 1.1rem;
        }

        .scholarship-popup-subtitle {
          font-size: 0.96rem;
          color: rgba(255, 255, 255, 0.88);
          line-height: 1.55;
          max-width: 420px;
          margin: 0 auto 1.5rem;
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
          font-size: 0.9rem;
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

        @media (max-width: 575.98px) {
          .scholarship-popup-backdrop {
            padding: 4.5rem 1rem 1.25rem;
          }
          .scholarship-popup-card {
            max-height: 92vh;
            overflow-y: auto;
            border-radius: 18px;
          }
          .scholarship-popup-content {
            padding: 1.85rem 1.2rem 1.65rem;
          }
          .scholarship-popup-logo {
            width: 56px;
            height: 56px;
            margin-bottom: 0.75rem;
          }
          .scholarship-popup-org {
            font-size: 1.5rem;
          }
          .scholarship-popup-title {
            font-size: 1rem;
            letter-spacing: 1.3px;
          }
          .scholarship-popup-subtitle {
            font-size: 0.88rem;
            margin-bottom: 1.2rem;
          }
        }
      `}</style>

      <div
        className="scholarship-popup-card"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={studentsBg}
          alt="Aarav Academy Students"
          className="scholarship-popup-bg-img"
        />
        <div className="scholarship-popup-gradient-overlay" />

        <button
          type="button"
          className="scholarship-popup-close"
          onClick={handleClose}
          aria-label="Close scholarship popup"
        >
          <FaTimes />
        </button>

        <div className="scholarship-popup-content">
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

          <button
            type="button"
            className="scholarship-start-btn"
            onClick={handleStart}
          >
            <span>Start Now</span>
            <FaArrowRight />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipPopup;
