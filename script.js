
/* =====================================
   PROFILE IMAGE HANDLING
===================================== */

const profileImage = document.getElementById("profileImage");
const profilePlaceholder = document.getElementById("profilePlaceholder");

function updateProfileImage() {

    if (profileImage.complete && profileImage.naturalWidth > 0) {
        profileImage.style.display = "block";
        profilePlaceholder.style.display = "none";
    } else {
        profileImage.style.display = "none";
        profilePlaceholder.style.display = "flex";
    }

}

profileImage.addEventListener("load", updateProfileImage);
profileImage.addEventListener("error", updateProfileImage);

updateProfileImage();


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


/* CLOSE MOBILE MENU AFTER CLICK */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* =====================================
   ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("main section[id]");
const navigationLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navigationLinks.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});


sections.forEach(section => {
    observer.observe(section);
});


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log(
    "Sundaraganesan's Portfolio Loaded Successfully!"
);

