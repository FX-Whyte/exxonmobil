// app.js
// Handles form wizard navigation for Spouse Vacation Request

document.addEventListener('DOMContentLoaded', function () {
  const step1Form = document.getElementById('step1-form');
  const step2Form = document.getElementById('step2-form');
  const toStep2Btn = document.getElementById('to-step2');
  const backToStep1Btn = document.getElementById('back-to-step1');
  const step1Indicator = document.getElementById('step1-indicator');
  const step2Indicator = document.getElementById('step2-indicator');
  const packageOptions = document.getElementById('package-options');
  const reviewSubmitBtn = document.getElementById('review-submit');
  const confirmationModal = document.getElementById('confirmation-modal');
  const confirmationSummary = document.getElementById('confirmation-summary');
  const cancelSubmitBtn = document.getElementById('cancel-submit');
  const confirmSubmitBtn = document.getElementById('confirm-submit');
  const loadingDiv = document.getElementById('loading');
  const successView = document.getElementById('success-view');
  const referenceIdSpan = document.getElementById('reference-id');
  // Helper to generate a simple reference ID
  function generateReferenceId(docId) {
    return docId.slice(-8).toUpperCase();
  }

  // Submit Request button handler
  if (confirmSubmitBtn) {
    confirmSubmitBtn.addEventListener('click', async function () {
      confirmationModal.style.display = 'none';
      loadingDiv.style.display = '';
      // Gather all form data
      const pkg = getSelectedPackageInfo();
      const data = {
        employeeName: document.getElementById('employeeName').value,
        employeeId: document.getElementById('employeeId').value,
        spouseName: document.getElementById('spouseName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        department: document.getElementById('department').value,
        vacationPackage: pkg.label,
        packageDetails: pkg.details,
        paymentRegion: document.getElementById('paymentRegion').value,
        startDate: document.getElementById('startDate').value,
        comments: document.getElementById('comments').value,
        acknowledgement: document.getElementById('acknowledgement').checked,
        submittedAt: new Date().toISOString()
      };
      try {
        // Submit to Node.js backend
  const response = await fetch('http://localhost:4000/submit-form', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(data)
        });
        const result = await response.json();
        loadingDiv.style.display = 'none';
        if (result.success) {
          successView.style.display = '';
          // Generate a random reference ID for now
          referenceIdSpan.textContent = Math.random().toString(36).substr(2, 8).toUpperCase();
          step1Form.reset();
          step2Form.reset();
        } else {
          alert(result.message || 'Submission failed. Please try again.');
        }
      } catch (err) {
        loadingDiv.style.display = 'none';
        alert('Submission failed. Please try again.');
      }
    });
  }
  // Helper to get selected package label and details
  function getSelectedPackageInfo() {
    const select = document.getElementById('vacationPackage');
    if (!select) return { label: '', details: '' };
    const selected = select.options[select.selectedIndex];
    return {
      label: selected.textContent || '',
      details: selected.getAttribute('data-details') || ''
    };
  }

  // Helper to escape HTML
  function escapeHTML(str) {
    return str.replace(/[&<>"']/g, function(tag) {
      const charsToReplace = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      };
      return charsToReplace[tag] || tag;
    });
  }

  // Review & Submit button handler
  if (reviewSubmitBtn) {
    reviewSubmitBtn.addEventListener('click', function () {
      // Validate required fields in step 2
      let valid = true;
      // Vacation package
      const vacationPackage = document.getElementById('vacationPackage');
      const packageError = document.getElementById('package-error');
      if (!vacationPackage || !vacationPackage.value) {
        packageError.textContent = 'Please select a vacation package.';
        valid = false;
      } else {
        packageError.textContent = '';
      }
      // Payment region
      const paymentRegion = document.getElementById('paymentRegion');
      const paymentRegionError = document.getElementById('paymentRegion-error');
      if (!paymentRegion.value) {
        paymentRegionError.textContent = 'Please select a payment region.';
        valid = false;
      } else {
        paymentRegionError.textContent = '';
      }
      // Start date
      const startDate = document.getElementById('startDate');
      const startDateError = document.getElementById('startDate-error');
      if (!startDate.value) {
        startDateError.textContent = 'Please select a start date.';
        valid = false;
      } else {
        startDateError.textContent = '';
      }
      // Acknowledgement
      const acknowledgement = document.getElementById('acknowledgement');
      const acknowledgementError = document.getElementById('acknowledgement-error');
      if (!acknowledgement.checked) {
        acknowledgementError.textContent = 'You must acknowledge the terms.';
        valid = false;
      } else {
        acknowledgementError.textContent = '';
      }
      if (!valid) return;

      // Gather all form data for summary
      const summary = [];
      summary.push('<strong>Personal Information</strong>');
      summary.push('Employee Name: ' + escapeHTML(document.getElementById('employeeName').value));
      summary.push('Employee ID: ' + escapeHTML(document.getElementById('employeeId').value));
      summary.push('Spouse Name: ' + escapeHTML(document.getElementById('spouseName').value));
      summary.push('Email: ' + escapeHTML(document.getElementById('email').value));
      summary.push('Phone: ' + escapeHTML(document.getElementById('phone').value));
      summary.push('Department: ' + escapeHTML(document.getElementById('department').value));
      summary.push('<br><strong>Vacation Details</strong>');
      const pkg = getSelectedPackageInfo();
      summary.push('Vacation Package: ' + escapeHTML(pkg.label));
      summary.push('<pre style="margin:0">' + escapeHTML(pkg.details) + '</pre>');
      summary.push('Payment Region: ' + escapeHTML(paymentRegion.value));
      summary.push('Preferred Start Date: ' + escapeHTML(startDate.value));
      summary.push('Additional Comments: ' + escapeHTML(document.getElementById('comments').value));

      confirmationSummary.innerHTML = summary.join('<br>');
      confirmationModal.style.display = '';
    });
  }

  // Cancel button handler for modal
  if (cancelSubmitBtn && confirmationModal) {
    cancelSubmitBtn.addEventListener('click', function () {
      confirmationModal.style.display = 'none';
    });
  }

  // Vacation packages data
  const vacationPackages = [
    {
      value: '1month',
      label: '1 Month Vacation ($3,000)',
      details: 'Administration Fee: $1,600.00\nAdditional Fee: $1,400.00\nTotal Amount: $3,000.00'
    },
    {
      value: '2months',
      label: '2 Months Vacation ($4,000)',
      details: 'Administration Fee: $2,200.00\nAdditional Fee: $1,800.00\nTotal Amount: $4,000.00'
    },
    {
      value: '3months',
      label: '3 Months Vacation ($5,000)',
      details: 'Administration Fee: $2,800.00\nAdditional Fee: $2,200.00\nTotal Amount: $5,000.00'
    },
    {
      value: '4months',
      label: '4 Months Vacation ($6,000)',
      details: 'Administration Fee: $3,400.00\nAdditional Fee: $2,600.00\nTotal Amount: $6,000.00'
    },
    {
      value: '5months',
      label: '5 Months Vacation ($7,000)',
      details: 'Management Fee: $4,200.00\nAdministration Fee: $2,800.00\nTotal Amount: $7,000.00'
    },
    {
      value: '6months',
      label: '6 Months Vacation ($8,000)',
      details: 'Administration Fee: $4,200.00\nAdditional Fee: $3,800.00\nTotal Amount: $8,000.00'
    }
  ];

  // Populate vacation package dropdown (as a select element)
  function renderPackageDropdown() {
    // Remove any existing dropdown
    let existing = document.getElementById('vacationPackage');
    if (existing) existing.remove();
    let select = document.createElement('select');
    select.id = 'vacationPackage';
    select.name = 'vacationPackage';
    select.required = true;
    let defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'Select Vacation Package';
    select.appendChild(defaultOption);
    vacationPackages.forEach(pkg => {
      let option = document.createElement('option');
      option.value = pkg.value;
      option.textContent = pkg.label;
      option.setAttribute('data-details', pkg.details);
      select.appendChild(option);
    });
    packageOptions.innerHTML = '';
    packageOptions.appendChild(select);
    // Show details below dropdown when selected
    let detailsDiv = document.createElement('div');
    detailsDiv.id = 'package-details';
    detailsDiv.style.marginTop = '0.5em';
    packageOptions.appendChild(detailsDiv);
    select.addEventListener('change', function() {
      let selected = select.options[select.selectedIndex];
      detailsDiv.textContent = selected.value ? selected.getAttribute('data-details').replace(/\\n/g, '\n') : '';
    });
  }

  renderPackageDropdown();

  // Simple validation for required fields in step 1
  function validateStep1() {
    let valid = true;
    const requiredFields = [
      'employeeName',
      'employeeId',
      'spouseName',
      'email',
      'phone',
      'department'
    ];
    requiredFields.forEach(id => {
      const input = document.getElementById(id);
      const error = document.getElementById(id + '-error');
      if (!input.value.trim()) {
        error.textContent = 'This field is required.';
        valid = false;
      } else {
        error.textContent = '';
      }
    });
    return valid;
  }

  // Next button handler
  if (toStep2Btn) {
    toStep2Btn.addEventListener('click', function () {
      if (validateStep1()) {
        // Show loader before moving to Vacation Details
        loadingDiv.style.display = '';
        setTimeout(function () {
          loadingDiv.style.display = 'none';
          step1Form.style.display = 'none';
          step2Form.style.display = '';
          step1Indicator.classList.remove('active');
          step1Indicator.removeAttribute('aria-current');
          step2Indicator.classList.add('active');
          step2Indicator.setAttribute('aria-current', 'step');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 800); // 800ms loader duration
      }
    });
  }

  // Back button handler
  if (backToStep1Btn) {
    backToStep1Btn.addEventListener('click', function () {
      step2Form.style.display = 'none';
      step1Form.style.display = '';
      step2Indicator.classList.remove('active');
      step2Indicator.removeAttribute('aria-current');
      step1Indicator.classList.add('active');
      step1Indicator.setAttribute('aria-current', 'step');
    });
  }
});
