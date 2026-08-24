import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { MOCK_DATA } from '../data/mockData';

export const ChallanPortal = () => {
  const { searchQuery, showToast } = useAppStore();
  const [inputVal, setInputVal] = useState(searchQuery || 'CH-99481023');
  const [challan, setChallan] = useState(MOCK_DATA.challans["CH-99481023"]);

  const handlePay = () => {
    setChallan(prev => ({ ...prev, status: 'PAID' }));
    showToast("Challan payment of ₹1000 completed successfully.");
  };

  return (
    <div className="container-narrow fade-in" style={{ padding: '32px 16px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2>Check & Pay E-Challan Dues</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Verify traffic violation records and pay dues instantly.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <input 
          type="text" 
          className="form-control" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter Vehicle No or Challan ID (e.g. CH-99481023)"
        />
        <button className="btn btn-primary" onClick={() => {}}>Verify Dues</button>
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '16px' }}>
          <div>
            <span className={`badge ${challan.status === 'UNPAID' ? 'badge-danger' : 'badge-success'}`}>{challan.status} CHALLAN</span>
            <h3 style={{ color: 'var(--color-navy-950)', marginTop: '4px' }}>Challan No: {challan.challanNo}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Vehicle: {challan.vehicleNo}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <h3 style={{ color: 'var(--color-navy-950)' }}>₹{challan.amount}</h3>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Due Date: {challan.dueDate}</p>
          </div>
        </div>

        <div style={{ background: 'var(--color-background)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: '16px', marginBottom: '16px' }}>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-navy-900)', fontWeight: 600 }}>Violation Details:</p>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{challan.violationType}</p>
          <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>Location: {challan.location} • Time: {challan.violationDate}</p>
        </div>

        {challan.status === 'UNPAID' ? (
          <button className="btn btn-primary btn-lg" style={{ width: '100%' }} onClick={handlePay}>
            Pay ₹{challan.amount} Now via Govt Payment Gateway →
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={() => showToast("Downloading official payment receipt PDF...")}>
            Download Official Receipt PDF
          </button>
        )}
      </div>
    </div>
  );
};
