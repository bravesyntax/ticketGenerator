// Enhanced JavaScript for better mobile experience
let uploadedFile = null;

// Form handling
document.getElementById("formDetail").addEventListener("submit", function (e) {
  e.preventDefault();

  const fullName = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const githubUser = document.getElementById("githubUser").value.trim();

  // Basic validation
  if (!fullName || !email) {
    alert("Please fill in all required fields.");
    return;
  }

  if (!isValidEmail(email)) {
    showEmailError();
    return;
  }

  // Switch to step 2
  document.getElementById("step1").classList.add("hidden");
  document.getElementById("step2").classList.remove("hidden");

  // Update ticket with user data
  document.getElementById("renderUserName").textContent = fullName;
  document.getElementById("renderEmail").textContent = email;
  document.getElementById("ticketName").textContent = fullName;
  document.getElementById("ticketGithub").textContent =
    githubUser || "@username";

  const githubUserName = githubUser.replace("@", "");

  document.getElementById(
    "githubUrl"
  ).href = `https://www.github.com/${githubUserName}`;
  // Update avatar on ticket if uploaded
  if (uploadedFile) {
    document.getElementById("ticketAvatar").src = uploadedFile;
  }

  let currentDate = new Date();

  const day = currentDate.getDate();
  const month = currentDate.toLocaleString("default", { month: "short" }); // "Jun"
  const year = currentDate.getFullYear();

  const formattedDate = `${day} ${month} ${year}`;

  document.getElementById("currentDate").textContent = formattedDate;

  const genRandomNumber = `#${Math.round(Math.random(10) * 100000)}`;

  document.getElementById("ticketNumber").textContent = genRandomNumber;
});

// File upload handling with better mobile support
document.getElementById("uploadFile").addEventListener("change", function (e) {
  const file = e.target.files[0];
  if (file) {
    // Check file size (500KB limit)
    if (file.size > 500 * 1024) {
      alert("File size must be less than 500KB");
      return;
    }

    // Check file type
    if (!["image/jpeg", "image/jpg", "image/png"].includes(file.type)) {
      alert("Please upload a JPG or PNG image");
      return;
    }

    const reader = new FileReader();
    reader.onload = function (e) {
      uploadedFile = e.target.result;
      document.getElementById("afterUploadImg").src = uploadedFile;
      document.getElementById("beforeUploadMain").classList.add("hidden");
      document.getElementById("afterUploadMain").classList.remove("hidden");
      document.getElementById("afterUploadMain").classList.add("flex");
    };
    reader.readAsDataURL(file);
  }
});

// Utility functions
function removeImage() {
  uploadedFile = null;
  document.getElementById("uploadFile").value = "";
  document.getElementById("beforeUploadMain").classList.remove("hidden");
  document.getElementById("afterUploadMain").classList.add("hidden");
  document.getElementById("afterUploadMain").classList.remove("flex");
}

function changeImage() {
  document.getElementById("uploadFile").click();
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showEmailError() {
  document.getElementById("emailError").classList.remove("hidden");
  document.getElementById("emailError").classList.add("flex");
  setTimeout(() => {
    document.getElementById("emailError").classList.add("hidden");
    document.getElementById("emailError").classList.remove("flex");
  }, 3000);
}

// Touch and gesture improvements for mobile
document.addEventListener("touchstart", function () {}, { passive: true });

// Initialize - show step 1 by default for demo
document.getElementById("step1").classList.remove("hidden");
