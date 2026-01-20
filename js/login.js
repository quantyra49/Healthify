// Demo OTP value
const DEMO_OTP = "1234";

// Send OTP (demo only)
function sendOTP() {
    const mobile = document.getElementById("mobile").value;

    if (mobile === "" || mobile.length < 10) {
        alert("Please enter a valid mobile number");
        return;
    }

    alert("Demo OTP sent: 1234");
}

// Verify OTP
function verifyOTP() {
    const otp = document.getElementById("otp").value;

    if (otp === DEMO_OTP) {
        // Show role selection buttons
        document.getElementById("roleSection").style.display = "block";
    } else {
        alert("Invalid OTP");
    }
}

// Redirect to patient dashboard
function goPatient() {
    window.location.href = "patient_dashboard.html";
}

// Redirect to doctor dashboard
function goDoctor() {
    window.location.href = "doctor_dashboard.html";
}