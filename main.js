// =========================
// THEME TOGGLE
// =========================

const themeToggle = document.getElementById("theme-toggle");
const body = document.body;

// =========================
// LOAD SAVED THEME
// =========================

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {

    body.classList.remove("light-theme", "dark-theme");

    body.classList.add(savedTheme);

    const icon = document.querySelector("#theme-toggle i");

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
// TYPING ANIMATION
// =========================

const typedText = document.getElementById("typed-text");

const message = "To the most chaotic, adorable, and unforgettable best friend ✨";

let index = 0;

function typeEffect() {

    if (index < message.length) {

        typedText.textContent += message.charAt(index);

        index++;

        setTimeout(typeEffect, 70);

    }

}

typeEffect();
// =========================
// MUSIC CONTROL
// =========================

const musicBtn =
    document.getElementById(
        "music-btn"
    );

const bgMusic =
    document.getElementById(
        "bg-music"
    );

// Restore previous music state

const musicState =
    localStorage.getItem(
        "musicPlaying"
    );

if (
    musicState === "true"
) {

    bgMusic.play()
        .catch(() => { });

}

// Toggle Music

musicBtn.addEventListener(
    "click",

    () => {

        if (
            bgMusic.paused
        ) {

            bgMusic.play();

            localStorage.setItem(
                "musicPlaying",
                "true"
            );

        } else {

            bgMusic.pause();

            localStorage.setItem(
                "musicPlaying",
                "false"
            );

        }

    }

);

// =========================
// PAGE NAVIGATION
// =========================

// =========================
// PAGE NAVIGATION
// =========================

const openBtn =
    document.getElementById(
        "open-btn"
    );

openBtn.addEventListener(
    "click",

    () => {

        // Start music first

        bgMusic.play();

        localStorage.setItem(
            "musicPlaying",
            "true"
        );

        document.body.style.opacity =
            "0";

        setTimeout(() => {

            window.location.href =
                "gallery.html";

        }, 500);

    }

);