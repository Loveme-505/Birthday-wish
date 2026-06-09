// =========================
// THEME TOGGLE
// =========================

const body = document.body;

const toggle =
    document.getElementById(
        "theme-toggle"
    );

toggle.onclick = () => {

    body.classList.toggle(
        "dark-theme"
    );

};

// =========================
// BACK BUTTON
// =========================

function goBack() {

    window.location.href =
        "index.html";

}

// =========================
// MEMORY DATA
// =========================

const quotes = {

    1: "On occasion of your birthday,Go to temple and take blessings of the God ✨",

    2: "Many more happy returns of the Day Jayasudha 🌸",

    3: "I wish your childhood dreams come true in the future, don't lose your inner child  💖",

    4: "Happiness looks good on you, and don't lose your smile on your face ✨",

    5: "I wish you would be in a better position in life  🌸",

    6: " The energy you bring is unforgettable ✨",

    7: "The Angry face suits well on you, but don't let it define you 💖",

    8: "Don't get rid of your inner light and Amazing Qualities ✨",

    9: "Don't think you're alone.The beloved gods always with you and listening to all your prayers 🌸"

};

// =========================
// ELEMENTS
// =========================

const hearts =
    document.querySelectorAll(
        ".heart-bubble"
    );

const memory =
    document.getElementById(
        "memory-area"
    );

const image =
    document.getElementById(
        "memory-image"
    );

const quote =
    document.getElementById(
        "memory-quote"
    );

const giftBox =
    document.getElementById(
        "gift-box"
    );

const nextBtn =
    document.getElementById(
        "next-btn"
    );

// =========================
// PETALS
// =========================

function releasePetals() {

    const container =
        document.getElementById(
            "petals-container"
        );

    for (let i = 0; i < 12; i++) {

        const petal =
            document.createElement(
                "div"
            );

        petal.className =
            "petal";

        petal.innerHTML =
            ["🌸", "💖", "✨"]
            [Math.floor(
                Math.random() * 3
            )];

        petal.style.setProperty(
            "--x",
            `${Math.random() * 300 - 150}px`
        );

        petal.style.setProperty(
            "--y",
            `${-200 - Math.random() * 100}px`
        );

        container.appendChild(
            petal
        );

        setTimeout(() => {

            petal.remove();

        }, 2000);

    }

}

// =========================
// SPARK BURST
// =========================

function burstSpark() {

    for (
        let i = 0;
        i < 8;
        i++
    ) {

        const spark =
            document.createElement(
                "div"
            );

        spark.className =
            "spark";

        spark.innerHTML =
            ["✨", "🌸", "💖"]
            [Math.floor(
                Math.random() * 3
            )];

        spark.style.left =
            Math.random() * 220 +
            "px";

        spark.style.top =
            Math.random() * 120 +
            "px";

        giftBox.appendChild(
            spark
        );

        setTimeout(() => {

            spark.remove();

        }, 1000);

    }

}

// =========================
// OPEN MEMORY
// =========================
const openedMemories =
    new Set();
let celebrationShown =
    false;
hearts.forEach(
    heart => {

        heart.addEventListener(
            "click",

            () => {

                const id =
                    heart.dataset.memory;

                // =====================
                // TRACK OPENED MEMORY
                // =====================

                openedMemories.add(id);

                heart.classList.add(
                    "memory-opened"
                );

                // =====================
                // ALL MEMORIES OPENED
                // =====================

                if (
                    openedMemories.size === 9 &&
                    !celebrationShown
                ) {

                    celebrationShown = true;

                    setTimeout(() => {

                        document
                            .getElementById(
                                "celebration-popup"
                            )
                            .classList.remove(
                                "hidden"
                            );

                    }, 1000);

                }

                // =====================
                // LOAD MEMORY
                // =====================

                image.src =
                    `images/photos/memory${id}.png`;

                quote.textContent =
                    quotes[id];

                // =====================
                // OPEN GIFT
                // =====================

                giftBox.classList.add(
                    "gift-open"
                );

                releasePetals();

                burstSpark();

                // =====================
                // HEART ANIMATION
                // =====================

                heart.classList.add(
                    "heart-active"
                );

                setTimeout(() => {

                    heart.classList.remove(
                        "heart-active"
                    );

                }, 600);

                // =====================
                // SHOW MEMORY
                // =====================

                setTimeout(() => {

                    memory.classList.remove(
                        "hidden"
                    );

                    memory.classList.remove(
                        "memory-rise"
                    );

                    void memory.offsetWidth;

                    memory.classList.add(
                        "memory-rise"
                    );

                }, 500);

            }

        );

    }

);
// =========================
// CLOSE MEMORY
// =========================

document.addEventListener(

    "click",

    event => {

        const clickedHeart =
            event.target.closest(
                ".heart-bubble"
            );

        const clickedMemory =
            event.target.closest(
                ".memory-area"
            );

        if (
            clickedHeart ||
            clickedMemory
        ) {
            return;
        }

        if (
            !memory.classList.contains(
                "hidden"
            )
        ) {

            memory.classList.remove(
                "memory-rise"
            );

            memory.classList.add(
                "memory-sink"
            );

            setTimeout(() => {

                memory.classList.add(
                    "hidden"
                );

                memory.classList.remove(
                    "memory-sink"
                );

                giftBox.classList.remove(
                    "gift-open"
                );

            }, 700);

        }

    }

);

// =========================
// NEXT PAGE
// =========================

nextBtn.addEventListener(
    "click",

    () => {

        window.location.href =
            "level22.html";

    }

);
const celebrationClose =

    document.getElementById(
        "celebration-close"
    );

celebrationClose.addEventListener(
    "click",
    () => {

        document
            .getElementById(
                "celebration-popup"
            )
            .classList.add(
                "hidden"
            );

        // Reset progress

        openedMemories.clear();

        celebrationShown = false;

        hearts.forEach(heart => {

            heart.classList.remove(
                "memory-opened"
            );

        });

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