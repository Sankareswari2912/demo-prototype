// ---------- Demo accounts ----------
// Each account has its own role + identity. This is what lets the demo
// "switch accounts" instead of only switching abstract roles.
const ACCOUNTS = [
  { id: 'p1', role: 'Patient', name: 'Lakshmi Devi', sub: 'Patient • Melur Village', avatar: 'L' },
  { id: 'p2', role: 'Patient', name: 'Ravi Kumar', sub: 'Patient • Usilampatti', avatar: 'R' },
  { id: 'hw1', role: 'Health Worker', name: 'Anitha', sub: 'ASHA Worker • Melur Sub-Centre', avatar: 'A' },
  { id: 'd1', role: 'Doctor', name: 'Dr. Priya Sharma', sub: 'General Medicine', avatar: 'P' },
  { id: 'd2', role: 'Doctor', name: 'Dr. Arvind Rao', sub: 'Cardiology', avatar: 'R' },
  { id: 'ad1', role: 'Facility Administrator', name: 'Muthu', sub: 'District Hospital Admin', avatar: 'M' },
];
function findAccount(id) { return ACCOUNTS.find(a => a.id === id) || null; }
function currentAccount() { return findAccount(state.accountId); }

const state = {
  page: localStorage.getItem('page') || 'landing',
  accountId: localStorage.getItem('accountId') || null,
  role: localStorage.getItem('role') || null,
  dark: localStorage.getItem('dark') === 'true',
  selected: [],
  appointments: JSON.parse(localStorage.getItem('appointments') || '[]'),
  profileOpen: false,
};

const pages = ['dashboard', 'triage', 'appointments', 'teleconsultation', 'records', 'referrals', 'medicines', 'diagnostics', 'highrisk', 'emergency', 'analytics', 'settings'];
const meds = [['Paracetamol', 'Available', 'Melur PHC - 120 Units'], ['Insulin', 'Limited', 'Rural Hospital - 10 Units'], ['Amoxicillin', 'Available', 'Melur PHC - 80 Units'], ['Emergency Injection', 'Out of Stock', 'District Store - 0 Units']];

function save() {
  localStorage.setItem('page', state.page);
  localStorage.setItem('accountId', state.accountId || '');
  localStorage.setItem('role', state.role || '');
  localStorage.setItem('dark', state.dark);
  localStorage.setItem('appointments', JSON.stringify(state.appointments));
}
function toast(m) { document.getElementById('toastBox').insertAdjacentHTML('beforeend', `<div class="toast-msg">✓ ${m}</div>`); setTimeout(() => document.querySelector('.toast-msg')?.remove(), 3000) }
function go(p) { state.page = p; state.profileOpen = false; save(); render() }

// ---------- Account switching ----------
function switchAccount(id) {
  const acc = findAccount(id);
  if (!acc) return;
  state.accountId = acc.id;
  state.role = acc.role;
  state.profileOpen = false;
  state.page = state.role === 'Facility Administrator' ? 'analytics' : 'dashboard';
  save();
  toast('Switched to ' + acc.name + ' (' + acc.role + ')');
  render();
}
function selectRole(id) { switchAccount(id); } // used from the login/role screen
function toggleProfile(ev) { ev?.stopPropagation(); state.profileOpen = !state.profileOpen; render() }
function signOut() {
  state.accountId = null;
  state.role = null;
  state.profileOpen = false;
  state.page = 'landing';
  save();
  render();
}

function profileMenu() {
  if (!state.profileOpen) return '';
  const groups = {};
  ACCOUNTS.forEach(a => { (groups[a.role] = groups[a.role] || []).push(a) });
  const sections = Object.keys(groups).map(role => `
    <div class="acc-group-label">${role}</div>
    ${groups[role].map(a => `
      <div class="acc ${a.id === state.accountId ? 'active' : ''}" onclick="switchAccount('${a.id}')">
        <div class="avatar-circle">${a.avatar}</div>
        <div class="flex-grow-1">
          <div class="fw-semibold">${a.name}</div>
          <small class="text-secondary">${a.sub}</small>
        </div>
        ${a.id === state.accountId ? '<i class="fa-solid fa-check text-primary"></i>' : ''}
      </div>`).join('')}
  `).join('<hr>');
  return `<div class="profile-menu" onclick="event.stopPropagation()">
    <div class="px-2 pb-2"><small class="text-secondary">Switch account</small></div>
    ${sections}
    <hr>
    <div class="acc" onclick="signOut()"><div class="avatar-circle" style="background:#dc2626"><i class="fa-solid fa-arrow-right-from-bracket"></i></div><div class="fw-semibold text-danger">Sign Out</div></div>
  </div>`;
}

function layout(content) {
  const acc = currentAccount();
  return `<div class="sidebar"><div class="brand mb-4"><i class="fa-solid fa-heart-pulse"></i> ArogyaConnect</div>${[['dashboard', 'fa-house'], ['triage', 'fa-stethoscope'], ['appointments', 'fa-calendar'], ['teleconsultation', 'fa-video'], ['records', 'fa-file-medical'], ['referrals', 'fa-hospital'], ['medicines', 'fa-pills'], ['diagnostics', 'fa-flask'], ['highrisk', 'fa-triangle-exclamation'], ['emergency', 'fa-siren-on'], ['analytics', 'fa-chart-line'], ['settings', 'fa-gear']].map(x => `<a class="nav-link ${state.page === x[0] ? 'active' : ''}" onclick="go('${x[0]}')"><i class="fa-solid ${x[1]} me-2"></i>${x[0].replace('highrisk', 'High Risk')}</a>`).join('')}<hr><small>📡 Offline-ready demo</small></div><div class="main"><div class="topbar d-flex align-items-center gap-3 px-4"><div class="input-group searchbox"><span class="input-group-text"><i class="fa fa-search"></i></span><input class="form-control" placeholder="Search patients, doctors, medicines..."></div><select class="form-select w-auto"><option>English</option><option>मराठी</option><option>हिंदी</option></select><button class="btn btn-light" onclick="toggleDark()">${state.dark ? '☀️' : '🌙'}</button><div class="profile-wrap"><button class="btn btn-light d-flex align-items-center gap-2" onclick="toggleProfile(event)"><div class="avatar-circle avatar-sm">${acc ? acc.avatar : '?'}</div><span class="d-none d-md-inline">${acc ? acc.name : 'Account'}</span><i class="fa-solid fa-chevron-down small"></i></button>${profileMenu()}</div></div><main class="page">${content}</main></div><div class="mobile-nav">${[['dashboard', '🏠'], ['triage', '🩺'], ['appointments', '📅'], ['emergency', '🚨'], ['settings', '👤']].map(x => `<button onclick="go('${x[0]}')">${x[1]}<br><small>${x[0]}</small></button>`).join('')}</div></div>`;
}

function landing() { return `<div class="container py-4"><nav class="d-flex justify-content-between align-items-center"><div class="brand">🩺 ArogyaConnect</div><button class="btn btn-primary" onclick="go('login')">Get Started</button></nav><section class="hero mt-5 row align-items-center"><div class="col-md-7"><span class="badge text-bg-primary">One connected healthcare ecosystem</span><h1 class="display-4 fw-bold mt-3">Healthcare Access for Everyone, Everywhere</h1><p class="lead text-secondary">Connecting rural communities with doctors, health workers, diagnostics, medicines, and healthcare facilities through one integrated digital platform.</p><button class="btn btn-primary btn-lg me-2" onclick="go('login')">Get Started</button><button class="btn btn-outline-primary btn-lg" onclick="document.getElementById('features').scrollIntoView()">Explore Services</button></div><div class="col-md-5 text-center display-1">🏥<h3 class="mt-3">Care that reaches every village</h3></div></section><section id="features" class="py-5"><h2>Platform Features</h2><div class="row g-3">${['🩺 Teleconsultation', '📅 Smart Appointment', '📋 Digital Records', '🏥 Referral Tracking', '💊 Medicine Availability', '🚨 Emergency Support', '🤖 AI Health Triage', '🌐 Multilingual Support'].map(x => `<div class="col-md-3"><div class="card p-3 h-100"><h4>${x}</h4><p class="text-secondary">Simple healthcare support designed for rural communities.</p></div></div>`).join('')}</div></section></div>` }

function login() {
  const groups = {};
  ACCOUNTS.forEach(a => { (groups[a.role] = groups[a.role] || []).push(a) });
  const roleIcon = { Patient: '👤', 'Health Worker': '👩‍⚕️', Doctor: '🩺', 'Facility Administrator': '🏢' };
  return `<div class="container py-5 text-center"><div class="brand justify-content-center">🩺 ArogyaConnect</div><h1 class="mt-4">Who are you signing in as?</h1><p>Select a demo account. No password required — you can switch accounts anytime from the top bar.</p>
    ${Object.keys(groups).map(role => `
      <h5 class="text-start mt-4 mb-2">${roleIcon[role] || ''} ${role}</h5>
      <div class="row justify-content-start g-3">
        ${groups[role].map(a => `
          <div class="col-md-4">
            <div class="card p-4 text-start h-100">
              <div class="avatar-circle mb-2">${a.avatar}</div>
              <h5 class="mb-0">${a.name}</h5>
              <p class="text-secondary mb-3">${a.sub}</p>
              <button class="btn btn-primary" onclick="selectRole('${a.id}')">Continue as ${a.name.split(' ')[0]}</button>
            </div>
          </div>`).join('')}
      </div>`).join('')}
  </div>` }

function dashboard() { const acc = currentAccount(); return `<div class="hero"><h1>Good Morning, ${acc ? acc.name.split(' ')[0] : ''} 👋</h1><p>How are you feeling today? Here is your healthcare overview.</p></div><div class="row g-3 my-3">${[['Upcoming Appointment', 'Tomorrow', 'Dr. Priya • 10:30 AM', '📅'], ['Current Queue', 'A-24', '6 patients ahead', '🎟️'], ['Medicine Availability', '3 / 4', 'Medicines available', '💊'], ['Pending Follow-up', '3 Days', 'Follow-up due soon', '📋']].map(x => `<div class="col-md-3"><div class="card p-3"><div class="fs-3">${x[3]}</div><small>${x[0]}</small><h3>${x[1]}</h3><small>${x[2]}</small></div></div>`).join('')}</div><h3>Quick Actions</h3><div class="row g-3">${[['triage', '🩺', 'AI Health Check'], ['appointments', '📅', 'Book Appointment'], ['teleconsultation', '🎥', 'Teleconsultation'], ['records', '📋', 'Health Records'], ['medicines', '💊', 'Medicines'], ['emergency', '🚨', 'Emergency Help']].map(x => `<div class="col-6 col-md-2"><div class="card quick text-center p-3" onclick="go('${x[0]}')"><div class="fs-2">${x[1]}</div><small>${x[2]}</small></div></div>`).join('')}</div>` }
function triage() { let sy = ['Fever', 'Cough', 'Headache', 'Chest Pain', 'Breathing Difficulty', 'Stomach Pain', 'Pregnancy', 'Diabetes', 'High Blood Pressure']; return `<h1>AI Digital Health Triage</h1><p class="text-secondary">Simulated decision support only.</p><div class="card p-4"><h5>Select Symptoms</h5><div id="chips">${sy.map(x => `<button class="chip" onclick="symptom(this,'${x}')">${x}</button>`).join('')}</div><div class="row g-3 mt-2"><div class="col-md-3"><label>Temperature °C</label><input id="temp" class="form-control"></div><div class="col-md-3"><label>Blood Pressure</label><input class="form-control"></div><div class="col-md-3"><label>Oxygen %</label><input id="oxy" class="form-control"></div><div class="col-md-3"><label>Blood Sugar</label><input class="form-control"></div></div><button class="btn btn-primary mt-4" onclick="checkTriage()">Check Priority</button></div><div id="triageResult" class="mt-3"></div><div class="alert alert-warning mt-3">⚠ This AI system provides decision support only and does not replace a professional doctor.</div>` }
function appointments() { return `<h1>Appointments & Queue</h1><div class="row g-3"><div class="col-md-7"><div class="card p-4"><div class="row g-3">${['Healthcare Facility', 'Department', 'Doctor', 'Date', 'Time'].map((x, i) => `<div class="col-md-6"><label>${x}</label>${i === 3 ? '<input type="date" class="form-control">' : `<select class="form-select"><option>Select ${x}</option><option>Melur PHC</option><option>General Medicine</option><option>Dr. Priya Sharma</option><option>10:30 AM</option></select>`}</div>`).join('')}</div><button class="btn btn-primary mt-4" onclick="bookAppointment()">Confirm Appointment</button></div></div><div class="col-md-5"><div class="card p-4" id="bookingResult"><h3>Queue Status</h3><p>Book an appointment to generate your token.</p></div></div></div>` }
function tele() { return `<h1>Teleconsultation</h1><div class="row g-3"><div class="col-md-8"><div class="row g-2"><div class="col-md-7"><div class="video">👩‍⚕️<h4>Dr. Priya Sharma</h4><small>General Physician • Connected</small></div></div><div class="col-md-5"><div class="video">👤<h5>${currentAccount() ? currentAccount().name.split(' ')[0] : 'Patient'}</h5><small>Patient Video</small></div></div></div><div class="text-center mt-3"><span class="me-3" id="timer">00:00</span><button class="btn btn-light">🎤</button> <button class="btn btn-light">📷</button> <button class="btn btn-warning" onclick="toast('Low network: switched to audio mode')">Switch to Audio Mode</button> <button class="btn btn-danger">📞 End</button></div></div><div class="col-md-4"><div class="card p-3"><h4>Patient Details</h4><p>Age: 45</p><p>Blood Group: B+</p><p>Allergies: None</p><p>Condition: Diabetes</p><hr><h5>Chat</h5><p><b>Doctor:</b> How are you feeling today?</p><input class="form-control" placeholder="Type a message..."></div></div></div>` }
function records() { return `<h1>Digital Health Records</h1><div class="btn-group mb-3">${['Consultations', 'Prescriptions', 'Diagnostics', 'Referrals', 'Vaccinations'].map(x => `<button class="btn btn-outline-primary">${x}</button>`).join('')}</div><div class="card p-4"><h3>August 2026</h3>${['🩺 Doctor Consultation — Fever and headache', '🧪 Blood Test — Report Available', '💊 Prescription — Medicines prescribed', '🏥 Referral — District Hospital', '📅 Follow-up — Scheduled for next week'].map(x => `<div class="timeline-item">${x}</div>`).join('')}</div>` }
function referrals() { return `<h1>Referral Tracking</h1><div class="card p-4 text-center">${['✓ Referral Created', '✓ Accepted by PHC', '✓ Patient Arrived', '○ Treatment Pending', '○ Follow-up'].map((x, i) => `<div class="p-2 ${i < 3 ? 'text-success' : 'text-secondary'}">${x}</div>${i < 4 ? '↓' : ''}`).join('')}</div><div class="card p-4 mt-3"><h4>Healthcare Journey</h4><div class="d-flex justify-content-between flex-wrap gap-2"><b>Sub-Centre</b> → <b>Primary Health Centre</b> → <b>Rural Hospital</b> → <b>District Hospital</b></div></div>` }
function medicines() { return `<h1>Medicine Availability</h1><input class="form-control mb-3" placeholder="Search medicine..." oninput="filterMeds(this.value)"><div class="row g-3" id="medList">${medCards(meds)}</div>` } function medCards(a) { return a.map(m => `<div class="col-md-3"><div class="card p-3"><div class="fs-2">💊</div><h4>${m[0]}</h4><span class="status ${m[1] === 'Available' ? 'available' : m[1] === 'Limited' ? 'limited' : 'out'}">${m[1]}</span><p class="mt-2 mb-0">${m[2]}</p></div></div>`).join('') }
function diagnostics() { return `<h1>Diagnostic Availability</h1><div class="card p-4"><table class="table"><thead><tr><th>Diagnostic Test</th><th>Status</th></tr></thead><tbody>${[['Blood Test', 'Available'], ['X-Ray', 'Available'], ['ECG', 'Limited'], ['Ultrasound', 'Not Available']].map(x => `<tr><td>${x[0]}</td><td><span class="status ${x[1] === 'Available' ? 'available' : x[1] === 'Limited' ? 'limited' : 'out'}">${x[1]}</span></td></tr>`).join('')}</tbody></table></div>` }
function highrisk() { return `<h1>High-Risk Patient Monitoring</h1><div class="row g-3">${[['🤰', 'Maternal Care', 'High Risk Patients: 12', 'Follow-ups Pending: 4'], ['❤️', 'Hypertension', 'Patients: 48', 'Missed Checkups: 6'], ['🩸', 'Diabetes', 'Patients: 35', 'High Risk: 8'], ['👶', 'Child Healthcare', 'Vaccination Due: 15', '']].map(x => `<div class="col-md-3"><div class="card p-3"><div class="fs-2">${x[0]}</div><h4>${x[1]}</h4><p>${x[2]}<br>${x[3]}</p></div></div>`).join('')}</div><div class="card p-4 mt-4"><h3>⚠ Active Alerts</h3><p>High-risk pregnancy check-up overdue</p><p>Diabetes patient missed follow-up</p><p>Child vaccination due</p></div>` }
function emergency() { return `<div class="emergency"><div class="display-2">🚨</div><h1>Emergency Support</h1><p>Use this only in a real medical emergency.</p><button class="btn btn-danger btn-lg p-4" onclick="activateEmergency()">🚨 REQUEST EMERGENCY HELP</button><div id="emResult" class="mt-4"></div></div>` }
function analytics() { return `<h1>Healthcare Analytics</h1><div class="row g-3">${[['Total Patients', '1,240'], ["Today's Consultations", '86'], ['Teleconsultations', '42'], ['Average Waiting Time', '28 min'], ['Pending Referrals', '16'], ['High-Risk Patients', '34']].map(x => `<div class="col-md-4"><div class="card p-3"><small>${x[0]}</small><h2>${x[1]}</h2></div></div>`).join('')}</div><div class="row g-3 mt-2"><div class="col-md-6"><div class="card p-4"><h4>Daily Patient Visits</h4><div class="progress" style="height:25px"><div class="progress-bar" style="width:86%">86 Visits</div></div></div></div><div class="col-md-6"><div class="card p-4"><h4>Referral Completion</h4><div class="progress" style="height:25px"><div class="progress-bar bg-success" style="width:78%">78%</div></div></div></div></div>` }
function settings() {
  const acc = currentAccount();
  return `<h1>Settings</h1><div class="card p-4 mb-3"><h5>Account</h5><div class="d-flex align-items-center gap-3 mb-3"><div class="avatar-circle">${acc ? acc.avatar : '?'}</div><div><div class="fw-semibold">${acc ? acc.name : ''}</div><small class="text-secondary">${acc ? acc.sub : ''}</small></div></div><button class="btn btn-outline-primary" onclick="toggleProfile(event)">Switch Account</button> <button class="btn btn-outline-danger" onclick="signOut()">Sign Out</button></div><div class="card p-4"><div class="form-check form-switch mb-3"><input class="form-check-input" type="checkbox" ${state.dark ? 'checked' : ''} onchange="toggleDark()"><label>Dark Mode</label></div><div class="form-check form-switch mb-3"><input class="form-check-input" type="checkbox"><label>Notifications</label></div><div class="form-check form-switch mb-3"><input class="form-check-input" type="checkbox"><label>High Contrast Mode</label></div><button class="btn btn-primary" onclick="syncData()">Sync Data</button> <button class="btn btn-outline-danger" onclick="localStorage.clear();location.reload()">Reset Demo Data</button></div>`
}

function toggleDark() { state.dark = !state.dark; save(); render() }
function symptom(el, x) { el.classList.toggle('selected'); state.selected.includes(x) ? state.selected = state.selected.filter(a => a !== x) : state.selected.push(x) }
function checkTriage() { let r = '🟢 GREEN', m = 'Condition appears stable. You can schedule a routine consultation.'; let t = +document.getElementById('temp').value, o = +document.getElementById('oxy').value; if (state.selected.includes('Chest Pain') || (o && o < 90)) { r = '🔴 RED'; m = 'Emergency attention required. Please contact the nearest healthcare facility.' } else if (state.selected.includes('Breathing Difficulty') || t >= 39) { r = '🟠 ORANGE'; m = 'High priority consultation recommended.' } else if (state.selected.length >= 3 || state.selected.includes('Pregnancy')) { r = '🟡 YELLOW'; m = 'Consult a doctor soon.' } document.getElementById('triageResult').innerHTML = `<div class="card p-4"><h2>${r}</h2><p>${m}</p></div>` }
function bookAppointment() { let token = 'A-' + Math.floor(20 + Math.random() * 10); state.appointments.push({ token }); save(); document.getElementById('bookingResult').innerHTML = `<h2 class="text-success">Appointment Confirmed ✅</h2><p>Token Number: <b>${token}</b></p><p>Current Token: A-18</p><p>Patients Ahead: 6</p><p>Estimated Waiting Time: 35 Minutes</p><div class="progress"><div class="progress-bar" style="width:60%"></div></div>`; toast('Appointment booked successfully') }
function filterMeds(q) { document.getElementById('medList').innerHTML = medCards(meds.filter(x => x[0].toLowerCase().includes(q.toLowerCase()))) }
function activateEmergency() { document.getElementById('emResult').innerHTML = '<div class="card p-4 text-start"><h3 class="text-danger">EMERGENCY ALERT ACTIVATED</h3><p>📍 Patient Location: Demo Location</p><p>🏥 Nearest Facility: Primary Health Centre</p><p>✓ Health Worker Notified</p><p>✓ Facility Notified</p><p>✓ Emergency Referral Created</p></div>'; toast('Emergency alert activated') }
function syncData() { toast('Syncing data...'); setTimeout(() => toast('Data synchronized successfully'), 1200) }

function render() {
  document.body.className = state.dark ? 'dark' : '';
  // If we have no active account, force the visitor to landing/login pages only.
  if (!state.accountId && !['landing', 'login'].includes(state.page)) state.page = 'landing';
  let c = { landing, login, dashboard, triage, appointments, teleconsultation: tele, records, referrals, medicines, diagnostics, highrisk, emergency, analytics, settings }[state.page]();
  document.getElementById('app').innerHTML = ['landing', 'login'].includes(state.page) ? c : layout(c);
}
// Close the account-switcher dropdown when clicking anywhere else on the page.
document.addEventListener('click', () => { if (state.profileOpen) { state.profileOpen = false; render() } });

setInterval(() => { let e = document.getElementById('timer'); if (e) { let s = (e.dataset.s ? +e.dataset.s : 0) + 1; e.dataset.s = s; e.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0') } }, 1000);
render();
