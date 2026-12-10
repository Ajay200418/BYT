// Existing code
displaySection(hero, "hero");
displaySection(About, "About");
displaySection(Services, "servies");
displaySection(Contact, "contact-us");


const menu = document.getElementById("menu-toggle");
const navbar = document.getElementById("navbar");

menu.addEventListener("click", function () {
    navbar.classList.toggle("active");
});