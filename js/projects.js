(function () {
    "use strict";

    document.querySelectorAll("[data-external-demo]").forEach(function (link) {
        link.removeAttribute("target");
        link.removeAttribute("rel");
    });
}());
