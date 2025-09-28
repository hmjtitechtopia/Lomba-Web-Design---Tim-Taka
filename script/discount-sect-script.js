// ================ //
//   Discount Sect  //
// ================ //

const targetDate = new Date("Oct 30, 2025 23:59:59").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        document.querySelector(".counter").innerHTML = "<p>Flash Sale Expired</p>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.querySelector(".countdown-day-discount span").textContent = String(days).padStart(2, '0');
    document.querySelector(".countdown-hour-discount span").textContent = String(hours).padStart(2, '0');
    document.querySelector(".countdown-minute-discount span").textContent = String(minutes).padStart(2, '0');
    document.querySelector(".countdown-second-discount span").textContent = String(seconds).padStart(2, '0');
}, 1000);
