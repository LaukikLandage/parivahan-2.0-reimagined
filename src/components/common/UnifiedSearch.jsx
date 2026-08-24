import React, { useState } from 'react';
import { Search, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export const UnifiedSearch = () => {
  const { setSearchQuery, setActiveTab } = useAppStore();
  const [inputVal, setInputVal] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    setSearchQuery(inputVal.trim());
    const queryUpper = inputVal.trim().toUpperCase();

    if (queryUpper.startsWith('MH') || queryUpper.startsWith('DL') || queryUpper.startsWith('KA')) {
      setActiveTab('vehicle');
    } else if (queryUpper.startsWith('TO-') || queryUpper.startsWith('APP-') || queryUpper.startsWith('DL-')) {
      setActiveTab('status');
    } else if (queryUpper.startsWith('CH-')) {
      setActiveTab('challan');
    } else {
      setActiveTab('vehicle');
    }
  };

  const handleChipClick = (val, targetTab) => {
    setInputVal(val);
    setSearchQuery(val);
    setActiveTab(targetTab);
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="hero-search-box">
        <Search style={{ color: 'var(--color-primary)', flexShrink: 0 }} size={22} />
        <input 
          type="text" 
          className="hero-search-input" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Search vehicle number, licence number or application ID..." 
        />
        <button type="submit" className="btn btn-primary btn-lg" style={{ height: '46px', gap: '6px' }}>
          <span>Search</span>
          <ArrowRight size={18} />
        </button>
      </form>

      {/* Popular Search Chips & Trust Signals */}
      <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div className="quick-action-pills">
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', alignSelf: 'center', fontWeight: 500 }}>Popular:</span>
          <button 
            type="button"
            className="action-pill" 
            onClick={() => handleChipClick('MH12AB1234', 'vehicle')}
          >
            Vehicle Status (MH12AB1234)
          </button>
          <button 
            type="button"
            className="action-pill" 
            onClick={() => handleChipClick('TO-2026-001245', 'status')}
          >
            Application Status (TO-2026-001245)
          </button>
          <button 
            type="button"
            className="action-pill" 
            onClick={() => handleChipClick('CH-99481023', 'challan')}
          >
            Check Challan (CH-99481023)
          </button>
        </div>

        {/* Hero Trust Signals */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '0.775rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
          <span>Secure government experience</span>
          <span>•</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={13} style={{ color: 'var(--color-success)' }} /> Accessible</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={13} style={{ color: 'var(--color-success)' }} /> Mobile friendly</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={13} style={{ color: 'var(--color-success)' }} /> Multi-language</span>
        </div>
      </div>
    </div>
  );
};
