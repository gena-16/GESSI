
// ====== 1. EFFET TEXTE ANIMÉ (HERO) ======
const text = "Développeuse Web en devenir...";
let i = 0;

function typeEffect() {
    if (i < text.length) {
        document.querySelector(".hero h1").innerHTML += "";
        document.querySelector(".hero p").innerHTML = text.substring(0, i);
        i++;
        setTimeout(typeEffect, 80);
    }
}

typeEffect();


// ====== 2. NAVBAR CHANGE COULEUR AU SCROLL ======
window.addEventListener("scroll", function () {
    const nav = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        nav.style.background = "#1a0000";
        nav.style.boxShadow = "0 0 15px #ff3b3b";
    } else {
        nav.style.background = "#120000";
        nav.style.boxShadow = "none";
    }
});


// ====== 3. APPARITION DES SECTIONS (EFFET SCROLL) ======
const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {
            sec.style.opacity = "1";
            sec.style.transform = "translateY(0)";
            sec.style.transition = "0.6s ease";
        }
    });
});


// initial style pour animation
sections.forEach(sec => {
    sec.style.opacity = "0";
    sec.style.transform = "translateY(40px)";
});
// On récupère les éléments
var modal = document.getElementById("maFenetre");
var img = document.getElementById("monLogo");
var span = document.getElementsByClassName("fermer")[0];

// Quand on clique sur le logo, on affiche la fenêtre
img.onclick = function () {
    modal.style.display = "block";
}

// Quand on clique sur le X, on ferme la fenêtre
span.onclick = function () {
    modal.style.display = "none";
}