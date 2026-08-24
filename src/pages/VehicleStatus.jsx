import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { MOCK_DATA } from '../data/mockData';

export const VehicleStatus = () => {
  const { searchQuery, setActiveTab } = useAppStore();
  const [inputVal, setInputVal] = useState(searchQuery || 'MH12AB1234');

  const cleanQuery = inputVal.replace(/\s+/g, '').toUpperCase();
  const matchKey = Object.keys(MOCK_DATA.vehicles).find(k => k.replace(/\s+/g, '') === cleanQuery) || "MH12AB1234";
  const vehicle = MOCK_DATA.vehicles[matchKey];

  return (
    <div className="container-narrow fade-in" style={{ padding: '32px 16px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2>Vehicle Record & Compliance Status</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Instant Vahan 2.0 digital RC lookup and history timeline.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <input 
          type="text" 
          className="form-control" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter Vehicle Number (e.g. MH12AB1234)"
        />
        <button className="btn btn-primary" onClick={() => {}}>Lookup Vehicle</button>
      </div>

      <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '16px' }}>
          <div>
            <span className="badge badge-success" style={{ marginBottom: '8px' }}>{vehicle.status} REGISTRATION</span>
            <h3 style={{ color: 'var(--color-navy-950)', marginTop: '4px', fontSize: '1.4rem' }}>{vehicle.regNumber}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>{vehicle.makerModel} ({vehicle.vehicleClass})</p>
          </div>
          <div>
            <button className="btn btn-sm btn-primary" onClick={() => setActiveTab('application')}>
              Transfer Ownership →
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div style={{ background: 'var(--color-background)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>INSURANCE</span>
            <strong style={{ color: 'var(--color-success)', fontSize: '0.9rem' }}>{vehicle.insurance.status}</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>Valid till: {vehicle.insurance.validTill}</p>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>PUC EMISSION</span>
            <strong style={{ color: 'var(--color-success)', fontSize: '0.9rem' }}>{vehicle.puc.status}</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>Valid till: {vehicle.puc.validTill}</p>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>ROAD TAX</span>
            <strong style={{ color: 'var(--color-success)', fontSize: '0.9rem' }}>{vehicle.roadTax.status}</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{vehicle.roadTax.validTill}</p>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>RTO JURISDICTION</span>
            <strong style={{ color: 'var(--color-navy-900)', fontSize: '0.85rem' }}>{vehicle.rtoOffice}</strong>
          </div>
        </div>

        <h4 style={{ marginBottom: '12px', color: 'var(--color-navy-900)' }}>Vehicle Ownership & Compliance History</h4>
        {vehicle.timeline.map((item, idx) => (
          <div key={idx} style={{ display: 'flex', gap: '16px', marginBottom: '12px', borderLeft: '2px solid var(--color-primary)', paddingLeft: '12px' }}>
            <strong style={{ color: 'var(--color-primary)', minWidth: '45px' }}>{item.year}</strong>
            <div>
              <h5 style={{ fontSize: '0.9rem', margin: 0 }}>{item.title}</h5>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: 0 }}>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
