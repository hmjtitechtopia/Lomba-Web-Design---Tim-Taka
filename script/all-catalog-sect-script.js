// =================== //
// All Catalog Section //
// =================== //

const shoesCatalog = [
    {
        brand: "Aerostreet",
        brandSeri: "Broklyn Green",
        newPrice: "Rp2.500.000",
        stars: 5,
        img: "/images-shoes/images-shoes-catalog/aerostreet_broklyn-green.png"
    },
    {
        brand: "Aerostreet",
        brandSeri: "Hoops Blue",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/aerostreet_hoops-blue.png"
    },
    {
        brand: "Aerostreet",
        brandSeri: "Massive Low Army",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/aerostreet_massive-low_army.png"
    },
    {
        brand: "Compass",
        brandSeri: "Gazelle Low Cappucino",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/compass_gazelle-low_cappucino.png"
    },
    {
        brand: "Compass",
        brandSeri: "Gazelle Low Wafer Maroon",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/compass_gazelle-low_wafer-maroon.png"
    },
    {
        brand: "Compass",
        brandSeri: "Gazelle Low Weaves Graphite",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/compass_gazelle-low_weaves-graphite.png"
    },
    {
        brand: "Geoff Max",
        brandSeri: "Classmate Orange",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/geoff-max-classmate-orange.png"
    },
    {
        brand: "Geoff Max",
        brandSeri: "Max Ethan Yellow Navy",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/geoff-max_ethan_yellow-navy.png"
    },
    {
        brand: "Geoff Max",
        brandSeri: "Max Maveric Mid Yellow Black",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/geoff-max_maveric-mid_yellow-black.png"
    },
    {
        brand: "Johnson",
        brandSeri: "Delta Plasma Blue",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/johnson_delta_plasma-blue.png"
    },
    {
        brand: "Johnson",
        brandSeri: "Zeta Green",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/johnson_zeta_green.png"
    },
    {
        brand: "Patrobas",
        brandSeri: "Glare Dark Denim",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/patrobas-glare-dark-denim.png"
    },
    {
        brand: "Patrobas",
        brandSeri: "Cloud White Blue",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/patrobas_cloud_white-blue.png"
    },
    {
        brand: "Patrobas",
        brandSeri: "Glare Blue Haze",
        newPrice: "Rp450.000",
        stars: 4,
        img: "/images-shoes/images-shoes-catalog/patrobas_glare_blue-haze.png"
    },
];

// Duplicate Slider
const swiperWrapper = document.querySelector(".all-catalog-slides .swiper-wrapper");
swiperWrapper.innerHTML = "";

shoesCatalog.forEach(item => {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");

    let seri = item.brandSeri;
    if (seri.length > 16) {
        seri = seri.substring(0, 16) + "...";
    }

    slide.innerHTML = `
        <section class="top">
            <div>
                <p class="brand-all-catalog">${item.brand}</p>
                <div class="star-in-all-catalog">
                    ${
                        '<i class="fa-solid fa-star"></i>'.repeat(item.stars) +
                        '<i class="fa-regular fa-star"></i>'.repeat(5 - item.stars)
                    }
                </div>
            </div>
            <p class="brand-seri-all-catalog">${seri}</p>
        </section>
        <img class="img-all-catalog" src="${item.img}" alt="Shoes Catalog">
        <section class="bottom">
            <div class="price">
                <p>Harga:</p>
                <p class="new-price-all-catalog">${item.newPrice}</p>
            </div>
            <button class="add-tc-all-catalog"><i class="ph-bold ph-shopping-cart"></i> Cart</button>
        </section>
        <div class="overlay-layer">
            <button class="detail-btn"><i class="fa-solid fa-arrow-up-right-from-square"></i> Detail</button>
            <button class="full-screen-btn"><i class="fa-solid fa-up-right-and-down-left-from-center"></i></button>
            <button class="fav-btn"><i class="fa-regular fa-heart"></i></button>
        </div>
    `;
    swiperWrapper.appendChild(slide);
});

const lastSlide = document.createElement("div");
lastSlide.classList.add("swiper-slide", "last-slide");
lastSlide.innerHTML = `
    <div class="last-slide-content">
        <h2>More Shoes</h2>
        <p>Jelajahi katalog untuk lebih banyak koleksi lainnya!</p>
        <a href="" class="view-more-btn"><i class="fa-solid fa-arrow-right"></i></a>
    </div>
`;
swiperWrapper.appendChild(lastSlide);

// Last Slide Same Height
function setLastSlideHeight() {
    const container = document.querySelector('.all-catalog-slides');
    const lastSlide = container.querySelector('.swiper-slide.last-slide');
    if (!lastSlide) return;

    const slides = Array.from(container.querySelectorAll('.swiper-slide'))
        .filter(s => !s.classList.contains('last-slide') && !s.classList.contains('swiper-slide-duplicate'));

    if (!slides.length) return;

    const maxH = Math.max(...slides.map(s => s.offsetHeight));
    lastSlide.style.minHeight = maxH + 'px';
    lastSlide.style.display = 'flex';
    lastSlide.style.alignItems = 'center';
    lastSlide.style.justifyContent = 'center';
}

function initLastSlideHeight() {
    const imgs = document.querySelectorAll('.all-catalog-slides img');
    let loaded = 0;
    if (!imgs.length) {
        setLastSlideHeight();
        return;
    }

    imgs.forEach(img => {
        if (img.complete) {
        loaded++;
        if (loaded === imgs.length) setLastSlideHeight();
        } else {
        img.addEventListener('load', () => {
            loaded++;
            if (loaded === imgs.length) setLastSlideHeight();
        });
        }
    });
}
initLastSlideHeight();
window.addEventListener('resize', setLastSlideHeight);

// Swipper
const catalogSwiper = new Swiper(".all-catalog-slides", {
    slidesPerView: "auto",
    spaceBetween: 10,
    centeredSlides: false,
    freeMode: true,
    scrollbar: {
        el: ".catalog-scrollbar",
        draggable: true,
    },
    pagination: false,
});

document.addEventListener("wheel", function (e) {
    if (e.shiftKey) {
        e.preventDefault();

        let currentTranslate = catalogSwiper.getTranslate();
        let targetTranslate = currentTranslate - (e.deltaY * 2);

        const maxTranslate = 0;
        const minTranslate = -(
            catalogSwiper.wrapperEl.scrollWidth - catalogSwiper.width
        );

        if (targetTranslate > maxTranslate) targetTranslate = maxTranslate;
        if (targetTranslate < minTranslate) targetTranslate = minTranslate;

        catalogSwiper.setTransition(80);
        catalogSwiper.setTranslate(targetTranslate);
    }
}, { passive: false });

// Pop Up Layer
const popupOverlay = document.getElementById("popup-overlay");
const popupImage   = document.getElementById("popup-image");
const closePopup   = document.getElementById("close-popup");

document.addEventListener("click", (e) => {
    const btn = e.target.closest(".full-screen-btn");
    if (!btn) return;

    const slide = btn.closest(".swiper-slide");
    if (!slide) return;

    const shoeImg = slide.querySelector(".img-all-catalog") || slide.querySelector("img");
    if (!shoeImg) return;

    popupImage.src = shoeImg.src;
    popupOverlay.style.display = "flex";
    document.body.style.overflow = "hidden";
});

function closePopupFunc() {
    const content = document.querySelector(".popup-content");
    content.classList.add("fade-out");
    setTimeout(() => {
        popupOverlay.style.display = "none";
        popupImage.src = "";
        content.classList.remove("fade-out");
        document.body.style.overflow = "auto";
    }, 300);
}

closePopup.addEventListener("click", closePopupFunc);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popupOverlay.style.display === "flex") {
        closePopupFunc();
    }
});
