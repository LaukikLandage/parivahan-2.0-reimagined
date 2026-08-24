import React, { useState, useEffect } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { 
  ChevronDown, 
  ShieldCheck, 
  Car, 
  FileText, 
  User, 
  Menu, 
  X, 
  Home as HomeIcon, 
  HelpCircle,
  LayoutDashboard
} from 'lucide-react';

export const Header = () => {
  const { user, activeTab, setActiveTab } = useAppStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleNavClick = (tab) => {
    setActiveTab(tab);
    setMobileOpen(false);
    setProfileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Lock body scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  // Handle Escape key to close mobile drawer
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setProfileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <header className="main-header" style={{ position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="container header-container">
        
        {/* LEFT: Brand Logo & Emblem */}
        <a href="#" className="brand-wrapper" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
          <img src="/assets/emblem.svg" alt="Emblem of India" className="emblem-img" />
          <div className="brand-divider"></div>
          <img src="/assets/parivahan-logo.svg" alt="Parivahan 2.0" className="brand-logo-img" />
        </a>

        {/* CENTER: Navigation (centered desktop link layout) */}
        <nav className="main-nav">
          <button 
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
          >
            Home
          </button>
          <button 
            className={`nav-link ${activeTab === 'application' ? 'active' : ''}`}
            onClick={() => handleNavClick('application')}
          >
            Vehicle Services
          </button>
          <button 
            className={`nav-link ${activeTab === 'application' ? 'active' : ''}`}
            onClick={() => handleNavClick('application')}
          >
            Licence Services
          </button>
          <button 
            className={`nav-link ${activeTab === 'status' ? 'active' : ''}`}
            onClick={() => handleNavClick('status')}
          >
            Compliance
          </button>
          <button 
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavClick('dashboard')}
          >
            Dashboard
          </button>
        </nav>

        {/* RIGHT: User Profile & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ position: 'relative' }}>
            <button 
              className="profile-btn"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-expanded={profileOpen}
              aria-label="User profile menu"
            >
              <div className="avatar avatar-sm">{user.initials}</div>
              <span className="profile-name">{user.name}</span>
              <ChevronDown size={14} style={{ color: 'var(--color-text-secondary)' }} />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="dropdown fade-in">
                <div className="dropdown-header">
                  <strong style={{ fontSize: '0.875rem', color: 'var(--color-navy-950)' }}>{user.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{user.location} • Citizen</div>
                </div>
                <button onClick={() => handleNavClick('dashboard')} className="dropdown-item">
                  <ShieldCheck size={16} />
                  <span>Dashboard</span>
                </button>
                <button onClick={() => handleNavClick('status')} className="dropdown-item">
                  <FileText size={16} />
                  <span>My Applications</span>
                </button>
                <button onClick={() => handleNavClick('vehicle')} className="dropdown-item">
                  <Car size={16} />
                  <span>My Vehicles</span>
                </button>
                <div className="dropdown-divider"></div>
                <button onClick={() => handleNavClick('profile')} className="dropdown-item">
                  <User size={16} />
                  <span>Profile Settings</span>
                </button>
              </div>
            )}
          </div>

          {/* Hamburger Mobile Menu Toggle Button */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle main menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div 
          style={{
            position: 'fixed',
            top: '74px', // aligned with bottom of header
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(11, 16, 38, 0.4)',
            backdropFilter: 'blur(2px)',
            zIndex: 90
          }}
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer (Clean bottom-sheet style or slide-down) */}
      {mobileOpen && (
        <div 
          className="mobile-drawer" 
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            zIndex: 99,
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-md)',
            padding: 'var(--sp-4) var(--sp-6)'
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <button onClick={() => handleNavClick('home')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <HomeIcon size={18} />
              <span>Home</span>
            </button>
            <button onClick={() => handleNavClick('application')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <Car size={18} />
              <span>Vehicle Services</span>
            </button>
            <button onClick={() => handleNavClick('application')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <FileText size={18} />
              <span>Licence Services</span>
            </button>
            <button onClick={() => handleNavClick('status')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <ShieldCheck size={18} />
              <span>Compliance</span>
            </button>
            <button onClick={() => handleNavClick('dashboard')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            <div className="dropdown-divider" style={{ margin: 'var(--sp-2) 0' }}></div>
            <button onClick={() => handleNavClick('profile')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <User size={18} />
              <span>My Profile ({user.name})</span>
            </button>
            <button onClick={() => handleNavClick('home')} className="mobile-nav-link" style={{ minHeight: '48px' }}>
              <HelpCircle size={18} />
              <span>Help & Support</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
