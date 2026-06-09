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

    window.location.href = "level22.html";

}

// =========================
// NEXT PAGE
// =========================

const nextBtn = document.getElementById("next-btn");

nextBtn.addEventListener("click", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        window.location.href = "surprise.html";

    }, 500);

});
const envelope =

    document.getElementById(
        "envelope"
    );

const letterSection =

    document.getElementById(
        "letter-section"
    );

envelope.addEventListener(
    "click",

    () => {

        // Open envelope animation

        envelope.classList.add(
            "open"
        );

        // Wait for flap animation

        setTimeout(() => {

            envelope.parentElement
                .style.display =
                "none";

            // Show letter section

            letterSection
                .classList.remove(
                    "hidden"
                );

            // Trigger letter animation

            document
                .querySelector(
                    ".letter-card"
                )
                .classList.add(
                    "show"
                );

            // Show next button

            document
                .getElementById(
                    "next-btn-container"
                )
                .classList.remove(
                    "hidden"
                );

        }, 1500);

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