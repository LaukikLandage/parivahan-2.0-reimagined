import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // Demo Citizen Account Profile - Laukik Landage
  user: {
    name: "Laukik Landage",
    displayName: "Laukik",
    initials: "LL",
    role: "Citizen",
    location: "Pune, Maharashtra",
    mobile: "+91 98220 12345",
    email: "laukik@example.com",
    primaryVehicle: "MH 12 AB 1234",
    primaryApplication: "TO-2026-001245",
    drivingLicence: "DL-1420110099481"
  },

  // State Management
  isLoading: true,
  setIsLoading: (val) => set({ isLoading: val }),

  language: 'en',
  setLanguage: (lang) => set({ language: lang }),

  highContrast: false,
  toggleHighContrast: () => set((state) => ({ highContrast: !state.highContrast })),

  fontSizeScale: 100, // percentage
  setFontSizeScale: (scale) => set({ fontSizeScale: scale }),

  activeTab: 'home', // home, dashboard, application, status, vehicle, challan, profile
  setActiveTab: (tab) => set({ activeTab: tab }),

  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),

  // Application Stepper State
  appFlow: {
    currentStep: 1,
    totalSteps: 7,
    formData: {
      serviceType: "Vehicle Ownership Transfer (Form 29/30)",
      regNumber: "MH 12 AB 1234",
      sellerName: "Rajesh Sharma",
      buyerName: "Laukik Landage",
      buyerAadhaar: "XXXX XXXX 1234",
      buyerMobile: "+91 98220 12345",
      buyerAddress: "Flat 402, Shivneri Heights, FC Road, Pune - 411005",
      rtoOffice: "MH-12 Pune RTO (Sangamwadi)",
      selectedDate: "2026-08-26",
      selectedTime: "10:30 AM - 11:30 AM",
      govFee: 500,
      userFee: 150,
      smartCardFee: 200,
      totalAmount: 850
    }
  },

  setAppStep: (step) => set((state) => ({
    appFlow: { ...state.appFlow, currentStep: step }
  })),

  updateAppFormData: (data) => set((state) => ({
    appFlow: {
      ...state.appFlow,
      formData: { ...state.appFlow.formData, ...data }
    }
  })),

  // Toast Notification
  toastMessage: null,
  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => set({ toastMessage: null }), 3000);
  }
}));
