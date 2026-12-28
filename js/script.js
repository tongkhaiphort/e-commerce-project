const navbar = document.querySelector(".navbar");

if (navbar) {
    const updateNavbar = () => {
        navbar.classList.toggle("scrolled", window.scrollY > 40);
    };

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
}
