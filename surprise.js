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

    window.location.href = "letter.html";

}

// =========================
// SURPRISE BUTTON
// =========================

const surpriseBtn = document.getElementById("surprise-btn");

const finalMessage = document.getElementById("final-message");

const replayContainer = document.getElementById("replay-container");

surpriseBtn.addEventListener(
    "click",
    () => {

        surpriseBtn.style.display =
            "none";

        finalMessage.classList.remove(
            "hidden"
        );

        replayContainer.classList.remove(
            "hidden"
        );

        startFireworks();

        typeWriter();

        setTimeout(() => {

            finalMessage.style.opacity =
                "0.4";

            replayContainer.style.opacity =
                "0.4";

        }, 13000);

        setTimeout(() => {

            document
                .getElementById(
                    "end-screen"
                )
                .classList.remove(
                    "hidden"
                );

        }, 60000);

    }
);
// =========================
// REPLAY BUTTON
// =========================

const replayBtn = document.getElementById("replay-btn");

replayBtn.addEventListener("click", () => {

    window.location.href = "index.html";

});

// =========================
// FIREWORKS
// =========================

const canvas = document.getElementById("fireworks-canvas");

const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let fireworks = [];

function createFirework() {

    const x =
        Math.random() * canvas.width;

    const y =
        Math.random() *
        canvas.height / 2;

    const colors = [

        "#ff9ed1",
        "#ffc6e5",
        "#d8b4f8",
        "#f6c3ff",
        "#ffb6c1"

    ];

    for (let i = 0; i < 50; i++) {

        fireworks.push({

            x,
            y,

            radius:
                Math.random() * 3 + 1,

            color:
                colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
                ],

            speedX:
                (Math.random() - 0.5) * 6,

            speedY:
                (Math.random() - 0.5) * 6,

            alpha: 1

        });

    }

}

function animateFireworks() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    fireworks.forEach((particle, index) => {

        particle.x += particle.speedX;
        particle.y += particle.speedY;

        particle.alpha -= 0.0015;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.globalAlpha =
            particle.alpha;

        ctx.fillStyle =
            particle.color;

        ctx.fill();

        ctx.globalAlpha = 1;

        if (particle.alpha <= 0) {

            fireworks.splice(index, 1);

        }

    });

    requestAnimationFrame(animateFireworks);

}

function startFireworks() {

    setInterval(createFirework, 800);

}

animateFireworks();

function typeWriter() {

    const heading =
        document.getElementById(
            "birthday-heading"
        );

    const text =
        "Happy Birthday Jayasudha ✨";

    let index = 0;

    heading.textContent = "";

    const typing =
        setInterval(() => {

            heading.textContent +=
                text.charAt(index);

            index++;

            if (
                index >= text.length
            ) {

                clearInterval(
                    typing
                );

                heading.classList.add(
                    "typing-complete"
                );

            }

        }, 90);

}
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