import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { DocumentUpload } from '../components/forms/DocumentUpload';
import { AppointmentCalendar } from '../components/appointment/AppointmentCalendar';
import { PaymentSummary } from '../components/payment/PaymentSummary';
import { 
  ArrowLeft, 
  ArrowRight, 
  Check, 
  Lock, 
  Save, 
  CheckCircle2, 
  ShieldCheck, 
  FileText,
  AlertCircle
} from 'lucide-react';

export const ApplicationFlow = () => {
  const { appFlow, setAppStep, updateAppFormData, setActiveTab } = useAppStore();
  const { currentStep, formData } = appFlow;
  const [draftSaved, setDraftSaved] = useState(false);

  const steps = [
    { num: 1, label: "Eligibility", desc: "Confirm transfer eligibility criteria" },
    { num: 2, label: "Vehicle", desc: "Verify vehicle RC and RTO jurisdiction" },
    { num: 3, label: "Buyer", desc: "Enter buyer identity & address details" },
    { num: 4, label: "Documents", desc: "Upload Form 29, 30 & Insurance" },
    { num: 5, label: "Appointment", desc: "Book physical document verification slot" },
    { num: 6, label: "Payment", desc: "Pay government transfer fees" },
    { num: 7, label: "Complete", desc: "Digital endorsement issued" }
  ];

  const handleSaveDraft = () => {
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 3000);
  };

  const currentStepData = steps[currentStep - 1];

  return (
    <div className="app-flow-container fade-in">
      
      {/* Secondary Back Button */}
      <div>
        <button 
          className="back-btn-secondary" 
          onClick={() => setActiveTab('home')}
          aria-label="Back to Citizen Home"
        >
          <ArrowLeft size={16} />
          <span>Back to Citizen Home</span>
        </button>
      </div>

      {/* Page Header */}
      <h1 className="app-page-title">Transfer Vehicle Ownership</h1>
      <p className="app-page-sub">Form 29 & Form 30 Digital Endorsement • Government of India Citizen Service</p>

      {/* Desktop Horizontal Stepper Card (7 Steps) */}
      <div className="stepper-card-wrapper">
        <div className="stepper-grid-desktop">
          {steps.map((s, index) => {
            const isCompleted = s.num < currentStep;
            const isActive = s.num === currentStep;

            return (
              <div 
                key={s.num} 
                className={`step-item-col ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
              >
                {/* Connector Line (except for last item) */}
                {index < steps.length - 1 && (
                  <div className={`step-connector-line ${s.num < currentStep ? 'completed' : ''}`} />
                )}

                {/* Circle */}
                <div className="step-circle">
                  {isCompleted ? <Check size={18} strokeWidth={2.5} /> : s.num}
                </div>

                {/* Label */}
                <span className="step-label">{s.label}</span>
                {isActive && <span className="step-current-tag">CURRENT STEP</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Stepper Card */}
      <div className="stepper-card-mobile">
        <div className="mobile-step-header">
          <span className="mobile-step-count">STEP {currentStep} OF 7</span>
          <span className="mobile-step-title">{currentStepData.label}</span>
        </div>
        <div className="mobile-progress-track">
          <div 
            className="mobile-progress-bar" 
            style={{ width: `${(currentStep / 7) * 100}%` }}
          />
        </div>
        <p style={{ fontSize: '13px', color: '#64748B', marginTop: '8px' }}>
          {currentStepData.desc}
        </p>
      </div>

      {/* Main Form Content Card */}
      <div className="form-content-card">
        
        {/* Step Header Eyebrow */}
        <span className="form-step-eyebrow">STEP {currentStep} OF 7</span>
        <h2 className="form-step-title">{currentStepData.label}</h2>
        <p className="form-step-sub">{currentStepData.desc}</p>

        {/* Step 1: Eligibility */}
        {currentStep === 1 && (
          <div className="fade-in">
            <div style={{ background: '#F8FAFC', border: '1px solid #E2E8F0', padding: '24px', borderRadius: '12px', marginBottom: '28px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0B1026', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ShieldCheck size={20} style={{ color: '#146EF5' }} />
                Mandatory Prerequisites for Ownership Transfer:
              </h3>
              <div style={{ display: 'grid', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#334155' }}>
                  <CheckCircle2 size={18} style={{ color: '#138808', flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>Active Vehicle RC:</strong> Registration Certificate must be free of bank hypothecation or court encumbrances.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#334155' }}>
                  <CheckCircle2 size={18} style={{ color: '#138808', flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>Valid Insurance Policy:</strong> Active third-party/comprehensive coverage till March 2026.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#334155' }}>
                  <CheckCircle2 size={18} style={{ color: '#138808', flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>Valid PUC Certificate:</strong> Green emission standard compliance verified on Vahan portal.</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '14px', color: '#334155' }}>
                  <CheckCircle2 size={18} style={{ color: '#138808', flexShrink: 0, marginTop: '2px' }} />
                  <span><strong>Signed Form 29 & Form 30:</strong> Notice and Report of Transfer executed by both seller & buyer.</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Vehicle Details */}
        {currentStep === 2 && (
          <div className="fade-in">
            <div className="form-2col-grid">
              <div className="form-field-group">
                <label className="form-label-custom">Vehicle Registration Number <span className="req-star">*</span></label>
                <input type="text" className="form-input-custom" value={formData.regNumber} readOnly style={{ background: '#F8FAFC', color: '#64748B' }} />
                <span className="form-helper-text">Registration number pre-verified via Vahan database.</span>
              </div>
              <div className="form-field-group">
                <label className="form-label-custom">RTO Jurisdiction <span className="req-star">*</span></label>
                <input type="text" className="form-input-custom" value={formData.rtoOffice} readOnly style={{ background: '#F8FAFC', color: '#64748B' }} />
                <span className="form-helper-text">Assigned Regional Transport Office.</span>
              </div>
              <div className="form-field-group">
                <label className="form-label-custom">Seller Full Name <span className="req-star">*</span></label>
                <input 
                  type="text" 
                  className="form-input-custom" 
                  value={formData.sellerName} 
                  onChange={(e) => updateAppFormData({ sellerName: e.target.value })} 
                />
                <span className="form-helper-text">Must match the registered owner name on RC.</span>
              </div>
              <div className="form-field-group">
                <label className="form-label-custom">Chassis Number (Last 5 Digits) <span className="req-star">*</span></label>
                <input type="text" className="form-input-custom" value="49201" readOnly style={{ background: '#F8FAFC', color: '#64748B' }} />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Buyer Details */}
        {currentStep === 3 && (
          <div className="fade-in">
            <div className="form-2col-grid">
              <div className="form-field-group">
                <label className="form-label-custom">Buyer Full Name <span className="req-star">*</span></label>
                <input 
                  type="text" 
                  className="form-input-custom" 
                  value={formData.buyerName} 
                  onChange={(e) => updateAppFormData({ buyerName: e.target.value })} 
                />
                <span className="form-helper-text">Enter exact full name as registered on Aadhaar.</span>
              </div>
              <div className="form-field-group">
                <label className="form-label-custom">Aadhaar Number (Masked) <span className="req-star">*</span></label>
                <input type="text" className="form-input-custom" value={formData.buyerAadhaar} readOnly style={{ background: '#F8FAFC', color: '#64748B' }} />
                <span className="form-helper-text">e-KYC verified via UIDAI vault.</span>
              </div>
              <div className="form-field-group form-field-full">
                <label className="form-label-custom">Buyer Residential Address <span className="req-star">*</span></label>
                <input 
                  type="text" 
                  className="form-input-custom" 
                  value={formData.buyerAddress} 
                  onChange={(e) => updateAppFormData({ buyerAddress: e.target.value })} 
                />
                <span className="form-helper-text">New owner address within RTO Pune jurisdiction.</span>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Documents Upload */}
        {currentStep === 4 && (
          <div className="fade-in">
            <DocumentUpload />
          </div>
        )}

        {/* Step 5: Appointment Calendar */}
        {currentStep === 5 && (
          <div className="fade-in">
            <AppointmentCalendar onSelectSlot={(d) => updateAppFormData({ selectedDate: d })} />
          </div>
        )}

        {/* Step 6: Fee Payment */}
        {currentStep === 6 && (
          <div className="fade-in">
            <PaymentSummary onComplete={() => setAppStep(7)} />
          </div>
        )}

        {/* Step 7: Application Submitted */}
        {currentStep === 7 && (
          <div className="fade-in" style={{ textAlign: 'center', padding: '24px 0' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#F0FDF4', color: '#138808', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px auto' }}>
              <CheckCircle2 size={36} />
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0B1026', marginBottom: '8px' }}>Application Submitted Successfully!</h2>
            <p style={{ color: '#64748B', maxWidth: '520px', margin: '0 auto 24px auto', fontSize: '15px', lineHeight: 1.6 }}>
              Your vehicle ownership transfer request has been logged on the Parivahan digital registry ledger.
            </p>

            <div style={{ background: '#F0F4FA', display: 'inline-block', padding: '16px 28px', borderRadius: '12px', marginBottom: '28px', border: '1px solid #D5DCE8' }}>
              <span style={{ fontSize: '12px', color: '#64748B', display: 'block', fontWeight: 700, letterSpacing: '0.06em' }}>APPLICATION REFERENCE NUMBER</span>
              <strong style={{ fontSize: '22px', color: '#146EF5', marginTop: '4px', display: 'block' }}>TO-2026-001245</strong>
            </div>

            <div>
              <button className="btn btn-primary btn-lg" onClick={() => setActiveTab('status')} style={{ gap: '8px' }}>
                <span>Track Live Application Journey</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Bottom Navigation & Save Action Bar */}
        {currentStep < 7 && (
          <div className="form-action-bar">
            {/* Save Draft Action */}
            <button type="button" className="save-draft-btn" onClick={handleSaveDraft}>
              <Save size={16} />
              <span>{draftSaved ? '✓ Saved just now' : 'Save as Draft'}</span>
            </button>

            {/* Step Navigation Buttons */}
            <div style={{ display: 'flex', gap: '12px' }}>
              {currentStep > 1 && (
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => setAppStep(currentStep - 1)}
                  style={{ height: '48px', padding: '0 20px', gap: '6px' }}
                >
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>
              )}

              {currentStep < 6 && (
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={() => setAppStep(currentStep + 1)}
                  style={{ height: '48px', padding: '0 24px', gap: '8px' }}
                >
                  <span>Save & Continue</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        )}

      </div>

      {/* Security & Trust Footer Panel */}
      <div className="form-trust-banner">
        <Lock size={18} />
        <span><strong>Protected Government Portal:</strong> Submitted information is processed securely under the Motor Vehicles Act & Parivahan Digital Privacy Guidelines.</span>
      </div>

    </div>
  );
};
