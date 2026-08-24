/* PARIVAHAN 2.0 - REALISTIC MOCK DATASET FOR DEMO USER LAUKIK LANDAGE */

export const MOCK_DATA = {
  vehicles: {
    "MH12AB1234": {
      regNumber: "MH 12 AB 1234",
      ownerName: "Laukik Landage",
      vehicleClass: "Motor Car (LMV - Private)",
      makerModel: "Tata Nexon EV Max (2023)",
      rtoOffice: "MH-12 Pune RTO (Sangamwadi)",
      regDate: "14-Mar-2023",
      status: "ACTIVE",
      insurance: { status: "VALID", validTill: "13-Mar-2026", provider: "ICICI Lombard Gen Insurance" },
      puc: { status: "VALID", validTill: "12-Sep-2026", certNo: "PUC-MH12-99841" },
      roadTax: { status: "PAID", validTill: "LIFETIME (15 Yrs)" },
      fitness: { status: "VALID", validTill: "13-Mar-2038" },
      timeline: [
        { year: "2023", title: "New Vehicle Registered", desc: "Registered at MH-12 Pune RTO" },
        { year: "2024", title: "Insurance & PUC Renewed", desc: "Annual compliance updated successfully" },
        { year: "2025", title: "Address Update Completed", desc: "Endorsement added to RC digital ledger" },
        { year: "2026", title: "PUC Renewal Certified", desc: "Emission test passed (Green standard)" }
      ]
    }
  },

  applications: {
    "TO-2026-001245": {
      appNumber: "TO-2026-001245",
      serviceName: "Transfer of Vehicle Ownership",
      applicantName: "Laukik Landage",
      targetVehicle: "MH 12 AB 1234",
      appliedDate: "18-Aug-2026",
      rto: "MH-12 Pune RTO",
      currentStage: "Appointment Pending",
      progressPercent: 60,
      journeySteps: [
        { title: "Application Submitted", date: "18-Aug-2026", status: "completed", desc: "Form 29/30 & Fees Received" },
        { title: "Documents Verified", date: "20-Aug-2026", status: "completed", desc: "Aadhaar, RC & Insurance approved" },
        { title: "RTO Slot Appointment", date: "26-Aug-2026 (Scheduled)", status: "current", desc: "Vehicle Physical Inspection at Pune RTO" },
        { title: "RTO Officer Approval", date: "Pending", status: "upcoming", desc: "Final verification by Inspecting Officer" },
        { title: "Smart RC Dispatched", date: "Pending", status: "upcoming", desc: "Printed & Dispatched via Speed Post" }
      ]
    }
  },

  challans: {
    "CH-99481023": {
      challanNo: "CH-99481023",
      vehicleNo: "MH 12 AB 1234",
      violationDate: "05-Aug-2026 14:22 PM",
      location: "SB Road Junction, Pune",
      violationType: "Signal Over-speeding ( ANPR Camera Record )",
      amount: 1000,
      status: "UNPAID",
      dueDate: "04-Sep-2026"
    }
  },

  rtoSlots: [
    { date: "2026-08-26", dayName: "Wed, 26 Aug", status: "available", slotsCount: 18 },
    { date: "2026-08-27", dayName: "Thu, 27 Aug", status: "available", slotsCount: 14 },
    { date: "2026-08-28", dayName: "Fri, 28 Aug", status: "limited", slotsCount: 3 },
    { date: "2026-08-29", dayName: "Sat, 29 Aug", status: "full", slotsCount: 0 }
  ]
};

export const I18N = {
  en: {
    heroTitle: "What do you need to do today?",
    heroSub: "Access vehicle, driving licence and transport services from one place.",
    searchPlaceholder: "Search vehicle number, licence number or application number (e.g. MH12AB1234, TO-2026-001245...)",
    popularServices: "Popular Services"
  },
  hi: {
    heroTitle: "आज आपको क्या सेवा चाहिए?",
    heroSub: "वाहन, ड्राइविंग लाइसेंस और परिवहन सेवाओं को एक ही नागरिक मंच से एक्सेस करें।",
    searchPlaceholder: "वाहन संख्या, लाइसेंस संख्या या आवेदन संख्या खोजें (जैसे MH12AB1234...)",
    popularServices: "लोकप्रिय नागरिक सेवाएं"
  },
  mr: {
    heroTitle: "आज तुम्हाला कोणती सेवा हवी आहे?",
    heroSub: "वाहन, ड्रायव्हिंग लायसन्स आणि परिवहन सेवा एकाच नागरिक प्लॅटफॉर्मवरून वापरा.",
    searchPlaceholder: "वाहन क्रमांक, लायसन्स क्रमांक किंवा अर्ज क्रमांक शोधा (उदा. MH12AB1234...)",
    popularServices: "लोकप्रिय नागरिक सेवा"
  }
};
