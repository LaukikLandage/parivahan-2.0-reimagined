import React from 'react';
import { useAppStore } from '../store/useAppStore';
import { ShieldCheck, User, Mail, Phone, MapPin, Key } from 'lucide-react';

export const Profile = () => {
  const { user } = useAppStore();

  return (
    <div className="container-narrow fade-in" style={{ padding: '32px 16px' }}>
      <div style={{ background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', padding: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '24px', borderBottom: '1px solid var(--color-border)', paddingBottom: '24px' }}>
          <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'var(--color-saffron)', color: '#000000', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '900', fontSize: '1.75rem' }}>
            {user.initials}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h2 style={{ fontSize: '1.5rem', color: 'var(--color-navy-950)' }}>{user.name}</h2>
              <span className="badge badge-success" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                <ShieldCheck size={14} /> Aadhaar Verified
              </span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{user.role} • {user.location}</p>
          </div>
        </div>

        <h4 style={{ marginBottom: '16px', color: 'var(--color-navy-900)' }}>Citizen Wallet Profile Details</h4>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '24px' }}>
          <div style={{ background: 'var(--color-background)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>FULL NAME</span>
            <strong style={{ color: 'var(--color-navy-950)', fontSize: '0.95rem' }}>{user.name}</strong>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>MOBILE (AADHAAR LINKED)</span>
            <strong style={{ color: 'var(--color-navy-950)', fontSize: '0.95rem' }}>{user.mobile}</strong>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>EMAIL ADDRESS</span>
            <strong style={{ color: 'var(--color-navy-950)', fontSize: '0.95rem' }}>{user.email}</strong>
          </div>
          <div style={{ background: 'var(--color-background)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', display: 'block' }}>STATE & CITY</span>
            <strong style={{ color: 'var(--color-navy-950)', fontSize: '0.95rem' }}>{user.location}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
