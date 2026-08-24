import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { DocumentUpload } from '../components/forms/DocumentUpload';
import { AppointmentCalendar } from '../components/appointment/AppointmentCalendar';
import { PaymentSummary } from '../components/payment/PaymentSummary';

export const ApplicationFlow = () => {
  const { appFlow, setAppStep, updateAppFormData, setActiveTab } = useAppStore();
  const { currentStep, formData } = appFlow;

  const steps = [
    { num: 1, label: "Eligibility" },
    { num: 2, label: "Vehicle" },
    { num: 3, label: "Buyer" },
    { num: 4, label: "Documents" },
    { num: 5, label: "Appointment" },
    { num: 6, label: "Payment" },
    { num: 7, label: "Complete" }
  ];

  return (
    <div className="container-narrow fade-in" style={{ padding: '32px 16px' }}>
      <div style={{ marginBottom: '24px' }}>
        <button className="btn btn-sm btn-secondary" style={{ marginBottom: '8px' }} onClick={() => setActiveTab('home')}>
          ← Back to Citizen Home
        </button>
        <h2>Transfer Vehicle Ownership Application</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Form 29 & Form 30 Digital Endorsement</p>
      </div>

      {/* Stepper Header */}
      <div className="stepper-header" style={{ marginBottom: '32px' }}>
        <div className="stepper-items">
          {steps.map(s => (
            <div key={s.num} className={`stepper-item ${s.num === currentStep ? 'active' : ''} ${s.num < currentStep ? 'completed' : ''}`}>
              <div className="stepper-num">{s.num}</div>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Step 1: Eligibility Check */}
      {currentStep === 1 && (
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Step 1: Check Eligibility</h3>
          <div style={{ background: 'var(--color-bg-subtle)', padding: '16px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
            <h4 style={{ color: 'var(--color-navy-900)', marginBottom: '8px' }}>Requirements for Ownership Transfer:</h4>
            <ul style={{ paddingLeft: '20px', fontSize: '0.9rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <li>Vehicle Registration Certificate (RC) active and unencumbered</li>
              <li>Valid Vehicle Insurance Certificate (Coverage till Mar 2026)</li>
              <li>Valid PUC Emission Certificate (Green standard passed)</li>
              <li>Signed Form 29 (Notice of Transfer) & Form 30 (Report of Transfer)</li>
            </ul>
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button className="btn btn-primary" onClick={() => setAppStep(2)}>
              Confirm & Continue to Vehicle Details →
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Vehicle Details */}
      {currentStep === 2 && (
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Step 2: Vehicle Details</h3>
          <div className="form-group" style={{ marginBottom: '16px' }}>
            <label className="form-label">Vehicle Registration Number</label>
            <input type="text" className="form-control" value={formData.regNumber} readOnly />
          </div>
          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
            <div className="form-group">
              <label className="form-label">Seller Full Name</label>
              <input type="text" className="form-control" value={formData.sellerName} onChange={(e) => updateAppFormData({ sellerName: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">RTO Jurisdiction</label>
              <input type="text" className="form-control" value={formData.rtoOffice} readOnly />
            </div>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn btn-secondary" onClick={() => setAppStep(1)}>← Back</button>
            <button className="btn btn-primary" onClick={() => setAppStep(3)}>Continue to Buyer Details →</button>
          </div>
        </div>
      )}

      {/* Step 3: Buyer Details */}
      {currentStep === 3 && (
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
          <h3 style={{ marginBottom: '16px' }}>Step 3: Buyer Details (Laukik Landage)</h3>
          <div className="form-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
            <div className="form-group">
              <label className="form-label">Buyer Full Name</label>
              <input type="text" className="form-control" value={formData.buyerName} onChange={(e) => updateAppFormData({ buyerName: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Aadhaar Number (Masked)</label>
              <input type="text" className="form-control" value={formData.buyerAadhaar} readOnly />
            </div>
          </div>
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label">Residential Address in RTO Jurisdiction</label>
            <input type="text" className="form-control" value={formData.buyerAddress} onChange={(e) => updateAppFormData({ buyerAddress: e.target.value })} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="btn btn-secondary" onClick={() => setAppStep(2)}>← Back</button>
            <button className="btn btn-primary" onClick={() => setAppStep(4)}>Continue to Documents →</button>
          </div>
        </div>
      )}

      {/* Step 4: Documents Upload */}
      {currentStep === 4 && (
        <div>
          <DocumentUpload />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button className="btn btn-secondary" onClick={() => setAppStep(3)}>← Back</button>
            <button className="btn btn-primary" onClick={() => setAppStep(5)}>Continue to Appointment Slot →</button>
          </div>
        </div>
      )}

      {/* Step 5: Appointment Slot */}
      {currentStep === 5 && (
        <div>
          <AppointmentCalendar onSelectSlot={(d) => updateAppFormData({ selectedDate: d })} />
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
            <button className="btn btn-secondary" onClick={() => setAppStep(4)}>← Back</button>
            <button className="btn btn-primary" onClick={() => setAppStep(6)}>Continue to Payment →</button>
          </div>
        </div>
      )}

      {/* Step 6: Fee Payment */}
      {currentStep === 6 && (
        <div>
          <PaymentSummary onComplete={() => setAppStep(7)} />
          <div style={{ marginTop: '16px' }}>
            <button className="btn btn-secondary" onClick={() => setAppStep(5)}>← Back</button>
          </div>
        </div>
      )}

      {/* Step 7: Application Complete */}
      {currentStep === 7 && (
        <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '32px', textAlign: 'center' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'var(--color-success-bg)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto', fontSize: '2rem' }}>
            ✓
          </div>
          <h2 style={{ color: 'var(--color-navy-950)', marginBottom: '8px' }}>Application Submitted Successfully!</h2>
          <p style={{ color: 'var(--color-text-secondary)', maxWidth: '480px', margin: '0 auto 16px auto' }}>
            Your ownership transfer request has been logged on the Parivahan digital ledger.
          </p>

          <div style={{ background: 'var(--color-blue-subtle)', display: 'inline-block', padding: '16px 24px', borderRadius: 'var(--radius-md)', marginBottom: '24px' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>APPLICATION NUMBER</span>
            <strong style={{ fontSize: '1.35rem', color: 'var(--color-primary)' }}>TO-2026-001245</strong>
          </div>

          <div>
            <button className="btn btn-primary" onClick={() => setActiveTab('status')}>
              Track Live Journey Line →
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
