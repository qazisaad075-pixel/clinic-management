let doctorAvailable = true;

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
    const pEl = document.getElementById("kpi-patients");
    if (pEl) pEl.innerText = appointments.length;

    const totalRev = appointments.reduce((sum, apt) => {
      const docObj = doctors.find(d => d.name === apt.doctor);
      return sum + (docObj ? docObj.feeNum : 0);
    }, 0);
    const revEl = document.getElementById("kpi-revenue");
    if (revEl) revEl.innerText = `Rs. ${totalRev.toLocaleString()}`;

    if (appointments.length === 0) {
      adminBody.innerHTML = `<tr><td colspan="4" class="px-5 py-8 text-center text-xs text-slate-400">No appointments booked yet. Click "+ New Booking" to add the first patient.</td></tr>`;
    } else {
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
  }

  const docList = document.getElementById("doctor-patient-list");
  if (docList) {
    const myPatients = appointments.filter(a => a.doctor === "Dr. Kamran Siddiqui");
    if (myPatients.length === 0) {
      docList.innerHTML = `<p class="py-6 text-center text-xs text-slate-400">No patients assigned in your queue yet.</p>`;
    } else {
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
  }

  const rxBox = document.getElementById("patient-rx-box");
  const usmanApt = appointments.find(a => a.patient.toLowerCase() === "usman ali");
  if (rxBox) {
    rxBox.innerText = usmanApt ? usmanApt.rx : "No active prescriptions yet.";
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
  switchTab(roleMenus[currentRole][0].id);
}

renderDoctors();
renderAllViews();
lucide.createIcons();
