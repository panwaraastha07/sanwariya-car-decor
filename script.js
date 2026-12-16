
document.addEventListener("DOMContentLoaded", function () {

    console.log("Sanwariya Car Decor website loaded!");

    const links = document.querySelectorAll(".nav-link");

    links.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigating to:", link.textContent);
        });
    });

});
