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
