// ================ //
//   Hero Section   //
// ================ //

const heroData = [
    {
        "title": "AEROSTREET",
        "image": "images-shoes/images-shoes-hero-sect/aerostreet-boston.png",
        "brandName": "BOSTON"
    },
    {
        "title": "GEOFF MAX",
        "image": "images-shoes/images-shoes-hero-sect/geoff-max-sance-fs.png",
        "brandName": "SANCE FS"
    },
    {
        "title": "JOHNSON",
        "image": "images-shoes/images-shoes-hero-sect/johnson-astra.png",
        "brandName": "ASTRA"
    },
    {
        "title": "PATROBAS",
        "image": "images-shoes/images-shoes-hero-sect/patrobas-cloud.png",
        "brandName": "CLOUD"
    },
    {
        "title": "COMPASS",
        "image": "images-shoes/images-shoes-hero-sect/compass_velocity_grey.png",
        "brandName": "VELOCITY"
    }
];

// Typing Effect //
let typingInterval;
function typeWriter(text, element, speed = 80) {
clearInterval(typingInterval);

element.innerHTML = ""; 
let i = 0;

typingInterval = setInterval(() => {
    if (i < text.length) {
    element.innerHTML += text.charAt(i);
    i++;
    } else {
    clearInterval(typingInterval);
    }
}, speed);
}

// Swiper / Slider //
(function initHeroSwiper() {
    const slideContainer = document.getElementById("hero-slides");
    const titleElement = document.getElementById("shoe-title");
    const rectText = document.querySelector(".rectangle-bottom-layer p");

    heroData.forEach(item => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");
        slide.innerHTML = `<section><img src="${item.image}" alt="${item.title}"></section>`;
        slideContainer.appendChild(slide);
    });

    const heroSwiper = new Swiper(".swiper-hero-section", {
        slidesPerView: 1,
        autoplay: true,
        pagination: {
            el: ".hero-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".hero-next",
            prevEl: ".hero-prev",
        },
});

typeWriter(heroData[0].title, titleElement);
fadeText(heroData[0].brandName, rectText);

heroSwiper.on("slideChange", function () {
    const currentIndex = heroSwiper.realIndex;
    typeWriter(heroData[currentIndex].title, titleElement);
    fadeText(heroData[currentIndex].brandName, rectText);
});

function fadeText(newText, element) {
    element.style.opacity = 0;
    setTimeout(() => {
        element.textContent = newText;
        element.style.opacity = 0.5;
    }, 300);
}
})();