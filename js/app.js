
const containerHeartbeat = document.querySelector(".container-heartbeat");
const beat = document.querySelector(".beat0");

const flyer = document.querySelector(".flyer");
const playerBtn = document.querySelector(".cta-player");
const icon = playerBtn.querySelector("i");
const djCard = document.querySelectorAll(".dj-card");
const playAudio = document.getElementById("playAudio");
const imgLogo = document.getElementById("imgLogo");


window.addEventListener("DOMContentLoaded", () => {

    if ("scrollRestoration" in history) {
        history.scrollRestoration = "manual";
        window.scrollTo(0, 0);
    }


})


/* preloader */
const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

let pageReady = false;
let animationReady = false;

window.addEventListener("load", () => {
    pageReady = true;
    closeLoader();

})



beat.addEventListener("animationend", () => {
    animationReady = true;
    closeLoader();
}, { once: true })

const closeLoader = () => {

    if (reducedMotion.matches) {
        containerHeartbeat.style.display = "none";
        flyer.classList.add("is-visible");
        unlockScroll();
        return;
    }

    if (pageReady && animationReady) {
        containerHeartbeat.classList.add("is-invisible");

        containerHeartbeat.addEventListener("transitionend", () => {
            containerHeartbeat.style.display = "none";
            flyer.classList.add("is-visible");
            unlockScroll();

        }, { once: true })
    }


}

const unlockScroll = () => {
    if (reducedMotion.matches) {
        document.body.classList.add("unlockScroll");
        return;
    }
    flyer.addEventListener("transitionend", () => {
        document.body.classList.add("unlockScroll");
    })
}

/* preloader END*/

/* Gestione Icone */
const setPlayIcon = () => {
    icon.classList.add("fa-play");
    icon.classList.remove("fa-pause");
};


const setPauseIcon = () => {
    icon.classList.remove("fa-play");
    icon.classList.add("fa-pause");
};
/* random player */
const selectRandomTrack = () => {
    const djRandom = Math.floor(Math.random() * djCard.length);

    djCard.forEach((dj, index) => {
        if (index === djRandom) {
            dj.classList.add("is-active");
            playAudio.src = dj.dataset.audio;
        } else {
            dj.classList.remove("is-active");
        }
    })
}

/* player principale */
const playPlayer = () => {
    playerBtn.classList.toggle("is-playing");

    if (playerBtn.classList.contains("is-playing")) {
        setPauseIcon();
        selectRandomTrack();
        playAudio.play();
    } else {
        setPlayIcon();
        playAudio.pause();
    }
}

playerBtn.addEventListener("click", playPlayer);

/* rotazione img */
playAudio.addEventListener("play", () => {
    imgLogo.classList.add("rotaction");
})




playAudio.addEventListener("pause", () => {
    /* fine rotazione */
    imgLogo.classList.remove("rotaction");

    djCard.forEach(dj => {
        dj.classList.remove("is-active");
        setPlayIcon();
        playerBtn.classList.remove("is-playing");
    })
})
playAudio.addEventListener("ended", () => {

    imgLogo.classList.remove("rotaction");

    djCard.forEach(dj => {
        dj.classList.remove("is-active");
    })
})

/* click su card singole */
let isSelected = null;
djCard.forEach(card => {

    card.addEventListener("click", () => {


        djCard.forEach(dj => {
            dj.classList.remove('is-active');
        });



        card.classList.add('is-active');

        const selected = card.dataset.audio;

        if (card.classList.contains("is-active")) {
            playerBtn.classList.add("is-playing");
            setPauseIcon();
        } else {
            playerBtn.classList.remove("is-playing");
            setPlayIcon();

        }

        if (selected === isSelected && !playAudio.paused) {
            playAudio.pause();
            playAudio.currentTime = 0;
            isSelected = null;
            return;
        }

        playAudio.src = selected;
        playAudio.currentTime = 0;
        playAudio.play();
        isSelected = selected;
    })
})