// YoungXCode header attribution and official contact details.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".header a[href=\"https://youngxcode.com/\"]").forEach(function (link) {
    link.style.fontWeight = "900";
    link.style.fontFamily = "inherit";
  });

  document.querySelectorAll(".header > .container-fluid:first-child span").forEach(function (label) {
    label.style.fontWeight = "700";
    const link = label.querySelector("a");
    if (link) link.style.fontWeight = "900";
  });

  document.querySelectorAll(".header .contact-info a[href^='mailto:']").forEach(function (email) {
    email.href = "mailto:info@youngxcode.com";
    email.textContent = "info@youngxcode.com";
  });

  document.querySelectorAll(".header .contact-info .bi-phone span").forEach(function (phone) {
    phone.textContent = "+91 90791 00949";
  });
});
