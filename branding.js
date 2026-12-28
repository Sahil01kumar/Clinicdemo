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

  // Replace template footer contact details with YoungXCode company details.
  document.querySelectorAll(".contact-info.mt-5 .contact-item").forEach(function (item) {
    const icon = item.querySelector("i");
    const value = item.querySelector("span");
    if (!icon || !value) return;
    if (icon.classList.contains("bi-geo-alt")) {
      value.textContent = "26, Khetri, Jhunjhunu, Jaipur";
    } else if (icon.classList.contains("bi-telephone")) {
      value.textContent = "+91 90791 00949";
    } else if (icon.classList.contains("bi-envelope")) {
      value.textContent = "info@youngxcode.com";
    }
  });

  // Update the dedicated contact-page address and email panel.
  document.querySelectorAll(".contact-info-wrapper .contact-info-item").forEach(function (item) {
    const icon = item.querySelector(".info-icon i");
    const paragraphs = item.querySelectorAll(".info-content p");
    if (!icon || !paragraphs.length) return;
    if (icon.classList.contains("bi-geo-alt")) {
      paragraphs[0].textContent = "26, Khetri, Jhunjhunu, Jaipur";
    } else if (icon.classList.contains("bi-envelope")) {
      paragraphs[0].textContent = "info@youngxcode.com";
      if (paragraphs[1]) paragraphs[1].remove();
    }
  });

});
