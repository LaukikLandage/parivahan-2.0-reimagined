import React from 'react';
import { Check, Clock, AlertCircle } from 'lucide-react';

export const JourneyTimeline = ({ appData }) => {
  if (!appData) return null;

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px', marginTop: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px' }}>
        <div>
          <span className="badge badge-navy" style={{ marginBottom: '8px' }}>APPLICATION RECORD</span>
          <h3 style={{ color: 'var(--color-navy-950)', marginTop: '4px', fontSize: '1.4rem' }}>{appData.appNumber}</h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{appData.serviceName} • Applied on {appData.appliedDate}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="badge badge-info" style={{ fontSize: '0.85rem' }}>Status: {appData.currentStage}</span>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>RTO: {appData.rto}</p>
        </div>
      </div>

      {/* Signature Journey Line Track */}
      <h4 style={{ marginBottom: '16px', color: 'var(--color-navy-900)' }}>Citizen Journey Progress</h4>
      <div className="journey-line-container">
        <div className="journey-steps-track">
          <div className="journey-progress-bar" style={{ width: `${appData.progressPercent}%` }}></div>
          {appData.journeySteps.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isCurrent = step.status === 'current';

            return (
              <div key={idx} className={`journey-node ${isCompleted ? 'completed' : ''} ${isCurrent ? 'current' : ''}`}>
                <div className="node-icon-circle">
                  {isCompleted ? <Check size={18} /> : (idx + 1)}
                </div>
                <div style={{ marginTop: '8px', fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {step.title}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                  {step.date}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ background: 'var(--color-blue-subtle)', borderRadius: 'var(--radius-md)', padding: '16px', marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h5 style={{ color: 'var(--color-navy-900)' }}>Applicant: {appData.applicantName}</h5>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Target Vehicle: {appData.targetVehicle}</p>
        </div>
        <button className="btn btn-sm btn-secondary" onClick={() => window.print()}>
          Download Acknowledgement PDF
        </button>
      </div>
    </div>
  );
};
