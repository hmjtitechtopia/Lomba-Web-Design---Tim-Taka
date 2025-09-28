// =================== //
//   Gallery Section   //
// =================== //

document.addEventListener("DOMContentLoaded", () => {
    const images = [
        { src: "/images-shoes/images-shoes-mini-slider-gallery/aerostreet_grace_olive-pastel.png", alt: "Gallery 1" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/aerostreet_ortiz_blue.png", alt: "Gallery 2" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/compass-retrograde_low_grey.png", alt: "Gallery 3" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/compass_tribune_maroon.png", alt: "Gallery 4" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/geoff-max_razor_tosca-smoke.png", alt: "Gallery 5" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/geoff-max_sadega.png", alt: "Gallery 6" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/johnson_denim_black.png", alt: "Gallery 7" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/johnson_meta_green.png", alt: "Gallery 8" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/patrobas_cloud-low_red-white.png", alt: "Gallery 9" },
        { src: "/images-shoes/images-shoes-mini-slider-gallery/patrobas_equip-low_grey.png", alt: "Gallery 10" },
    ];

    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    const wrapper = document.getElementById("rand-gallery-wrapper");
    const shuffledImages = shuffleArray([...images]);

    shuffledImages.forEach(img => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";
        slide.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
        wrapper.appendChild(slide);
    });

    const gallerySwiper = new Swiper(".rand-gallery-slider", {
        loop: true,
        slidesPerView: 5,
        spaceBetween: 20,
        speed: 5000,
        freeMode: true,
        freeModeMomentum: false,
        autoplay: {
            delay: 0,
            disableOnInteraction: false,
            pauseOnMouseEnter: false,
        },
        allowTouchMove: false,
        simulateTouch: false,

        breakpoints: {
            1400: { slidesPerView: 5 },
            1200: { slidesPerView: 3 },
            768: { slidesPerView: 2  },
            320: { slidesPerView: 1 },
        }
    });

    gallerySwiper.on("autoplayStop", () => {
        gallerySwiper.autoplay.start();
    });
});
 
 