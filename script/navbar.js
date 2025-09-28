// =================== //
//       Navbar        //
// =================== //

// Check scrolled nav
const parentNav = document.querySelector(".parent-nav");

window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
        parentNav.classList.add("scrolled");
    } else {
        parentNav.classList.remove("scrolled");
    }
});

// Hiding nav with button
const navbar = document.querySelector("nav");
const navToggleBtn = document.querySelector(".nav-toggle-btn");

let lastScrollY = window.scrollY;
let navFocused = false;

window.addEventListener("scroll", () => {
    if (!navFocused) {
        if (window.scrollY > lastScrollY && window.scrollY > 50) {
            navbar.style.transform = "translateY(-100%)";
            navToggleBtn.classList.add("show");

            navLinks.classList.remove("show");
            burger.classList.remove("active");
        } else {
            navbar.style.transform = "translateY(0)";
            navToggleBtn.classList.remove("show");
        }
        lastScrollY = window.scrollY;
    }
});

navToggleBtn.addEventListener("click", () => {
    navbar.style.transform = "translateY(0)";
    navToggleBtn.classList.remove("show");
});

// Toggle active links
const sections = document.querySelectorAll("section[id]");
const navLinkstagA = document.querySelectorAll(".nav-links li a");

document.addEventListener("DOMContentLoaded", () => {
    navLinkstagA.forEach(link => link.classList.remove("active"));
    document.querySelector('.nav-links li a[href="#home-taka"]').classList.add("active");
});

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    if (pageYOffset < 100) {
        current = "home-taka";
    }

    navLinkstagA.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

// Burger menu
const burger = document.querySelector(".burger-menu");
const navLinks = document.querySelector(".nav-links");

burger.addEventListener("click", () => {
    navLinks.classList.toggle("show");
    burger.classList.toggle("active");
});

// =================== //
//   Extra: Auto hide  //
// =================== //

navbar.addEventListener("mouseenter", () => navFocused = true);
navbar.addEventListener("mouseleave", () => navFocused = false);

document.addEventListener("click", (e) => {
    if (!navbar.contains(e.target) && !navToggleBtn.contains(e.target)) {
        navbar.style.transform = "translateY(-100%)";
        navToggleBtn.classList.add("show");
        navLinks.classList.remove("show");
        burger.classList.remove("active");
    }
});