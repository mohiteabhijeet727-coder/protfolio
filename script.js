
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Abhijeet's Portfolio!");

    const links = document.querySelectorAll("nav ul li a");

    links.forEach(function(link) {
        link.addEventListener("click", function() {
            console.log("Navigating to: " + link.textContent);
        });
    });

});
