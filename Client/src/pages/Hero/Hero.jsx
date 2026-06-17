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
      style={{ 
        paddingTop: '100px',
        width: '100%'
      }}
    >
      <style>{`
        .hero-carousel-container {
          position: relative;
          width: 100%;
          height: auto;
          overflow: hidden;
          background: #fff;
        }
        .hero-image {
          width: 100%;
          height: auto;
          display: block;
        }
        @media (max-width: 991.98px) {
          .hero-section {
            padding-top: 75px !important;
          }
          .carousel-arrow {
            width: 35px !important;
            height: 35px !important;
          }
          .carousel-arrow svg {
            font-size: 0.9rem !important;
          }
        }
        .slide-indicators-container {
          position: absolute;
          bottom: 30px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 10px;
          z-index: 10;
        }
        .carousel-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.6);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          border: 1px solid rgba(255, 255, 255, 0.4);
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
          z-index: 10;
          transition: all 0.3s ease;
        }
        .carousel-arrow:hover {
          background: rgba(255, 255, 255, 0.9);
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        }
        .carousel-arrow-left {
          left: 15px;
        }
        .carousel-arrow-right {
          right: 15px;
        }
        @media (max-width: 767.98px) {
          .hero-section {
            padding: 0px !important;
            padding-top: 85px !important;
            padding-bottom: 30px !important;
          }
          .slide-indicators-container {
            bottom: 5px !important;
          }
          .hero-mobile-full {
            padding: 0 !important;
            max-width: 100% !important;
          }
          .hero-carousel-container {
            border-radius: 0 !important;
            box-shadow: none !important;
            border: none !important;
            overflow: hidden !important;
            height: 200px !important;
            background: #fff;
          }
          .hero-slide-wrapper {
            width: 100% !important;
            height: 100% !important;
            display: block;
          }
          .hero-image {
            width: 100% !important;
            height: 100% !important;
            object-fit: fill !important;
            display: block;
          }
          .carousel-arrow {
            width: 30px !important;
            height: 30px !important;
          }
          .carousel-arrow-left {
            left: 5px !important;
          }
          .carousel-arrow-right {
            right: 5px !important;
          }
        }
      `}</style>
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className="col-12">
            <div className="hero-carousel-container">
              {slides.map((slide, index) => (
                <div
                  className="hero-slide-wrapper"
                  key={slide.id}
                  style={{
                      position: index === 0 ? 'relative' : 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      opacity: currentSlide === index ? 1 : 0,
                      pointerEvents: currentSlide === index ? 'auto' : 'none',
                      transition: 'opacity 0.4s ease-in-out'
                    }}
                >
                  <img 
                    src={slide.image}
                    alt={slide.alt}
                    className="hero-image"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        className="carousel-arrow carousel-arrow-left"
        onClick={prevSlide}
      >
        <FaChevronLeft style={{ fontSize: '1rem', color: '#276eb9' }} />
      </button>

      <button
        className="carousel-arrow carousel-arrow-right"
        onClick={nextSlide}
      >
        <FaChevronRight style={{ fontSize: '1rem', color: '#276eb9' }} />
      </button>

      {/* Slide Indicators */}
      <div className="slide-indicators-container">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
              style={{
              width: currentSlide === index ? '40px' : '12px',
              height: '12px',
              borderRadius: '6px',
              border: 'none',
              background: currentSlide === index ? '#276eb9' : 'rgba(39, 110, 185, 0.4)',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>
    </section>
  );
}

export default Hero;
