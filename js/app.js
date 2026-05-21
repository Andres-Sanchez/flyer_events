console.log("collegato");

const playerBtn = document.querySelector(".cta-player");
const icon = playerBtn.querySelector("i");
const djCard = document.querySelectorAll(".dj-card");
const playAudio = document.getElementById("playAudio");
const imgLogo = document.getElementById("imgLogo");


window.addEventListener("DOMContentLoaded", () => {
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
})



/* random player */
const randomPlayer = () => {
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
        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");
        randomPlayer();
        playAudio.play();
    } else {
        icon.classList.add("fa-play");
        icon.classList.remove("fa-pause");
        playAudio.pause();
    }
}

playerBtn.addEventListener("click", playPlayer);

/* rotazione img */
playAudio.addEventListener("play", () => {
    imgLogo.classList.add("rotaction");
})
/* Rimuovo lo stato active quando l'audio è in pausa attraverso l'evento */



playAudio.addEventListener("pause", () => {
    /* fine rotazione */
    imgLogo.classList.remove("rotaction");

    djCard.forEach(dj => {
        dj.classList.remove("is-active");
        icon.classList.add("fa-play");
        icon.classList.remove("fa-pause");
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
    /* “a ogni DJ attacco un click” */
    card.addEventListener("click", () => {

        /* stai facendo un NUOVO giro su TUTTE le DJ
         qui finalmente “parli a tutte” */
        djCard.forEach(dj => {
            dj.classList.remove('is-active');
        });


        /* accendi solo quella cliccata*/
        card.classList.add('is-active');

        const selected = card.dataset.audio;

        if (card.classList.contains("is-active")) {
            playerBtn.classList.add("is-playing");
            icon.classList.remove("fa-play");
            icon.classList.add("fa-pause");
        } else {
            playerBtn.classList.remove("is-playing");
            icon.classList.add("fa-play");
            icon.classList.remove("fa-pause");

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