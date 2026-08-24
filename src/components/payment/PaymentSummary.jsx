import React, { useState } from 'react';

export const PaymentSummary = ({ onComplete }) => {
  const [processing, setProcessing] = useState(false);

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onComplete();
    }, 2000);
  };

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
      <h3 style={{ marginBottom: '16px' }}>Step 6: Treasury Fee Review & Payment</h3>

      <div style={{ marginBottom: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-border)', fontSize: '0.9rem' }}>
          <span>Vehicle Ownership Transfer Fee (Govt)</span>
          <strong>₹500.00</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-border)', fontSize: '0.9rem' }}>
          <span>User Processing Service Charge (NIC)</span>
          <strong>₹150.00</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--color-border)', fontSize: '0.9rem' }}>
          <span>Smart Card RC Registration Fee</span>
          <strong>₹200.00</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px 0 8px 0', fontSize: '1.2rem', fontWeight: 800 }}>
          <span>Total Amount Payable</span>
          <strong style={{ color: 'var(--color-primary)' }}>₹850.00</strong>
        </div>
      </div>

      {processing ? (
        <div style={{ textAlign: 'center', padding: '24px', background: 'var(--color-bg-subtle)', borderRadius: 'var(--radius-md)' }}>
          <div className="tricolour-progress-track" style={{ margin: '0 auto 12px auto' }}>
            <div className="tricolour-progress-fill"></div>
          </div>
          <h4 style={{ color: 'var(--color-navy-900)' }}>Processing Payment with Govt e-Treasury...</h4>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>Please do not refresh or close this window.</p>
        </div>
      ) : (
        <div>
          <div style={{ background: 'var(--color-bg-subtle)', padding: '12px', borderRadius: 'var(--radius-md)', marginBottom: '16px', fontSize: '0.85rem' }}>
            <strong>Payment Method:</strong> UPI / BHIM QR / Netbanking (Secured by Treasury Gateway)
          </div>
          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handlePay}>
            Pay ₹850.00 & Submit Application
          </button>
        </div>
      )}
    </div>
  );
};
