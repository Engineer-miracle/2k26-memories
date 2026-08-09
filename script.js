/* =========================================
   BOILING POINT ACADEMY
   2K26 MEMORY WEBSITE
========================================= */


/* =========================================
   LOADING SCREEN
========================================= */

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").classList.add("hide");

    }, 1500);

});


/* =========================================
   FLOATING PARTICLES
========================================= */

const particleContainer = document.getElementById("particles");

for (let i = 0; i < 45; i++) {

    const particle = document.createElement("span");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDuration =
        (5 + Math.random() * 10) + "s";

    particle.style.animationDelay =
        Math.random() * 10 + "s";

    particle.style.transform =
        `scale(${0.5 + Math.random()})`;

    particleContainer.appendChild(particle);
}


/* =========================================
   AUTOMATIC PHOTO GALLERY
========================================= */

const photoGrid = document.getElementById("photoGrid");


/*
    IMPORTANT:

    Put your pictures inside the "images"
    folder.

    Name them:

    memory01.jpg
    memory02.jpg
    memory03.jpg
    memory04.jpg
    memory05.jpg
    memory06.jpg

    You can continue up to memory30.jpg.

    You DON'T have to edit this code again.
*/

for (let i = 1; i <= 30; i++) {

    const number = String(i).padStart(2, "0");

    const imagePath = `images/memory${number}.jpg`;

    const card = document.createElement("div");

    card.className = "photo-card reveal";

    const image = document.createElement("img");

    image.src = imagePath;

    image.alt = `Boiling Point Academy memory ${i}`;


    /*
        If the image doesn't exist,
        automatically remove the empty card.
    */

    image.onerror = () => {

        card.remove();

    };


    card.appendChild(image);

    photoGrid.appendChild(card);


    /*
        Click a photo to open
        the full-screen viewer.
    */

    image.addEventListener("click", () => {

        openImageViewer(image.src);

    });

}


/* =========================================
   IMAGE VIEWER
========================================= */

const imageViewer =
    document.getElementById("imageViewer");

const viewerImage =
    document.getElementById("viewerImage");

const closeViewer =
    document.getElementById("closeViewer");


function openImageViewer(src) {

    viewerImage.src = src;

    imageViewer.classList.add("active");

    document.body.style.overflow = "hidden";

}


function closeImageViewer() {

    imageViewer.classList.remove("active");

    document.body.style.overflow = "";

}


closeViewer.addEventListener(
    "click",
    closeImageViewer
);


imageViewer.addEventListener("click", (event) => {

    if (event.target === imageViewer) {

        closeImageViewer();

    }

});


/* =========================================
   ESCAPE KEY
========================================= */

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeImageViewer();

    }

});


/* =========================================
   SCROLL REVEAL ANIMATION
========================================= */

const revealElements =
    document.querySelectorAll(".reveal");


const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

            }

        });

    },

    {
        threshold: 0.12
    }

);


revealElements.forEach((element) => {

    observer.observe(element);

});


/* =========================================
   PARALLAX EFFECT
========================================= */

const parallaxImages =
    document.querySelectorAll(".parallax");


window.addEventListener("scroll", () => {

    const scrollPosition = window.scrollY;

    parallaxImages.forEach((element) => {

        const rect =
            element.getBoundingClientRect();

        const image =
            element.querySelector("img");

        if (!image) return;

        const distance =
            rect.top - window.innerHeight / 2;

        const movement =
            distance * -0.08;

        image.style.transform =
            `translateY(${movement}px)`;

    });

});


/* =========================================
   HERO 3D MOVEMENT
========================================= */

const heroYear =
    document.querySelector(".hero-year");


window.addEventListener("mousemove", (event) => {

    if (!heroYear) return;

    const x =
        (event.clientX / window.innerWidth - 0.5);

    const y =
        (event.clientY / window.innerHeight - 0.5);


    heroYear.style.transform =
        `perspective(600px)
         rotateX(${y * -12 + 8}deg)
         rotateY(${x * 12}deg)`;

});


/* =========================================
   SMOOTH MENU BUTTON EFFECT
========================================= */

const menuBtn =
    document.getElementById("menuBtn");


menuBtn.addEventListener("click", () => {

    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });

});