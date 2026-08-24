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

  // Lock body scroll when mobile menu is open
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

  // Handle Escape key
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
    <header className="main-navbar">
      <div className="navbar-container">
        
        {/* BRANDING GROUP: Emblem + Parivahan Logo */}
        <a 
          href="#" 
          className="navbar-brand" 
          onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}
        >
          <img 
            src="/assets/emblem.svg" 
            alt="Government of India Emblem" 
            className="navbar-emblem" 
          />
          <img 
            src="/assets/parivahan-logo.svg" 
            alt="Parivahan 2.0" 
            className="navbar-logo" 
          />
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="navbar-navigation">
          <button 
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('home')}
            aria-current={activeTab === 'home' ? 'page' : undefined}
          >
            Home
          </button>
          <button 
            className={`nav-link ${activeTab === 'application' ? 'active' : ''}`}
            onClick={() => handleNavClick('application')}
            aria-current={activeTab === 'application' ? 'page' : undefined}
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
            aria-current={activeTab === 'status' ? 'page' : undefined}
          >
            Compliance
          </button>
          <button 
            className={`nav-link ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => handleNavClick('dashboard')}
            aria-current={activeTab === 'dashboard' ? 'page' : undefined}
          >
            Dashboard
          </button>
        </nav>

        {/* ACTIONS: Profile + Mobile Menu Button */}
        <div className="navbar-actions">
          <div style={{ position: 'relative' }}>
            <button 
              className="navbar-profile-btn"
              onClick={() => setProfileOpen(!profileOpen)}
              aria-expanded={profileOpen}
              aria-label="User account menu"
            >
              <div className="navbar-avatar">{user.initials}</div>
              <span className="navbar-profile-name">{user.name}</span>
              <ChevronDown size={14} style={{ color: '#667085', flexShrink: 0 }} />
            </button>

            {/* Profile Dropdown */}
            {profileOpen && (
              <div className="dropdown fade-in">
                <div className="dropdown-header">
                  <strong style={{ fontSize: '0.875rem', color: '#0B1026' }}>{user.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: '#667085' }}>{user.location} • Citizen</div>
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

          {/* Mobile Menu Button */}
          <button 
            className="navbar-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div 
          className="mobile-backdrop"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="mobile-drawer">
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <button onClick={() => handleNavClick('home')} className="mobile-drawer-item">
              <HomeIcon size={18} />
              <span>Home</span>
            </button>
            <button onClick={() => handleNavClick('application')} className="mobile-drawer-item">
              <Car size={18} />
              <span>Vehicle Services</span>
            </button>
            <button onClick={() => handleNavClick('application')} className="mobile-drawer-item">
              <FileText size={18} />
              <span>Licence Services</span>
            </button>
            <button onClick={() => handleNavClick('status')} className="mobile-drawer-item">
              <ShieldCheck size={18} />
              <span>Compliance</span>
            </button>
            <button onClick={() => handleNavClick('dashboard')} className="mobile-drawer-item">
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            <div className="dropdown-divider" style={{ margin: '8px 0' }}></div>
            <button onClick={() => handleNavClick('profile')} className="mobile-drawer-item">
              <User size={18} />
              <span>My Profile ({user.name})</span>
            </button>
            <button onClick={() => handleNavClick('home')} className="mobile-drawer-item">
              <HelpCircle size={18} />
              <span>Help & Support</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
