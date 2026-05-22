// script.js

// =========================
// MENSAJE OCULTO
// =========================

const showMessageBtn = document.getElementById("showMessageBtn");
const hiddenMessage = document.getElementById("hiddenMessage");

showMessageBtn.addEventListener("click", () => {

    if(hiddenMessage.style.display === "block"){

        hiddenMessage.style.display = "none";

    }else{

        hiddenMessage.style.display = "block";

    }

});

// =========================
// CORAZONES FLOTANTES
// =========================

const heartsContainer = document.querySelector(".hearts-container");

function createHeart(){

    const heart = document.createElement("img");

    const icons = [
        "heart.png",
        "sparkle.png",
        "star.png",
        "nueva.png"
    ];

    const randomIcon =
        icons[Math.floor(Math.random() * icons.length)];

    heart.src = `assets/icons/${randomIcon}`;   

    heart.classList.add("heart");

    heart.style.left = Math.random() * 100 + "vw";

    const size = Math.random() * 30 + 20;

    heart.style.width = size + "px";

    const duration = Math.random() * 5 + 5;

    heart.style.animationDuration = duration + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);

}

setInterval(createHeart, 300);