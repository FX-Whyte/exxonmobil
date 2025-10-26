// admin.js

// Simple admin login/logout logic (no Firebase)
document.addEventListener('DOMContentLoaded', function () {
	const loginForm = document.getElementById('admin-login-form');
	const emailInput = document.getElementById('admin-email');
	const passwordInput = document.getElementById('admin-password');
	const loginError = document.getElementById('admin-login-error');
	const dashboard = document.getElementById('dashboard');
	const adminUserSpan = document.getElementById('admin-user');
	const logoutBtn = document.getElementById('logout-btn');
	const notAuthorized = document.getElementById('not-authorized');
	const logoutBtn2 = document.getElementById('logout-btn2');
	const requestsTableContainer = document.getElementById('requests-table-container');

	// Hardcoded admin credentials
	const ADMIN_EMAIL = 'admin@example.com';
	const ADMIN_PASSWORD = 'password123';

	function showDashboard(email) {
		loginForm.style.display = 'none';
		dashboard.style.display = '';
		adminUserSpan.textContent = email;
		notAuthorized.style.display = 'none';
		fetchAndRenderSubmissions();
	}
	function showLogin() {
		loginForm.style.display = '';
		dashboard.style.display = 'none';
		adminUserSpan.textContent = '';
		notAuthorized.style.display = 'none';
		loginError.textContent = '';
		emailInput.value = '';
		passwordInput.value = '';
		if (requestsTableContainer) requestsTableContainer.innerHTML = '';
	}

	// Fetch and render submissions
	async function fetchAndRenderSubmissions() {
		if (!requestsTableContainer) return;
		requestsTableContainer.innerHTML = '<em>Loading...</em>';
		try {
			const res = await fetch('/admin/submissions');
			const data = await res.json();
			if (data.success && Array.isArray(data.submissions)) {
				if (data.submissions.length === 0) {
					requestsTableContainer.innerHTML = '<p>No submissions yet.</p>';
				} else {
					let html = '<table class="admin-table"><thead><tr>' +
						'<th>Name</th><th>Employee ID</th><th>Spouse</th><th>Email</th><th>Phone</th><th>Department</th><th>Package</th><th>Start Date</th><th>Submitted</th></tr></thead><tbody>';
					data.submissions.forEach(sub => {
						html += `<tr><td>${sub.employeeName||''}</td><td>${sub.employeeId||''}</td><td>${sub.spouseName||''}</td><td>${sub.email||''}</td><td>${sub.phone||''}</td><td>${sub.department||''}</td><td>${sub.vacationPackage||''}</td><td>${sub.startDate||''}</td><td>${sub.createdAt ? new Date(sub.createdAt).toLocaleString() : ''}</td></tr>`;
					});
					html += '</tbody></table>';
					requestsTableContainer.innerHTML = html;
				}
			} else {
				requestsTableContainer.innerHTML = '<span class="error">Failed to load submissions.</span>';
			}
		} catch (err) {
			requestsTableContainer.innerHTML = '<span class="error">Error loading submissions.</span>';
		}
	}

	// Login form submit
	if (loginForm) {
		loginForm.addEventListener('submit', function(e) {
			e.preventDefault();
			loginError.textContent = '';
			const email = emailInput.value.trim();
			const password = passwordInput.value;
			if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
				showDashboard(email);
			} else {
				loginError.textContent = 'Invalid email or password.';
			}
		});
	}

	// Logout
	function handleLogout() {
		showLogin();
	}
	if (logoutBtn) {
		logoutBtn.addEventListener('click', handleLogout);
	}
	if (logoutBtn2) {
		logoutBtn2.addEventListener('click', handleLogout);
	}

	// On page load, show login
	showLogin();
});
