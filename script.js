    document.addEventListener("DOMContentLoaded", function() {
    // Initialize AOS
    AOS.init({ duration: 1000, once: true });

    // Drawer toggle
    const drawer = document.getElementById("drawer");
    const toggle = document.querySelector(".menu-toggle");
    const closeDrawer = document.querySelector(".close-drawer");

    toggle.addEventListener("click", () => drawer.classList.add("open"));
    closeDrawer.addEventListener("click", () => drawer.classList.remove("open"));

    // Close drawer when a link is clicked
    const drawerLinks = drawer.querySelectorAll("a");
    drawerLinks.forEach(link => {
        link.addEventListener("click", () => drawer.classList.remove("open"));
    });

    // Smooth scroll for navbar links
    const navLinks = document.querySelectorAll(".nav-links a, .drawer a");
    navLinks.forEach(link => {
        link.addEventListener("click", function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if(target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        });
    });
    });
