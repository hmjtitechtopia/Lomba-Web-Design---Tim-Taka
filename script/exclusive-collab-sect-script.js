// ================ //
// Exclusive Collab //
// ================ //

const collabGroups = [
    {
        title: "Aerostreet x Harry Potter",
        items: [
            {
                images: {
                    primary: "/images-shoes/images-shoes-collab-exc/harry-potter-shoes/aerostreet_harry-potter_green.png",
                    brand: "/images-shoes/images-brand-icon/logo_aerostreet.png",
                    collab: "/images-shoes/images-collab-icon/harry-potter-dummy.png",
                    backDecor: "/images-shoes/images-shoes-collab-exc/harry-potter-logo/logo_slytherin.png"
                },
                text: {
                    name: "SLYTHERIN Edition",
                    desc: "Sepatu modern dengan sentuhan klasik sihir, cocok untuk tampil elegan.",
                    price: "Rp799.000"
                },
                colors: {
                    btnBack: { background: "#ffffff", color: "#333333" },
                    btnHeart: { background: "#ffffff", color: "#333333" },
                    item: {
                        default: "rgba(255, 255, 255, 0.1)",
                        hover: "linear-gradient(180deg, rgba(15, 60, 53, 0.6), rgba(41, 162, 143, 0.6))",
                        active: "linear-gradient(-45deg, #113E37, #339788)",
                        activeHover: "linear-gradient(-45deg, #113E37, #339788)"
                    }
                }
            },
            {
                images: {
                    primary: "/images-shoes/images-shoes-collab-exc/harry-potter-shoes/aerostreet_harry-potter_red.png",
                    brand: "/images-shoes/images-brand-icon/logo_aerostreet.png",
                    collab: "/images-shoes/images-collab-icon/harry-potter-dummy.png",
                    backDecor: "/images-shoes/images-shoes-collab-exc/harry-potter-logo/logo_gryffindor.png"
                },
                text: {
                    name: "GRYFFINDOR Edition",
                    desc: "Sepatu stylish dengan warna cerah, cocok untuk tampil percaya diri.",
                    price: "Rp799.000"
                },
                colors: {
                    btnBack: { background: "#ffffff", color: "#333333" },
                    btnHeart: { background: "#ffffff", color: "#333333" },
                    item: {
                        default: "rgba(255, 255, 255, 0.1)",
                        hover: "linear-gradient(180deg, rgba(150, 20, 20, 0.6), rgba(255, 100, 100, 0.6))",
                        active: "linear-gradient(-45deg, #991111, #ff5555)",
                        activeHover: "linear-gradient(-45deg, #991111, #ff5555)"
                    }
                }
            },
            {
                images: {
                    primary: "/images-shoes/images-shoes-collab-exc/harry-potter-shoes/aerostreet_harry-potter_blue.png",
                    brand: "/images-shoes/images-brand-icon/logo_aerostreet.png",
                    collab: "/images-shoes/images-collab-icon/harry-potter-dummy.png",
                    backDecor: "/images-shoes/images-shoes-collab-exc/harry-potter-logo/logo_ravenclaw.png"
                },
                text: {
                    name: "RAVENCLAW Edition",
                    desc: "Sepatu elegan dengan warna biru khas, cocok untuk tampilan smart casual.",
                    price: "Rp799.000"
                },
                colors: {
                    btnBack: { background: "#ffffff", color: "#333333" },
                    btnHeart: { background: "#ffffff", color: "#333333" },
                    item: {
                        default: "rgba(255, 255, 255, 0.1)",
                        hover: "linear-gradient(180deg, rgba(0, 50, 120, 0.6), rgba(50, 150, 220, 0.6))",
                        active: "linear-gradient(-45deg, #004080, #3399ff)",
                        activeHover: "linear-gradient(-45deg, #004080, #3399ff)"
                    }
                }
            },
            {
                images: {
                    primary: "/images-shoes/images-shoes-collab-exc/harry-potter-shoes/aerostreet_harry-potter_yellow.png",
                    brand: "/images-shoes/images-brand-icon/logo_aerostreet.png",
                    collab: "/images-shoes/images-collab-icon/harry-potter-dummy.png",
                    backDecor: "/images-shoes/images-shoes-collab-exc/harry-potter-logo/logo_hufflepuff.png"
                },
                text: {
                    name: "HUFFLEPUFF Edition",
                    desc: "Sepatu ceria dengan sentuhan kuning hangat, cocok untuk tampilan santai dan playful.",
                    price: "Rp799.000"
                },
                colors: {
                    btnBack: { background: "#ffffff", color: "#333333" },
                    btnHeart: { background: "#ffffff", color: "#333333" },
                    item: {
                        default: "rgba(255, 255, 255, 0.1)",
                        hover: "linear-gradient(180deg, rgba(200, 180, 50, 0.6), rgba(255, 220, 100, 0.6))",
                        active: "linear-gradient(-45deg, #7b6400ff, #dfb301ff)",
                        activeHover: "linear-gradient(-45deg, #cca800, #ffdd55)"
                    }
                }
            }
        ]
    },
];

document.addEventListener("DOMContentLoaded", () => {
    let currentGroupIndex = 0;

    function renderGroup(index) {
        const group = collabGroups[index];
        const items = document.querySelectorAll(".exclusive-collab .flex-grid .item");

        items.forEach((item, i) => {
            const data = group.items[i];

            let isHovering = false;

            // images
            item.querySelector(".primary-img-collab").src = data.images.primary;
            item.querySelector(".brand-icon-collab").src = data.images.brand;
            item.querySelector(".collab-icon-collab").src = data.images.collab;
            item.querySelector(".back-decor-icon").style.backgroundImage = `url(${data.images.backDecor})`;

            // texts
            item.querySelector(".name-of-product-collab").innerHTML = 
                `${data.text.name.replace(" Edition", "")} <span>Edition</span>`;
            item.querySelector(".desc-of-product-collab").innerText = data.text.desc;
            item.querySelector(".btn-with-text span").innerText = data.text.price;

            // buttons
            const btnBack = item.querySelector(".btn-back-collab");
            btnBack.style.background = data.colors.btnBack.background;
            btnBack.style.color = data.colors.btnBack.color;

            const btnHeart = item.querySelector(".btn-heart-collab");
            btnHeart.style.background = data.colors.btnHeart.background;
            btnHeart.style.color = data.colors.btnHeart.color;

            // helpers
            const setDefault = () => item.style.background = data.colors.item.default;
            const setHover = () => item.style.background = data.colors.item.hover;
            const setActive = () => item.style.background = data.colors.item.active;

            if (item.classList.contains("active")) setActive();
            else setDefault();

            // hover events
            item.addEventListener("mouseenter", () => {
                isHovering = true;
                if (!item.classList.contains("active")) setHover();
            });

            item.addEventListener("mouseleave", () => {
                isHovering = false;
                if (!item.classList.contains("active")) setDefault();
            });

            // click event
            item.addEventListener("click", () => {
                items.forEach(other => {
                    if (other !== item) other.classList.remove("active");
                });
                item.classList.add("active");
                setActive();
            });

            // detect
            const observer = new MutationObserver(() => {
                if (!item.classList.contains("active") && !isHovering) {
                    setDefault();
                }
            });

            observer.observe(item, { attributes: true, attributeFilter: ['class'] });

        });

        // update selector text
        document.querySelector(".selector-wrapper .selection").innerText = group.title;
    }

    renderGroup(currentGroupIndex);

    // button prev - next group
    document.getElementById("prev-selector").addEventListener("click", () => {
        currentGroupIndex = (currentGroupIndex - 1 + collabGroups.length) % collabGroups.length;
        renderGroup(currentGroupIndex);
    });

    document.getElementById("next-selector").addEventListener("click", () => {
        currentGroupIndex = (currentGroupIndex + 1) % collabGroups.length;
        renderGroup(currentGroupIndex);
    });
});

// 
const items = document.querySelectorAll('.exclusive-collab .flex-grid .item');
items.forEach(item => {
    item.addEventListener('click', () => {
        if (!item.classList.contains('active')) {
        items.forEach(el => el.classList.remove('active'));
        item.classList.add('active');
        }
    });
    const btn = item.querySelector('.btn-back-collab');
    if (btn) {
        btn.addEventListener('click', (e) => {
        e.stopPropagation();
        item.classList.remove('active');
        });
    }
});

document.querySelectorAll('.exclusive-collab .flex-grid .item .content-text .actions button')
    .forEach(btn => {
    btn.addEventListener('click', (e) => {
        if (!btn.classList.contains('btn-back-collab')) {
        e.currentTarget.classList.add('no-hover');
        }
    });
});

document.querySelectorAll('.btn-with-text').forEach(btn => {
    const icon = btn.querySelector('i');
    btn.addEventListener('click', () => {
        if (btn.classList.contains('clicked')) return;

        btn.classList.add('clicked');

        icon.addEventListener('transitionend', () => {
        btn.classList.add('show-text'); 
        }, { once: true });
    });
});
