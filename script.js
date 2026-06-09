const steps = document.querySelectorAll(".form-step");
const progressSteps = document.querySelectorAll(".step");

let currentStep = 0;

showStep(currentStep);

document.querySelectorAll(".next-btn").forEach(btn => {
  btn.addEventListener("click", () => {

    if (!validateStep(currentStep)) return;

    if (currentStep === 3) {
      fillReview();
    }

    currentStep++;

    showStep(currentStep);
  });
});

document.querySelectorAll(".prev-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    currentStep--;
    showStep(currentStep);
  });
});

function showStep(index) {
  steps.forEach(step => {
    step.classList.remove("active-step");
  });

  steps[index].classList.add("active-step");

  progressSteps.forEach(step => {
    step.classList.remove("active");
  });

  for (let i = 0; i <= index; i++) {
    if (progressSteps[i]) {
      progressSteps[i].classList.add("active");
    }
  }
}

function validateStep(step) {
  clearErrors();

  if (step === 1) {
    return validatePersonal();
  }

  if (step === 2) {
    return validateAddress();
  }

  if (step === 3) {
    return validatePayment();
  }

  return true;
}

function validatePersonal() {
  let valid = true;

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");

  if (fullName.value.trim() === "") {
    showError(fullName, "Name is required");
    valid = false;
  }

  const emailReg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailReg.test(email.value.trim())) {
    showError(email, "Enter a valid email");
    valid = false;
  }

  if (phone.value.trim().length < 8) {
    showError(phone, "Phone number is invalid");
    valid = false;
  }

  return valid;
}

function validateAddress() {
  let valid = true;

  const country = document.getElementById("country");
  const city = document.getElementById("city");
  const address = document.getElementById("address");
  const postal = document.getElementById("postalCode");

  if (country.value.trim() === "") {
    showError(country, "Country is required");
    valid = false;
  }

  if (city.value.trim() === "") {
    showError(city, "City is required");
    valid = false;
  }

  if (address.value.trim() === "") {
    showError(address, "address is required");
    valid = false;
  }

  if (postal.value.trim() === "") {
    showError(postal, "Postal code is required");
    valid = false;
  }

  return valid;
}

function validatePayment() {
  let valid = true;

  const cardName = document.getElementById("cardName");
  const cardNumber = document.getElementById("cardNumber");
  const expiry = document.getElementById("expiry");
  const cvv = document.getElementById("cvv");

  if (cardName.value.trim() === "") {
    showError(cardName, "Card holder name required");
    valid = false;
  }

  const cardDigits = cardNumber.value.replace(/\s/g, "");

  if (!/^\d{16}$/.test(cardDigits)) {
    showError(cardNumber, "Card must contain 16 digits");
    valid = false;
  }

  if (!/^\d{2}\/\d{2}$/.test(expiry.value)) {
    showError(expiry, "Use MM/YY format");
    valid = false;
  }

  if (!/^\d{3}$/.test(cvv.value)) {
    showError(cvv, "CVV must contain 3 digits");
    valid = false;
  }

  return valid;
}

function showError(input, message) {
  input.parentElement.querySelector(".error").textContent = message;
}

function clearErrors() {
  document.querySelectorAll(".error").forEach(error => {
    error.textContent = "";
  });
}

function fillReview() {
  document.getElementById("reviewName").textContent =
    document.getElementById("fullName").value;

  document.getElementById("reviewEmail").textContent =
    document.getElementById("email").value;

  document.getElementById("reviewPhone").textContent =
    document.getElementById("phone").value;

  document.getElementById("reviewAddress").textContent =
    `${document.getElementById("address").value},
     ${document.getElementById("city").value},
     ${document.getElementById("country").value}`;

  const card = document
    .getElementById("cardNumber")
    .value.replace(/\s/g, "");

  document.getElementById("reviewCard").textContent =
    "**** **** **** " + card.slice(-4);
}

document.getElementById("cardNumber").addEventListener("input", function () {

  let value = this.value.replace(/\D/g, "");

  value = value.match(/.{1,4}/g)?.join(" ") || "";

  this.value = value;
});

const payBtn = document.getElementById("payBtn");
const confirmModal = document.getElementById("confirmModal");
const confirmPaymentBtn = document.getElementById("confirmPaymentBtn");
const cancelPaymentBtn = document.getElementById("cancelPaymentBtn");

payBtn.addEventListener("click", () => {
  confirmModal.classList.remove("hidden");
});

cancelPaymentBtn.addEventListener("click", () => {
  confirmModal.classList.add("hidden");
});

confirmPaymentBtn.addEventListener("click", () => {
  confirmModal.classList.add("hidden");
  processPayment();
});

document.getElementById("retryBtn").addEventListener("click", () => {
  document.getElementById("failureStep").classList.add("hidden");

  showStep(4);
});

function processPayment() {

  document.querySelectorAll(".form-step").forEach(step => {
    step.classList.remove("active-step");
  });

  document.getElementById("loadingStep").classList.remove("hidden");

  setTimeout(() => {

    document.getElementById("loadingStep").classList.add("hidden");

    const success = Math.random() > 0.3;

    if (success) {
      document.getElementById("successStep").classList.remove("hidden");
    } else {
      document.getElementById("failureStep").classList.remove("hidden");
    }

  }, 2500);
}