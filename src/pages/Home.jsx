import React from 'react';
import { UnifiedSearch } from '../components/common/UnifiedSearch';
import { AlertBanner } from '../components/common/AlertBanner';
import { ServiceGrid } from '../components/services/ServiceGrid';
import { HeroTransportVisual } from '../components/common/HeroTransportVisual';
import { useAppStore } from '../store/useAppStore';
import { CarFront, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { MOCK_DATA } from '../data/mockData';

export const Home = () => {
  const { user, setActiveTab } = useAppStore();
  const activeApp = MOCK_DATA.applications["TO-2026-001245"];
  const vehicle = MOCK_DATA.vehicles["MH12AB1234"];

  return (
    <div className="fade-in">
      {/* 2-Column Transport Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid-container">
            {/* Left Content Column */}
            <div className="hero-content-col">
              <span className="hero-eyebrow">PARIVAHAN 2.0 • CITIZEN SERVICE PORTAL</span>
              <h1 className="hero-heading">
                What do you need to do today?
              </h1>
              <p className="hero-sub">
                Access vehicle, driving licence and transport services from one place.
              </p>

              <UnifiedSearch />
            </div>

            {/* Right Transport Visual Column */}
            <div className="hero-visual-col">
              <HeroTransportVisual />
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: 'var(--sp-8)' }}>
        
        {/* Popular Services Section */}
        <section className="section-sm">
          <div className="section-header">
            <div>
              <h2 className="section-title">Popular Services</h2>
              <p className="section-sub">Start with the service you need</p>
            </div>
            <button className="btn btn-sm btn-secondary" onClick={() => setActiveTab('application')}>
              View All Services →
            </button>
          </div>

          <ServiceGrid />
        </section>

        {/* Important Notice */}
        <AlertBanner />

        {/* Laukik's Active Services & Personalization */}
        <section className="card" style={{ marginBottom: 'var(--sp-12)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-6)', flexWrap: 'wrap', gap: 'var(--sp-3)' }}>
            <div>
              <span className="badge badge-success" style={{ marginBottom: 'var(--sp-1)' }}>LOGGED IN CITIZEN</span>
              <h3 style={{ fontSize: 'var(--font-h3)', color: 'var(--color-navy-950)', fontWeight: 700 }}>Your Active Services</h3>
            </div>
            <button className="btn btn-sm btn-secondary" onClick={() => setActiveTab('dashboard')}>
              Go to Full Dashboard →
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--sp-4)' }}>
            {/* Registered Vehicle */}
            <div style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: 'var(--sp-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-2)' }}>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>REGISTERED VEHICLE</span>
                <span className="badge badge-success">ACTIVE</span>
              </div>
              <strong style={{ fontSize: 'var(--font-body-lg)', color: 'var(--color-navy-950)', display: 'block' }}>{vehicle.regNumber}</strong>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{vehicle.makerModel}</p>
              <button className="btn btn-sm btn-secondary" style={{ width: '100%', marginTop: 'var(--sp-3)' }} onClick={() => setActiveTab('vehicle')}>
                View Digital RC
              </button>
            </div>

            {/* Active Application */}
            <div style={{ background: 'var(--color-bg)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: 'var(--sp-4)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-2)' }}>
                <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>ACTIVE APPLICATION</span>
                <span className="badge badge-warning">APPOINTMENT PENDING</span>
              </div>
              <strong style={{ fontSize: 'var(--font-body-lg)', color: 'var(--color-navy-950)', display: 'block' }}>{activeApp.appNumber}</strong>
              <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{activeApp.serviceName}</p>
              <button className="btn btn-sm btn-primary" style={{ width: '100%', marginTop: 'var(--sp-3)' }} onClick={() => setActiveTab('status')}>
                Track Journey Line →
              </button>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="card" style={{ padding: 'var(--sp-8)', marginBottom: 'var(--sp-12)' }}>
          <div style={{ textAlign: 'center', marginBottom: 'var(--sp-8)' }}>
            <span className="badge badge-info" style={{ marginBottom: 'var(--sp-2)' }}>CITIZEN UX PRINCIPLE</span>
            <h2 className="section-title" style={{ textAlign: 'center' }}>How Parivahan 2.0 Works</h2>
            <p className="section-sub" style={{ maxWidth: '540px', margin: 'var(--sp-2) auto 0 auto', textAlign: 'center' }}>
              Redesigned around citizen intent, eliminating confusing department silos.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--sp-6)' }}>
            <div style={{ textAlign: 'center', padding: 'var(--sp-4)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-blue-tint)', color: 'var(--color-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', fontWeight: 800, margin: '0 auto var(--sp-4) auto' }}>1</div>
              <h3 style={{ fontSize: 'var(--font-body)', fontWeight: 700, marginBottom: 'var(--sp-2)' }}>1. Choose a Service</h3>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>Select what you need directly without knowing complex internal codes.</p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--sp-4)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-blue-tint)', color: 'var(--color-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', fontWeight: 800, margin: '0 auto var(--sp-4) auto' }}>2</div>
              <h3 style={{ fontSize: 'var(--font-body)', fontWeight: 700, marginBottom: 'var(--sp-2)' }}>2. Guided Details</h3>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>Step-by-step progressive forms with draft saving and instant document check.</p>
            </div>
            <div style={{ textAlign: 'center', padding: 'var(--sp-4)' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-blue-tint)', color: 'var(--color-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.15rem', fontWeight: 800, margin: '0 auto var(--sp-4) auto' }}>3</div>
              <h3 style={{ fontSize: 'var(--font-body)', fontWeight: 700, marginBottom: 'var(--sp-2)' }}>3. Track Progress</h3>
              <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>Follow your application stage-by-stage on the signature Journey Line.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
