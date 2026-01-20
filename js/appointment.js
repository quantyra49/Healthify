alert("appointment.js loaded");

function bookAppointment() {
  alert("Button clicked");

  const doctor = document.getElementById("doctor").value;
  const date = document.getElementById("date").value;

  if (doctor === "" || date === "") {
    alert("Please select doctor and date");
    return;
  }

  const token = Math.floor(Math.random() * 100) + 1;

  localStorage.setItem("doctor", doctor);
  localStorage.setItem("date", date);
  localStorage.setItem("token", token);

  alert("Appointment booked. Token: " + token);

  window.location.href = "patient-dashboard.html";
}
// TEMP TEST - save dummy data (only for testing)
localStorage.setItem("doctor", "Dr. Anil Kumar");
localStorage.setItem("date", "2026-01-20");
localStorage.setItem("token", "5");
localStorage.setItem("patientName", "Test Patient");