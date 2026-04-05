/*const saat = new Date().getHours();

if (saat >= 18 || saat < 6) {
    document.body.classList.add("dark-mode");
}
const toggle = document.getElementById("darkToggle");

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

toggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        toggle.textContent = "☀️";
    } else {
        toggle.textContent = "🌙";
    }
});

if (document.body.classList.contains("dark-mode")) {
    toggle.textContent = "☀️";
}*/
document.addEventListener("DOMContentLoaded", function () {

    const saat = new Date().getHours();
    const toggle = document.getElementById("darkToggle");

    // Otomatik dark mode (18:00 - 06:00)
    if (saat >= 18 || saat < 6) {
        document.body.classList.add("dark-mode");
    }

    // Buton tıklama
    toggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            toggle.textContent = "☀️";
        } else {
            toggle.textContent = "🌙";
        }
    });

    // Sayfa açılınca ikon doğru olsun
    if (document.body.classList.contains("dark-mode")) {
        toggle.textContent = "☀️";
    }

});