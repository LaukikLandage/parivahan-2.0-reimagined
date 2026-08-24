import React, { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { ChevronDown, ShieldCheck, Car, FileText, User, Menu, X } from 'lucide-react';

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

  return (
    <header className="main-header">
      <div className="container header-container">
        {/* Brand Logo & Emblem (Compact Alignment) */}
        <a href="#" className="brand-wrapper" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }}>
          <img src="/assets/emblem.svg" alt="Emblem of India" className="emblem-img" />
          <div className="brand-divider"></div>
          <img src="/assets/parivahan-logo.svg" alt="Parivahan 2.0" className="brand-logo-img" />
        </a>

        {/* Text Link Desktop Navigation */}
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

        {/* User Account / Profile Menu (Primary User: Laukik Landage) */}
        <div style={{ position: 'relative' }}>
          <button 
            className="btn btn-secondary btn-sm"
            onClick={() => setProfileOpen(!profileOpen)}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '5px 12px', borderRadius: 'var(--radius-full)' }}
          >
            <div style={{ width: '26px', height: '26px', borderRadius: '50%', backgroundColor: 'var(--color-navy-900)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '800', fontSize: '0.75rem' }}>
              {user.initials}
            </div>
            <span style={{ fontWeight: 600, color: 'var(--color-navy-900)' }}>{user.name}</span>
            <ChevronDown size={14} style={{ color: 'var(--color-text-secondary)' }} />
          </button>

          {/* User Menu Dropdown */}
          {profileOpen && (
            <div style={{ position: 'absolute', top: '120%', right: 0, width: '240px', backgroundColor: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)', padding: '8px', zIndex: 1000 }} className="fade-in">
              <div style={{ padding: '8px 12px', borderBottom: '1px solid var(--color-border)', marginBottom: '4px' }}>
                <strong style={{ fontSize: '0.9rem', color: 'var(--color-navy-900)' }}>{user.name}</strong>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{user.location} • Citizen Wallet</div>
              </div>
              <button onClick={() => handleNavClick('dashboard')} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>
                <ShieldCheck size={16} /> My Dashboard
              </button>
              <button onClick={() => handleNavClick('vehicle')} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>
                <Car size={16} /> My Vehicles ({user.primaryVehicle})
              </button>
              <button onClick={() => handleNavClick('status')} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-primary)' }}>
                <FileText size={16} /> My Applications ({user.primaryApplication})
              </button>
              <button onClick={() => handleNavClick('profile')} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', background: 'transparent', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--color-text-primary)', borderTop: '1px solid var(--color-border)', marginTop: '4px' }}>
                <User size={16} /> Profile & Settings
              </button>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation"
            style={{ marginLeft: '8px' }}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div style={{ backgroundColor: '#FFFFFF', borderBottom: '2px solid var(--color-primary)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)', fontWeight: '700' }}>
            Hello, {user.name} ({user.location})
          </div>
          <button onClick={() => handleNavClick('home')} className="nav-link" style={{ textAlign: 'left' }}>Home</button>
          <button onClick={() => handleNavClick('dashboard')} className="nav-link" style={{ textAlign: 'left' }}>My Dashboard</button>
          <button onClick={() => handleNavClick('application')} className="nav-link" style={{ textAlign: 'left' }}>Vehicle Services</button>
          <button onClick={() => handleNavClick('status')} className="nav-link" style={{ textAlign: 'left' }}>Track Application</button>
          <button onClick={() => handleNavClick('challan')} className="nav-link" style={{ textAlign: 'left' }}>Pay Challan</button>
          <button onClick={() => handleNavClick('profile')} className="nav-link" style={{ textAlign: 'left' }}>Citizen Profile</button>
        </div>
      )}
    </header>
  );
};
