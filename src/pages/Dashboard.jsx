import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { MOCK_DATA } from '../data/mockData';
import { CarFront, FileText, Calendar, ShieldCheck, ArrowRight, AlertTriangle, Check, Clock } from 'lucide-react';

export const Dashboard = () => {
  const { user, setActiveTab } = useAppStore();
  const vehicle = MOCK_DATA.vehicles["MH12AB1234"];
  const application = MOCK_DATA.applications["TO-2026-001245"];

  return (
    <div className="container fade-in" style={{ paddingTop: '32px', paddingBottom: '64px' }}>
      
      {/* Personalized Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '8px' }}>CITIZEN PORTAL ACTIVE</span>
          <h2 style={{ fontSize: 'var(--font-h2)', color: 'var(--color-navy-950)', fontWeight: 800 }}>
            Good evening, {user.displayName}.
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem' }}>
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
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '20px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 700, letterSpacing: '0.04em' }}>ACTIONS REQUIRED</span>
          <h3 style={{ fontSize: '1.75rem', color: 'var(--color-warning)', margin: '4px 0 2px 0' }}>1</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Inspection appointment pending</p>
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '20px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 700, letterSpacing: '0.04em' }}>UPCOMING APPOINTMENTS</span>
          <h3 style={{ fontSize: '1.75rem', color: 'var(--color-blue-primary)', margin: '4px 0 2px 0' }}>1</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>26-Aug-2026 at Pune RTO</p>
        </div>

        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '20px' }}>
          <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 700, letterSpacing: '0.04em' }}>REGISTERED DOCUMENTS</span>
          <h3 style={{ fontSize: '1.75rem', color: 'var(--color-navy-950)', margin: '4px 0 2px 0' }}>2</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Form 29 & Form 30 Verified</p>
        </div>
      </div>

      {/* Action Required Banner */}
      <div className="gov-alert" style={{ backgroundColor: 'var(--color-warning-bg)', borderLeft: '4px solid var(--color-warning)', padding: '20px', borderRadius: 'var(--radius-lg)', marginBottom: '32px', display: 'flex', gap: '16px' }}>
        <div style={{ color: 'var(--color-warning)', flexShrink: 0 }}>
          <AlertTriangle size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h4 style={{ color: 'var(--color-warning)', fontSize: '1rem', fontWeight: 700 }}>ACTION REQUIRED: RTO INSPECTION APPOINTMENT</h4>
              <p style={{ color: 'var(--color-text-primary)', fontSize: '0.875rem', marginTop: '2px' }}>
                Your vehicle ownership transfer application (<strong>{application.appNumber}</strong>) requires physical vehicle inspection at <strong>MH-12 Pune RTO (Sangamwadi)</strong>.
              </p>
            </div>
            <button className="btn btn-sm btn-navy" onClick={() => setActiveTab('status')}>
              View Journey Line →
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Vehicle & Application Details */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
        
        {/* Vehicle Record Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--color-navy-950)' }}>Registered Vehicle</h3>
            <span className="badge badge-success">ACTIVE</span>
          </div>
          <strong style={{ fontSize: '1.35rem', color: 'var(--color-navy-950)', display: 'block', marginBottom: '2px' }}>{vehicle.regNumber}</strong>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>{vehicle.makerModel} ({vehicle.vehicleClass})</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', background: 'var(--color-background)', padding: '12px', borderRadius: 'var(--radius-md)', marginBottom: '16px' }}>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>INSURANCE</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--color-success)' }}>{vehicle.insurance.status}</strong>
            </div>
            <div>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>PUC EMISSION</span>
              <strong style={{ fontSize: '0.85rem', color: 'var(--color-success)' }}>{vehicle.puc.status}</strong>
            </div>
          </div>

          <button className="btn btn-sm btn-secondary" style={{ width: '100%' }} onClick={() => setActiveTab('vehicle')}>
            View Digital RC →
          </button>
        </div>

        {/* Active Application Journey Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-xl)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ fontSize: '1.15rem', color: 'var(--color-navy-950)' }}>Active Application</h3>
            <span className="badge badge-warning">APPOINTMENT PENDING</span>
          </div>
          <strong style={{ fontSize: '1.2rem', color: 'var(--color-navy-950)', display: 'block', marginBottom: '2px' }}>{application.appNumber}</strong>
          <p style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>{application.serviceName}</p>

          <div style={{ marginBottom: '16px' }}>
            {application.journeySteps.map((step, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px', opacity: step.status === 'upcoming' ? 0.5 : 1 }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: step.status === 'completed' ? 'var(--color-success)' : step.status === 'current' ? 'var(--color-blue-primary)' : 'var(--color-border)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.65rem', fontWeight: 800 }}>
                  {step.status === 'completed' ? '✓' : (idx + 1)}
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: step.status === 'current' ? 700 : 500, color: step.status === 'current' ? 'var(--color-blue-primary)' : 'var(--color-text-primary)' }}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>

          <button className="btn btn-sm btn-primary" style={{ width: '100%' }} onClick={() => setActiveTab('status')}>
            Track Full Journey Line →
          </button>
        </div>

      </div>
    </div>
  );
};
