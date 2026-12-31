import { useState, useEffect, useRef } from 'react';
import { FaRegBell, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import { API_URL } from "../../config.js";
import logoImg from '../../assets/logo/logo_nobg.png';

const Navbar = ({ onNavigate, currentView }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const mobileDropdownRef = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;

    const updateNavbarHeight = () => {
      const height = Math.ceil(headerEl.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty('--navbar-height', `${height}px`);
      }
    };

    updateNavbarHeight();

    let resizeObserver;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateNavbarHeight);
      resizeObserver.observe(headerEl);
    }
    window.addEventListener('resize', updateNavbarHeight);

    return () => {
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', updateNavbarHeight);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await fetch(`${API_URL}/api/notifications`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setNotifications(data.filter(n => n.isActive));
        }
      } catch (err) {
        console.error('Failed to fetch notifications:', err);
      }
    };
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      const clickedInsideDesktop = dropdownRef.current && dropdownRef.current.contains(event.target);
      const clickedInsideMobile = mobileDropdownRef.current && mobileDropdownRef.current.contains(event.target);
      if (!clickedInsideDesktop && !clickedInsideMobile) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const scrollToSection = (sectionId) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 300);
  };

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Study Notes', id: 'study-notes' },
    { label: 'NCERT Solution', id: 'ncert-solutions' },
    { label: 'Test Series', id: 'test-series' },
    { label: 'Assignments', id: 'assignments' },
    { label: 'About Us', id: 'about' }
  ];

  return (
    <>
      <style>{`
        .site-header {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1030;
          transition: box-shadow 0.25s ease;
        }
        .site-header.header-scrolled {
          box-shadow: 0 4px 18px rgba(0, 35, 75, 0.28);
        }

        /* Top Contact Utility Bar */
        .top-utility-bar {
          background-color: #003c75;
          color: #ffffff;
          padding: 0.32rem 0;
          font-family: "Inter", sans-serif;
          font-size: 0.82rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        .top-utility-inner {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 1.4rem;
          flex-wrap: wrap;
        }
        .top-utility-link {
          color: #ffffff;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          font-weight: 400;
          letter-spacing: 0.2px;
          transition: opacity 0.2s ease;
        }
        .top-utility-link:hover {
          color: #dbeeff;
        }
        .top-utility-link svg {
          font-size: 0.8rem;
          opacity: 0.95;
        }

        /* Main Royal Blue Navbar */
        .main-navbar {
          background-color: #00529e;
          padding: 0.48rem 0;
          min-height: 64px;
        }

        /* Brand & Logo */
        .aarav-brand {
          display: inline-flex;
          align-items: center;
          gap: 0.7rem;
          text-decoration: none;
          cursor: pointer;
          margin-right: 1.25rem;
          padding: 0;
          flex-shrink: 0;
        }
        .aarav-logo-badge {
          width: 42px;
          height: 42px;
          border-radius: 7px;
          background: #ffffff;
          padding: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.18);
          flex-shrink: 0;
        }
        .aarav-logo-badge img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
        }
        .aarav-brand-text {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          line-height: 1.1;
          min-width: 0;
        }
        .aarav-brand-title {
          font-family: "Poppins", "Inter", sans-serif;
          font-size: 1.15rem;
          font-weight: 800;
          color: #ffffff;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          white-space: nowrap;
        }
        .aarav-brand-subtitle {
          font-family: "Inter", sans-serif;
          font-size: 0.8rem;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.82);
          letter-spacing: 0.2px;
          margin-top: 2px;
          white-space: nowrap;
        }

        /* Desktop Nav Links */
        .main-navbar .aarav-nav-list {
          gap: 0.2rem;
        }
        .main-navbar .aarav-nav-link {
          cursor: pointer;
          font-family: "Inter", sans-serif;
          font-size: 0.83rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.45px;
          color: #ffffff !important;
          background-color: transparent;
          text-decoration: none !important;
          padding: 0.45rem 0.72rem !important;
          border-radius: 5px;
          white-space: nowrap;
          transition: background-color 0.22s ease, color 0.22s ease;
        }
        .main-navbar .aarav-nav-link:hover {
          color: #00529e !important;
          background-color: #ffffff;
          text-decoration: none !important;
        }

        /* Right Action Area */
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        /* Notification Bell */
        @keyframes pulse-glow {
          0% { box-shadow: 0 0 0 0 rgba(255, 77, 79, 0.75); }
          70% { box-shadow: 0 0 0 7px rgba(255, 77, 79, 0); }
          100% { box-shadow: 0 0 0 0 rgba(255, 77, 79, 0); }
        }
        .notification-bell {
          position: relative;
          cursor: pointer;
          color: #ffffff;
          font-size: 1.25rem;
          padding: 0.3rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .notification-bell svg {
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .notification-bell:hover {
          color: #dbeeff;
        }
        .notification-bell:hover svg {
          transform: scale(1.08);
        }
        .notification-badge {
          position: absolute;
          top: 2px;
          right: 1px;
          background-color: #ff4d4f;
          border: 1.5px solid #00529e;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          animation: pulse-glow 2s infinite;
        }
        .notification-dropdown {
          position: absolute;
          top: 44px;
          right: -6px;
          width: 320px;
          background: #ffffff;
          border-radius: 10px;
          box-shadow: 0 12px 32px rgba(0, 28, 60, 0.22);
          z-index: 1050;
          overflow: hidden;
          border: 1px solid #e2e8f0;
          transform-origin: top right;
          animation: drop-in 0.2s ease-out forwards;
        }
        @keyframes drop-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }

        /* Action Buttons matching reference aesthetic */
        .btn-callback-nav {
          background: transparent;
          color: #ffffff;
          border: 1.5px solid rgba(255, 255, 255, 0.85);
          padding: 0.45rem 0.9rem;
          border-radius: 5px;
          font-family: "Inter", sans-serif;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.4px;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.22s ease;
        }
        .btn-callback-nav:hover {
          background: #ffffff;
          color: #00529e;
          border-color: #ffffff;
          transform: translateY(-1px);
        }

        .btn-admin-nav {
          background: #ffffff;
          color: #00529e;
          border: 1.5px solid #ffffff;
          padding: 0.45rem 1.05rem;
          border-radius: 5px;
          font-family: "Inter", sans-serif;
          font-size: 0.82rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.14);
          transition: all 0.22s ease;
        }
        .btn-admin-nav:hover {
          background: #eef6ff;
          color: #003c75;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        /* Compact desktop sizing for 992px - 1279px screens */
        @media (min-width: 992px) and (max-width: 1279.98px) {
          .aarav-brand {
            margin-right: 0.6rem;
            gap: 0.5rem;
          }
          .aarav-logo-badge {
            width: 36px;
            height: 36px;
          }
          .aarav-brand-title {
            font-size: 0.98rem;
          }
          .aarav-brand-subtitle {
            font-size: 0.58rem;
          }
          .main-navbar .aarav-nav-link {
            font-size: 0.74rem;
            padding: 0.4rem 0.45rem !important;
            letter-spacing: 0.25px;
          }
          .navbar-actions {
            gap: 0.45rem;
          }
          .btn-callback-nav,
          .btn-admin-nav {
            font-size: 0.72rem;
            padding: 0.38rem 0.65rem;
          }
        }

        /* Mobile & Tablet */
        @media (max-width: 991.98px) {
          .top-utility-bar {
            font-size: 0.72rem;
            padding: 0.28rem 0;
          }
          .top-utility-inner {
            justify-content: center;
            gap: 0.85rem;
          }
          .main-navbar {
            padding: 0.45rem 0;
            min-height: 58px;
          }
          .navbar-container-mobile {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            gap: 8px;
          }
          .mobile-right-controls {
            order: 2;
            display: flex;
            align-items: center;
            gap: 10px;
            flex-shrink: 0;
          }
          .mobile-right-controls .notification-bell {
            font-size: 1.2rem;
            padding: 0.25rem;
          }
          .mobile-right-controls .notification-dropdown {
            position: fixed;
            top: calc(var(--navbar-height, 92px) + 6px);
            right: 12px;
            left: 12px;
            width: calc(100vw - 24px);
            max-width: 360px;
            margin-left: auto;
            z-index: 1060;
          }
          .navbar-toggler {
            margin: 0 !important;
            border: 1.5px solid rgba(255, 255, 255, 0.75) !important;
            padding: 0.28rem 0.48rem;
            border-radius: 5px;
            flex-shrink: 0;
          }
          .navbar-toggler:focus {
            box-shadow: 0 0 0 0.2rem rgba(255, 255, 255, 0.25);
          }
          .aarav-brand {
            order: 1;
            margin: 0 !important;
            flex: 1;
            min-width: 0;
            gap: 0.55rem;
          }
          .aarav-logo-badge {
            width: 38px;
            height: 38px;
          }
          .aarav-brand-title {
            font-size: 0.98rem;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
          }
          .aarav-brand-subtitle {
            font-size: 0.6rem;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 100%;
          }
          .main-navbar .navbar-collapse {
            background: #004687;
            border-top: 1px solid rgba(255, 255, 255, 0.12);
            box-shadow: 0 10px 24px rgba(0, 28, 60, 0.35);
            padding: 0.9rem 1rem 1.1rem;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            width: 100%;
            z-index: 1000;
          }
          .main-navbar .aarav-nav-list {
            text-align: center;
            padding: 0.25rem 0 0.5rem;
            gap: 0.25rem;
          }
          .main-navbar .aarav-nav-link {
            display: block;
            padding: 0.65rem 1rem !important;
          }
        }
      `}</style>

      <header
        ref={headerRef}
        className={`site-header ${scrolled ? 'header-scrolled' : ''}`}
      >
        {/* Top Utility Bar */}
        <div className="top-utility-bar">
          <div className="container-fluid px-3 px-lg-4">
            <div className="top-utility-inner">
              <a href="tel:+919540772241" className="top-utility-link">
                <FaPhoneAlt />
                <span>+91 9540772241</span>
              </a>
              <a href="mailto:Aaravacademy10@gmail.com" className="top-utility-link">
                <FaEnvelope />
                <span>Aaravacademy10@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav className="navbar navbar-expand-lg navbar-dark main-navbar">
          <div className="container-fluid px-3 px-lg-4">
            <div className="navbar-container-mobile d-lg-flex d-flex align-items-center justify-content-between w-100">
              <div className="mobile-right-controls d-lg-none" ref={mobileDropdownRef}>
                {/* Mobile Notification Bell beside Hamburger */}
                <div
                  className="notification-bell"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsDropdownOpen((prev) => !prev);
                  }}
                  title="Notifications"
                  role="button"
                  aria-label="Notifications"
                >
                  <FaRegBell />
                  {notifications.length > 0 && <div className="notification-badge"></div>}
                </div>

                {isDropdownOpen && (
                  <div className="notification-dropdown" onClick={(e) => e.stopPropagation()}>
                    <div
                      style={{
                        padding: '12px 16px',
                        backgroundColor: '#f8f9fa',
                        borderBottom: '1px solid #eaeaea',
                        fontWeight: 'bold',
                        fontSize: '0.95rem',
                        color: '#003c75',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>Notifications</span>
                      <button
                        type="button"
                        onClick={() => setIsDropdownOpen(false)}
                        aria-label="Close notifications"
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#64748b',
                          fontSize: '1.15rem',
                          lineHeight: 1,
                          padding: '0 4px',
                          cursor: 'pointer',
                        }}
                      >
                        &times;
                      </button>
                    </div>
                    <div style={{ maxHeight: '320px', overflowY: 'auto' }}>
                      {notifications.length === 0 ? (
                        <div style={{ padding: '24px 18px', textAlign: 'center', color: '#888', fontSize: '0.88rem' }}>
                          No new notifications
                        </div>
                      ) : (
                        notifications.map(notif => (
                          <div key={notif._id} style={{ padding: '12px 16px', borderBottom: '1px solid #f1f5f9', textAlign: 'left' }}>
                            <h6 style={{ margin: '0 0 4px 0', fontSize: '0.9rem', fontWeight: 'bold', color: '#00529e' }}>{notif.title}</h6>
                            <p style={{ margin: 0, fontSize: '0.82rem', color: '#555', lineHeight: '1.4' }}>{notif.message}</p>
                            <small style={{ display: 'block', marginTop: '5px', fontSize: '0.72rem', color: '#999' }}>
                              {new Date(notif.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}

                <button
                  className="navbar-toggler"
                  type="button"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    setMobileMenuOpen(!mobileMenuOpen);
                  }}
                  aria-controls="navbarNav"
                  aria-expanded={mobileMenuOpen}
                  aria-label="Toggle navigation"
                >
                  <span className="navbar-toggler-icon"></span>
                </button>
              </div>

              <a
                className="navbar-brand aarav-brand"
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  if (currentView !== 'home' && typeof onNavigate === 'function') {
                    onNavigate('home');
                  } else {
                    scrollToSection('home');
                  }
                }}
              >
                <div className="aarav-logo-badge">
                  <img src={logoImg} alt="Aarav Academy Logo" />
                </div>
                <div className="aarav-brand-text">
                  <span className="aarav-brand-title">Aarav Academy</span>
                  <span className="aarav-brand-subtitle">(A unit of Aarav Student Hub)</span>
                </div>
              </a>

              <div className={`collapse navbar-collapse ${mobileMenuOpen ? 'show' : ''}`} id="navbarNav">
                <ul className="navbar-nav mx-auto align-items-lg-center aarav-nav-list">
                  {navItems.map((item) => (
                    <li className="nav-item" key={item.id}>
                      <a
                        className={`nav-link aarav-nav-link ${currentView === item.id ? 'active-nav' : ''}`}
                        onClick={() => {
                          setMobileMenuOpen(false);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                          if (typeof onNavigate === 'function') {
                            setTimeout(() => {
                              onNavigate(item.id);
                            }, 300);
                          }
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}

                  {/* Action Buttons - Inside Menu for Mobile */}
                  <li className="nav-item d-lg-none mt-3 d-flex flex-column gap-2">
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigate('admin');
                      }}
                      className="btn-admin-nav w-100"
                    >
                      Admin Login
                    </button>
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        if (currentView !== 'home') {
                          onNavigate('home');
                          setTimeout(() => {
                            scrollToSection('contact');
                          }, 500);
                        } else {
                          scrollToSection('contact');
                        }
                      }}
                      className="btn-callback-nav w-100"
                    >
                      Request a Callback
                    </button>
                  </li>
                </ul>

                {/* Right Actions - Desktop */}
                <div className="d-none d-lg-flex align-items-center navbar-actions" ref={dropdownRef}>
                  {/* Notification Bell */}
                  <div
                    className="notification-bell"
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    title="Notifications"
                  >
                    <FaRegBell />
                    {notifications.length > 0 && <div className="notification-badge"></div>}

                    {isDropdownOpen && (
                      <div className="notification-dropdown" onClick={(e) => e.stopPropagation()}>
                        <div style={{ padding: '14px 18px', backgroundColor: '#f8f9fa', borderBottom: '1px solid #eaeaea', fontWeight: 'bold', color: '#003c75' }}>
                          Notifications
                        </div>
                        <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                          {notifications.length === 0 ? (
                            <div style={{ padding: '28px 20px', textAlign: 'center', color: '#888', fontSize: '0.9rem' }}>
                              No new notifications
                            </div>
                          ) : (
                            notifications.map(notif => (
                              <div key={notif._id} style={{ padding: '14px 18px', borderBottom: '1px solid #f1f5f9', textAlign: 'left' }}>
                                <h6 style={{ margin: '0 0 4px 0', fontSize: '0.92rem', fontWeight: 'bold', color: '#00529e' }}>{notif.title}</h6>
                                <p style={{ margin: 0, fontSize: '0.84rem', color: '#555', lineHeight: '1.4' }}>{notif.message}</p>
                                <small style={{ display: 'block', marginTop: '6px', fontSize: '0.74rem', color: '#999' }}>
                                  {new Date(notif.createdAt).toLocaleDateString()}
                                </small>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Request Callback Button */}
                  <button
                    onClick={() => {
                      if (currentView !== 'home') {
                        onNavigate('home');
                        setTimeout(() => {
                          scrollToSection('contact');
                        }, 500);
                      } else {
                        scrollToSection('contact');
                      }
                    }}
                    className="btn-callback-nav"
                  >
                    Request a Callback
                  </button>

                  {/* Admin Login Button */}
                  <button
                    onClick={() => onNavigate('admin')}
                    className="btn-admin-nav"
                  >
                    Admin Login
                  </button>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Navbar;
