// ======================================
// INITIAL SCREEN + BROWSER HISTORY
// ======================================

document.body.style.overflow = "hidden";
document.documentElement.style.overflow = "hidden";


// ======================================
// SCREEN HELPERS
// ======================================

function showScreen(screenId) {

    const screens = [
        "loading-screen",
        "envelope-screen",
        "letter-screen",
        "music-screen",
        "hero-screen"
    ];

    screens.forEach(id => {

        const screen = document.getElementById(id);

        if (screen) {
            screen.classList.add("hidden");
        }

    });


    const screen = document.getElementById(screenId);

    if (screen) {
        screen.classList.remove("hidden");
    }


    // ======================================
    // SCROLL CONTROL
    // ======================================

    if (screenId === "hero-screen") {

        // Hero = START of the actual story
        document.body.style.overflowY = "auto";
        document.body.style.overflowX = "hidden";

        document.documentElement.style.overflowY = "auto";
        document.documentElement.style.overflowX = "hidden";

        // Always start Hero from the top
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    } else {

        // Envelope / Letter / Music = NO SCROLLING
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        // Always return these screens to their own top
        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }

}


// ======================================
// SET INITIAL BROWSER HISTORY
// ======================================

history.replaceState(
    { screen: "envelope-screen" },
    "",
    "#envelope"
);


// ======================================
// LOADING SCREEN
// ======================================

setTimeout(() => {

    const loading =
        document.getElementById("loading-screen");

    const envelope =
        document.getElementById("envelope-screen");

    if (loading) {
        loading.classList.add("hidden");
    }

    if (envelope) {
        envelope.classList.remove("hidden");
    }

    // Make sure the first screen cannot scroll
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    window.scrollTo({
        top: 0,
        behavior: "instant"
    });

}, 2000);


// ======================================
// ENVELOPE → LETTER
// ======================================

document.getElementById("openLetter").onclick = () => {

    history.pushState(
        { screen: "letter-screen" },
        "",
        "#letter"
    );

    showScreen("letter-screen");

};


// ======================================
// LETTER → MUSIC
// ======================================

document.getElementById("continueBtn").onclick = () => {

    history.pushState(
        { screen: "music-screen" },
        "",
        "#music"
    );

    showScreen("music-screen");

};


// ======================================
// MUSIC → HERO
// ======================================

document.getElementById("readyBtn").onclick = () => {

    history.pushState(
        { screen: "hero-screen" },
        "",
        "#hero"
    );

    showScreen("hero-screen");


    // ======================================
    // HERO ANIMATION
    // ======================================

    const hero =
        document.getElementById("hero-screen");

    if (hero) {

        hero.style.animation =
            "fadeIn 1.5s ease";

    }


    // ======================================
    // PLAY BACKGROUND MUSIC
    // ======================================

    const music =
        document.getElementById("bgMusic");

    if (music) {

        music.volume = 0.3;

        music.play().catch(err => {
            console.log(err);
        });

    }

};


// ======================================
// BROWSER BACK / FORWARD
// ======================================

window.addEventListener("popstate", (event) => {

    const state = event.state;

    if (!state || !state.screen) {
        return;
    }


    // ======================================
    // BACK TO MUSIC
    // ======================================

    if (state.screen === "music-screen") {

        showScreen("music-screen");

        const music =
            document.getElementById("bgMusic");

        if (music) {
            music.pause();
        }

        return;
    }


    // ======================================
    // BACK TO LETTER
    // ======================================

    if (state.screen === "letter-screen") {

        showScreen("letter-screen");

        return;
    }


    // ======================================
    // BACK TO ENVELOPE
    // ======================================

    if (state.screen === "envelope-screen") {

        showScreen("envelope-screen");

        return;
    }


    // ======================================
    // FORWARD / BACK TO HERO
    // ======================================

    if (state.screen === "hero-screen") {

        showScreen("hero-screen");

        const music =
            document.getElementById("bgMusic");

        if (music) {

            music.volume = 0.3;

            music.play().catch(err => {
                console.log(err);
            });

        }

    }

});


// =========================================
// CHAPTER 03 — CLICK PHOTO TO REVEAL NOTE
// =========================================

function toggleMemory(card) {

    card.classList.toggle("show-note");

}


// =========================================
// CHAPTER 04 — VIDEO CLICK EFFECT + MUSIC
// =========================================

const videoCards =
    document.querySelectorAll(".video-card");

const videoGallery =
    document.querySelector(".video-gallery");

const bgMusic =
    document.getElementById("bgMusic");


videoCards.forEach(card => {

    const video =
        card.querySelector("video");


    // =========================================
    // WHEN VIDEO STARTS PLAYING
    // =========================================

    video.addEventListener("play", () => {

        // Allow page scrolling
        document.body.style.overflow = "auto";
        document.body.style.overflowY = "auto";
        document.body.style.overflowX = "hidden";

        document.documentElement.style.overflowY = "auto";


        // Pause background music
        if (bgMusic) {
            bgMusic.pause();
        }


        // Stop every other video
        videoCards.forEach(otherCard => {

            if (otherCard !== card) {

                otherCard.classList.remove(
                    "active-video"
                );

                const otherVideo =
                    otherCard.querySelector("video");

                if (otherVideo) {
                    otherVideo.pause();
                }

            }

        });


        // Pop this video out
        card.classList.add("active-video");

        if (videoGallery) {
            videoGallery.classList.add(
                "has-active-video"
            );
        }

    });


    // =========================================
    // WHEN VIDEO IS PAUSED
    // =========================================

    video.addEventListener("pause", () => {

        card.classList.remove("active-video");


        // Check if another video is playing
        const anyPlaying =
            [...videoCards].some(otherCard => {

                const otherVideo =
                    otherCard.querySelector("video");

                return otherVideo &&
                       !otherVideo.paused;

            });


        // If nothing else is playing
        if (!anyPlaying) {

            if (videoGallery) {

                videoGallery.classList.remove(
                    "has-active-video"
                );

            }


            // Keep page scrolling enabled
            document.body.style.overflow = "auto";
            document.body.style.overflowY = "auto";
            document.body.style.overflowX = "hidden";

            document.documentElement.style.overflowY = "auto";


            // Resume background music
            if (bgMusic) {

                bgMusic.play().catch(err => {
                    console.log(err);
                });

            }

        }

    });


    // =========================================
    // WHEN VIDEO FINISHES
    // =========================================

    video.addEventListener("ended", () => {

        card.classList.remove("active-video");


        if (videoGallery) {

            videoGallery.classList.remove(
                "has-active-video"
            );

        }


        // Keep page scrolling enabled
        document.body.style.overflow = "auto";
        document.body.style.overflowY = "auto";
        document.body.style.overflowX = "hidden";

        document.documentElement.style.overflowY = "auto";


        // Resume background music
        if (bgMusic) {

            bgMusic.play().catch(err => {
                console.log(err);
            });

        }

    });

});


// =========================================
// CHAPTER 05 — HIDDEN HEART / IMESSAGE
// =========================================

const hiddenHeartButton =
    document.getElementById("hiddenHeartButton");

const imessageOverlay =
    document.getElementById("imessageOverlay");

const imessageClose =
    document.getElementById("imessageClose");

const typingArea =
    document.getElementById("typingArea");

const finalMessage =
    document.getElementById("finalMessage");


// =========================================
// OPEN IMESSAGE
// =========================================

if (hiddenHeartButton) {

    hiddenHeartButton.addEventListener("click", () => {

        if (imessageOverlay) {
            imessageOverlay.classList.add("show");
        }

        startMessageSequence();

    });

}


// =========================================
// CLOSE IMESSAGE
// =========================================

if (imessageClose) {

    imessageClose.addEventListener("click", () => {

        if (imessageOverlay) {
            imessageOverlay.classList.remove("show");
        }

    });

}


// =========================================
// CLICK OUTSIDE TO CLOSE
// =========================================

if (imessageOverlay) {

    imessageOverlay.addEventListener("click", (event) => {

        if (event.target === imessageOverlay) {

            imessageOverlay.classList.remove("show");

        }

    });

}


// =========================================
// MESSAGE SEQUENCE
// =========================================

function startMessageSequence() {

    // Reset everything

    if (typingArea) {
        typingArea.classList.remove("show");
    }

    if (finalMessage) {
        finalMessage.classList.remove("show");
    }


    // Remove any old heart shower

    const oldShower =
        document.querySelector(".heart-shower");

    if (oldShower) {
        oldShower.remove();
    }


    // Wait a little after opening,
    // then show "Kanmani is typing..."

    setTimeout(() => {

        if (typingArea) {
            typingArea.classList.add("show");
        }

    }, 1200);


    // After typing for a while,
    // hide typing indicator
    // and reveal I love you.

    setTimeout(() => {

        if (typingArea) {
            typingArea.classList.remove("show");
        }

        if (finalMessage) {
            finalMessage.classList.add("show");
        }

    }, 3500);


    // Heart shower happens shortly
    // after "I love you." appears.

    setTimeout(() => {

        createHeartShower();

    }, 3900);

}


// =========================================
// CREATE HEART SHOWER
// =========================================

function createHeartShower() {

    const windowBox =
        document.querySelector(".imessage-window");

    if (!windowBox) return;


    const shower =
        document.createElement("div");

    shower.className =
        "heart-shower";


    windowBox.appendChild(shower);


    const hearts = [
        "♡",
        "♥",
        "♡",
        "♥",
        "♡",
        "♡",
        "♥",
        "♡",
        "♥",
        "♡",
        "♥",
        "♡",
        "♡",
        "♥",
        "♡",
        "♥",
        "♡",
        "♥"
    ];


    hearts.forEach((heart, index) => {

        const heartElement =
            document.createElement("span");


        heartElement.className =
            "shower-heart";


        heartElement.textContent =
            heart;


        // Random horizontal starting position

        heartElement.style.left =
            `${Math.random() * 100}%`;


        // Random size

        heartElement.style.fontSize =
            `${14 + Math.random() * 18}px`;


        // Random animation speed

        heartElement.style.animationDuration =
            `${2.5 + Math.random() * 1.5}s`;


        // Stagger each heart

        heartElement.style.animationDelay =
            `${index * 0.08}s`;


        // Random sideways movement

        heartElement.style.setProperty(
            "--drift",
            `${-80 + Math.random() * 160}px`
        );


        shower.appendChild(
            heartElement
        );

    });


    // Clean it up afterwards

    setTimeout(() => {

        shower.remove();

    }, 5500);

}


// =========================================
// CHAPTER 07 — LITTLE GIFT
// =========================================

const giftBox =
    document.getElementById("giftBox");

const giftIntro =
    document.getElementById("giftIntro");

const giftReveal =
    document.getElementById("giftReveal");

const yesButton =
    document.getElementById("yesButton");

const noButton =
    document.getElementById("noButton");

const giftAnswer =
    document.getElementById("giftAnswer");


// =========================================
// OPEN THE GIFT
// =========================================

if (giftBox) {

    giftBox.addEventListener("click", () => {

        if (giftIntro) {
            giftIntro.classList.add("hide");
        }

        setTimeout(() => {

            if (giftIntro) {
                giftIntro.style.display = "none";
            }

            if (giftReveal) {
                giftReveal.classList.add("show");
            }

        }, 600);

    });

}


// =========================================
// YES BUTTON
// =========================================

if (yesButton) {

    yesButton.addEventListener("click", () => {

        if (giftAnswer) {

            giftAnswer.textContent =
                "I knew it 😌 you're welcome. ♡";

            giftAnswer.classList.add("show");

        }

    });

}


// =========================================
// NO BUTTON
// =========================================

if (noButton) {

    noButton.addEventListener("click", () => {

        if (giftAnswer) {

            giftAnswer.textContent =
                "Wrong answer 😭 Try again. There is no 'no' here ♡";

            giftAnswer.classList.add("show");

        }

    });

}