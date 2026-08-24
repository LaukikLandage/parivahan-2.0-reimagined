import React from 'react';

export const JourneyTimeline = ({ appData }) => {
  if (!appData) return null;

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--sp-4)', marginBottom: 'var(--sp-6)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--sp-4)' }}>
        <div>
          <span className="badge badge-navy" style={{ marginBottom: 'var(--sp-2)' }}>APPLICATION RECORD</span>
          <h3 style={{ color: 'var(--color-navy-950)', fontSize: 'var(--font-h3)', fontWeight: 800 }}>{appData.appNumber}</h3>
          <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)' }}>{appData.serviceName} • Applied on {appData.appliedDate}</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span className="badge badge-info" style={{ fontSize: 'var(--font-xs)' }}>Status: {appData.currentStage}</span>
          <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--sp-1)' }}>RTO: {appData.rto}</p>
        </div>
      </div>

      {/* Signature Journey Line Track */}
      <h4 style={{ marginBottom: 'var(--sp-4)', color: 'var(--color-navy-950)', fontSize: 'var(--font-body)', fontWeight: 700 }}>Citizen Journey Progress</h4>
      
      <div className="timeline" style={{ marginBottom: 'var(--sp-6)' }}>
        {appData.journeySteps.map((step, idx) => {
          const isCompleted = step.status === 'completed';
          const isCurrent = step.status === 'current';

          return (
            <div key={idx} className={`timeline-item ${isCompleted ? 'done' : isCurrent ? 'current' : 'pending'}`}>
              <div className="timeline-track">
                <div className={`timeline-dot ${isCompleted ? 'done' : isCurrent ? 'current' : 'pending'}`}>
                  {isCompleted ? '✓' : (idx + 1)}
                </div>
                <div className="timeline-line"></div>
              </div>
              <div className="timeline-content">
                <span className="timeline-stage">STEP {idx + 1} {step.date ? `• ${step.date}` : ''}</span>
                <div className="timeline-title">{step.title}</div>
                <p className="timeline-meta" style={{ fontSize: 'var(--font-xs)' }}>
                  {isCompleted ? 'Step completed successfully.' : isCurrent ? 'Verification is currently in progress.' : 'Awaiting previous step completion.'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ background: 'var(--color-blue-subtle)', borderRadius: 'var(--radius-md)', padding: 'var(--sp-4)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--sp-3)' }}>
        <div>
          <h5 style={{ color: 'var(--color-navy-900)', fontWeight: 700, fontSize: 'var(--font-sm)' }}>Applicant: {appData.applicantName}</h5>
          <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)' }}>Target Vehicle: {appData.targetVehicle}</p>
        </div>
        <button className="btn btn-sm btn-secondary" onClick={() => window.print()}>
          Download Acknowledgement PDF
        </button>
      </div>
    </div>
  );
};
