function sendOTP() {
    alert("Demo OTP is 1234");
}

function verifyOTP() {
    let role = prompt("Enter role: patient or doctor");

    if (role === "doctor") {
        window.location.href = "doctor-dashboard.html";
    } else {
        window.location.href = "patient-dashboard.html";
    }
}