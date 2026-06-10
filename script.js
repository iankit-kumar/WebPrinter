const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
  menuBtn.addEventListener("click", () => {
    navMenu.classList.toggle("open");
  });
}

const enquiry = {
  brand: "",
  issue: "",
  device: "",
  inkChanged: "",
  internetChanged: ""
};

function setError(id, message) {
  const errorBox = document.getElementById(id);

  if (errorBox) {
    errorBox.textContent = message;
  }
}

function updateStep3Button() {
  const button = document.getElementById("nextStep3");

  if (!button) {
    return;
  }

  button.disabled = !(
    enquiry.device &&
    enquiry.inkChanged &&
    enquiry.internetChanged
  );
}

function showStep(stepNumber) {
  document.querySelectorAll(".wizard-step").forEach((step) => {
    step.classList.remove("active");
  });

  const nextStep = document.querySelector(`[data-step="${stepNumber}"]`);
  const progressFill = document.getElementById("progressFill");

  if (nextStep) {
    nextStep.classList.add("active");
  }

  if (progressFill) {
    progressFill.style.width = `${(stepNumber / 6) * 100}%`;
  }
}

function getYesNo(value) {
  return value || "Not answered";
}

function getCheckedText(value) {
  return value ? "Yes" : "No";
}

function renderReview() {
  const reviewGrid = document.getElementById("reviewGrid");

  if (!reviewGrid) {
    return;
  }

  const fields = [
    ["Printer Brand", enquiry.brand],
    ["Printer Model", enquiry.model || "Not provided"],
    ["Problem", enquiry.issue],
    ["Connected Device", enquiry.device],
    ["Recently Changed Ink", getYesNo(enquiry.inkChanged)],
    ["Recently Changed Internet", getYesNo(enquiry.internetChanged)],
    ["Customer Name", enquiry.name],
    ["Customer Email", enquiry.email],
    ["Customer Phone", enquiry.phone],
    ["Email Instructions", getCheckedText(enquiry.sendInstructions)],
    ["Callback Requested", getCheckedText(enquiry.requestCallback)],
    ["Message", enquiry.message || "No extra message"]
  ];

  reviewGrid.innerHTML = fields
    .map(([label, value]) => {
      return `
        <div class="review-item">
          <span>${label}</span>
          <strong>${value}</strong>
        </div>
      `;
    })
    .join("");
}

function showSolution() {
  console.log("Final lead ready to send:", enquiry);

  document.getElementById("solutionTitle").textContent =
    `${enquiry.brand} ${enquiry.issue} help`;

  document.getElementById("solutionSummary").textContent =
    `Your enquiry is ready. In the next step, this same lead data can be sent to Gmail and Joomla CRM.`;

  const steps = [
    "Restart the printer and wait for all lights to become stable.",
    "Check the printer connection, Wi-Fi network, or USB cable.",
    "Restart your device and try printing a test page.",
    "Update or reinstall the printer driver if the issue continues.",
    "A support expert can contact the customer using the submitted lead details."
  ];

  document.getElementById("solutionSteps").innerHTML = steps
    .map((step) => `<li>${step}</li>`)
    .join("");

  showStep(6);
}

document.querySelectorAll(".option-card").forEach((card) => {
  card.addEventListener("click", () => {
    const field = card.dataset.field;
    const value = card.dataset.value;

    enquiry[field] = value;

    document.querySelectorAll(`[data-field="${field}"]`).forEach((item) => {
      item.classList.remove("selected");
    });

    card.classList.add("selected");

    if (field === "brand") {
      document.getElementById("nextStep1").disabled = false;
    }

    if (field === "issue") {
      document.getElementById("nextStep2").disabled = false;
    }

    if (field === "device") {
      updateStep3Button();
    }
  });
});

document.querySelectorAll(".choice-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const field = button.dataset.field;
    const value = button.dataset.value;

    enquiry[field] = value;

    document.querySelectorAll(`[data-field="${field}"]`).forEach((item) => {
      item.classList.remove("selected");
    });

    button.classList.add("selected");
    updateStep3Button();
  });
});

const nextStep1 = document.getElementById("nextStep1");
const nextStep2 = document.getElementById("nextStep2");
const nextStep3 = document.getElementById("nextStep3");

if (nextStep1) nextStep1.addEventListener("click", () => showStep(2));
if (nextStep2) {
  nextStep2.addEventListener("click", () => {
    const modelNumber = document.getElementById("modelNumber").value.trim();

    if (!modelNumber) {
      setError("step2Error", "Printer model number is required.");
      return;
    }

    setError("step2Error", "");
    showStep(3);
  });
}

if (nextStep3) {
  nextStep3.addEventListener("click", () => {
    if (!enquiry.device) {
      setError("step3Error", "Please select which device is connected with the printer.");
      return;
    }

    if (!enquiry.inkChanged || !enquiry.internetChanged) {
      setError("step3Error", "Please answer both questions before continuing.");
      return;
    }

    setError("step3Error", "");
    showStep(4);
  });
}

document.querySelectorAll("[data-back]").forEach((button) => {
  button.addEventListener("click", () => {
    showStep(Number(button.dataset.back));
  });
});

const wizardForm = document.getElementById("wizardForm");

if (wizardForm) {
  wizardForm.addEventListener("submit", (event) => {
    event.preventDefault();

    enquiry.name = document.getElementById("name").value;
    enquiry.email = document.getElementById("email").value;
    enquiry.phone = document.getElementById("phone").value;
    enquiry.model = document.getElementById("modelNumber").value;
    enquiry.message = document.getElementById("message").value;
    enquiry.sendInstructions = document.getElementById("sendInstructions").checked;
    enquiry.requestCallback = document.getElementById("requestCallback").checked;

    console.log("Wizard enquiry:", enquiry);

    renderReview();
    showStep(5);
  });
}

const submitLeadBtn = document.getElementById("submitLeadBtn");

if (submitLeadBtn) {

  submitLeadBtn.addEventListener("click", () => {

    const templateParams = {

      brand: enquiry.brand,
      model: enquiry.model,
      issue: enquiry.issue,
      device: enquiry.device,

      inkChanged: enquiry.inkChanged,
      internetChanged: enquiry.internetChanged,

      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      message: enquiry.message,

      sendInstructions: enquiry.sendInstructions ? "Yes" : "No",
      requestCallback: enquiry.requestCallback ? "Yes" : "No"

    };

    emailjs.send(
      "service_x8r4jpj",
      "template_5iede4d",
      templateParams
    )

      .then(function (response) {

        console.log("SUCCESS!", response.status, response.text);

        showSolution();

      })

      .catch(function (error) {

        console.log("FULL ERROR:", error);

        alert(JSON.stringify(error));

      });

  });

}

const restartWizard = document.getElementById("restartWizard");

if (restartWizard) {
  restartWizard.addEventListener("click", () => {
    window.location.reload();
  });
}

const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const contactLead = {
      name: document.getElementById("contactName").value,
      email: document.getElementById("contactEmail").value,
      phone: document.getElementById("contactPhone").value,
      subject: document.getElementById("contactSubject").value,
      message: document.getElementById("contactMessage").value
    };

    console.log("Contact enquiry:", contactLead);

    document.getElementById("contactStatus").textContent =
      "Enquiry captured on frontend. Next step: connect EmailJS or Joomla CRM.";

    contactForm.reset();
  });
}

const reviewForm = document.getElementById("reviewForm");

if (reviewForm) {
  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const reviewName = document.getElementById("reviewName").value.trim();
    const reviewText = document.getElementById("reviewText").value.trim();
    const reviewsGrid = document.getElementById("reviewsGrid");
    const reviewStatus = document.getElementById("reviewStatus");

    const reviewCard = document.createElement("article");
    reviewCard.className = "review-card";
    reviewCard.innerHTML = `
      <div class="stars">★★★★★</div>
      <p>"${reviewText}"</p>
      <strong>— ${reviewName}</strong>
    `;

    reviewsGrid.prepend(reviewCard);
    reviewStatus.textContent = "Thank you! Your review has been added on this page.";
    reviewForm.reset();
  });
}
