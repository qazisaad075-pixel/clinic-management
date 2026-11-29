// ==========================================
// 1. AUTHENTICATION & ROLE-BASED MENUS
// ==========================================
let currentRole = "Admin";
let doctorAvailable = true;

const roleMenus = {
  Admin: [
    { id: "admin-dashboard", label: "Admin Overview", icon: "layout-dashboard" },
    { id: "doctors", label: "Manage Doctors", icon: "stethoscope" },
    { id: "book", label: "New Appointment", icon: "calendar-plus" },
    { id: "ai", label: "AI Triage Logs", icon: "bot" }
  ],
  Doctor: [
    { id: "doctor-dashboard", label: "My Patient Queue", icon: "clipboard-list" },
    { id: "doctors", label: "Specialist Directory", icon: "stethoscope" },
    { id: "ai", label: "AI Clinical Helper", icon: "bot" }
  ],
  Patient: [
    { id: "patient-dashboard", label: "My Health Portal", icon: "heart-pulse" },
    { id: "book", label: "Book Appointment", icon: "calendar-plus" },
    { id: "doctors", label: "Find a Doctor", icon: "stethoscope" },
    { id: "ai", label: "AI Symptom Assistant", icon: "bot" }
  ]
};

function selectRole(role) {
  currentRole = role;
  document.querySelectorAll(".role-btn").forEach(btn => {
    btn.classList.remove("bg-white", "text-teal-700", "shadow-xs");
    btn.classList.add("text-slate-500");
  });
  const active = document.getElementById(`role-${role}`);
  if (active) {
    active.classList.add("bg-white", "text-teal-700", "shadow-xs");
    active.classList.remove("text-slate-500");
  }

  const emails = {
    Admin: "admin@aethercare.com",
    Doctor: "dr.kamran@aethercare.com",
    Patient: "usman.ali@gmail.com"
  };
  document.getElementById("login-email").value = emails[role];
}

function handleLogin(e) {
  e.preventDefault();
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-screen").classList.remove("hidden");
  document.getElementById("sidebar-role-badge").innerText = `${currentRole} Portal`;

  const greetings = {
    Admin: "Logged in as Clinic Admin",
    Doctor: "Dr. Kamran Siddiqui (Cardiologist)",
    Patient: "Patient: Usman Ali"
  };
  document.getElementById("user-greeting").innerText = greetings[currentRole];

  document.getElementById("header-book-btn").style.display = currentRole === "Doctor" ? "none" : "flex";

  const nav = document.getElementById("sidebar-nav");
  nav.innerHTML = roleMenus[currentRole].map(item => `
    <button onclick="switchTab('${item.id}')" id="nav-${item.id}" class="nav-btn w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white transition">
      <i data-lucide="${item.icon}" class="w-4 h-4"></i> ${item.label}
    </button>
  `).join("");

  const defaultTab = roleMenus[currentRole][0].id;
  switchTab(defaultTab);
}

function handleLogout() {
  document.getElementById("app-screen").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  lucide.createIcons();
}

// ==========================================
// 2. CLINIC DATA (In-Memory)
// ==========================================
const doctors = [
  { id: "doc-1", name: "Dr. Kamran Siddiqui", dept: "Cardiology", fee: "Rs. 3,500", status: "Available" },
  { id: "doc-2", name: "Dr. Ayesha Tariq", dept: "Dermatology", fee: "Rs. 2,500", status: "Available" },
  { id: "doc-3", name: "Dr. Bilal Mahmood", dept: "Neurology", fee: "Rs. 4,000", status: "In Consultation" },
  { id: "doc-4", name: "Dr. Sara Ahmed", dept: "General Medicine", fee: "Rs. 2,000", status: "Available" }
];

let appointments = [
  { id: 1, patient: "Usman Ali", doctor: "Dr. Kamran Siddiqui", time: "10:00 AM", status: "In Consultation", rx: "Atorvastatin 10mg, Aspirin 75mg" },
  { id: 2, patient: "Hina Fatima", doctor: "Dr. Ayesha Tariq", time: "10:30 AM", status: "Confirmed", rx: "Cetirizine 10mg" },
  { id: 3, patient: "Zainab Raza", doctor: "Dr. Bilal Mahmood", time: "11:15 AM", status: "Waiting", rx: "Sumatriptan 50mg" },
  { id: 4, patient: "Hamza Sheikh", doctor: "Dr. Sara Ahmed", time: "12:00 PM", status: "Completed", rx: "Vitamin D3" },
  { id: 5, patient: "Bilal Khan", doctor: "Dr. Kamran Siddiqui", time: "02:30 PM", status: "Waiting", rx: "ECG & Lipid Profile Recommended" }
];

// ==========================================
// 3. NAVIGATION & ROLE RENDERING
// ==========================================
function switchTab(tabName) {
  document.querySelectorAll(".tab-section").forEach(sec => sec.classList.add("hidden"));
  const target = document.getElementById(`tab-${tabName}`);
  if (target) target.classList.remove("hidden");

  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.classList.remove("bg-teal-500/20", "text-teal-300", "font-medium");
    btn.classList.add("text-slate-400");
  });
  const activeBtn = document.getElementById(`nav-${tabName}`);
  if (activeBtn) {
    activeBtn.classList.add("bg-teal-500/20", "text-teal-300", "font-medium");
    activeBtn.classList.remove("text-slate-400");
  }

  const titles = {
    "admin-dashboard": "Admin Executive Dashboard",
    "doctor-dashboard": "Doctor Consultation Workspace",
    "patient-dashboard": "Patient Health & Appointments",
    "doctors": "Specialists Directory",
    "book": "Schedule Appointment",
    "ai": "AI Patient Concierge"
  };
  document.getElementById("page-title").innerText = titles[tabName] || "AetherCare";
  renderAllViews();
  lucide.createIcons();
}

function renderAllViews() {
  const adminBody = document.getElementById("admin-appointments-table");
  if (adminBody) {
    document.getElementById("kpi-appointments").innerText = appointments.length;
    adminBody.innerHTML = appointments.map(apt => `
      <tr class="hover:bg-slate-50">
        <td class="px-5 py-3.5 font-medium">${apt.patient}</td>
        <td class="px-5 py-3.5 text-slate-600">${apt.doctor}</td>
        <td class="px-5 py-3.5 text-slate-500">${apt.time}</td>
        <td class="px-5 py-3.5">
          <button onclick="cycleStatus(${apt.id})" class="px-2.5 py-1 rounded-full text-xs font-medium bg-teal-50 text-teal-700 border border-teal-200">${apt.status}</button>
        </td>
      </tr>
    `).join("");
  }

  const docList = document.getElementById("doctor-patient-list");
  if (docList) {
    const myPatients = appointments.filter(a => a.doctor === "Dr. Kamran Siddiqui");
    docList.innerHTML = myPatients.map(p => `
      <div class="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p class="font-semibold text-slate-900">${p.patient} <span class="text-xs text-slate-400">• ${p.time}</span></p>
          <p class="text-xs text-slate-500 mt-0.5">Prescription / Notes: <span class="text-teal-700 font-medium">${p.rx}</span></p>
        </div>
        <div class="flex items-center gap-2">
          <button onclick="addPrescription(${p.id})" class="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 font-medium">Update Rx</button>
          <button onclick="cycleStatus(${p.id})" class="text-xs px-3 py-1.5 rounded-lg bg-teal-600 text-white font-medium">${p.status}</button>
        </div>
      </div>
    `).join("");
  }

  const rxBox = document.getElementById("patient-rx-box");
  const usmanApt = appointments.find(a => a.patient === "Usman Ali");
  if (rxBox && usmanApt) {
    rxBox.innerText = usmanApt.rx;
  }
}

function toggleDoctorDuty() {
  doctorAvailable = !doctorAvailable;
  const btn = document.getElementById("doctor-duty-btn");
  btn.innerHTML = `<i data-lucide="circle-dot" class="w-4 h-4"></i> Status: ${doctorAvailable ? "Available" : "In Surgery / Busy"}`;
  lucide.createIcons();
}

function addPrescription(id) {
  const note = prompt("Enter updated prescription or diagnosis notes:");
  if (!note) return;
  appointments = appointments.map(a => a.id === id ? { ...a, rx: note, status: "Completed" } : a);
  renderAllViews();
}

function cycleStatus(id) {
  const states = ["Waiting", "Confirmed", "In Consultation", "Completed"];
  appointments = appointments.map(apt => {
    if (apt.id !== id) return apt;
    const next = states[(states.indexOf(apt.status) + 1) % states.length];
    return { ...apt, status: next };
  });
  renderAllViews();
}

function renderDoctors() {
  const grid = document.getElementById("doctors-grid");
  const select = document.getElementById("doctor-select");
  if (!grid || !select) return;

  grid.innerHTML = doctors.map(doc => `
    <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
      <div class="flex items-center gap-3.5">
        <div class="w-11 h-11 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center"><i data-lucide="user-round-check" class="w-5 h-5"></i></div>
        <div>
          <h4 class="font-bold text-slate-900">${doc.name}</h4>
          <p class="text-xs text-teal-600 font-medium">${doc.dept} • ${doc.fee}</p>
          <span class="inline-block mt-1.5 text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700">${doc.status}</span>
        </div>
      </div>
      <button onclick="quickBook('${doc.name}')" class="bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold px-3.5 py-2 rounded-xl flex items-center gap-1">
        <i data-lucide="calendar" class="w-3.5 h-3.5"></i> Book
      </button>
    </div>
  `).join("");

  select.innerHTML = doctors.map(doc => `<option value="${doc.name}">${doc.name} (${doc.dept})</option>`).join("");
  lucide.createIcons();
}

function quickBook(doctorName) {
  document.getElementById("doctor-select").value = doctorName;
  switchTab("book");
}

function bookAppointment(e) {
  e.preventDefault();
  const patient = document.getElementById("patient-name").value;
  const doctor = document.getElementById("doctor-select").value;
  const time = document.getElementById("time-select").value;

  appointments.unshift({
    id: Date.now(),
    patient,
    doctor,
    time,
    status: "Confirmed",
    rx: "Initial Checkup Pending"
  });

  document.getElementById("patient-name").value = "";
  const homeTab = roleMenus[currentRole][0].id;
  switchTab(homeTab);
}

// ==========================================
// 4. AI SYMPTOM TRIAGE ASSISTANT
// ==========================================
function sendChat(e) {
  e.preventDefault();
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text) return;

  const chatBox = document.getElementById("chat-box");
  chatBox.innerHTML += `<div class="flex justify-end"><div class="bg-teal-600 text-white px-4 py-2 rounded-2xl rounded-br-none max-w-[80%]">${text}</div></div>`;
  input.value = "";

  const lower = text.toLowerCase();
  let reply = "Aap ke symptoms ke mutabiq <b>Dr. Sara Ahmed (General Medicine)</b> se checkup karwana behtar rahega.";
  let recDoc = "Dr. Sara Ahmed";

  if (lower.includes("heart") || lower.includes("chest") || lower.includes("dil") || lower.includes("bp")) {
    reply = "Chest ya heart se mutaliq symptoms ke liye foran <b>Dr. Kamran Siddiqui (Cardiologist)</b> ko dikhayein.";
    recDoc = "Dr. Kamran Siddiqui";
  } else if (lower.includes("skin") || lower.includes("rash") || lower.includes("allergy") || lower.includes("acne")) {
    reply = "Skin allergy ya rash ke liye <b>Dr. Ayesha Tariq (Dermatologist)</b> sab se best specialist hain.";
    recDoc = "Dr. Ayesha Tariq";
  } else if (lower.includes("headache") || lower.includes("migraine") || lower.includes("sar") || lower.includes("dizzy")) {
    reply = "Musalsal sar dard ya migraine ke liye <b>Dr. Bilal Mahmood (Neurologist)</b> se consult karein.";
    recDoc = "Dr. Bilal Mahmood";
  }

  setTimeout(() => {
    chatBox.innerHTML += `
      <div class="flex justify-start">
        <div class="bg-white border p-3 rounded-2xl rounded-bl-none max-w-[80%] shadow-xs space-y-2">
          <p>${reply}</p>
          <button onclick="quickBook('${recDoc}')" class="text-xs bg-teal-600 text-white px-3 py-1.5 rounded-lg font-medium flex items-center gap-1">
            <i data-lucide="calendar-check" class="w-3.5 h-3.5"></i> Book ${recDoc}
          </button>
        </div>
      </div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
    lucide.createIcons();
  }, 400);
}

// Initialize
renderDoctors();
renderAllViews();
lucide.createIcons();