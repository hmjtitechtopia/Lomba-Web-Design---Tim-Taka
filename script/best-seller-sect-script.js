// =================== //
// Best Seller Section //
// =================== //

const bestSellerShoes = [
    {
        image: "images-shoes/images-shoes-best-seller/aerostreet-boston.png",
        rank: 1,
        stars: 5,
        price: 359999,
        brand: "Aerostreet",
        series: "Boston",
        buyers: 85000
    },
    {
        image: "images-shoes/images-shoes-best-seller/geoff-max-sance-fs.png",
        rank: 2,
        stars: 4,
        price: 420000,
        brand: "Geoff Max",
        series: "Sance FS",
        buyers: 78800
    },
    {
        image: "images-shoes/images-shoes-best-seller/johnson-astra.png",
        rank: 3,
        stars: 5,
        price: 299000,
        brand: "Johnson",
        series: "Astra",
        buyers: 75500
    },
    {
        image: "images-shoes/images-shoes-best-seller/patrobas-cloud.png",
        rank: 4,
        stars: 4,
        price: 799000,
        brand: "Patrobas",
        series: "Cloud",
        buyers: 52200
    },
    {
        image: "images-shoes/images-shoes-best-seller/compass_velocity_grey.png",
        rank: 5,
        stars: 4,
        price: 499000,
        brand: "Compass",
        series: "Velocity",
        buyers: 42200
    },
];

const wrapper = document.getElementById("bestSellerWrapper");

bestSellerShoes.forEach(item => {
    const slide = document.createElement("div");
    slide.classList.add("swiper-slide");
    slide.innerHTML = `<img src="${item.image}" alt="${item.brand} ${item.series}">`;
    wrapper.appendChild(slide);
});

var swiperBestSeller = new Swiper(".swiper-best-seller", {
    slidesPerView: 3,
    spaceBetween: 10,
    loop: true,
    initialSlide: bestSellerShoes.findIndex(s => s.rank === 4),
    pagination: {
        el: ".best-seller-pagination",
        clickable: true,
    },
    navigation: false,
    autoplay: false
});

function changeBestSellerImage(newSrc, newAlt) {
    const img = document.getElementById("bestSellerImage");
    img.style.opacity = 0;

    setTimeout(() => {
        img.src = newSrc;
        img.alt = newAlt;

        img.style.opacity = 1;
    }, 400);
}

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function formatBuyers(jumlah) {
    return jumlah.toLocaleString("id-ID") + "+ pembeli merasa puas";
}

function updateRightPanelAndPagination(swiper) {
    let rightIndex = (swiper.realIndex + (swiper.params.slidesPerView - 1)) % bestSellerShoes.length;

    let item = bestSellerShoes[rightIndex];
    changeBestSellerImage(item.image, `${item.brand} ${item.series}`);

    const rankText = `Top ${item.rank} Best Seller`;
    document.getElementById("bestSellerRank").textContent = rankText;
    document.getElementById("hover_bestSellerRank").textContent = rankText;
    document.querySelector(".best-new-price").textContent = `${formatRupiah(item.price)}`;
    document.querySelector(".best-brand-name").textContent = item.brand;
    document.querySelector(".best-brand-seri-name").textContent = item.series;
    document.querySelector(".total-sell").textContent = formatBuyers(item.buyers);

    const starContainer = document.querySelector(".star");
    starContainer.innerHTML = "";
    for (let i = 0; i < item.stars; i++) {
        starContainer.innerHTML += `<i class="fa-solid fa-star"></i>`;
    }
    for (let i = item.stars; i < 5; i++) {
        starContainer.innerHTML += `<i class="fa-regular fa-star"></i>`;
    }

    let bullets = swiper.pagination.bullets;
    bullets.forEach((b) => b.classList.remove("swiper-pagination-bullet-active"));
    bullets[rightIndex].classList.add("swiper-pagination-bullet-active");
}

updateRightPanelAndPagination(swiperBestSeller);

swiperBestSeller.on("slideChange", () => {
    updateRightPanelAndPagination(swiperBestSeller);
});
