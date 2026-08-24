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
    <div className="container-narrow fade-in" style={{ paddingTop: 'var(--sp-8)', paddingBottom: 'var(--sp-16)' }}>
      <div style={{ marginBottom: 'var(--sp-6)' }}>
        <h2 style={{ fontSize: 'var(--font-h2)', fontWeight: 800, color: 'var(--color-navy-950)' }}>Vehicle Record & Compliance Status</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-sm)' }}>Instant Vahan 2.0 digital RC lookup and history timeline.</p>
      </div>

      <div style={{ display: 'flex', gap: 'var(--sp-2)', marginBottom: 'var(--sp-6)' }}>
        <input 
          type="text" 
          className="form-control" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter Vehicle Number (e.g. MH12AB1234)"
        />
        <button className="btn btn-primary" onClick={() => {}}>Lookup Vehicle</button>
      </div>

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--sp-4)', marginBottom: 'var(--sp-6)', borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--sp-4)' }}>
          <div>
            <span className="badge badge-success" style={{ marginBottom: 'var(--sp-2)' }}>{vehicle.status} REGISTRATION</span>
            <h3 style={{ color: 'var(--color-navy-950)', fontSize: 'var(--font-h3)', fontWeight: 800 }}>{vehicle.regNumber}</h3>
            <p style={{ fontSize: 'var(--font-sm)', color: 'var(--color-text-secondary)' }}>{vehicle.makerModel} ({vehicle.vehicleClass})</p>
          </div>
          <div>
            <button className="btn btn-sm btn-primary" onClick={() => setActiveTab('application')}>
              Transfer Ownership →
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--sp-4)', marginBottom: 'var(--sp-6)' }}>
          <div style={{ background: 'var(--color-bg)', padding: 'var(--sp-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>INSURANCE</span>
            <strong className="status-dot status-active" style={{ fontSize: 'var(--font-sm)', marginTop: '2px', display: 'inline-flex' }}>{vehicle.insurance.status}</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 'var(--sp-1)' }}>Valid till: {vehicle.insurance.validTill}</p>
          </div>
          <div style={{ background: 'var(--color-bg)', padding: 'var(--sp-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>PUC EMISSION</span>
            <strong className="status-dot status-active" style={{ fontSize: 'var(--font-sm)', marginTop: '2px', display: 'inline-flex' }}>{vehicle.puc.status}</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 'var(--sp-1)' }}>Valid till: {vehicle.puc.validTill}</p>
          </div>
          <div style={{ background: 'var(--color-bg)', padding: 'var(--sp-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>ROAD TAX</span>
            <strong className="status-dot status-active" style={{ fontSize: 'var(--font-sm)', marginTop: '2px', display: 'inline-flex' }}>{vehicle.roadTax.status}</strong>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)', marginTop: 'var(--sp-1)' }}>{vehicle.roadTax.validTill}</p>
          </div>
          <div style={{ background: 'var(--color-bg)', padding: 'var(--sp-3)', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block', fontWeight: 600 }}>RTO JURISDICTION</span>
            <strong style={{ color: 'var(--color-navy-950)', fontSize: 'var(--font-sm)', display: 'block', marginTop: '4px', fontWeight: 700 }}>{vehicle.rtoOffice}</strong>
          </div>
        </div>

        <h4 style={{ marginBottom: 'var(--sp-4)', color: 'var(--color-navy-950)', fontSize: 'var(--font-body)', fontWeight: 700 }}>Vehicle Ownership & Compliance History</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sp-3)' }}>
          {vehicle.timeline.map((item, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 'var(--sp-4)', borderLeft: '2px solid var(--color-blue)', paddingLeft: 'var(--sp-3)' }}>
              <strong style={{ color: 'var(--color-blue)', minWidth: '45px', fontSize: 'var(--font-sm)' }}>{item.year}</strong>
              <div>
                <h5 style={{ fontSize: 'var(--font-sm)', fontWeight: 700, margin: 0, color: 'var(--color-navy-950)' }}>{item.title}</h5>
                <p style={{ fontSize: 'var(--font-xs)', color: 'var(--color-text-secondary)', margin: 0 }}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
