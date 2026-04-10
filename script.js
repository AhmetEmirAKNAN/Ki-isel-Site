console.log("JS çalışıyor");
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


/*emailjs.init("jc3tW8DM9ExrwoUUg");

document.getElementById("contact-form")
.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_rse9lek", "template_rgau548", this)
    .then(function() {
        alert("Mesaj gönderildi! 🚀");
    }, function(error) {
        alert("Hata oluştu!");
        console.log(error);
    });
});*/

// EmailJS başlat
emailjs.init("jc3tW8DM9ExrwoUUg");

// Form gönderme
document.getElementById("contact-form")
.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("service_rse9lek", "template_rgau548", this)
    .then(function() {

        // başarı mesajı göster
        const msg = document.getElementById("success-message");
        msg.classList.add("show");

        // formu temizle
        document.getElementById("contact-form").reset();

        // 3 saniye sonra mesaj kaybolsun
        setTimeout(() => {
            msg.classList.remove("show");
        }, 3000);

    }, function(error) {
        alert("Hata oluştu!");
        console.log(error);
    });
});

/*window.addEventListener("load", () => {

    const container = document.querySelector(".container");
    const cards = document.querySelectorAll(".extra-section .glass-card");

    // container
    container.style.transition = "0.6s ease";
    container.style.opacity = "1";
    container.style.transform = "translateY(0)";

    // kartlar
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.transition = "0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, 800 + (index * 300));
    });

});*/

window.addEventListener("load", () => {

    const topCards = document.querySelectorAll(".top-section .glass-card");

    topCards.forEach((card, index) => {

        setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.classList.add("show");
        }, 200 + (index * 200));

    });

});


const bottomCards = document.querySelectorAll(".extra-section .glass-card");

window.addEventListener("scroll", () => {

    bottomCards.forEach((card, index) => {
        const top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 100) {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 200);
        }
    });

});

window.addEventListener("DOMContentLoaded", () => {

    const glow = document.querySelector(".cursor-glow");

    if (!glow) {
        console.log("glow bulunamadı");
        return;
    }

    document.addEventListener("mousemove", (e) => {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
    });

});

function showOnLoad() {
    const bottomCards = document.querySelectorAll(".extra-section .glass-card");

    bottomCards.forEach((card, index) => {
        const top = card.getBoundingClientRect().top;

        if (top < window.innerHeight - 50) {
            setTimeout(() => {
                card.classList.add("show");
            }, index * 200);
        }
    });
}

// SAYFA AÇILINCA DA ÇALIŞ
window.addEventListener("load", showOnLoad);

// SCROLLDA DA ÇALIŞ
window.addEventListener("scroll", showOnLoad);