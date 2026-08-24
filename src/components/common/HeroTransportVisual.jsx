import React from 'react';
import { ShieldCheck, CheckCircle2, MapPin, FileCheck } from 'lucide-react';

export const HeroTransportVisual = () => {
  return (
    <div className="hero-visual-wrapper" aria-hidden="true">
      {/* Subtle Background Glow & Radial Grid */}
      <div className="hero-visual-bg-glow" />

      {/* Highway Overhead Signboard */}
      <div className="highway-signboard">
        <div className="highway-signboard-content">
          <span className="sign-code">NH-48 / MORTH</span>
          <span className="sign-title">PARIVAHAN 2.0 DIGITAL HIGHWAY</span>
        </div>
      </div>

      {/* SVG Road Scene with Perspective Lines and Vehicles */}
      <svg className="hero-transport-svg" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          {/* Horizon & Road Gradients */}
          <linearGradient id="roadGrad" x1="300" y1="140" x2="300" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0B1026" />
          </linearGradient>
          <linearGradient id="laneGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#146EF5" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#146EF5" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="skyGlow" x1="300" y1="0" x2="300" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#146EF5" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#F5F8FC" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Faint Distant Horizon Grid */}
        <path d="M 50 140 L 550 140" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <ellipse cx="300" cy="140" rx="180" ry="40" fill="url(#skyGlow)" />

        {/* Ashoka Chakra Inspired Geometric Accent in Background */}
        <g opacity="0.05" transform="translate(300, 120)">
          <circle cx="0" cy="0" r="80" stroke="#0B1026" strokeWidth="2" fill="none" />
          {[...Array(24)].map((_, i) => (
            <line 
              key={i} 
              x1="0" 
              y1="0" 
              x2={80 * Math.cos((i * 15 * Math.PI) / 180)} 
              y2={80 * Math.sin((i * 15 * Math.PI) / 180)} 
              stroke="#0B1026" 
              strokeWidth="1.5" 
            />
          ))}
        </g>

        {/* Curving Perspective Expressway Road */}
        <path 
          d="M 270 140 L 330 140 L 580 400 L 20 400 Z" 
          fill="url(#roadGrad)" 
          stroke="#334155" 
          strokeWidth="1.5" 
        />

        {/* Road Shoulders & Tricolour Barrier Markers */}
        <path d="M 270 140 L 20 400" stroke="#FF9933" strokeWidth="3" opacity="0.7" />
        <path d="M 330 140 L 580 400" stroke="#138808" strokeWidth="3" opacity="0.7" />

        {/* Center Animated Lane Markings */}
        <path d="M 300 140 L 300 400" stroke="#FFFFFF" strokeWidth="3" strokeDasharray="16 16" opacity="0.85" className="road-lane-anim" />

        {/* Lane Divider Lines */}
        <path d="M 285 140 L 160 400" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="10 10" opacity="0.4" />
        <path d="M 315 140 L 440 400" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="10 10" opacity="0.4" />

        {/* Vehicle 1: Modern Sedan Car (Moving Left Lane) */}
        <g className="vehicle-group vehicle-car">
          {/* Motion Trail */}
          <line x1="-30" y1="280" x2="20" y2="280" stroke="#146EF5" strokeWidth="2" opacity="0.3" />
          {/* Car Body */}
          <rect x="20" y="265" width="70" height="28" rx="6" fill="#146EF5" />
          <path d="M 35 265 L 45 252 L 72 252 L 80 265 Z" fill="#0B1026" />
          {/* Headlights & Wheels */}
          <circle cx="32" cy="293" r="6" fill="#0B1026" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="78" cy="293" r="6" fill="#0B1026" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="88" cy="272" r="3" fill="#FEF08A" />
        </g>

        {/* Vehicle 2: Indian Auto-Rickshaw (Iconic Yellow/Black, Middle Lane) */}
        <g className="vehicle-group vehicle-auto">
          <path d="M 180 320 L 225 320 L 220 295 L 195 295 L 180 305 Z" fill="#EAB308" />
          <path d="M 195 295 L 220 295 L 215 282 L 200 282 Z" fill="#0B1026" />
          <circle cx="190" cy="324" r="5" fill="#0B1026" stroke="#94A3B8" strokeWidth="1.5" />
          <circle cx="218" cy="324" r="5" fill="#0B1026" stroke="#94A3B8" strokeWidth="1.5" />
        </g>

        {/* Vehicle 3: Express Electric Bus (Right Lane) */}
        <g className="vehicle-group vehicle-bus">
          <rect x="340" y="220" width="110" height="38" rx="6" fill="#0B1026" stroke="#146EF5" strokeWidth="1.5" />
          <rect x="350" y="226" width="20" height="12" rx="2" fill="#38BDF8" opacity="0.9" />
          <rect x="375" y="226" width="20" height="12" rx="2" fill="#38BDF8" opacity="0.9" />
          <rect x="400" y="226" width="20" height="12" rx="2" fill="#38BDF8" opacity="0.9" />
          <rect x="425" y="226" width="18" height="12" rx="2" fill="#38BDF8" opacity="0.9" />
          <circle cx="362" cy="258" r="7" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="430" cy="258" r="7" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
        </g>

        {/* Vehicle 4: Delivery Truck (Distant Right) */}
        <g className="vehicle-group vehicle-truck">
          <rect x="420" y="165" width="55" height="24" rx="3" fill="#475467" />
          <rect x="470" y="172" width="18" height="17" rx="2" fill="#146EF5" />
          <circle cx="435" cy="189" r="4" fill="#0B1026" stroke="#94A3B8" strokeWidth="1" />
          <circle cx="478" cy="189" r="4" fill="#0B1026" stroke="#94A3B8" strokeWidth="1" />
        </g>

        {/* Vehicle 5: Scooter / Motorcycle */}
        <g className="vehicle-group vehicle-scooter">
          <path d="M 120 215 L 140 215 L 135 205 L 125 205 Z" fill="#15803D" />
          <circle cx="123" cy="218" r="3.5" fill="#0B1026" />
          <circle cx="137" cy="218" r="3.5" fill="#0B1026" />
        </g>
      </svg>

      {/* Floating Status Cards */}
      <div className="hero-status-card card-rc">
        <div className="status-icon-box bg-success">
          <CheckCircle2 size={16} />
        </div>
        <div className="status-text-box">
          <span className="status-title">Vehicle RC (MH-12)</span>
          <span className="status-subtitle">Active & Verified</span>
        </div>
      </div>

      <div className="hero-status-card card-dl">
        <div className="status-icon-box bg-blue">
          <FileCheck size={16} />
        </div>
        <div className="status-text-box">
          <span className="status-title">Driving Licence</span>
          <span className="status-subtitle">Digital Smart Card</span>
        </div>
      </div>

      <div className="hero-status-card card-rto">
        <div className="status-icon-box bg-navy">
          <MapPin size={16} />
        </div>
        <div className="status-text-box">
          <span className="status-title">MH-12 Pune RTO</span>
          <span className="status-subtitle">Online Services Available</span>
        </div>
      </div>
    </div>
  );
};
