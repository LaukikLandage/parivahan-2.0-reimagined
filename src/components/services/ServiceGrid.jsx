import React from 'react';
import { ServiceCard } from './ServiceCard';
import { useAppStore } from '../../store/useAppStore';
import { CreditCard, CarFront, Receipt, Search, FileText, Users } from 'lucide-react';

export const ServiceGrid = () => {
  const { setActiveTab } = useAppStore();

  return (
    <div className="services-grid">
      <ServiceCard 
        icon={CreditCard}
        badge="SARATHI"
        badgeType="info"
        title="Driving Licence"
        description="Apply for Learner's, Permanent DL, Renewal, or International Driving Permit."
        actionText="Explore Licence Services"
        onClick={() => setActiveTab('application')}
      />

      <ServiceCard 
        icon={CarFront}
        badge="VAHAN"
        badgeType="info"
        title="Transfer Vehicle Ownership"
        description="Update registered vehicle ownership details (Form 29/30 endorsement)."
        actionText="Transfer Ownership"
        onClick={() => setActiveTab('application')}
      />

      <ServiceCard 
        icon={Receipt}
        badge="COMPLIANCE"
        badgeType="warning"
        title="Check & Pay Challan"
        description="Verify pending e-challans by vehicle or challan ID and make instant payments."
        actionText="Check Dues"
        onClick={() => setActiveTab('challan')}
      />

      <ServiceCard 
        icon={Search}
        badge="JOURNEY LINE"
        badgeType="success"
        title="Track Application"
        description="Live stage updates on your application via the Parivahan Journey Line."
        actionText="Track Status"
        onClick={() => setActiveTab('status')}
      />

      <ServiceCard 
        icon={FileText}
        badge="TAXATION"
        badgeType="navy"
        title="Pay Road Tax"
        description="Calculate & pay commercial or private vehicle road taxes online."
        actionText="Calculate & Pay"
        onClick={() => setActiveTab('application')}
      />

      <ServiceCard 
        icon={Users}
        badge="FLEET OPERATOR"
        badgeType="navy"
        title="Fleet Operator Hub"
        description="Bulk vehicle management, fitness certificates, and fleet compliance dashboard."
        actionText="Fleet Dashboard"
        onClick={() => setActiveTab('dashboard')}
      />
    </div>
  );
};
