// ================ //
// Colorful Section //
// ================ //

const colorfulData = [
    {
        title: "COMPASS",
        seriTitle: "Intro Sage",
        desc: "Sepatu ringan dan nyaman untuk gaya hidup aktif.",
        price: 359000,
        colors: [
            {
                primary: "#684833",
                secondary: "#A37353",
                image: "/images-shoes/images-shoes-colorful/Compass-Intro-Sage_camel.png"
            },
            {
                primary: "#86755B",
                secondary: "#BBAE99",
                image: "/images-shoes/images-shoes-colorful/Compass-Intro-Sage_Green.png"
            },
            {
                primary: "#94989B",
                secondary: "#C4C7C9",
                image: "/images-shoes/images-shoes-colorful/Compass-Intro-Sage_grey.png"
            }
        ]
    },
    {
        title: "GEOFF MAX",
        seriTitle: "Max Ethan",
        desc: "Sepatu kokoh, tebal, dan siap menerjang apapun.",
        price: 459000,
        colors: [
            {
                primary: "#110D10",
                secondary: "#49474A",
                image: "/images-shoes/images-shoes-colorful/geoff_max-ethan-black.png"
            },
            {
                primary: "#652727",
                secondary: "#A1475A",
                image: "/images-shoes/images-shoes-colorful/geoff_max-ethan-maroon.png"
            },
            {
                primary: "#0A0E18",
                secondary: "#28496B",
                image: "/images-shoes/images-shoes-colorful/geoff_max-ethan-navy.png"
            }
        ]
    },
    {
        title: "JOHNSON",
        seriTitle: "Galaxy Pro",
        desc: "Sepatu penjelajah layaknya jelajahi luar angkasa.",
        price: 399000,
        colors: [
            {
                primary: "#00C9DE",
                secondary: "#B3F8FF",
                image: "/images-shoes/images-shoes-colorful/johnson-galaxy_blue.png"
            },
            {
                primary: "#DE8200",
                secondary: "#FFC16B",
                image: "/images-shoes/images-shoes-colorful/johnson-galaxy_pro_orange.png"
            },
            {
                primary: "#8D53A1",
                secondary: "#C883E0",
                image: "/images-shoes/images-shoes-colorful/johnson-galaxy_pro_purple.png"
            }
        ]
    },
    {
        title: "PATROBAS",
        seriTitle: "Ivan Olympic",
        desc: "Sepatu stylish yang cocok untuk gaya berolahraga.",
        price: 499000,
        colors: [
            {
                primary: "#005296",
                secondary: "#6DA1E6",
                image: "/images-shoes/images-shoes-colorful/patrobas-ivan_olympic-blue.png"
            },
            {
                primary: "#715703",
                secondary: "#977617",
                image: "/images-shoes/images-shoes-colorful/patrobas-ivan_olympic-brown.png"
            },
            {
                primary: "#34713F",
                secondary: "#50B662",
                image: "/images-shoes/images-shoes-colorful/patrobas-ivan_olympic-green.png"
            }
        ]
    },
    {
        title: "AEROSTREET",
        seriTitle: "Oxford",
        desc: "Sepatu trendy yang cocok untuk remaja masa kini.",
        price: 499000,
        colors: [
            {
                primary: "#43191E",
                secondary: "#AB515C",
                image: "/images-shoes/images-shoes-colorful/aerostreet-oxford-burgandly-abu.png"
            },
            {
                primary: "#6B4B3A",
                secondary: "#BA8B72",
                image: "/images-shoes/images-shoes-colorful/aerostreet-oxford-coklat-hitam.png"
            },
            {
                primary: "#CFAD7B",
                secondary: "#FDD498",
                image: "/images-shoes/images-shoes-colorful/aerostreet-oxford-hijau_tua-moka.png"
            },
            {
                primary: "#393D3E",
                secondary: "#606060",
                image: "/images-shoes/images-shoes-colorful/aerostreet-oxford-putih-hitam.png"
            }
        ]
    }
];

// set to color
function setSlideColor(slide, layer1, layer2, primary, secondary) {
    slide.dataset.currentPrimary = primary;
    slide.dataset.currentSecondary = secondary;

    layer1.style.transform = "scale(0)";
    layer1.style.opacity = "0";

    setTimeout(() => {
        layer1.style.background = `linear-gradient(135deg, ${primary}, ${secondary})`;
        layer1.style.transform = "scale(1)";
        layer1.style.opacity = "1";
    }, 200);

    layer2.style.border = `5px solid ${primary}`;
}

// set to default
function setDefaultColor(slide, layer1, layer2) {
    if (slide.dataset.currentPrimary !== "var(--color-5A5A-gray)" ||
        slide.dataset.currentSecondary !== "var(--color-D9D9-white-gray)") {

        slide.dataset.currentPrimary = "var(--color-5A5A-gray)";
        slide.dataset.currentSecondary = "var(--color-D9D9-white-gray)";

        layer1.style.transform = "scale(0)";
        layer1.style.opacity = "0";

        setTimeout(() => {
            layer1.style.background = "linear-gradient(135deg, var(--color-5A5A-gray), var(--color-D9D9-white-gray))";
            layer1.style.transform = "scale(1)";
            layer1.style.opacity = "1";
        }, 200);

        layer2.style.border = "5px solid var(--color-5A5A-gray)";
    } else {
        layer1.style.background = "linear-gradient(135deg, var(--color-5A5A-gray), var(--color-D9D9-white-gray))";
        layer2.style.border = "5px solid var(--color-5A5A-gray)";
    }
}

// animation shoes image
function updateShoeImage(shoeImg, newSrc) {
    if (!shoeImg || shoeImg.src.endsWith(newSrc)) return;

    shoeImg.classList.add("fade-out");

    setTimeout(() => {
        shoeImg.src = newSrc;
        shoeImg.onload = () => {
            shoeImg.classList.remove("fade-out");
        };
    }, 300);
}

// colorful slide system
(function initColorfulSlides() {
    const wrapper = document.getElementById("colorful-slides");
    const template = wrapper.querySelector(".swiper-slide");
    wrapper.innerHTML = "";

    colorfulData.forEach((item, idx) => {
        const slide = template.cloneNode(true);

        slide.querySelector("#title").textContent = item.title;
        slide.querySelector("#seri-title").textContent = item.seriTitle;

        const layer1 = slide.querySelector(".rect-layer-1");
        const layer2 = slide.querySelector(".rect-layer-2");
        const leftContainer = slide.querySelector(".left");

        // layer default gray
        layer1.style.background = "linear-gradient(135deg, var(--color-5A5A-gray), var(--color-D9D9-white-gray))";
        layer2.style.border = "5px solid var(--color-5A5A-gray)";
        layer2.style.borderRadius = "50%";

        slide.dataset.currentPrimary = "var(--color-5A5A-gray)";
        slide.dataset.currentSecondary = "var(--color-D9D9-white-gray)";

        leftContainer.innerHTML = "";

        item.colors.forEach(({ primary, secondary, image }, colorIdx) => {
        const rect = document.createElement("div");
        rect.classList.add("rect-color");
        rect.dataset.fill = primary;
        rect.dataset.secondary = secondary;
        rect.dataset.image = image;
        rect.style.background = rect.dataset.fill;

        if (colorIdx === 0) {
            rect.classList.add("selected");
            rect.dataset.selected = "true";
            rect.style.background = "transparent";
            rect.style.color = primary;
            rect.style.border = `3px solid ${primary}`;

            slide.dataset.defaultPrimary = primary;
            slide.dataset.defaultSecondary = secondary;
            slide.dataset.defaultImage = image;

            const shoeImg = slide.querySelector("#shoe-img");
            if (shoeImg) shoeImg.src = image;
        }

        rect.addEventListener("click", () => {
            if (!slide.classList.contains("swiper-slide-active")) return;

            setSlideColor(slide, layer1, layer2, primary, secondary);

            leftContainer.querySelectorAll(".rect-color").forEach(r => {
            r.classList.remove("selected");
            r.style.background = r.dataset.fill || "";
            r.style.border = "";
            r.style.color = "";
            delete r.dataset.selected;
            });

            rect.classList.add("selected");
            rect.dataset.selected = "true";
            rect.style.background = "transparent";
            rect.style.color = primary;
            rect.style.border = `3px solid ${primary}`;

            const shoeImg = slide.querySelector("#shoe-img");
            if (shoeImg) updateShoeImage(shoeImg, image);
        });

        leftContainer.appendChild(rect);
        });

        if (idx !== 0) leftContainer.classList.add("hidden");

        wrapper.appendChild(slide);
    });
})();

// swiper/slider
const colorfulSwiper = new Swiper(".swiper-colorful", {
    slidesPerView: 1,
    centeredSlides: true,
    loop: true,
    spaceBetween: 30,
    navigation: {
        nextEl: ".color-next",
        prevEl: ".color-prev",
    },
    speed: 600,
    breakpoints: {
        768: { slidesPerView: 1 },
        1200: { slidesPerView: 3 },
    },
    on: {
        init: function() {
        const slide = this.slides[this.activeIndex];
        const layer1 = slide.querySelector(".rect-layer-1");
        const layer2 = slide.querySelector(".rect-layer-2");
        const leftContainer = slide.querySelector(".left");
        const firstRect = leftContainer.querySelector(".rect-color");
        const shoeImg = slide.querySelector("#shoe-img");

        if (firstRect && layer1 && layer2 && shoeImg) {
            firstRect.classList.add("selected");
            firstRect.dataset.selected = "true";
            firstRect.style.background = "transparent";
            firstRect.style.color = firstRect.dataset.fill;
            firstRect.style.border = `3px solid ${firstRect.dataset.fill}`;

            setSlideColor(slide, layer1, layer2, firstRect.dataset.fill, firstRect.dataset.secondary);

            updateShoeImage(shoeImg, firstRect.dataset.image);
            leftContainer.classList.remove("hidden");
        }}
    }
});

// transition
colorfulSwiper.on("slideChangeTransitionEnd", () => {
    const slides = document.querySelectorAll(".swiper-colorful .swiper-slide");

    slides.forEach(slide => {
        const layer1 = slide.querySelector(".rect-layer-1");
        const layer2 = slide.querySelector(".rect-layer-2");
        const leftContainer = slide.querySelector(".left");
        const shoeImg = slide.querySelector("#shoe-img");

        if (slide.classList.contains("swiper-slide-active")) {
        if (leftContainer) leftContainer.classList.remove("hidden");

        leftContainer.querySelectorAll(".rect-color").forEach(r => {
            r.classList.remove("selected");
            r.style.background = r.dataset.fill || "";
            r.style.border = "";
            r.style.color = "";
            delete r.dataset.selected;
        });

        const firstRect = leftContainer.querySelector(".rect-color");
        if (firstRect) {
            firstRect.classList.add("selected");
            firstRect.dataset.selected = "true";
            firstRect.style.background = "transparent";
            firstRect.style.color = firstRect.dataset.fill;
            firstRect.style.border = `3px solid ${firstRect.dataset.fill}`;

            if (shoeImg) updateShoeImage(shoeImg, firstRect.dataset.image);
            if (layer1 && layer2) setSlideColor(slide, layer1, layer2, firstRect.dataset.fill, firstRect.dataset.secondary);
        }

        } else {
        if (leftContainer) {
            leftContainer.classList.add("hidden");
            leftContainer.querySelectorAll(".rect-color").forEach(r => {
            r.classList.remove("selected");
            r.style.background = r.dataset.fill || "";
            r.style.border = "";
            r.style.color = "";
            delete r.dataset.selected;
            });
        }

        if (layer1 && layer2) setDefaultColor(slide, layer1, layer2);

        if (shoeImg && slide.dataset.defaultImage) updateShoeImage(shoeImg, slide.dataset.defaultImage);

        slide.dataset.currentPrimary = "var(--color-5A5A-gray)";
        slide.dataset.currentSecondary = "var(--color-D9D9-white-gray)";
        }
    });
});

// ============================= //
// (View Large) Colorful Section //
// ============================= //

// size option
const sizeOptions = document.querySelectorAll(
    ".view-large-cp .front-layer .lay-2 section .size-picker p"
);

sizeOptions.forEach(option => {
    option.addEventListener("click", () => {
        if (option.classList.contains("selected")) {
            option.classList.remove("selected");
        } else {
            sizeOptions.forEach(o => o.classList.remove("selected"));
            option.classList.add("selected");
        }
    });
});

const bigDouble = document.querySelector(".big-double-content");
const viewLargeSection = document.querySelector(".view-large-cp");
const backBtn = document.getElementById("back-to-colorful-btn");

document.addEventListener("click", (e) => {
    if (e.target.closest("#shoe-img")) {
        bigDouble.classList.add("bg-active");

        document.body.style.overflow = "hidden";

        const activeSlide = e.target.closest(".swiper-slide");
        if (!activeSlide) return;

        const dataIdx = colorfulSwiper.realIndex;
        const slideData = colorfulData[dataIdx];

        const currentPrimary = activeSlide.dataset.currentPrimary;
        const currentSecondary = activeSlide.dataset.currentSecondary;

        let activeColor = slideData.colors.find(
        c => c.primary === currentPrimary && c.secondary === currentSecondary
        );
        if (!activeColor) activeColor = slideData.colors[0];

        document.getElementById("brand-vl").textContent = slideData.title;
        document.getElementById("type-vl").textContent = slideData.seriTitle;
        document.getElementById("desc-vl").textContent = slideData.desc;
        document.getElementById("price-number").textContent =
        `Rp${slideData.price.toLocaleString("id-ID")}`;

        const shoesVl = document.getElementById("shoes-vl");
        shoesVl.src = activeColor.image;

        const colorPicker = document.querySelector(".view-large-cp .color-picker");
        colorPicker.innerHTML = "";
        slideData.colors.forEach(c => {
        const rect = document.createElement("div");
        rect.classList.add("rect-color");
        rect.style.background = `linear-gradient(135deg, ${c.primary}, ${c.secondary})`;

        if (c.primary === activeColor.primary && c.secondary === activeColor.secondary) {
            rect.classList.add("selected");
        }

        rect.addEventListener("click", () => {
            shoesVl.src = c.image;
            colorPicker.querySelectorAll(".rect-color").forEach(r => r.classList.remove("selected"));
            rect.classList.add("selected");

            activeSlide.dataset.currentPrimary = c.primary;
            activeSlide.dataset.currentSecondary = c.secondary;
        });

        colorPicker.appendChild(rect);
        });

        const landing = document.querySelector(".color-product");
        landing.classList.add("hide");
        setTimeout(() => {
        landing.style.display = "none";
        viewLargeSection.classList.add("show");
        viewLargeSection.style.display = "flex";

        viewLargeSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 400);
    }
});

backBtn.addEventListener("click", () => {
    bigDouble.style.setProperty('--circle-bg-color', 'var(--main-back-color)');
    bigDouble.classList.add('bg-reverse');
    bigDouble.classList.remove('bg-active');
    viewLargeSection.classList.remove("show");
    document.body.style.overflow = "auto";

    setTimeout(() => {
        bigDouble.classList.remove('bg-reverse');
        viewLargeSection.style.display = "none";

        const landing = document.querySelector(".color-product");
        landing.style.display = "block";
        setTimeout(() => landing.classList.remove("hide"), 50);

        landing.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 800);
});
