import React from 'react';
import { useAppStore } from './store/useAppStore';
import { TricolourLoader } from './components/common/TricolourLoader';
import { GovernmentBar } from './components/common/GovernmentBar';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { Home } from './pages/Home';
import { Dashboard } from './pages/Dashboard';
import { ApplicationFlow } from './pages/ApplicationFlow';
import { ApplicationStatus } from './pages/ApplicationStatus';
import { VehicleStatus } from './pages/VehicleStatus';
import { ChallanPortal } from './pages/ChallanPortal';
import { Profile } from './pages/Profile';

export function App() {
  const { activeTab, toastMessage, highContrast } = useAppStore();

  return (
    <div className={`app-root ${highContrast ? 'high-contrast-mode' : ''}`}>
      <TricolourLoader />
      <GovernmentBar />

      <div className="prototype-disclaimer-bar">
        <span><strong>CONCEPTUAL PROTOTYPE:</strong> PARIVAHAN 2.0 is an independent citizen UI/UX redesign concept. Not an official replacement for government deployment.</span>
      </div>

      <Header />

      <main style={{ flex: 1 }}>
        {activeTab === 'home' && <Home />}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'application' && <ApplicationFlow />}
        {activeTab === 'status' && <ApplicationStatus />}
        {activeTab === 'vehicle' && <VehicleStatus />}
        {activeTab === 'challan' && <ChallanPortal />}
        {activeTab === 'profile' && <Profile />}
      </main>

      {/* Toast Notification Container */}
      {toastMessage && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: 'var(--color-navy-950)', color: '#FFFFFF', padding: '12px 20px', borderRadius: 'var(--radius-md)', fontSize: '0.9rem', fontWeight: 600, boxShadow: 'var(--shadow-lg)', zIndex: 1100 }} className="fade-in">
          {toastMessage}
        </div>
      )}

      <Footer />
    </div>
  );
}

export default App;
