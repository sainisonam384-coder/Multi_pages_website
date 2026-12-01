// SimpleTech - main.js
// Handles the contact form and logs every submission to the browser console.
document.addEventListener("DOMContentLoaded", function () {
  console.log("Page loaded:", document.title);

  var form = document.getElementById("contactForm");
  if (!form) return; // only the Contact page has a form

  var status = document.getElementById("ok");

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var data = {
      name: form.elements["name"].value.trim(),
      email: form.elements["email"].value.trim(),
      service: form.elements["service"].value,
      message: form.elements["message"].value.trim(),
      submittedAt: new Date().toLocaleString()
    };

    // Simple validation
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email);
    if (!data.name || !emailOk || !data.message) {
      console.error("Form not submitted. Please fill all fields with a valid email.", data);
      status.textContent = "Please fill in all fields and enter a valid email address.";
      status.hidden = false;
      return;
    }

    // "Send" the data to the console
    console.log("Contact form submitted successfully:");
    console.table(data);
    console.log(JSON.stringify(data, null, 2));

    status.textContent = "Thanks, " + data.name + "! Your message was submitted successfully.";
    status.hidden = false;
    form.reset();
  });
});