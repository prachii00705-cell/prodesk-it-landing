// Hamburger Menu

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Dark Mode

const themeBtn = document.getElementById("theme-btn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    localStorage.setItem("theme", "dark");
    themeBtn.innerHTML = "☀️";
  } else {
    localStorage.setItem("theme", "light");
    themeBtn.innerHTML = "🌙";
  }
});

// Load Theme

window.onload = () => {
  const theme = localStorage.getItem("theme");

  if (theme === "dark") {
    document.body.classList.add("dark-theme");
    themeBtn.innerHTML = "☀️";
  }
};

// Contact Form

document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Message Sent Successfully!");
  });