import React, { useState } from 'react';
import { MOCK_DATA } from '../../data/mockData';

export const AppointmentCalendar = ({ onSelectSlot }) => {
  const [selectedDate, setSelectedDate] = useState('2026-08-26');

  const handleSelect = (date) => {
    setSelectedDate(date);
    if (onSelectSlot) onSelectSlot(date);
  };

  return (
    <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '24px' }}>
      <h3 style={{ marginBottom: '8px' }}>Step 5: RTO Inspection Appointment Slot</h3>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '16px' }}>
        Select physical vehicle inspection slot at <strong>MH-12 Pune RTO (Sangamwadi)</strong>.
      </p>

      <div className="calendar-grid">
        {MOCK_DATA.rtoSlots.map((slot) => {
          const isSelected = selectedDate === slot.date;
          const isFull = slot.status === 'full';

          return (
            <div 
              key={slot.date}
              className={`cal-day-cell ${isSelected ? 'selected' : ''} ${isFull ? 'disabled' : ''}`}
              onClick={() => !isFull && handleSelect(slot.date)}
              style={{ padding: '12px', textAlign: 'center' }}
            >
              <strong style={{ display: 'block', fontSize: '0.9rem' }}>{slot.dayName}</strong>
              <span className={`slot-badge ${slot.status}`}>
                {isFull ? 'Full' : `${slot.slotsCount} Slots`}
              </span>
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: '16px', background: 'var(--color-bg-subtle)', padding: '12px 16px', borderRadius: 'var(--radius-md)', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
        Selected Time Window: <strong>10:30 AM - 11:30 AM (Counter 4, Sangamwadi RTO)</strong>
      </div>
    </div>
  );
};
