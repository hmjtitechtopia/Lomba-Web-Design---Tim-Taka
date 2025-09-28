// =================== //
// Testimonial Section //
// =================== //

document.addEventListener("DOMContentLoaded", () => {
    // array data
    const testimonials = [
        {
            profile: "images-people-in-testimonial/person_testi_1.jpg",
            name: "Rizky Pratama",
            role: "Customer",
            say: "Sepatunya nyaman banget dipakai jalan jauh. Bangga bisa support brand lokal, kualitasnya ga kalah sama produk luar!"
        },
        {
            profile: "images-people-in-testimonial/person_testi_2.jpg",
            name: "Jessica Tan",
            role: "Content Creator",
            say: "Totally in love with the design! Keren banget buat OOTD, dan bahan sepatunya juga premium. Worth it sih."
        },
        {
            profile: "images-people-in-testimonial/person_testi_3.jpg",
            name: "Bima Santoso",
            role: "Mahasiswa",
            say: "Harga ramah kantong mahasiswa, tapi kualitasnya gokil. Jadi pede banget kalau nongkrong sama temen-temen."
        },
        {
            profile: "images-people-in-testimonial/person_testi_4.jpg",
            name: "David Nugraha",
            role: "Developer",
            say: "Sepatu lokal dengan kualitas internasional. Dipakai seharian tetap nyaman, ga bikin kaki pegel walaupun coding seharian."
        },
        {
            profile: "images-people-in-testimonial/person_testi_5.jpg",
            name: "Maya Putri",
            role: "Barista",
            say: "Kerja di coffee shop kan banyak berdiri, nah sepatu ini bener-bener ringan dan adem. Suka banget!"
        },
        {
            profile: "images-people-in-testimonial/person_testi_6.jpg",
            name: "Andi Wijaya",
            role: "Entrepreneur",
            say: "Design minimalis but classy. Cocok banget buat daily wear. Plus, pengiriman super cepat!"
        },
        {
            profile: "images-people-in-testimonial/person_testi_7.jpg",
            name: "Ardi Nugroho",
            role: "Engineer",
            say: "Sepatu ini kuat banget, dipakai kerja outdoor masih tahan banting. Proud of local product!"
        },
        {
            profile: "images-people-in-testimonial/person_testi_8.jpg",
            name: "Clara Wijaya",
            role: "Fashion Enthusiast",
            say: "Honestly, the sneakers look so aesthetic. Pas banget buat dipadupadankan sama outfit casual atau semi-formal."
        },
        {
            profile: "images-people-in-testimonial/person_testi_9.jpg",
            name: "Fajar Setiawan",
            role: "Student",
            say: "Sepatu lokal harga ramah kantong, kualitasnya mantap. Cocok banget buat dipakai kuliah tiap hari."
        },
        {
            profile: "images-people-in-testimonial/person_testi_10.jpg",
            name: "Rendy Saputra",
            role: "Athlete",
            say: "Dipakai buat olahraga ringan sampai lari pun masih oke. Grip kuat, kaki juga tetap nyaman!"
        }
    ];

    // slides print to swiper
    const wrapper = document.querySelector(".testimonial-slider .swiper-wrapper");
    testimonials.forEach((t) => {
        const slide = document.createElement("div");
        slide.classList.add("swiper-slide");
        slide.innerHTML = `
        <div class="layer-1"></div>
        <img class="customer-profile" src="${t.profile}" alt="${t.name}">
        `;
        wrapper.appendChild(slide);
    });

    // swiper
    const testimonialSwiper = new Swiper(".testimonial-slider", {
        loop: true,
        grabCursor: true,
        slidesPerView: 1,
        centeredSlides: true,
        spaceBetween: 10,
        speed: 500,
        autoplay: {
            delay: 10000,
            disableOnInteraction: false,
        },
        breakpoints: {
            480: { slidesPerView: 1 },
            768: { slidesPerView: 3 },
            1200: { slidesPerView: 3 },
            1400: { slidesPerView: 5 },
        },
    });

    // = Content = //

    // text
    const nameEl = document.querySelector(".customer-name");
    const roleEl = document.querySelector(".customer-roles");
    const sayEl = document.querySelector(".customer-say");
    const paginationEl = document.querySelector(".custom-pagination");

    // custom pagination
    testimonials.forEach(() => {
        const dot = document.createElement("span");
        paginationEl.appendChild(dot);
    });
    const dots = paginationEl.querySelectorAll("span");

    // update info
    function updateCustomerInfo(index) {
        const t = testimonials[index];

        nameEl.classList.remove("customer-info-show");
        roleEl.classList.remove("customer-info-show");
        sayEl.classList.remove("customer-info-show");

        setTimeout(() => {
            nameEl.textContent = t.name;
            roleEl.textContent = t.role;
            sayEl.textContent = t.say;

            nameEl.classList.add("customer-info-show");
            roleEl.classList.add("customer-info-show");
            sayEl.classList.add("customer-info-show");
        }, 300);

        dots.forEach((d, i) => {
            d.classList.toggle("active", i === index);
        });
    }

    updateCustomerInfo(0);

    testimonialSwiper.on("slideChange", () => {
        updateCustomerInfo(testimonialSwiper.realIndex);
    });

    // custom prev & next content
    document.getElementById("prev-say").addEventListener("click", () => {
        testimonialSwiper.slidePrev();
    });
    document.getElementById("next-say").addEventListener("click", () => {
        testimonialSwiper.slideNext();
    });
});
