const translations = {
  en: {
    title: "Patient Dashboard",
    appointment: "Appointment Details",
    token: "Token",
    doctor: "Doctor",
    date: "Date"
  },
  ml: {
    title: "രോഗിയുടെ ഡാഷ്ബോർഡ്",
    appointment: "അപ്പോയിന്റ്മെന്റ് വിവരങ്ങൾ",
    token: "ടോക്കൺ",
    doctor: "ഡോക്ടർ",
    date: "തീയതി"
  },
  kn: {
    title: "ರೋಗಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
    appointment: "ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿವರಗಳು",
    token: "ಟೋಕನ್",
    doctor: "ಡಾಕ್ಟರ್",
    date: "ದಿನಾಂಕ"
  }
};

function setLanguage(lang) {
  localStorage.setItem("language", lang);

  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    el.innerText = translations[lang][key];
  });
}

window.onload = () => {
  const lang = localStorage.getItem("language") || "en";
  setLanguage(lang);
};