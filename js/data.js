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
