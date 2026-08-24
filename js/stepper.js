/* PARIVAHAN 2.0 - STEPPER & GUIDED APPLICATION FLOW */

const APP_FLOW_STATE = {
  currentStep: 1,
  totalSteps: 7,
  formData: {
    serviceType: "Vehicle Ownership Transfer (Form 29/30)",
    regNumber: "MH 12 AB 1234",
    sellerName: "Rajesh Sharma",
    buyerName: "Anita Deshmukh",
    buyerAadhaar: "9984-1204-8831",
    buyerMobile: "9822012345",
    buyerAddress: "Flat 402, Shivneri Heights, FC Road, Pune - 411005",
    rtoOffice: "MH-12 Pune RTO (Sangamwadi)",
    selectedSlotDate: "2026-08-26",
    uploadedFiles: [
      { name: "Form_29_Signed.pdf", size: "340 KB", status: "Verified" },
      { name: "Form_30_Notice.pdf", size: "210 KB", status: "Verified" }
    ],
    govFee: 500,
    userFee: 150,
    smartCardFee: 200,
    totalAmount: 850
  }
};

function renderStep(stepNum) {
  APP_FLOW_STATE.currentStep = stepNum;
  
  // Update Stepper Header Indicator
  const stepperHeaderItems = document.querySelectorAll('.stepper-item');
  stepperHeaderItems.forEach((item, index) => {
    const itemStep = index + 1;
    item.classList.remove('active', 'completed');
    if (itemStep === stepNum) {
      item.classList.add('active');
    } else if (itemStep < stepNum) {
      item.classList.add('completed');
    }
  });

  // Toggle Visible Step Containers
  document.querySelectorAll('.app-step-pane').forEach(pane => {
    pane.style.display = 'none';
  });

  const targetPane = document.getElementById(`appStep${stepNum}`);
  if (targetPane) {
    targetPane.style.display = 'block';
    targetPane.classList.add('fade-in');
  }

  // Scroll smooth to stepper container
  const container = document.getElementById('applicationFlowContainer');
  if (container) {
    container.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function nextStep() {
  if (APP_FLOW_STATE.currentStep < APP_FLOW_STATE.totalSteps) {
    renderStep(APP_FLOW_STATE.currentStep + 1);
  }
}

function prevStep() {
  if (APP_FLOW_STATE.currentStep > 1) {
    renderStep(APP_FLOW_STATE.currentStep - 1);
  }
}

function saveDraft() {
  const toast = document.getElementById('toastNotice');
  if (toast) {
    toast.textContent = "Application Draft Saved Successfully!";
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
  }
}

// Document Upload Simulator
function handleFileUpload(files) {
  const previewList = document.getElementById('docPreviewList');
  if (!previewList) return;

  Array.from(files).forEach(file => {
    const fileSizeKB = Math.round(file.size / 1024);
    if (fileSizeKB > 500) {
      alert(`File "${file.name}" exceeds maximum allowed size of 500 KB.`);
      return;
    }

    const row = document.createElement('div');
    row.className = 'doc-preview-row fade-in';
    row.innerHTML = `
      <div class="doc-info">
        <div class="doc-icon">PDF</div>
        <div class="doc-details">
          <h5>${file.name}</h5>
          <span>${fileSizeKB} KB • Ready for verification</span>
        </div>
      </div>
      <button class="btn-remove-doc" onclick="this.parentElement.remove()">Remove</button>
    `;
    previewList.appendChild(row);
  });
}

// Payment Gateway Simulation
function simulatePayment() {
  const btn = document.getElementById('payNowBtn');
  const paymentBox = document.getElementById('paymentProcessingBox');
  
  if (btn) btn.disabled = true;
  if (paymentBox) {
    paymentBox.style.display = 'block';
    paymentBox.innerHTML = `
      <div style="text-align: center; padding: 2rem;">
        <div class="tricolour-progress-track" style="margin: 0 auto 1rem auto;">
          <div class="tricolour-progress-fill"></div>
        </div>
        <h4 style="color: var(--color-navy-900);">Processing Payment with Govt e-Treasury...</h4>
        <p style="color: var(--color-text-tertiary); font-size: 0.85rem;">Please do not refresh or close this window.</p>
      </div>
    `;
  }

  setTimeout(() => {
    // Generate new application tracking entry
    const newAppId = `APP-2026-${Math.floor(100000 + Math.random() * 900000)}`;
    MOCK_DATA.applications[newAppId] = {
      appNumber: newAppId,
      serviceName: "Transfer of Vehicle Ownership",
      applicantName: APP_FLOW_STATE.formData.buyerName,
      targetVehicle: APP_FLOW_STATE.formData.regNumber,
      appliedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      rto: APP_FLOW_STATE.formData.rtoOffice,
      currentStage: "Application Submitted",
      progressPercent: 20,
      journeySteps: [
        { title: "Application Submitted", date: "Today", status: "completed", desc: "Fees Paid (Receipt #TR-994821)" },
        { title: "Documents Verification", date: "Pending", status: "current", desc: "Aadhaar & Form 29/30 Under Review" },
        { title: "RTO Appointment", date: APP_FLOW_STATE.formData.selectedSlotDate, status: "upcoming", desc: "Physical vehicle inspection slot" },
        { title: "RTO Officer Approval", date: "Pending", status: "upcoming", desc: "Final verification" },
        { title: "Smart RC Dispatched", date: "Pending", status: "upcoming", desc: "Speed Post tracking will be shared" }
      ]
    };

    // Move to final completion step
    renderStep(7);
    const appIdDisplay = document.getElementById('completedAppId');
    if (appIdDisplay) appIdDisplay.textContent = newAppId;
  }, 2500);
}
