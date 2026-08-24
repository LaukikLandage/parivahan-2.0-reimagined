/* PARIVAHAN 2.0 - SIGNATURE "JOURNEY LINE" TRACKER & VEHICLE LOOKUP */

function trackApplication(appId) {
  const cleanId = appId.trim().toUpperCase();
  const appData = MOCK_DATA.applications[cleanId] || MOCK_DATA.applications["APP-2026-881294"];

  const container = document.getElementById('journeyLineResults');
  if (!container) return;

  container.style.display = 'block';
  container.classList.add('fade-in');

  let stepsHTML = '';
  appData.journeySteps.forEach((step, idx) => {
    let statusClass = step.status; // completed, current, upcoming
    let iconContent = step.status === 'completed' ? '✓' : (idx + 1);

    stepsHTML += `
      <div class="journey-node ${statusClass}">
        <div class="node-icon-circle">${iconContent}</div>
        <div class="node-label">${step.title}</div>
        <div class="node-subtext">${step.date}</div>
      </div>
    `;
  });

  container.innerHTML = `
    <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-6); margin-top: var(--space-6);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-6); border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-4);">
        <div>
          <span class="badge badge-navy" style="margin-bottom: 0.5rem;">APPLICATION RECORD</span>
          <h3 style="color: var(--color-navy-950); margin-top: 0.25rem;">${appData.appNumber}</h3>
          <p style="font-size: 0.9rem; color: var(--color-text-secondary);">${appData.serviceName} • Applied on ${appData.appliedDate}</p>
        </div>
        <div style="text-align: right;">
          <span class="badge badge-info">Status: ${appData.currentStage}</span>
          <p style="font-size: 0.8rem; color: var(--color-text-tertiary); margin-top: 4px;">RTO: ${appData.rto}</p>
        </div>
      </div>

      <!-- Signature Journey Line Track -->
      <h4 style="margin-bottom: var(--space-4); color: var(--color-navy-900);">Citizen Journey Progress</h4>
      <div class="journey-line-container">
        <div class="journey-steps-track">
          <div class="journey-progress-bar" style="width: ${appData.progressPercent}%;"></div>
          ${stepsHTML}
        </div>
      </div>

      <div style="background: var(--color-blue-subtle); border-radius: var(--radius-md); padding: var(--space-4); margin-top: var(--space-4); display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: var(--space-3);">
        <div>
          <h5 style="color: var(--color-navy-900);">Applicant: ${appData.applicantName}</h5>
          <p style="font-size: 0.85rem; color: var(--color-text-secondary);">Target Vehicle: ${appData.targetVehicle}</p>
        </div>
        <button class="btn btn-sm btn-secondary" onclick="window.print()">Download Acknowledgement PDF</button>
      </div>
    </div>
  `;

  container.scrollIntoView({ behavior: 'smooth' });
}

function lookupVehicle(regNo) {
  const cleanReg = regNo.replace(/\s+/g, '').toUpperCase();
  const matchKey = Object.keys(MOCK_DATA.vehicles).find(k => k.replace(/\s+/g, '') === cleanReg) || "MH12AB1234";
  const vehicle = MOCK_DATA.vehicles[matchKey];

  const container = document.getElementById('vehicleLookupResults');
  if (!container) return;

  container.style.display = 'block';
  container.classList.add('fade-in');

  let timelineHTML = '';
  vehicle.timeline.forEach(item => {
    timelineHTML += `
      <div style="display: flex; gap: var(--space-4); margin-bottom: var(--space-3); border-left: 2px solid var(--color-blue-primary); padding-left: var(--space-3);">
        <strong style="color: var(--color-blue-primary); min-width: 45px;">${item.year}</strong>
        <div>
          <h5 style="font-size: 0.9rem; margin: 0;">${item.title}</h5>
          <p style="font-size: 0.8rem; color: var(--color-text-tertiary); margin: 0;">${item.desc}</p>
        </div>
      </div>
    `;
  });

  container.innerHTML = `
    <div style="background: #FFFFFF; border: 1px solid var(--color-border); border-radius: var(--radius-lg); padding: var(--space-6); margin-top: var(--space-6);">
      <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: var(--space-4); margin-bottom: var(--space-6); border-bottom: 1px solid var(--color-border); padding-bottom: var(--space-4);">
        <div>
          <span class="badge badge-success" style="margin-bottom: 0.5rem;">${vehicle.status} REGISTRATION</span>
          <h3 style="color: var(--color-navy-950); margin-top: 0.25rem;">${vehicle.regNumber}</h3>
          <p style="font-size: 0.9rem; color: var(--color-text-secondary);">${vehicle.makerModel} (${vehicle.vehicleClass})</p>
        </div>
        <div>
          <button class="btn btn-sm btn-primary" onclick="startAppFlowWithVehicle('${vehicle.regNumber}')">Transfer Ownership →</button>
        </div>
      </div>

      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--space-4); margin-bottom: var(--space-6);">
        <div style="background: var(--color-bg-main); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <span style="font-size: 0.75rem; color: var(--color-text-tertiary); display: block;">INSURANCE</span>
          <strong style="color: var(--color-success); font-size: 0.9rem;">${vehicle.insurance.status}</strong>
          <p style="font-size: 0.75rem; color: var(--color-text-secondary); margin-top: 2px;">Valid till: ${vehicle.insurance.validTill}</p>
        </div>
        <div style="background: var(--color-bg-main); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <span style="font-size: 0.75rem; color: var(--color-text-tertiary); display: block;">PUC EMISSION</span>
          <strong style="color: ${vehicle.puc.status === 'VALID' ? 'var(--color-success)' : 'var(--color-danger)'}; font-size: 0.9rem;">${vehicle.puc.status}</strong>
          <p style="font-size: 0.75rem; color: var(--color-text-secondary); margin-top: 2px;">Valid till: ${vehicle.puc.validTill}</p>
        </div>
        <div style="background: var(--color-bg-main); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <span style="font-size: 0.75rem; color: var(--color-text-tertiary); display: block;">ROAD TAX</span>
          <strong style="color: var(--color-success); font-size: 0.9rem;">${vehicle.roadTax.status}</strong>
          <p style="font-size: 0.75rem; color: var(--color-text-secondary); margin-top: 2px;">${vehicle.roadTax.validTill}</p>
        </div>
        <div style="background: var(--color-bg-main); padding: var(--space-3); border-radius: var(--radius-md); border: 1px solid var(--color-border);">
          <span style="font-size: 0.75rem; color: var(--color-text-tertiary); display: block;">RTO JURISDICTION</span>
          <strong style="color: var(--color-navy-900); font-size: 0.85rem;">${vehicle.rtoOffice}</strong>
        </div>
      </div>

      <h4 style="margin-bottom: var(--space-3); color: var(--color-navy-900);">Vehicle Ownership & Compliance History</h4>
      ${timelineHTML}
    </div>
  `;

  container.scrollIntoView({ behavior: 'smooth' });
}

function startAppFlowWithVehicle(regNo) {
  APP_FLOW_STATE.formData.regNumber = regNo;
  showView('appFlowView');
  renderStep(1);
}
