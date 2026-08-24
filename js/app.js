/* PARIVAHAN 2.0 - MAIN APP ROUTER & INTERACTION CONTROLLER */

document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Navigation Toggle
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      mainNav.classList.toggle('mobile-open');
    });
  }

  // Accessibility Controls
  const fontIncreaseBtn = document.getElementById('btnFontIncrease');
  const fontDecreaseBtn = document.getElementById('btnFontDecrease');
  const fontResetBtn = document.getElementById('btnFontReset');
  const contrastToggleBtn = document.getElementById('btnHighContrast');

  let currentFontSize = 100; // Percentage

  if (fontIncreaseBtn) {
    fontIncreaseBtn.addEventListener('click', () => {
      if (currentFontSize < 130) {
        currentFontSize += 10;
        document.documentElement.style.fontSize = `${currentFontSize}%`;
      }
    });
  }

  if (fontDecreaseBtn) {
    fontDecreaseBtn.addEventListener('click', () => {
      if (currentFontSize > 80) {
        currentFontSize -= 10;
        document.documentElement.style.fontSize = `${currentFontSize}%`;
      }
    });
  }

  if (fontResetBtn) {
    fontResetBtn.addEventListener('click', () => {
      currentFontSize = 100;
      document.documentElement.style.fontSize = '100%';
    });
  }

  if (contrastToggleBtn) {
    contrastToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'high-contrast') {
        document.documentElement.removeAttribute('data-theme');
      } else {
        document.documentElement.setAttribute('data-theme', 'high-contrast');
      }
    });
  }

  // Hero Search Dispatch Logic
  const mainSearchForm = document.getElementById('mainSearchForm');
  const mainSearchInput = document.getElementById('mainSearchInput');

  if (mainSearchForm && mainSearchInput) {
    mainSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = mainSearchInput.value.trim();
      if (!query) return;

      if (query.toUpperCase().startsWith('MH') || query.toUpperCase().startsWith('DL') || query.toUpperCase().startsWith('KA') || query.toUpperCase().startsWith('HR')) {
        showView('vehicleLookupView');
        lookupVehicle(query);
      } else if (query.toUpperCase().startsWith('APP') || query.toUpperCase().startsWith('DL-')) {
        showView('trackerContainerView');
        trackApplication(query);
      } else if (query.toUpperCase().startsWith('CH-')) {
        showView('challanView');
        searchChallan(query);
      } else {
        showView('vehicleLookupView');
        lookupVehicle(query);
      }
    });
  }
});

// View Switcher (SPA Navigation)
function showView(viewId) {
  const views = ['homeView', 'appFlowView', 'trackerContainerView', 'vehicleLookupView', 'challanView', 'dashboardView'];
  
  views.forEach(v => {
    const elem = document.getElementById(v);
    if (elem) {
      elem.style.display = (v === viewId) ? 'block' : 'none';
      if (v === viewId) elem.classList.add('fade-in');
    }
  });

  // Update Nav Link Active States
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('onclick')?.includes(viewId)) {
      link.classList.add('active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Challan Search Functionality
function searchChallan(challanOrReg) {
  const query = challanOrReg || document.getElementById('challanInput')?.value || "MH12AB1234";
  const clean = query.replace(/\s+/g, '').toUpperCase();

  const container = document.getElementById('challanResultsBox');
  if (!container) return;

  container.style.display = 'block';
  container.classList.add('fade-in');

  const challan = MOCK_DATA.challans["CH-99481023"]; // Demo match

  container.innerHTML = `
    <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-6); margin-top: var(--space-4);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-4);">
        <div>
          <span class="badge ${challan.status === 'UNPAID' ? 'badge-danger' : 'badge-success'}">${challan.status} CHALLAN</span>
          <h3 style="color: var(--color-navy-950); margin-top: 0.25rem;">Challan No: ${challan.challanNo}</h3>
          <p style="font-size: 0.85rem; color: var(--color-text-secondary);">Vehicle: ${challan.vehicleNo}</p>
        </div>
        <div style="text-align: right;">
          <h3 style="color: var(--color-navy-950);">₹${challan.amount}</h3>
          <p style="font-size: 0.75rem; color: var(--color-text-tertiary);">Due Date: ${challan.dueDate}</p>
        </div>
      </div>

      <div style="background: var(--color-bg-main); border: 1px solid var(--color-border); border-radius: var(--radius-md); padding: var(--space-4); margin-bottom: var(--space-4);">
        <p style="font-size: 0.9rem; color: var(--color-navy-900); font-weight: 600;">Violation Details:</p>
        <p style="font-size: 0.85rem; color: var(--color-text-secondary); margin-top: 2px;">${challan.violationType}</p>
        <p style="font-size: 0.75rem; color: var(--color-text-tertiary); margin-top: 4px;">Location: ${challan.location} • Time: ${challan.violationDate}</p>
      </div>

      ${challan.status === 'UNPAID' ? `
        <button class="btn btn-primary btn-lg" style="width: 100%;" onclick="payChallanSim('${challan.challanNo}')">Pay ₹${challan.amount} Now via Govt Payment Gateway →</button>
      ` : `
        <button class="btn btn-secondary" onclick="alert('Challan Payment Receipt Downloaded!')">Download Official Receipt PDF</button>
      `}
    </div>
  `;
}

function payChallanSim(challanNo) {
  alert(`Payment of ₹1000 for Challan ${challanNo} completed successfully! Official Govt Payment Receipt generated.`);
  MOCK_DATA.challans["CH-99481023"].status = "PAID";
  searchChallan(challanNo);
}
