/* PARIVAHAN 2.0 - MOCK DATA DIRECTORY (100% REALISTIC DEMO DATA) */

const MOCK_DATA = {
  // Demo Vehicles
  vehicles: {
    "MH12AB1234": {
      regNumber: "MH 12 AB 1234",
      ownerName: "R****h S****h (Masked for Privacy)",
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
    },
    "DL01CA5678": {
      regNumber: "DL 01 CA 5678",
      ownerName: "A****t K****r",
      vehicleClass: "Two Wheeler (MCWG)",
      makerModel: "Bajaj Chetak EV (2024)",
      rtoOffice: "DL-01 Mall Road Delhi RTO",
      regDate: "10-Jan-2024",
      status: "ACTIVE",
      insurance: { status: "VALID", validTill: "09-Jan-2027", provider: "HDFC ERGO General Insurance" },
      puc: { status: "EXPIRED", validTill: "10-Jul-2026", certNo: "PUC-DL01-11204" },
      roadTax: { status: "PAID", validTill: "LIFETIME" },
      fitness: { status: "VALID", validTill: "09-Jan-2039" },
      timeline: [
        { year: "2024", title: "Vehicle Registered", desc: "Registered at DL-01 Mall Road RTO" }
      ]
    }
  },

  // Demo Applications for Signature Journey Line Tracker
  applications: {
    "APP-2026-881294": {
      appNumber: "APP-2026-881294",
      serviceName: "Transfer of Vehicle Ownership",
      applicantName: "Priyanka Sharma",
      targetVehicle: "MH 12 AB 1234",
      appliedDate: "18-Aug-2026",
      rto: "MH-12 Pune RTO",
      currentStage: "Appointment Pending",
      progressPercent: 60,
      journeySteps: [
        { title: "Application Submitted", date: "18-Aug-2026", status: "completed", desc: "Form 29/30 & Fees Received" },
        { title: "Documents Verified", date: "20-Aug-2026", status: "completed", desc: "Aadhaar, RC & Insurance approved" },
        { title: "RTO Slot Appointment", date: "26-Aug-2026 (Scheduled)", status: "current", desc: "Vehicle Physical Inspection at RTO" },
        { title: "RTO Officer Approval", date: "Pending", status: "upcoming", desc: "Final verification by Inspecting Officer" },
        { title: "Smart RC Dispatched", date: "Pending", status: "upcoming", desc: "Printed & Dispatched via Speed Post" }
      ]
    },
    "DL-2026-904128": {
      appNumber: "DL-2026-904128",
      serviceName: "Renewal of Driving Licence",
      applicantName: "Rahul Deshmukh",
      targetVehicle: "N/A (Licence - LMV/MCWG)",
      appliedDate: "22-Aug-2026",
      rto: "MH-14 Pimpri-Chinchwad RTO",
      currentStage: "Documents Verified",
      progressPercent: 40,
      journeySteps: [
        { title: "Application Submitted", date: "22-Aug-2026", status: "completed", desc: "Form 9 & Medical Cert Uploaded" },
        { title: "Documents Verified", date: "24-Aug-2026", status: "completed", desc: "Biometric & Medical approved" },
        { title: "Licence Approval", date: "Pending", status: "current", desc: "RTO Superintendent approval in queue" },
        { title: "e-DL Generated", date: "Pending", status: "upcoming", desc: "Instant download on Parivahan 2.0" }
      ]
    }
  },

  // Demo E-Challans
  challans: {
    "CH-99481023": {
      challanNo: "CH-99481023",
      vehicleNo: "MH 12 AB 1234",
      violationDate: "05-Aug-2026 14:22 PM",
      location: "SB Road Junction, Pune",
      violationType: "Signal Over-speeding (Recorded via ANPR Camera)",
      amount: 1000,
      status: "UNPAID",
      dueDate: "04-Sep-2026"
    },
    "CH-88319201": {
      challanNo: "CH-88319201",
      vehicleNo: "DL 01 CA 5678",
      violationDate: "12-Jul-2026 09:15 AM",
      location: "Ring Road Interchange, Delhi",
      violationType: "Riding without Helmet",
      amount: 1000,
      status: "PAID",
      paidDate: "15-Jul-2026"
    }
  },

  // RTO Available Appointment Slots
  rtoSlots: [
    { date: "2026-08-26", dayName: "Wed, 26 Aug", status: "available", slotsCount: 18 },
    { date: "2026-08-27", dayName: "Thu, 27 Aug", status: "available", slotsCount: 14 },
    { date: "2026-08-28", dayName: "Fri, 28 Aug", status: "limited", slotsCount: 3 },
    { date: "2026-08-29", dayName: "Sat, 29 Aug", status: "full", slotsCount: 0 },
    { date: "2026-08-31", dayName: "Mon, 31 Aug", status: "available", slotsCount: 22 },
    { date: "2026-09-01", dayName: "Tue, 01 Sep", status: "available", slotsCount: 25 },
    { date: "2026-09-02", dayName: "Wed, 02 Sep", status: "limited", slotsCount: 2 }
  ],

  // Important Updates / Government Notices
  notices: [
    {
      id: "N-101",
      title: "Nationwide High Security Registration Plate (HSRP) Mandate",
      date: "20-Aug-2026",
      desc: "All vehicles registered prior to 2019 must fit HSRP & Color-Coded Fuel Stickers. Book fitment slots directly through Parivahan 2.0."
    },
    {
      id: "N-102",
      title: "Instant e-RC & e-DL Digital Ledger Verification Active",
      date: "15-Aug-2026",
      desc: "Physical document carrying is no longer mandatory for traffic checks when presented via Parivahan 2.0 digital wallet."
    }
  ]
};
