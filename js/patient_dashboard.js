function viewPrescription() {
  alert(
    "Prescription Details\n\n" +
    "Doctor: Dr. Kumar\n" +
    "Medicine: Paracetamol 650mg\n" +
    "Dosage: Twice a day\n" +
    "Duration: 5 days"
  );
}
window.onload = function () {
  const token = localStorage.getItem("token");
  const doctor = localStorage.getItem("doctor");
  const date = localStorage.getItem("date");

  if (token) {
    document.getElementById("tokenValue").innerText = token;
    document.getElementById("doctorValue").innerText = doctor || "Not Assigned";
    document.getElementById("dateValue").innerText = date || "-";
  }
};
const doctor = localStorage.getItem("doctor");
const date = localStorage.getItem("date");
const token = localStorage.getItem("token");

const div = document.getElementById("appointmentDetails");

if (doctor && date && token) {
  div.innerHTML = `
    <h3>Your Appointment</h3>
    <p><b>Doctor:</b> ${doctor}</p>
    <p><b>Date:</b> ${date}</p>
    <p><b>Token No:</b> ${token}</p>
  `;
} else {
  div.innerHTML = "<p>No appointment booked yet</p>";
}