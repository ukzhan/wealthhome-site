'use strict';

// navbar toggle in mobile

const $navbar = document.querySelector("[data-navbar]")
const $navToggler = document.querySelector("[data-nav-toggler]")

$navToggler.addEventListener("click", () => $navbar.classList.toggle("active"));

// header scrool state

const $header = document.querySelector("[data-header]");

window.addEventListener("scroll", e => {
    $header.classList[window.scrollY > 50 ? "add" : "remove"]("active");
});

// Add to favorite byutton toggle 

const $togglerbtns = document.querySelectorAll("[data-toggle-btn]");

$togglerbtns.forEach($togglerbtn => {
    $togglerbtn.addEventListener("click", () => {
        $togglerbtn.classList.toggle("active");
    });
});