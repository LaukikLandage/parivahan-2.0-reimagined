import React, { useState } from 'react';
import { useAppStore } from '../store/useAppStore';
import { JourneyTimeline } from '../components/status/JourneyTimeline';
import { MOCK_DATA } from '../data/mockData';

export const ApplicationStatus = () => {
  const { searchQuery, setSearchQuery } = useAppStore();
  const [inputVal, setInputVal] = useState(searchQuery || 'TO-2026-001245');

  const appData = MOCK_DATA.applications[inputVal.toUpperCase()] || MOCK_DATA.applications["TO-2026-001245"];

  return (
    <div className="container-narrow fade-in" style={{ padding: '32px 16px' }}>
      <div style={{ marginBottom: '24px' }}>
        <h2>Track Application Stage</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Real-time updates via the signature Parivahan 2.0 Journey Line.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
        <input 
          type="text" 
          className="form-control" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Enter Application ID (e.g. TO-2026-001245)"
        />
        <button className="btn btn-primary" onClick={() => setSearchQuery(inputVal)}>
          Track Status
        </button>
      </div>

      <JourneyTimeline appData={appData} />
    </div>
  );
};
