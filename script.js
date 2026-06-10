/* ================= HERO SLIDER ================= */

const slides = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let currentSlide = 0;



function showSlide(index) {

    slides.forEach((slide) => {

        slide.classList.remove("active");

    });

    slides[index].classList.add("active");

}



/* Next Slide */

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {

        currentSlide = 0;

    }

    showSlide(currentSlide);

}



/* Previous Slide */

function prevSlide() {

    currentSlide--;

    if (currentSlide < 0) {

        currentSlide = slides.length - 1;

    }

    showSlide(currentSlide);

}



/* Button Events */

if (nextBtn) {

    nextBtn.addEventListener("click", nextSlide);

}

if (prevBtn) {

    prevBtn.addEventListener("click", prevSlide);

}



/* Auto Slider */

setInterval(nextSlide, 5000);



/* ================= MOBILE MENU ================= */

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");



if (menuBtn && navLinks) {

    menuBtn.addEventListener("click", () => {

        navLinks.classList.toggle("show");

    });

}



/* ================= FAQ ================= */

const faqQuestions = document.querySelectorAll(".faq-question");



faqQuestions.forEach((question) => {

    question.addEventListener("click", () => {

        const answer = question.nextElementSibling;

        const isVisible = answer.style.display === "block";



        /* Close all */

        document.querySelectorAll(".faq-answer").forEach((item) => {

            item.style.display = "none";

        });



        /* Open clicked */

        if (!isVisible) {

            answer.style.display = "block";

        }

    });

});



/* ================= NAVBAR ACTIVE LINK ================= */

const navItems = document.querySelectorAll(".nav-links a");



navItems.forEach((item) => {

    item.addEventListener("click", () => {

        navItems.forEach((link) => {

            link.classList.remove("active");

        });



        item.classList.add("active");

    });

});/* ================= COUNTER ANIMATION ================= */

const counters = document.querySelectorAll(".counter");

function startCounters() {

    counters.forEach((counter) => {

        const target = Number(counter.dataset.target);

        let count = 0;

        const increment = Math.ceil(target / 100);

        const updateCounter = () => {

            count += increment;

            if (count >= target) {

                counter.innerText = target + "+";

            } else {

                counter.innerText = count;

                requestAnimationFrame(updateCounter);

            }

        };

        updateCounter();

    });

}



/* ================= COUNTER OBSERVER ================= */

const statsSection = document.querySelector(".stats");

let counterStarted = false;

if (statsSection) {

    const statsObserver = new IntersectionObserver(

        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting && !counterStarted) {

                    startCounters();

                    counterStarted = true;

                }

            });

        },

        {

            threshold: 0.4,

        }

    );



    statsObserver.observe(statsSection);

}



/* ================= SCROLL REVEAL ================= */

const revealElements = document.querySelectorAll(

    ".about, .course-card, .faculty-card, .topper-card, .gallery-item, .testimonial-card"

);



const revealObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {

        threshold: 0.15,

    }

);



revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});



/* ================= GALLERY LIGHTBOX ================= */

const galleryImages = document.querySelectorAll(".gallery-item img");



const lightbox = document.createElement("div");

lightbox.id = "lightbox";



document.body.appendChild(lightbox);



galleryImages.forEach((image) => {

    image.addEventListener("click", () => {

        lightbox.classList.add("active");



        const img = document.createElement("img");

        img.src = image.src;



        lightbox.innerHTML = "";

        lightbox.appendChild(img);

    });

});



lightbox.addEventListener("click", () => {

    lightbox.classList.remove("active");

});



/* ================= SMOOTH SCROLL ================= */

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();



        const target = document.querySelector(

            this.getAttribute("href")

        );



        if (target) {

            target.scrollIntoView({

                behavior: "smooth",

            });

        }

    });

});