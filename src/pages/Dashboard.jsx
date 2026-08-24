import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { MOCK_DATA } from '../data/mockData';
import { ShieldCheck, FileText, Car, AlertTriangle } from 'lucide-react';

export const Dashboard = () => {
  const { user, setActiveTab } = useAppStore();
  const vehicle = MOCK_DATA.vehicles["MH12AB1234"];
  const application = MOCK_DATA.applications["TO-2026-001245"];

  return (
    <div className="container fade-in" style={{ paddingTop: 'var(--sp-8)', paddingBottom: 'var(--sp-16)' }}>
      
      {/* Personalized Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--sp-4)', marginBottom: 'var(--sp-8)' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: 'var(--sp-2)' }}>CITIZEN PORTAL ACTIVE</span>
          <h2 style={{ fontSize: 'var(--font-h2)', color: 'var(--color-navy-950)', fontWeight: 800 }}>
            Good evening, {user.displayName}.
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-body)' }}>
            Here's what needs your attention.
          </p>
        </div>
        <div>
          <button className="btn btn-primary" onClick={() => setActiveTab('application')}>
            + New Service Request
          </button>
        </div>
      </div>

      {/* Attention Summary Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--sp-4)', marginBottom: 'var(--sp-8)' }}>
        <div className="card">
          <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', fontWeight: 700, letterSpacing: '0.04em' }}>ACTIONS REQUIRED</span>
          <h3 style={{ fontSize: '2rem', color: 'var(--color-warning)', margin: 'var(--sp-1) 0' }}>1</h3>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)' }}>Inspection appointment pending</p>
        </div>

        <div className="card">
          <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', fontWeight: 700, letterSpacing: '0.04em' }}>UPCOMING APPOINTMENTS</span>
          <h3 style={{ fontSize: '2rem', color: 'var(--color-blue)', margin: 'var(--sp-1) 0' }}>1</h3>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)' }}>26-Aug-2026 at Pune RTO</p>
        </div>

        <div className="card">
          <span style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', fontWeight: 700, letterSpacing: '0.04em' }}>REGISTERED DOCUMENTS</span>
          <h3 style={{ fontSize: '2rem', color: 'var(--color-navy-950)', margin: 'var(--sp-1) 0' }}>2</h3>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)' }}>Form 29 & Form 30 Verified</p>
        </div>
      </div>

      {/* Action Required Alert Banner */}
      <div className="alert alert-warning" style={{ marginBottom: 'var(--sp-8)', display: 'flex', gap: 'var(--sp-4)' }}>
        <div style={{ color: 'var(--color-warning)', flexShrink: 0 }}>
          <AlertTriangle size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--sp-3)' }}>
            <div>
              <h4 style={{ color: 'var(--color-warning)', fontSize: 'var(--font-sm)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Action Required: RTO Inspection</h4>
              <p style={{ color: 'var(--color-text-primary)', fontSize: 'var(--font-sm)', marginTop: '2px' }}>
                Your ownership transfer application (<strong>{application.appNumber}</strong>) requires physical vehicle inspection at <strong>MH-12 Pune RTO (Sangamwadi)</strong>.
              </p>
            </div>
            <button className="btn btn-sm btn-navy" onClick={() => setActiveTab('status')}>
              View Journey Line →
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Vehicle & Application Details */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--sp-6)' }}>
        
        {/* Vehicle Record Card */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-4)' }}>
            <h3 style={{ fontSize: 'var(--font-h3)', color: 'var(--color-navy-950)', fontWeight: 700 }}>Registered Vehicle</h3>
            <span className="badge badge-success">ACTIVE</span>
          </div>
          <strong style={{ fontSize: '1.5rem', color: 'var(--color-navy-950)', display: 'block', marginBottom: 'var(--sp-1)' }}>{vehicle.regNumber}</strong>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--sp-4)' }}>{vehicle.makerModel} ({vehicle.vehicleClass})</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--sp-3)', background: 'var(--color-bg)', padding: 'var(--sp-3)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--sp-4)' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>INSURANCE</span>
              <strong className="status-dot status-active" style={{ marginTop: '2px' }}>{vehicle.insurance.status}</strong>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>PUC EMISSION</span>
              <strong className="status-dot status-active" style={{ marginTop: '2px' }}>{vehicle.puc.status}</strong>
            </div>
          </div>

          <button className="btn btn-block btn-secondary" onClick={() => setActiveTab('vehicle')}>
            View Digital RC →
          </button>
        </div>

        {/* Active Application Journey Card */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--sp-4)' }}>
            <h3 style={{ fontSize: 'var(--font-h3)', color: 'var(--color-navy-950)', fontWeight: 700 }}>Active Application</h3>
            <span className="badge badge-warning">APPOINTMENT PENDING</span>
          </div>
          <strong style={{ fontSize: '1.25rem', color: 'var(--color-navy-950)', display: 'block', marginBottom: 'var(--sp-1)' }}>{application.appNumber}</strong>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--sp-4)' }}>{application.serviceName}</p>

          <div style={{ marginBottom: 'var(--sp-4)' }} className="timeline">
            {application.journeySteps.map((step, idx) => (
              <div key={idx} className={`timeline-item ${step.status === 'completed' ? 'done' : step.status === 'current' ? 'current' : 'pending'}`}>
                <div className="timeline-track">
                  <div className={`timeline-dot ${step.status === 'completed' ? 'done' : step.status === 'current' ? 'current' : 'pending'}`}>
                    {step.status === 'completed' ? '✓' : (idx + 1)}
                  </div>
                  <div className="timeline-line"></div>
                </div>
                <div className="timeline-content">
                  <span className="timeline-stage">STEP {idx + 1}</span>
                  <div className="timeline-title">{step.title}</div>
                </div>
              </div>
            ))}
          </div>

          <button className="btn btn-block btn-primary" onClick={() => setActiveTab('status')}>
            Track Full Journey Line →
          </button>
        </div>

      </div>
    </div>
  );
};
