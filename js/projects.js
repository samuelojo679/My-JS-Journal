(function () {
    "use strict";

    document.querySelectorAll("[data-external-demo]").forEach(function (link) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
    });
}());
