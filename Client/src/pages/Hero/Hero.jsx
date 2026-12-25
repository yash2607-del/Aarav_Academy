import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import hero1 from '../../assets/hero/hero_1.png';
import hero2 from '../../assets/hero/hero_2.png';
import hero3 from '../../assets/hero/hero_3.png';
import './Hero.css';

function Hero({ onNavigate }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    { id: 1, image: hero1, alt: "Aarav Academy - Excellence in Education" },
    { id: 2, image: hero2, alt: "Aarav Academy - Quality Coaching" },
    { id: 3, image: hero3, alt: "Aarav Academy - Student Success" }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section
      className="hero-section position-relative overflow-hidden"
      id="home"
    >
      <style>{`
        .hero-section {
          padding-top: var(--navbar-height, 96px);
          width: 100%;
          background: #fff;
        }
        .hero-carousel-container {
          position: relative;
          width: 100%;
          aspect-ratio: 1600 / 416;
          overflow: hidden;
          background: #fff;
        }
        .hero-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          transition: opacity 0.4s ease-in-out;
        }
        .hero-slide img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }
        .carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.85);
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
          z-index: 10;
          transition: background 0.2s ease, transform 0.2s ease;
        }
        .carousel-arrow:hover {
          background: rgba(255, 255, 255, 1);
          transform: translateY(-50%) scale(1.06);
        }
        .carousel-arrow-prev {
          left: 12px;
        }
        .carousel-arrow-next {
          right: 12px;
        }
        .carousel-arrow svg {
          font-size: 1rem;
          color: #276eb9;
        }
        .hero-indicators {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 10px;
          padding: 12px 0 6px;
          background: #fff;
        }
        .hero-indicator-dot {
          height: 10px;
          border-radius: 6px;
          border: none;
          cursor: pointer;
          transition: all 0.25s ease;
        }
        @media (max-width: 991.98px) {
          .carousel-arrow {
            width: 32px;
            height: 32px;
          }
          .carousel-arrow-prev {
            left: 8px;
          }
          .carousel-arrow-next {
            right: 8px;
          }
          .carousel-arrow svg {
            font-size: 0.85rem;
          }
          .hero-indicators {
            padding: 8px 0 4px;
            gap: 8px;
          }
          .hero-indicator-dot {
            height: 8px;
          }
        }
      `}</style>
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className="col-12">
            <div className="hero-carousel-container">
              {slides.map((slide, index) => (
                <div
                  key={slide.id}
                  className="hero-slide"
                  style={{
                    opacity: currentSlide === index ? 1 : 0,
                    pointerEvents: currentSlide === index ? 'auto' : 'none'
                  }}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                  />
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                className="carousel-arrow carousel-arrow-prev"
                onClick={prevSlide}
                aria-label="Previous slide"
              >
                <FaChevronLeft />
              </button>

              <button
                className="carousel-arrow carousel-arrow-next"
                onClick={nextSlide}
                aria-label="Next slide"
              >
                <FaChevronRight />
              </button>
            </div>

            {/* Slide Indicators */}
            <div className="hero-indicators">
              {slides.map((_, index) => (
                <button
                  key={index}
                  className="hero-indicator-dot"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  style={{
                    width: currentSlide === index ? '36px' : '10px',
                    background: currentSlide === index ? '#276eb9' : 'rgba(39, 110, 185, 0.35)'
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
