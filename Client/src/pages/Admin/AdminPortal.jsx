import React, { useState } from 'react';
import { FaLock, FaBell, FaSignOutAlt, FaFolderOpen, FaEye, FaEyeSlash, FaArrowLeft, FaEnvelope, FaBookOpen, FaAward, FaShieldAlt } from 'react-icons/fa';
import { ManageResources } from './ManageResources';
import { ManageNotifications } from './ManageNotifications';
import { ManageVideos } from './ManageVideos';
import { ManageAchievers } from './ManageAchievers';
import { FaYoutube, FaUserGraduate } from 'react-icons/fa';
import { API_URL } from "../../config.js";
import logoImg from '../../assets/logo/logo_nobg.png';

export const AdminPortal = ({ onBackToHome }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => sessionStorage.getItem('adminAuth') === 'true');
  const [email, setEmail] = useState(() => sessionStorage.getItem('adminEmail') || '');
  const [password, setPassword] = useState(() => sessionStorage.getItem('adminPassword') || '');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  
  const [activeTab, setActiveTab] = useState('resources');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // 'resources', 'notifications'

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${API_URL}/api/auth`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.success) {
        setIsAuthenticated(true);
        sessionStorage.setItem('adminAuth', 'true');
        sessionStorage.setItem('adminEmail', email);
        sessionStorage.setItem('adminPassword', password);
        setError('');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Cannot connect to server. Ensure backend is running.');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login-page">
        <style>{`
          .admin-login-page {
            min-height: 100vh;
            width: 100%;
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 5rem 1.25rem 2.5rem;
            background: linear-gradient(135deg, #00264d 0%, #003c75 38%, #00529e 72%, #1971c2 100%);
            font-family: "Inter", sans-serif;
          }

          /* Subtle dot-grid pattern */
          .admin-login-grid {
            position: absolute;
            inset: 0;
            background-image: radial-gradient(rgba(255, 255, 255, 0.13) 1px, transparent 1px);
            background-size: 28px 28px;
            pointer-events: none;
            z-index: 0;
          }

          /* Ambient glowing orbs */
          .admin-bg-orb {
            position: absolute;
            border-radius: 50%;
            filter: blur(70px);
            pointer-events: none;
            z-index: 0;
            animation: orbDrift 14s ease-in-out infinite alternate;
          }
          .admin-bg-orb-1 {
            width: 440px;
            height: 440px;
            top: -120px;
            left: -100px;
            background: radial-gradient(circle, rgba(56, 189, 248, 0.38) 0%, rgba(56, 189, 248, 0) 70%);
          }
          .admin-bg-orb-2 {
            width: 500px;
            height: 500px;
            bottom: -160px;
            right: -120px;
            background: radial-gradient(circle, rgba(96, 165, 250, 0.35) 0%, rgba(30, 64, 175, 0) 70%);
            animation-delay: -5s;
          }
          .admin-bg-orb-3 {
            width: 300px;
            height: 300px;
            top: 42%;
            right: 12%;
            background: radial-gradient(circle, rgba(147, 197, 253, 0.2) 0%, rgba(147, 197, 253, 0) 70%);
            animation-delay: -9s;
          }

          /* Decorative geometric rings */
          .admin-bg-ring {
            position: absolute;
            border-radius: 50%;
            border: 1.5px solid rgba(255, 255, 255, 0.1);
            pointer-events: none;
            z-index: 0;
          }
          .admin-bg-ring-1 {
            width: 520px;
            height: 520px;
            top: -200px;
            right: -140px;
          }
          .admin-bg-ring-2 {
            width: 380px;
            height: 380px;
            bottom: -140px;
            left: -90px;
            border-color: rgba(255, 255, 255, 0.08);
          }

          /* Faint floating academic watermark icons */
          .admin-bg-icon {
            position: absolute;
            color: rgba(255, 255, 255, 0.06);
            pointer-events: none;
            z-index: 0;
          }

          @keyframes orbDrift {
            0% { transform: translate(0, 0) scale(1); }
            100% { transform: translate(28px, 22px) scale(1.08); }
          }

          /* Glassmorphic Back Button */
          .admin-back-btn {
            position: absolute;
            top: 24px;
            left: 28px;
            z-index: 10;
            display: inline-flex;
            align-items: center;
            gap: 0.55rem;
            padding: 0.58rem 1.15rem;
            border-radius: 50px;
            background: rgba(255, 255, 255, 0.14);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            border: 1px solid rgba(255, 255, 255, 0.28);
            color: #ffffff;
            font-size: 0.9rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.25s ease;
            box-shadow: 0 4px 16px rgba(0, 20, 50, 0.18);
          }
          .admin-back-btn:hover {
            background: #ffffff;
            color: #00529e;
            transform: translateY(-2px);
            box-shadow: 0 8px 22px rgba(0, 20, 50, 0.28);
          }

          /* Login Card */
          .admin-login-card {
            position: relative;
            z-index: 2;
            max-width: 430px;
            width: 100%;
            background: rgba(255, 255, 255, 0.97);
            border-radius: 22px;
            box-shadow: 0 24px 60px rgba(0, 22, 54, 0.42), 0 0 0 1px rgba(255, 255, 255, 0.35);
            overflow: hidden;
            animation: cardFadeUp 0.45s ease-out;
          }
          .admin-card-body {
            padding: 2.5rem 2.25rem 2.25rem;
          }

          .admin-logo-wrap {
            position: relative;
            width: 80px;
            height: 80px;
            margin: 0.9rem auto 0;
            border-radius: 18px;
            background: #ffffff;
            border: 2px solid #00264d;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 10px;
            box-shadow: 0 6px 16px rgba(0, 38, 77, 0.14);
          }
          .admin-logo-wrap img {
            width: 100%;
            height: 100%;
            object-fit: contain;
          }

          .admin-input-group {
            position: relative;
            margin-bottom: 1rem;
          }
          .admin-input-icon {
            position: absolute;
            left: 15px;
            top: 50%;
            transform: translateY(-50%);
            color: #7b93b0;
            font-size: 0.95rem;
            pointer-events: none;
            transition: color 0.2s ease;
          }
          .admin-input-field {
            width: 100%;
            padding: 0.82rem 1rem 0.82rem 2.75rem;
            font-size: 0.96rem;
            border: 1.5px solid #dbe4f0;
            border-radius: 12px;
            background: #f8fafd;
            color: #1e293b;
            outline: none;
            transition: all 0.2s ease;
          }
          .admin-input-field:focus {
            border-color: #00529e;
            background: #ffffff;
            box-shadow: 0 0 0 4px rgba(0, 82, 158, 0.12);
          }
          .admin-input-group:focus-within .admin-input-icon {
            color: #00529e;
          }

          .admin-submit-btn {
            width: 100%;
            padding: 0.85rem 1.25rem;
            border: none;
            border-radius: 12px;
            background: linear-gradient(135deg, #00529e 0%, #003c75 100%);
            color: #ffffff;
            font-size: 1rem;
            font-weight: 700;
            letter-spacing: 0.4px;
            cursor: pointer;
            box-shadow: 0 8px 20px rgba(0, 60, 117, 0.32);
            transition: all 0.25s ease;
          }
          .admin-submit-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 12px 26px rgba(0, 60, 117, 0.42);
            background: linear-gradient(135deg, #0060b8 0%, #004687 100%);
          }
          .admin-submit-btn:active {
            transform: translateY(0);
          }

          @keyframes cardFadeUp {
            from { opacity: 0; transform: translateY(18px); }
            to { opacity: 1; transform: translateY(0); }
          }

          @media (max-width: 575.98px) {
            .admin-back-btn {
              top: 16px;
              left: 16px;
              padding: 0.5rem 0.95rem;
              font-size: 0.84rem;
            }
            .admin-card-body {
              padding: 2rem 1.4rem 1.85rem;
            }
          }
        `}</style>

        {/* Background layers */}
        <div className="admin-login-grid" />
        <div className="admin-bg-orb admin-bg-orb-1" />
        <div className="admin-bg-orb admin-bg-orb-2" />
        <div className="admin-bg-orb admin-bg-orb-3" />
        <div className="admin-bg-ring admin-bg-ring-1" />
        <div className="admin-bg-ring admin-bg-ring-2" />

        {/* Decorative academic watermarks */}
        <FaUserGraduate className="admin-bg-icon" style={{ top: '16%', left: '10%', fontSize: '6rem', transform: 'rotate(-14deg)' }} />
        <FaBookOpen className="admin-bg-icon" style={{ bottom: '15%', left: '13%', fontSize: '5.5rem', transform: 'rotate(12deg)' }} />
        <FaAward className="admin-bg-icon" style={{ top: '20%', right: '11%', fontSize: '5.5rem', transform: 'rotate(16deg)' }} />
        <FaShieldAlt className="admin-bg-icon" style={{ bottom: '14%', right: '12%', fontSize: '5.2rem', transform: 'rotate(-10deg)' }} />

        <button
          type="button"
          className="admin-back-btn"
          onClick={() => onBackToHome()}
          title="Back to Home"
        >
          <FaArrowLeft />
          <span>Back to Home</span>
        </button>

        <div className="admin-login-card">
          <div className="admin-card-body">
            <div className="text-center mb-4">
              <h2
                className="fw-bold mb-0"
                style={{
                  color: '#00264d',
                  fontSize: '1.65rem',
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase'
                }}
              >
                Aarav Academy
              </h2>
              <div className="admin-logo-wrap">
                <img src={logoImg} alt="Aarav Academy Logo" />
              </div>
            </div>

            <form onSubmit={handleLogin}>
              <div className="admin-input-group">
                <FaEnvelope className="admin-input-icon" />
                <input
                  type="email"
                  className="admin-input-field"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="admin-input-group">
                <FaLock className="admin-input-icon" />
                <input
                  type={showPassword ? "text" : "password"}
                  className="admin-input-field"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingRight: '45px' }}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  style={{
                    position: 'absolute',
                    right: '14px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: '#64748b',
                    cursor: 'pointer',
                    padding: '4px'
                  }}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {error && (
                <div className="alert alert-danger py-2 px-3 text-center mb-3" style={{ borderRadius: '10px', fontSize: '0.88rem' }}>
                  {error}
                </div>
              )}
              <button type="submit" className="admin-submit-btn mt-1">
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f8f9fc', flexDirection: 'column' }}>
      <style>{`
        .admin-sidebar {
          width: 280px;
          background: linear-gradient(180deg, #1e3c72 0%, #2a5298 100%);
          color: white;
          display: flex;
          flex-direction: column;
          box-shadow: 4px 0 15px rgba(0,0,0,0.1);
          z-index: 1050;
          transition: transform 0.3s ease-in-out;
          height: 100vh;
        }
        .admin-main-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
        }
        .admin-mobile-header {
          display: none;
        }
        .admin-desktop-header {
          display: flex;
        }
        @media (max-width: 991.98px) {
          .admin-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            transform: ${isSidebarOpen ? 'translateX(0)' : 'translateX(-100%)'};
          }
          .admin-mobile-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 15px 20px;
            background: white;
            box-shadow: 0 2px 10px rgba(0,0,0,0.05);
            z-index: 1040;
          }
          .admin-desktop-header {
            display: none !important;
          }
          .admin-content-pad {
            padding: 20px !important;
          }
        }
        @media (min-width: 992px) {
          .admin-layout-wrapper {
            display: flex;
            flex: 1;
          }
        }
      `}</style>

      {/* Mobile Header */}
      <div className="admin-mobile-header">
        <div className="d-flex align-items-center">
          <button 
            className="btn me-3" 
            onClick={() => setIsSidebarOpen(true)}
            style={{ background: '#276eb9', color: 'white', border: 'none', padding: '8px 12px', borderRadius: '8px' }}
          >
            ☰
          </button>
          <h5 className="mb-0 fw-bold" style={{ color: '#276eb9' }}>Admin Panel</h5>
        </div>
      </div>
      
      <div className="admin-layout-wrapper" style={{ flex: 1, display: 'flex', flexDirection: 'row' }}>

      
      {/* Sidebar */}
      {/* Mobile Overlay */}
      {isSidebarOpen && <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1045 }} onClick={() => setIsSidebarOpen(false)} />}
      <div className="admin-sidebar">
        <div style={{ padding: '25px 20px', borderBottom: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center' }}>
          <button 
            type="button"
            onClick={() => onBackToHome()}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              color: 'white',
              borderRadius: '10px',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '15px',
              cursor: 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.25)'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'translateY(0)'; }}
            title="Back to Website"
          >
            <FaArrowLeft />
          </button>
          <div>
            <h5 className="mb-0 fw-bold" style={{ letterSpacing: '0.5px' }}>Admin Panel</h5>
            <button className="d-lg-none btn btn-link text-white p-0 ms-4" onClick={() => setIsSidebarOpen(false)} style={{ fontSize: '1.5rem', textDecoration: 'none' }}>×</button>
            <small style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Aarav Academy</small>
          </div>
        </div>
        
        <div style={{ flex: 1, padding: '25px 15px' }}>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '15px', paddingLeft: '15px' }}>Menu</p>
          
          <button 
            className="btn w-100 text-start px-4 py-3 d-flex align-items-center mb-2"
            style={{ 
              backgroundColor: activeTab === 'notifications' ? 'rgba(255,255,255,0.2)' : 'transparent', 
              color: 'white', 
              border: 'none',
              borderRadius: '12px',
              fontWeight: activeTab === 'notifications' ? '600' : '400',
              transition: 'all 0.2s',
              boxShadow: activeTab === 'notifications' ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
            }}
            onClick={() => { setActiveTab('notifications'); setIsSidebarOpen(false); }}
            onMouseEnter={e => { if (activeTab !== 'notifications') e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { if (activeTab !== 'notifications') e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <FaBell className="me-3" style={{ fontSize: '1.1rem' }} /> Create Notification
          </button>
          
          <button 
            className="btn w-100 text-start px-4 py-3 d-flex align-items-center mb-2"
            style={{ 
              backgroundColor: activeTab === 'resources' ? 'rgba(255,255,255,0.2)' : 'transparent', 
              color: 'white', 
              border: 'none',
              borderRadius: '12px',
              fontWeight: activeTab === 'resources' ? '600' : '400',
              transition: 'all 0.2s',
              boxShadow: activeTab === 'resources' ? '0 4px 12px rgba(0,0,0,0.1)' : 'none'
            }}
            onClick={() => { setActiveTab('resources'); setIsSidebarOpen(false); }}
            onMouseEnter={e => { if (activeTab !== 'resources') e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { if (activeTab !== 'resources') e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <FaFolderOpen className="me-3" style={{ fontSize: '1.1rem' }} /> Manage Resources
          </button>

          <button 
            className="btn w-100 text-start px-4 py-3 d-flex align-items-center mb-4"
            style={{ 
              backgroundColor: activeTab === 'videos' ? 'rgba(255,255,255,0.2)' : 'transparent', 
              color: 'white', 
              border: 'none',
              borderRadius: '12px',
              fontWeight: activeTab === 'videos' ? '600' : '400',
              boxShadow: activeTab === 'videos' ? '0 4px 15px rgba(255, 0, 0, 0.3)' : 'none',
              transition: 'all 0.3s'
            }}
            onClick={() => { setActiveTab('videos'); setIsSidebarOpen(false); }}
            onMouseEnter={e => { if (activeTab !== 'videos') e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; }}
            onMouseLeave={e => { if (activeTab !== 'videos') e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            <FaYoutube className="me-3" style={{ fontSize: '1.2rem' }} /> Manage Videos
          </button>
          
          <button 
            className="btn w-100 text-start px-4 py-3 d-flex align-items-center mb-2"
            onClick={() => { setActiveTab('achievers'); setIsSidebarOpen(false); }}
            style={{ 
              backgroundColor: activeTab === 'achievers' ? 'rgba(255,255,255,0.2)' : 'transparent', 
              color: 'white', 
              border: 'none',
              borderRadius: '12px',
              fontWeight: activeTab === 'achievers' ? '600' : '400',
              boxShadow: activeTab === 'achievers' ? '0 4px 15px rgba(39, 110, 185, 0.3)' : 'none',
              transition: 'all 0.3s'
            }}
          >
            <FaUserGraduate className="me-3" style={{ fontSize: '1.2rem' }} /> Manage Achievers
          </button>

          <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', margin: '20px 0', padding: '0 15px' }}></div>

          <button 
            className="btn w-100 text-start px-4 py-3 d-flex align-items-center"
            style={{ 
              color: '#ffb3b3', 
              border: 'none', 
              backgroundColor: 'transparent',
              borderRadius: '12px',
              transition: 'all 0.2s'
            }}
            onClick={() => {
              setIsAuthenticated(false);
              sessionStorage.removeItem('adminAuth');
              sessionStorage.removeItem('adminEmail');
              sessionStorage.removeItem('adminPassword');
            }}
            onMouseEnter={e => { e.currentTarget.style.backgroundColor = 'rgba(255,100,100,0.1)'; e.currentTarget.style.color = '#ffcccc'; }}
            onMouseLeave={e => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = '#ffb3b3'; }}
          >
            <FaSignOutAlt className="me-3" style={{ fontSize: '1.1rem' }} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="admin-main-content">
        
        {/* Top Header */}
        <div className="admin-desktop-header" style={{ height: '80px', backgroundColor: 'white', borderBottom: '1px solid #f0f0f0', alignItems: 'center', padding: '0 40px', boxShadow: '0 2px 15px rgba(0,0,0,0.03)' }}>
          <h3 className="mb-0 fw-bold" style={{ color: '#333', letterSpacing: '-0.5px' }}>
            {activeTab === 'resources' && 'Resource Management'}
            {activeTab === 'notifications' && 'Notifications Management'}
            {activeTab === 'videos' && 'YouTube Videos Management'}
            {activeTab === 'achievers' && 'Achievers Management'}
          </h3>
        </div>

        {/* Dynamic Content */}
        <div className="admin-content-pad" style={{ padding: '40px', flex: 1, overflowY: 'auto', width: '100%', overflowX: 'hidden' }}>

          {activeTab === 'resources' && (
            <div className="card shadow-sm p-0" style={{ borderRadius: '20px', border: 'none', background: 'transparent' }}>
              <ManageResources email={email} password={password} />
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="card shadow-sm p-0" style={{ borderRadius: '20px', border: 'none', background: 'transparent' }}>
              <ManageNotifications email={email} password={password} />
            </div>
          )}

          {activeTab === 'videos' && (
            <div className="card shadow-sm p-0" style={{ borderRadius: '20px', border: 'none', background: 'transparent' }}>
              <ManageVideos email={email} password={password} />
            </div>
          )}

          {activeTab === 'achievers' && (
            <div className="card shadow-sm p-0" style={{ borderRadius: '20px', border: 'none', background: 'transparent' }}>
              <ManageAchievers email={email} password={password} />
            </div>
          )}

        </div>
      </div>
    </div>
  </div>
  );
};
