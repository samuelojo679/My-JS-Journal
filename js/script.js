(function () {
    "use strict";

    const yearLabels = document.querySelectorAll("[data-current-year]");
    const currentYear = new Date().getFullYear();

    yearLabels.forEach(function (label) {
        label.textContent = currentYear;
    });
}());
