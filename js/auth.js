let currentRole = "Admin";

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

  switchTab(roleMenus[currentRole][0].id);
}

function handleLogout() {
  document.getElementById("app-screen").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
  lucide.createIcons();
}
