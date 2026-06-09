// =========================
// THEME TOGGLE
// =========================

const body = document.body;

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {

    body.classList.remove("light-theme", "dark-theme");

    body.classList.add(savedTheme);

    const icon = themeToggle.querySelector("i");

    if (savedTheme === "dark-theme") {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

    }

}

themeToggle.addEventListener("click", () => {

    body.classList.toggle("dark-theme");
    body.classList.toggle("light-theme");

    const icon = themeToggle.querySelector("i");

    if (body.classList.contains("dark-theme")) {

        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");

        localStorage.setItem("theme", "dark-theme");

    } else {

        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");

        localStorage.setItem("theme", "light-theme");

    }

});

// =========================
// BACK BUTTON
// =========================

function goBack() {

    window.location.href = "gallery.html";

}

// =========================
// NEXT BUTTON
// =========================

const nextBtn = document.getElementById("next-btn");

nextBtn.addEventListener("click", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        window.location.href = "letter.html";

    }, 500);

});
// =========================
// SIMPLE CONFETTI
// =========================

const canvas = document.getElementById("confetti-canvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const confetti = [];
const confettiColors = [

    "#ffb6d9",
    "#ffcce6",
    "#f8d7ff",
    "#d9b3ff",
    "#fff0f8"

];
for (let i = 0; i < 150; i++) {

    confetti.push({

        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,

        r: Math.random() * 6 + 2,

        d: Math.random() * 150,

        color:

            confettiColors[
            Math.floor(
                Math.random() *
                confettiColors.length
            )
            ],
        tilt: Math.floor(Math.random() * 10) - 10

    });

}

function drawConfetti() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confetti.forEach((c) => {

        ctx.beginPath();

        ctx.lineWidth = c.r;

        ctx.strokeStyle = c.color;

        ctx.moveTo(c.x + c.tilt + c.r / 2, c.y);

        ctx.lineTo(c.x + c.tilt, c.y + c.tilt + c.r / 2);

        ctx.stroke();

    });

    updateConfetti();

}

function updateConfetti() {

    confetti.forEach((c) => {

        c.y += Math.cos(c.d) + 1;

        c.x += Math.sin(c.d);

        if (c.y > canvas.height) {

            c.y = -20;

        }

    });

}

setInterval(drawConfetti, 20);

const cards =

    document.querySelectorAll(
        ".achievement-card"
    );

cards.forEach(

    (card, index) => {

        setTimeout(() => {

            card.style.opacity = "1";

            card.style.transform =
                "translateY(0)";

            card.style.transition =
                ".8s ease";

        }, 500 + index * 300);

    }
);
const music =
    document.getElementById(
        "bg-music"
    );

if (
    music &&
    localStorage.getItem(
        "musicPlaying"
    ) === "true"
) {

    music.play().catch(
        () => { }
    );

}