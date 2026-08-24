import React from 'react';
import { UnifiedSearch } from '../components/common/UnifiedSearch';
import { AlertBanner } from '../components/common/AlertBanner';
import { ServiceGrid } from '../components/services/ServiceGrid';
import { useAppStore } from '../store/useAppStore';
import { CarFront, ArrowRight, ShieldCheck, Clock } from 'lucide-react';
import { MOCK_DATA } from '../data/mockData';

export const Home = () => {
  const { user, setActiveTab } = useAppStore();
  const activeApp = MOCK_DATA.applications["TO-2026-001245"];
  const vehicle = MOCK_DATA.vehicles["MH12AB1234"];

  return (
    <div className="fade-in">
      {/* Compact Service Hero */}
      <section className="hero-section">
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <span className="badge badge-navy" style={{ marginBottom: '12px' }}>PARIVAHAN 2.0 CITIZEN PORTAL</span>
            <h1 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 800, color: 'var(--color-navy-950)', marginBottom: '8px', lineHeight: 1.2 }}>
              What do you need to do today?
            </h1>
            <p style={{ marginBottom: '24px', fontSize: '1.05rem', color: 'var(--color-text-secondary)' }}>
              Access vehicle, driving licence and transport services from one place.
            </p>

            <UnifiedSearch />
          </div>
        </div>
      </section>

      <div className="container" style={{ marginTop: '32px' }}>
        
        {/* Popular Services Section */}
        <section style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
            <div>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--color-navy-900)' }}>Popular Services</h2>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Start with the service you need</p>
            </div>
            <button className="btn btn-sm btn-secondary" onClick={() => setActiveTab('application')}>View All Services →</button>
          </div>

          <ServiceGrid />
        </section>

        {/* Important Notice */}
        <AlertBanner />

        {/* Laukik's Active Services & Personalization */}
        <section style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '24px', marginBottom: '40px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <span className="badge badge-success" style={{ marginBottom: '4px' }}>LOGGED IN CITIZEN</span>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--color-navy-900)' }}>Your Active Services ({user.name})</h3>
            </div>
            <button className="btn btn-sm btn-secondary" onClick={() => setActiveTab('dashboard')}>Go to Full Dashboard →</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {/* Registered Vehicle */}
            <div style={{ background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>REGISTERED VEHICLE</span>
                <span className="badge badge-success">ACTIVE</span>
              </div>
              <strong style={{ fontSize: '1.1rem', color: 'var(--color-navy-950)' }}>{vehicle.regNumber}</strong>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{vehicle.makerModel}</p>
              <button className="btn btn-sm btn-secondary" style={{ width: '100%', marginTop: '12px' }} onClick={() => setActiveTab('vehicle')}>View Digital RC</button>
            </div>

            {/* Active Application */}
            <div style={{ background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 600 }}>ACTIVE APPLICATION</span>
                <span className="badge badge-warning">APPOINTMENT PENDING</span>
              </div>
              <strong style={{ fontSize: '1.1rem', color: 'var(--color-navy-950)' }}>{activeApp.appNumber}</strong>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{activeApp.serviceName}</p>
              <button className="btn btn-sm btn-primary" style={{ width: '100%', marginTop: '12px' }} onClick={() => setActiveTab('status')}>Track Journey Line →</button>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '32px', marginBottom: '48px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <span className="badge badge-info" style={{ marginBottom: '8px' }}>CITIZEN UX PRINCIPLE</span>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--color-navy-900)' }}>How Parivahan 2.0 Works</h2>
            <p style={{ color: 'var(--color-text-secondary)', maxWidth: '540px', margin: '8px auto 0 auto', fontSize: '0.9rem' }}>
              Redesigned around citizen intent, eliminating confusing department silos.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-blue-100)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.15rem', fontWeight: 800, margin: '0 auto 16px auto' }}>1</div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>1. Choose a Service</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Select what you need directly without knowing complex internal codes.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-blue-100)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.15rem', fontWeight: 800, margin: '0 auto 16px auto' }}>2</div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>2. Guided Details</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Step-by-step progressive forms with draft saving and instant document check.</p>
            </div>
            <div style={{ textAlign: 'center', padding: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--color-blue-100)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyCenter: 'center', fontSize: '1.15rem', fontWeight: 800, margin: '0 auto 16px auto' }}>3</div>
              <h3 style={{ fontSize: '1.05rem', marginBottom: '8px' }}>3. Track Progress</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Follow your application stage-by-stage on the signature Journey Line.</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
