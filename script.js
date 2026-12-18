// ----- 1) Mobile dropdown menu -----
const menuBtn = document.getElementById("menu-btn");   // find the button
const nav = document.getElementById("main-nav");       // find the nav

menuBtn.addEventListener("click", function () {
  nav.classList.toggle("open");                        // add/remove class "open"
  const isOpen = nav.classList.contains("open");
  menuBtn.setAttribute("aria-expanded", isOpen);       // tell screen readers
});

// ----- 2) Form validation (only runs on the contact page) -----
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();                            // stop page reload

    let valid = true;

    // helper: show or clear an error message
    function check(id, condition, message) {
      const errorBox = document.getElementById(id + "-error");
      if (!condition) {
        errorBox.textContent = message;
        valid = false;
      } else {
        errorBox.textContent = "";
      }
    }

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // simple email shape

    check("name", name.length >= 2, "Please enter your name.");
    check("email", emailPattern.test(email), "Please enter a valid email.");
    check("subject", subject.length >= 3, "Please enter a subject.");
    check("message", message.length >= 10, "Message must be at least 10 characters.");

    const success = document.getElementById("form-success");
    if (valid) {
      success.textContent = "Thank you! Your message was sent.";
      form.reset();                                    // clear the form
    } else {
      success.textContent = "";
    }
  });
}