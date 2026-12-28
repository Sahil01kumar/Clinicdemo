// Slightly strengthen the YoungXCode attribution in the shared page header.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".header > .container-fluid:first-child span").forEach(function (label) {
    label.style.fontWeight = "700";
    const link = label.querySelector("a");
    if (link) link.style.fontWeight = "900";
  });
});
