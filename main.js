"use strict";

// menu button (three lines) for small screens
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
  if (mainNav.getAttribute("class") === "main-nav") {
    mainNav.setAttribute("class", "main-nav open");
    menuButton.innerHTML = "&#10005;";
  } else {
    mainNav.setAttribute("class", "main-nav");
    menuButton.innerHTML = "&#9776;";
  }
});

// contact form: open WhatsApp with the message ready to send
const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const text = "الاسم: " + name + "\nالبريد: " + email + "\nالموضوع: " + subject + "\n" + message;
    window.location.href = "https://wa.me/9647718262379?text=" + encodeURIComponent(text);
  });
}
