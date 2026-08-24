import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { MOCK_DATA } from '../data/mockData';
import { Car, FileText, Calendar, ShieldCheck, ArrowRight, AlertTriangle } from 'lucide-react';

export const Dashboard = () => {
  const { user, setActiveTab } = useAppStore();
  const vehicle = MOCK_DATA.vehicles["MH12AB1234"];
  const application = MOCK_DATA.applications["TO-2026-001245"];

  return (
    <div className="container fade-in" style={{ padding: '32px 16px' }}>
      {/* Header Banner */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
        <div>
          <span className="badge badge-success" style={{ marginBottom: '8px' }}>CITIZEN PORTAL ACTIVE</span>
          <h2 style={{ fontSize: '2rem', color: 'var(--color-navy-950)' }}>Good morning, {user.name}</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Aadhaar Verified Citizen Wallet • {user.location} Region
          </p>
        </div>
        <div>
          <button className="btn btn-primary" onClick={() => setActiveTab('application')}>
            + New Service Request
          </button>
        </div>
      </div>

      {/* Action Required Banner */}
      <div className="gov-alert" style={{ backgroundColor: 'var(--color-warning-bg)', borderLeftColor: 'var(--color-warning)', marginBottom: '32px' }}>
        <div className="gov-alert-icon" style={{ color: 'var(--color-warning)' }}>
          <AlertTriangle size={24} />
        </div>
        <div className="gov-alert-content" style={{ width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h4 style={{ color: 'var(--color-warning)', fontSize: '1rem', fontWeight: 700 }}>ACTION REQUIRED</h4>
              <p style={{ color: 'var(--color-text-primary)', fontSize: '0.875rem' }}>
                Your vehicle ownership transfer application (<strong>{application.appNumber}</strong>) has an inspection appointment scheduled for 26-Aug-2026 at MH-12 Pune RTO.
              </p>
            </div>
            <button className="btn btn-sm btn-navy" onClick={() => setActiveTab('status')}>
              View Journey Line →
            </button>
          </div>
        </div>
      </div>

      {/* Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '40px' }}>
        
        {/* Vehicle Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ color: 'var(--color-navy-900)' }}>My Vehicle</h4>
            <span className="badge badge-success">ACTIVE</span>
          </div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '4px' }}>{vehicle.regNumber}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>{vehicle.makerModel}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', paddingTop: '12px' }}>
            <span>Insurance: Valid</span>
            <span>PUC: Valid</span>
          </div>
          <button className="btn btn-sm btn-secondary" style={{ width: '100%', marginTop: '12px' }} onClick={() => setActiveTab('vehicle')}>
            View Digital RC →
          </button>
        </div>

        {/* Licence Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ color: 'var(--color-navy-900)' }}>Driving Licence</h4>
            <span className="badge badge-info">VALID</span>
          </div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{user.drivingLicence}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>LMV / MCWG • Valid till 2035</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', paddingTop: '12px' }}>
            <span>State: Maharashtra</span>
            <span>RTO: Pune</span>
          </div>
          <button className="btn btn-sm btn-secondary" style={{ width: '100%', marginTop: '12px' }} onClick={() => alert('e-DL digital wallet preview rendered.')}>
            View e-DL Wallet →
          </button>
        </div>

        {/* Active Application Card */}
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h4 style={{ color: 'var(--color-navy-900)' }}>Active Application</h4>
            <span className="badge badge-warning">IN PROGRESS</span>
          </div>
          <h3 style={{ fontSize: '1.1rem', marginBottom: '4px' }}>{application.appNumber}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>{application.serviceName}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--color-text-muted)', borderTop: '1px solid var(--color-border)', paddingTop: '12px' }}>
            <span>Stage: {application.currentStage}</span>
          </div>
          <button className="btn btn-sm btn-primary" style={{ width: '100%', marginTop: '12px' }} onClick={() => setActiveTab('status')}>
            Track Journey Line →
          </button>
        </div>

      </div>
    </div>
  );
};
