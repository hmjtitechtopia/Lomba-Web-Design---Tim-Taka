// ================ //
//  Accessibility   //
// ================ //

// === ELEMENTS ===
const accessibility = document.querySelector(".accessibility"),
    toggleBtn = accessibility.querySelector(".toggle-btn"),
    overlay = document.querySelector(".overlay-accessibility");

const homeBtn = accessibility.querySelector("a[title='Home']");
const linkBtn = accessibility.querySelector("a[title='Link']");
const fullscreenBtn = accessibility.querySelector("a[title='Fullscreen']");
const waBtn = accessibility.querySelector("a[title='WhatsApp']");

// === MENU TOGGLE ===
toggleBtn.addEventListener("click", () => {
    accessibility.classList.toggle("open");
    overlay.style.display = accessibility.classList.contains("open") ? "block" : "none";
    document.body.style.overflow = accessibility.classList.contains("open") ? "hidden" : "auto";
});

overlay.addEventListener("click", () => {
    accessibility.classList.remove("open");
    overlay.style.display = "none";
    document.body.style.overflow = "auto";
});

// === BUTTON FUNCTIONALITY ===

// Home
homeBtn.addEventListener("click", e => {
    e.preventDefault();
    window.location.href = "index.html";
});

// Link
linkBtn.addEventListener("click", e => {
    e.preventDefault();
    navigator.clipboard.writeText(window.location.href)
        .then(() => showNotification("Link halaman berhasil disalin!", "left"))
        .catch(() => showNotification("Gagal menyalin link!", "left"));
});

// Fullscreen
fullscreenBtn.addEventListener("click", e => {
    e.preventDefault();
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
});

// WhatsApp
waBtn.setAttribute("href", "https://wa.me/6285739602027");
waBtn.setAttribute("target", "_blank");

// === NOTIFICATION ===
function showNotification(message, position = "right") {
    const notif = document.createElement("div");
    notif.className = "accessibility-notif";
    notif.innerText = message;
    notif.style[position] = "20px";
    notif.style.bottom = "20px";
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

// === CSS NOTIF ===
const style = document.createElement("style");
style.innerHTML = `
    .accessibility-notif {
    position: fixed;
    background: #333;
    color: #fff;
    padding: 10px 15px;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    z-index: 9999;
    font-family: sans-serif;
    max-width: 300px;
    word-wrap: break-word;
    }
`;
document.head.appendChild(style);

// === AUTO HIDE SIDEBAR ===
let hideTimeout;
function hideAccessibility() { 
    if (!accessibility.classList.contains("open")) accessibility.classList.add("hide-left"); 
}
function showAccessibility() { 
    accessibility.classList.remove("hide-left"); 
    resetHideTimer(); 
}
function resetHideTimer() { 
    clearTimeout(hideTimeout); 
    if (!accessibility.classList.contains("open")) hideTimeout = setTimeout(hideAccessibility, 5000); 
}

// Event listener (scroll, click, keydown)
["scroll","click","keydown"].forEach(evt => 
    document.addEventListener(evt, () => { 
        if(!accessibility.classList.contains("open")) hideAccessibility(); 
    })
);

// Mouse area detection
document.addEventListener("mousemove", e => { 
    if(e.clientX<30 && e.clientY>window.innerHeight/3 && e.clientY<(window.innerHeight*2)/3) 
        showAccessibility(); 
});

// Swipe from left
let startX = null;
document.addEventListener("mousedown", e => { if(e.clientX<20) startX=e.clientX; });
document.addEventListener("mouseup", e => { 
    if(startX!==null && e.clientX-startX>50) showAccessibility(); 
    startX=null; 
});

resetHideTimer();

// ================ //
//   Go Up Button   //
// ================ //

let goUpBtn = document.getElementById("goUpBtn");
window.onscroll = function() {
    if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    goUpBtn.style.display = "block";
    } else {
    goUpBtn.style.display = "none";
    }
};
goUpBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
