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
      {/* Unified Search Box */}
      <form onSubmit={handleSubmit} className="search-container">
        <Search className="search-box-icon" size={22} />
        <input 
          type="text" 
          className="search-input" 
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder="Search vehicle number, licence or application ID..." 
          aria-label="Search vehicle number, licence or application ID"
        />
        <button type="submit" className="search-btn btn-primary">
          <span>Search</span>
          <ArrowRight size={18} />
        </button>
      </form>

      {/* Popular Search Chips */}
      <div className="search-chips-row">
        <span className="search-chips-label">Popular</span>
        <button 
          type="button"
          className="search-chip" 
          onClick={() => handleChipClick('MH12AB1234', 'vehicle')}
        >
          Vehicle Status · MH12AB1234
        </button>
        <button 
          type="button"
          className="search-chip" 
          onClick={() => handleChipClick('TO-2026-001245', 'status')}
        >
          Application Status · TO-2026-001245
        </button>
        <button 
          type="button"
          className="search-chip" 
          onClick={() => handleChipClick('CH-99481023', 'challan')}
        >
          Check Challan · CH-99481023
        </button>
      </div>

      {/* Trust Indicators */}
      <div className="trust-row">
        <span className="trust-item"><CheckCircle2 size={15} /> Accessible</span>
        <span className="trust-item"><CheckCircle2 size={15} /> Mobile friendly</span>
        <span className="trust-item"><CheckCircle2 size={15} /> Multi-language</span>
        <span className="trust-item"><CheckCircle2 size={15} /> Secure government experience</span>
      </div>
    </div>
  );
};
